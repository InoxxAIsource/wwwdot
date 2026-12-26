# Lead funnel: Preview setup and end-to-end test

TEST/DEV only. Nothing here touches Production, and nothing needs a paid plan. **If any screen shows a price or asks for a card, stop.**

Keys go only into the Supabase, Resend and Vercel dashboards, or a local prompt. Never into chat, a ticket or this repository (it is public).

## Part A. Supabase TEST project (about 10 minutes)

1. Sign in at <https://supabase.com/dashboard> and check that two-factor sign-in is on.
2. Pick an organisation on the **Free** plan. The free plan allows 2 active projects across all organisations you own or administer. If you already have 2, stop: do not pause, delete or upgrade anything.
3. **New project**:
   - Name: `wwwdot-leads-test`
   - Database password: generate one and save it in your password manager
   - Region: **East US (North Virginia)**, next to the website's functions (`iad1`)
4. **SQL Editor**, New query: paste all of [`supabase/migrations/0001_leads.sql`](../supabase/migrations/0001_leads.sql) and Run. Expected: success, no rows. This applies it to the test project only.
5. New query:

```sql
select c.relrowsecurity as rls_on, (select count(*) from public.leads) as leads
from pg_class c where c.oid = 'public.leads'::regclass;
```

Expected: `rls_on = true`, `leads = 0`.

6. **Project Settings, API Keys.** You need three things:
   - Project URL (not secret)
   - **Secret** key `sb_secret_...` (goes to Vercel only)
   - **Publishable** key (for the next check only)
7. Check that the public key can read nothing. In PowerShell:

```powershell
$url = Read-Host "Project URL"; $pub = Read-Host "Publishable key"; curl.exe -i "$url/rest/v1/leads?select=id" -H "apikey: $pub"
```

Expected: `401` or `403` with "permission denied". A `200` is a failure: stop.

## Part B. Resend key for Preview (about 5 minutes)

The domain already sends from Production, so no DNS change is needed.

1. Resend, **Domains**: `wwwdot.dev` shows **Verified**.
2. Resend, **API Keys**, Create:
   - Name: `wwwdot-preview`
   - Permission: **Sending access**
   - Domain: `wwwdot.dev`
3. Keep the page open until the key is in Vercel (it is shown once).

**Do not edit, rotate or delete the existing key.** Production uses it.

Preview and Production share one Resend quota (free plan: 100 emails a day). This test uses about 15.

## Part C. Vercel Preview variables

Vercel, project **dev**, Settings, Environment Variables. For each row, **Add** a new variable, tick **Preview only**, and limit it to the branch `feat/paid-traffic-foundations`.

| Name | Value | Sensitive |
| --- | --- | --- |
| `SUPABASE_URL` | test project URL | No |
| `SUPABASE_SERVICE_ROLE_KEY` | test `sb_secret_...` key | **Yes** |
| `CRON_SECRET` | new random value, below | **Yes** |
| `RESEND_API_KEY` | the `wwwdot-preview` key | **Yes** |
| `CONTACT_TO` | your address with `+leads`, for example `name+leads@gmail.com` | No |

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Save `CRON_SECRET` in your password manager; you need it in test 7.

The existing Production `RESEND_API_KEY` stays as it is. Adding a second entry with the same name for Preview does not change it.

Then: Deployments, newest one for the branch, **Redeploy**. Variables only apply to new deployments.

## Part D. End-to-end tests

Open the branch Preview while signed in to Vercel. As visitor, use a different tag each time (`name+wwwtest1@gmail.com`, `+wwwtest2`, ...): acknowledgements are capped at 3 a day per address. The form accepts 5 sends per 10 minutes.

Query to run after each test (Supabase SQL Editor):

```sql
select left(id::text, 8) as ref, form, email, delivery_status, delivery_attempts,
       ack_status, delivery_error, attribution, created_at
from public.leads order by created_at desc limit 10;
```

| # | Test | Do | Pass when | Result |
| --- | --- | --- | --- | --- |
| 1 | Homepage enquiry | Add `?utm_source=e2e` to the address, send | Success with a reference. One row: `sent`, 1 attempt, `ack_status = sent`, `utm_source` recorded | |
| 2 | Emails | Check the inbox from test 1 | Notification at `+leads`, acknowledgement at `+wwwtest1`, both with the same reference or lead ID; reply-to is correct on each; not in spam | |
| 3 | Service page enquiry | Send from any service page | As above; the acknowledgement names that service | |
| 4 | Double click | Fill the form, double-click send | One row, one email of each kind | |
| 5 | Resend same text | Reload, send the same email and message within 10 minutes | Same reference; no new row; no new email | |
| 6 | Email failure | Set the Preview `RESEND_API_KEY` to `re_invalid`, redeploy, send | Visitor still sees success. Row `failed`, `ack_status = failed`, no email | |
| 7 | Retry | Restore the key (create a new preview key if you did not keep it), redeploy, run the retry job below | Row turns `sent`; the notification arrives once. The acknowledgement is not retried, by design | |
| 8 | Exhausted retries | Run the SQL below, then the health check | Health returns `503` with `exhausted: 1` | |
| 9 | Storage failure | Set the Preview `SUPABASE_URL` to `https://invalid.supabase.co`, redeploy, send | Success; both emails arrive; no new row. Then restore and redeploy | |

Running the protected jobs (tests 7 and 8): vercel cron does not run on Preview. On the Preview page, open the browser console (F12) and run this, pasting `CRON_SECRET` into the prompt. Use `lead-health` in place of `retry-leads` for the health check.

```js
await fetch('/api/cron/retry-leads', { headers: { authorization: 'Bearer ' + prompt('CRON_SECRET') } }).then(async r => [r.status, await r.json()])
```

SQL for test 8:

```sql
update public.leads set delivery_status = 'failed', delivery_attempts = 5
where id = (select id from public.leads order by created_at desc limit 1);
```

Without the header, both addresses must return `401`.

Duplicate check across the whole run (expect no rows):

```sql
select content_hash, count(*) from public.leads group by 1 having count(*) > 1;
```

## Clean up

```sql
delete from public.leads where email like '%+wwwtest%';
```

Keep the test project and Preview variables for later runs. A free project pauses after about a week without activity; restore it from the dashboard before testing again.

## Not covered

- The daily cron schedule itself runs only on Production; test 7 exercises the same job by hand.
- Production database, variables, merge and deploy: each needs separate approval (`lead-funnel-setup.md`, section 8).

## Results: 2026-12-26, Preview at commit `daed968`: PASS

| Check | Result |
| --- | --- |
| Preview deployment ready, writing to the test project | Pass |
| Variables: Preview only, this branch only | Pass |
| Homepage and service page submissions, stored with attribution and reference | Pass |
| Notification and acknowledgement emails | Pass: owner confirmed all arrived |
| Duplicates: double click, resend, two database connections, two web requests | Pass |
| Retry of a failed lead and of two stalled leads | Pass |
| Data API without a valid key, cron addresses without the secret | Pass: 401 |
| Health: 200 when healthy, 503 with an exhausted lead | Pass |
| TRUNCATE revoked from the server role (`0002`) | Pass |
| Test records deleted, objects and permissions unchanged, 0 leads | Pass |
| Health after cleanup, over HTTP | Pass: 200, nothing retrying, stuck or exhausted |

### Testing limitations

- A live send was not forced to fail; the retry test used a failed lead created in the database. The failure path in the contact route is covered by local tests against mock services.
- Storage failure (test 9) was not run on Preview; it is covered by the local mock tests.
- The Data API was not tried with the real publishable key; public-role denial was verified in the database.
- The daily cron schedule runs only on Production; the job was triggered by hand.

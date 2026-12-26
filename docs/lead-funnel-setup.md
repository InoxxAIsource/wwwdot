# Lead funnel: configuration checklist and end-to-end test

For the step-by-step Preview setup and tests, follow [lead-funnel-e2e-test.md](lead-funnel-e2e-test.md).

Do the TEST/DEV column first. Do not start Production until the Preview test passes and you approve it. Enter keys only in the Supabase, Resend and Vercel dashboards, never in chat.

## 1. Accounts and expected cost

Prices read from the providers' pages on 2026-12-20; check them again before paying.

| Service | Minimum | Recommended for launch |
| --- | --- | --- |
| Vercel | **Pro, $20/month.** Hobby is for "personal or non-commercial use" only (Terms, section 4) | Pro |
| Supabase | Free: 2 projects, 500 MB each, **pauses after a week of inactivity, no automatic backups** | Pro: from $25/month with daily backups kept 7 days; a second (test) project from $10/month, about $35 in total |
| Resend | Free: 3,000 emails a month, **100 a day**, 3 domains | Free at first; Pro $20/month for 50,000 |

- Lowest: about **$20/month** (Vercel Pro only, if not already paid).
- Recommended: about **$55/month** (Vercel Pro, Supabase Pro with two projects). A middle option is Supabase Free for test only and Pro for Production, about $45.
- Each enquiry sends 2 emails, so the free Resend plan covers about 50 enquiries a day.

I could not see your current Vercel plan.

## 2. Resend verification checklist

- [ ] `contact@wwwdot.dev` exists and receives mail from an outside address. Name who reads it.
- [ ] In Resend: Domains, Add domain, `wwwdot.dev`.
- [ ] Copy the DKIM and SPF records exactly as Resend shows them into your DNS host (`TXT` and `MX` or `CNAME`; do not proxy CNAMEs). Do not replace the MX records your mailbox already uses.
- [ ] Wait for "Verified" (usually minutes, up to 72 hours).
- [ ] Add DMARC: `TXT` at `_dmarc`, start with `v=DMARC1; p=none; rua=mailto:contact@wwwdot.dev`.
- [ ] Create two API keys with sending access only, limited to the domain: one Preview, one Production.
- [ ] Send a test to Gmail and Outlook; both land in the inbox with SPF, DKIM and DMARC passing.
- [ ] Turn on two-factor sign-in.

## 3. Database schema

The full script is `supabase/migrations/0001_leads.sql`. It creates one table and three functions.

| Column | Purpose |
| --- | --- |
| `id`, `created_at` | Lead ID (reference is its first 8 characters) |
| `form`, `name`, `email`, `company`, `project_type`, `requirement`, `budget_band`, `timeline` | The enquiry |
| `attribution`, `referrer`, `page` | Campaign fields, external referrer, submitting page |
| `submission_id`, `content_hash` | Duplicate protection |
| `status` | Your follow-up state: new, contacted, qualified, proposal_sent, won, lost, spam |
| `delivery_status`, `delivery_attempts`, `delivery_error`, `provider_message_id`, `claimed_at` | Notification delivery |
| `ack_status` | Acknowledgement: sent, failed, skipped |
| `delete_after` | 24 months, proposed; nothing deletes automatically |

Functions: `insert_lead` (save and de-duplicate), `claim_undelivered` (retry job), `lead_health` (counts).

## 4. Environment variables (Vercel, Settings, Environment Variables)

| Variable | Preview | Production | Secret |
| --- | --- | --- | --- |
| `SUPABASE_URL` | test project URL | production project URL | No |
| `SUPABASE_SERVICE_ROLE_KEY` | test `sb_secret_...` key | production `sb_secret_...` key | **Yes** |
| `CRON_SECRET` | random, 32+ characters | a different one | **Yes** |
| `RESEND_API_KEY` | preview key | already set and working; leave unchanged | **Yes** |
| `CONTACT_TO` | a test inbox | unset (`contact@wwwdot.dev`) | No |
| `CONTACT_FROM` | unset | unset | No |

Mark secrets as Sensitive. Never prefix any with `NEXT_PUBLIC_`. To make a random secret:

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## 5. Access controls

- [ ] Two-factor sign-in on Supabase, Vercel, Resend, GitHub, DNS and the mailbox.
- [ ] Only you (and named staff) are members of the Supabase organisation.
- [ ] Row level security is on for `leads`, with no policies. The browser gets no key.
- [ ] Separate projects and keys for test and production; test data never enters production.
- [ ] Vercel Preview deployment protection stays on.
- [ ] Rotate any key that was ever pasted into chat, a ticket or a log.

## 6. TEST/DEV setup

1. Create a Supabase project `wwwdot-leads-test` in your chosen region.
2. SQL editor: paste and run `supabase/migrations/0001_leads.sql`, then `0002_leads_revoke_truncate.sql`. Both should finish with no error.
3. Settings, API keys: create a secret key. Copy it straight into Vercel.
4. Add the Preview variables from section 4, then redeploy the Preview.
5. Check permissions. With the **publishable** key this must be refused:

```powershell
curl.exe "https://<test-ref>.supabase.co/rest/v1/leads?select=id" -H "apikey: <publishable-key>"
```

## 7. End-to-end test (Preview)

Sign in to Vercel first; the Preview is protected. Use your own addresses.

- [ ] Homepage enquiry: success message with a reference; a row with `delivery_status = sent` and `ack_status = sent`; both emails arrive; the reference matches in all three.
- [ ] A service page enquiry: same, with the right service named in the acknowledgement.
- [ ] Press send twice quickly, then resend the same text: one row, one email of each kind.
- [ ] Open the page with `?utm_source=test`: `attribution` shows it.
- [ ] Failure: set a wrong Preview `RESEND_API_KEY`, redeploy, send. The row shows `failed`. The health check returns 200 while retries remain.
- [ ] Recovery: restore the key, redeploy, run the retry job. The row turns `sent`. Vercel cron does not run on Preview, so run it by hand:

```powershell
curl.exe -H "Authorization: Bearer <CRON_SECRET>" -H "x-vercel-protection-bypass: <bypass-secret>" "https://<preview-host>/api/cron/retry-leads"
```

- [ ] Health: same command with `/api/cron/lead-health` returns 200. The bypass secret comes from Vercel, Deployment Protection, Protection Bypass for Automation.
- [ ] Storage failure: set a wrong `SUPABASE_URL`, redeploy, send: the notification email still arrives. Restore it.
- [ ] Delete the test rows.

## 8. Production (only after your approval)

1. Create `wwwdot-leads-prod` and run the same script.
2. Add the Production variables.
3. Merge and deploy (separate approval).
4. Confirm the cron job appears in Vercel (daily, 06:00 UTC).
5. Send one live enquiry, check the row and both emails, then delete it.

Rollback: remove `SUPABASE_URL` and redeploy. Forms go back to email only, and stored rows stay.

## Still open

WhatsApp number (`whatsappNumber` in `src/data/site.ts`), retention period, legal details for the privacy policy, and GA4 key events (`generate_lead`, `qualified_lead`).

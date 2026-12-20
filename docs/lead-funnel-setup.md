# Lead funnel: setup steps for the owner

The code is built and tested against a mock database and mock email service. It does nothing new until these values exist: without them the form emails the enquiry, as before. The SQL has **not** been run against a real Postgres yet, so step 2 is also its first test.

Enter keys only in the Supabase, Resend and Vercel dashboards, never in chat.

## 1. Email (Resend and DNS)

1. Confirm contact@wwwdot.dev receives mail.
2. In Resend, add and verify wwwdot.dev (SPF, DKIM; add a DMARC record).
3. In Vercel, add `RESEND_API_KEY` for **Preview**, and `CONTACT_TO` for Preview set to a test inbox.

## 2. Storage (Supabase)

1. Create two projects, one for Preview and one for Production, in your chosen region. Turn on two-factor sign-in.
2. In each, open the SQL editor and run `supabase/migrations/0001_leads.sql`.
3. In Vercel, add `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` and `CRON_SECRET` (a long random string), separately for Preview and Production. Never prefix them with `NEXT_PUBLIC_`.
4. Redeploy the Preview.

## 3. Test on Preview

1. Send one enquiry from the homepage and one from a service page.
2. Check: a row appears in `leads` with `delivery_status = sent`, the email arrives, and the reference on screen matches the start of the row ID.
3. Set a wrong `RESEND_API_KEY`, redeploy, send again: the row shows `failed`. Restore the key, then run the retry job:

```powershell
curl.exe -H "Authorization: Bearer <CRON_SECRET>" https://<preview-host>/api/cron/retry-leads
```

## How it behaves

| Situation | Result |
| --- | --- |
| Normal | Stored, then emailed |
| Email fails | Retried once at once, then daily at 06:00 UTC, up to 5 attempts |
| Storage fails | Email is still sent |
| Both fail | Visitor sees an error and the email address |
| Double click or retry | Same lead and reference, one email |

Vercel runs scheduled jobs on **Production only**.

## Not yet done

- **Alerts:** a lead that exhausts its attempts is only logged. Choose an alert channel. Until then, filter `leads` on `delivery_status = failed`.
- **WhatsApp:** set `whatsappNumber` in `src/data/site.ts`. The buttons then appear on the homepage and on every service page, including the frozen ones.
- **Confirmation email to visitors:** not built; awaiting your decision.
- **Retention:** rows carry a 24-month `delete_after` date, but nothing deletes them until you confirm the period. Delete on request in the Supabase table editor.
- **GA4:** mark `generate_lead` and `qualified_lead` as key events.
- **Privacy:** the Supabase entry appears on the privacy page once `SUPABASE_URL` is set at build time. Legal review is still pending.
- **Attribution:** the referrer and page are those of the submitting page. A visitor's first landing page is not tracked, because that needs browser storage.

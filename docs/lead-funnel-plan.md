# Minimum viable lead funnel: implementation plan

Status: plan for approval. Nothing here has been created or enabled. Storage detail is in [lead-storage-proposal.md](lead-storage-proposal.md).

## Where things stand

| Area | Today | Gap |
| --- | --- | --- |
| Form | Homepage and service forms post to `/api/contact` | Email is the only record |
| Resend | `RESEND_API_KEY` set for Production only; delivery not verified | Preview cannot send; sending domain and inbox unconfirmed |
| Failure | Visitor sees an error and must retry | Enquiry is lost if they leave |
| Duplicates | Button disabled while sending | No server-side check |
| Spam | Honeypot and in-memory limit (5 per 10 minutes) | Limit resets per server instance |
| WhatsApp | Component built, hidden (no number) | No service-specific messages |
| Confirmation | On-page success message | No copy to the visitor |
| Tracking | `generate_lead`, `qualified_lead`, campaign fields in the email | Not stored; GA4 conversions not confirmed |
| Privacy | Draft page with pending legal items, not indexed | Needs legal facts and Supabase wording |

## Work, in order

1. **Verify delivery (no code).** Confirm the mailbox, verify wwwdot.dev in Resend (SPF, DKIM, DMARC), add a Preview API key with `CONTACT_TO` set to a test inbox, send one test from each form type, check spam placement.
2. **Store first, notify second.** One Supabase project, one `leads` table, row level security on with no public policies, service-role key used only on the server. The route inserts the lead, then sends the email. Success is returned once the lead is stored.
3. **Duplicates.** The browser creates a submission ID per enquiry and reuses it on retry. A unique index on it, plus a hash of email and message within 10 minutes, returns the original lead ID instead of a second lead or email.
4. **Failure recovery.** Each row has `delivery_status`, attempt count and last error. A scheduled job retries failed sends with backoff (up to 5 attempts) using the lead ID as the Resend idempotency key, then alerts through a second channel you choose. If storage itself is down, send the email anyway; if both fail, show the error with the email address and WhatsApp link.
5. **WhatsApp.** Add one prefilled message per service to the service data, for example "Hi, I would like to discuss an AI agent for my business." Show the button in the contact section and on service pages only once the number is set. It opens WhatsApp; nothing is stored, and only the click is tracked.
6. **Confirmation and next steps.** Success panel with the reference number and the four steps already on the page. An automatic email to the visitor is optional; it needs your approved wording and no response-time promise.
7. **Attribution and conversions.** Store the campaign fields already captured, plus landing page and referrer. Keep existing event names; deduplicate on lead ID. Mark `generate_lead` and `qualified_lead` as key events in GA4 (your account change). Google Ads conversions wait for advertising approval. No personal data goes to analytics.
8. **Privacy and readiness.** Add Supabase to the processors list, state the retention period, add a deletion procedure, fill the pending legal fields, legal review, then a Preview end-to-end test, then your approval to merge and deploy, then one live test enquiry.

Acceptance: no accepted enquiry can be lost by an email failure; a double click or retry creates one lead; every failure is visible to you; all of it is tested on Preview with a separate test database or table.

Not included: custom CRM, AI Sales Engineer, project planner, automated outreach. Supabase's dashboard is the lead list.

## Needed from you

**Decisions**
1. Approve Supabase, its region, and who owns the account.
2. Retention period (the privacy draft says 24 months).
3. Alert channel for failed deliveries.
4. Send a confirmation email to visitors: yes or no.

**Information**
5. Confirmation that contact@wwwdot.dev receives mail, and who reads it.
6. WhatsApp business number with country code.
7. Legal entity name, registered address, governing country, privacy contact, and who reviews the policy.
8. Any response-time, NDA, handover or support commitment you want stated.

**Access** (enter secrets directly in the dashboards, never in chat)
9. Resend: domain verification, and a Preview API key added in Vercel.
10. DNS records for wwwdot.dev (wherever it is managed).
11. A Supabase project you create, with its URL and service-role key added to Vercel environment variables for Preview and Production separately.
12. GA4 property access, or you mark the two key events yourself.

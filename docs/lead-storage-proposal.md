# Lead reliability: audit and proposed Supabase storage

Status: **proposal only.** No database, Supabase project, table, key or external service has been created, and no code reads or writes one. Everything below needs the owner's approval before any account change.

## 1. Audit of the current lead handling

Code: `src/app/api/contact/route.ts`. Every enquiry form on the site (homepage, `/ai-automation`, 14 service pages) posts to it.

What happens today, in order:

1. Body parsed; a filled honeypot field is silently accepted and dropped (no lead ID).
2. Fields validated (homepage: email and requirement only; landing forms also need name, company and budget).
3. If `RESEND_API_KEY` is missing the route returns 500. This is why Vercel Preview deployments cannot send mail.
4. Rate limit: 5 attempts per hashed IP per 10 minutes. In-memory per serverless instance unless Upstash Redis is configured (not configured; see `docs/rate-limiting.md`).
5. A random `leadId` is generated, campaign parameters are read, and **one email** is sent through Resend to `CONTACT_TO`. The enquiry exists only in that email.
6. On success the API returns `{ ok: true, leadId }`; the browser fires `generate_lead` (and `qualified_lead` for budgets of $3,000 or more).

### Gaps

| Gap | Consequence |
| --- | --- |
| The email is the only record | If the send fails after the visitor's click, or the message is filtered to spam, or the inbox is full or unmonitored, the lead is lost. Nothing can be retried. |
| No delivery status | There is no way to know which leads were delivered, bounced or never reached the studio. |
| No deduplication | A visitor who double-clicks, retries after a timeout or resubmits creates several emails and several lead IDs, each firing its own analytics event. |
| No acknowledgement to the visitor | They see an on-page message only; no confirmation email and no record they can refer to. |
| Rate limiting is best-effort | Counters reset on cold start and are not shared between instances. |
| No follow-up state | There is nowhere to mark a lead contacted, qualified, proposal sent, won or lost. |
| No retention rule | Personal data sits in a mailbox indefinitely, with no deletion routine and no way to honour an erasure request reliably. |
| No store to reconcile analytics against | The lead ID appears in the email and in GA4 pings, but there is no table to join them. |

## 2. Proposed minimum architecture

Principle: **write first, notify second.** Store the lead, then send the email, so a failed email never loses a lead and a failed write is the only case where the visitor sees an error.

```
Browser -> POST /api/contact
            1. validate, honeypot, rate limit (unchanged)
            2. INSERT lead (status = received)         <- Supabase, service role, server only
            3. send notification email (Resend)
            4. UPDATE lead (delivery_status = sent | failed, provider message id)
            5. return { ok: true, leadId }
Cron (daily)  -> retry failed notifications, purge expired rows
```

No browser code talks to Supabase. The browser never receives a Supabase URL or key.

### Table `leads`

| Column | Type | Notes |
| --- | --- | --- |
| `id` | uuid, primary key | The existing `leadId`. Generated server-side. |
| `created_at` | timestamptz default now() | |
| `form` | text | `home`, `ai-automation` or a service-page key. |
| `email` | text | Lower-cased. |
| `email_hash` | text | SHA-256 of lower-cased email, for deduplication. |
| `name`, `company` | text, nullable | Both optional on the homepage form. |
| `project_type` | text, nullable | |
| `requirement` | text | Capped at the existing 5,000 characters. |
| `budget_band` | text, nullable | One of the existing `BudgetBand` values. |
| `timeline` | text, nullable | One of the existing timeline values. |
| `attribution` | jsonb | Only the known campaign keys the API already whitelists. |
| `dedupe_key` | text, unique | See below. |
| `status` | text | `new`, `contacted`, `qualified`, `proposal_sent`, `won`, `lost`, `spam`. |
| `delivery_status` | text | `pending`, `sent`, `failed`. |
| `delivery_attempts` | int default 0 | |
| `provider_message_id` | text, nullable | Resend message ID, for bounce lookups. |
| `delivery_error` | text, nullable | Short code only; no message body. |
| `ip_hash` | text, nullable | The same salted hash used for rate limiting. Raw IPs are never stored. |
| `consent_note` | text | Version of the privacy wording shown at submission. |
| `delete_after` | date | Retention date (see below). |

Not stored: raw IP, user agent, cookies, full referrer, or the Apollo or Google identifiers.

### Deduplication

`dedupe_key = sha256(email_hash + form + requirement + 10-minute time bucket)`, unique. A repeat submission inside the bucket hits the unique constraint; the API treats that as success and returns the **original** `leadId`, so one enquiry produces one email and one analytics event even if the visitor clicks twice or retries. A genuinely new message from the same person later gets a new row; `email_hash` lets you see repeat enquirers.

### Delivery status and retries

The notification email is sent after the insert. The row records `sent` or `failed` with the Resend message ID. A daily job retries `failed` rows up to three times. A failed notification does not fail the visitor's request, because the lead is already safe; the studio is alerted by a summary email when any row stays `failed` after retries. Bounces and complaints can be read from Resend using `provider_message_id`.

### Security

- Row Level Security **enabled with no policies**: the anon and authenticated roles can read and write nothing.
- Writes use the service-role key from a server environment variable (`SUPABASE_SERVICE_ROLE_KEY`), set only on the Production and Preview environments that need it, never exposed with a `NEXT_PUBLIC_` prefix.
- A single narrow database function (`insert_lead(...)`) is the only write path; the API calls it, and it enforces field lengths and the allowed values.
- Region chosen to match where most leads and the studio are located (decision for the owner).
- Backups: use the plan's point-in-time or daily backups, and restrict dashboard access to the owner with two-factor authentication.
- Preview deployments use a separate project (or a separate table) so test enquiries never mix with real ones.

### Retention and erasure

Proposed default, for the owner's and counsel's decision: **24 months from the last contact** for leads that did not become clients, then delete; spam rows after 30 days; clients' records move to the studio's contract records and are governed by those. A scheduled job deletes rows past `delete_after`. An erasure request is handled by deleting the row by `email_hash` and removing the matching mailbox threads. The privacy policy must state the same period before launch; it is still pending legal approval and has **not** been published as approved.

### What it would cost and need (to be confirmed)

- One Supabase project (the free tier is likely enough at this volume; confirm current limits and pricing before creating anything).
- Two environment variables on Vercel, and one scheduled job (Vercel Cron or Supabase scheduled function).
- About one day of work: migration, API change, tests with a mocked client, a retry job and a short runbook.

## 3. What does not change

- Form fields, lead IDs, attribution capture and the `generate_lead` / `qualified_lead` events keep their present behaviour; deduplication only prevents duplicates.
- Email notification stays; it simply stops being the only copy.
- No CRM is introduced. If a CRM is wanted later, `leads` is the source it would read from.

## 4. Decisions needed before any build

1. Approve creating a Supabase project, and in which region.
2. Confirm the retention period and who may access the data.
3. Confirm whether to send visitors a confirmation email (needs wording and a verified sending domain).
4. Confirm that `contact@wwwdot.dev` is monitored, because failed-notification alerts will go there.
5. Counsel to review the privacy wording before storage starts.

# Lead funnel: security and reliability review (2026-12-20)

Scope: the contact route, storage, both emails, the retry and health jobs, and the SQL. Tested against a mock database and mock email service. **The SQL has not run on a real Postgres**, so database behaviour (locking, duplicate function, permissions) is reviewed but untested until the Preview setup.

## Fixed in this review

| Finding | Fix |
| --- | --- |
| A new Supabase secret key sent as `Authorization: Bearer` is rejected | Sent in `apikey` only; legacy keys send both |
| Email field accepted `a@x.com,b@y.com` | One plain address only |
| Cross-site pages could post a text body | Only `application/json` is accepted |
| Two retry runs at once could both send | Rows are locked to one run |
| Email quota errors used up retry attempts | The run stops without counting them |
| A timed-out database write left the row to be emailed again | Delivery result is recorded anyway, with one retry |
| Table permissions relied on defaults | Explicit grants to `service_role`, revoked from public roles |

## Recoverable when the email fails

The row is written before sending. A failed send is marked `failed` and retried once at once, then daily, five attempts in total. A request that dies mid-way leaves `pending`, which the job picks up. The lead is never deleted. After five attempts it stays in the table; requeue it once the cause is fixed:

```sql
update public.leads set delivery_status = 'failed', delivery_attempts = 0, claimed_at = null
 where delivery_status <> 'sent' and delivery_attempts >= 5;
```

## Duplicates

- **Leads:** same submission ID, or same email, form and message within 10 minutes, returns the first lead. Concurrent requests are serialised in the database. A resubmission within 10 minutes that changes only the company or budget is treated as the same enquiry.
- **Notifications:** one per new lead; retries reuse one Resend idempotency key; concurrent runs lock rows.
- **Acknowledgements:** sent only by the request that created the lead, never by the retry job.
- **Limit:** Resend keeps idempotency keys for 24 hours. If a notification was delivered but could not be recorded, a retry after that window sends you a second copy. You would see the same lead ID. Exactly-once email cannot be guaranteed.
- **Without storage configured** there is no duplicate protection beyond the disabled button.

## Monitoring without relying on email

- `/api/cron/lead-health` returns 503 when a lead has exhausted its retries, is stuck, or storage is unreachable. Counts only.
- The daily retry run returns an error when any lead is exhausted, so it shows in Vercel's cron and runtime logs.
- Dashboard query: `select id, created_at, form, delivery_status, delivery_attempts, delivery_error from leads where delivery_status <> 'sent' order by created_at desc;`
- Minimum routine: open that query once each working day. Automated alerting needs an outside checker, which is a new integration and needs your approval.

`sent` means Resend accepted the message, not that it reached the inbox. Check the Resend dashboard for bounces.

## Remaining risks

| Risk | Severity | Action |
| --- | --- | --- |
| Next.js: the branch is on 16.5.3 (patched). Production still runs the older code until this branch is deployed | High until deployed | Deploy after approval, or ship the upgrade to production on its own |
| `npm audit` still lists 3 build-tool advisories (nanoid, source-map-js, baseline-browser-mapping) | Low | `npm audit fix` in a later pass |
| Rate limits are per server instance, so a distributed flood is only partly limited | Medium | Database caps limit acknowledgements to 3 per address and 40 a day; add Upstash or a Vercel firewall rule if abused |
| The acknowledgement goes to whatever address is typed | Low | Fixed wording, no typed text repeated, capped |
| A flood can use up Resend's 100 emails a day on the free plan | Medium | Leads stay stored and are retried; use Pro if volume grows |
| One service-role key can read every lead | Medium | Server only, separate per environment, rotate if exposed |
| Privacy policy still has pending legal items | Launch blocker | Legal review |
| No automatic deletion after the retention period | Low | Confirm the period |

The cron secret also protects the health check, so anyone given it can trigger a retry run. That is acceptable for one owner.

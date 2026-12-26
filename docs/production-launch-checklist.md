# Production setup and launch checklist

Nothing here has been done. Each **Approval** line needs the owner's explicit yes before the step under it. No new features.

Keys go only into provider dashboards or a local file outside this repository, never into chat or Git (the repository is public).

## 0. Before anything is created

- [x] Preview end-to-end tests passed (`lead-funnel-e2e-test.md`).
- [x] Vercel is on Pro.
- [ ] **Supabase plan.** Free: $0, pauses after a week without activity, no automatic backups. Pro: from $25/month with daily backups kept 7 days. Recommended: Pro, in its own organisation, leaving the test project on Free. Confirm the price on screen before accepting.
- [ ] **Privacy policy.** `/privacy` is a visible draft with "Pending" items and has had no legal review. Deploying publishes that draft. Either finalise it (legal name, effective date, retention period and the other marked items) or explicitly accept the draft going live. It must not be presented as legally approved.
- [ ] **Scope of the release.** Merging ships the whole branch: the new homepage, the service pages, removal of the response-time promise and the lead funnel. Approve the pages still awaiting visual approval.
- [ ] Settle the open claims and brand items in `pre-launch-checklist.md`.
- [ ] Name who reads `contact@wwwdot.dev` and who checks for failed leads.

## 1. Production Supabase project

**Approval: create the project (and any charge).**

- [ ] New project `wwwdot-leads-prod`, separate from the test project, region East US (North Virginia).
- [ ] New database password, saved in your password manager. Not reused from test.
- [ ] Two-factor sign-in on; only named people are members.
- [ ] Data API enabled with `public` exposed.
- [ ] Save the Session Pooler connection string outside the repository (for example `%USERPROFILE%\.wwwdot\prod\.env.local`).

## 2. Production migrations

**Approval: apply both migrations to the Production database.**

Apply in order, unchanged, over TLS with certificate and hostname verification:

| File | SHA-256 |
| --- | --- |
| `supabase/migrations/0001_leads.sql` | `a0ba7d073663e46ec19ce017fa086d941eb4cfdd5fed9e42cfbc886c165828c0` |
| `supabase/migrations/0002_leads_revoke_truncate.sql` | `fa6e5f25b1fed2c7f4bf8a587d07e51148b9b2dc6944997f5427fe466a1ffb1f` |

- [ ] Read-only check first: `public` is empty and the project identity matches.
- [ ] One transaction for both; roll back if any check fails.
- [ ] Verify: table, 3 functions, primary key and 3 indexes, row level security on, no policies.
- [ ] Verify: public and signed-in roles have no access; the server role has no TRUNCATE.
- [ ] Synthetic insert, duplicate, claim and health tests inside a savepoint that is rolled back. No emails.
- [ ] Final lead count 0.

## 3. Production variables (Vercel, Production only)

**Approval: add the variables.** Do this before the merge; they apply at the next build.

| Name | Value | Sensitive |
| --- | --- | --- |
| `SUPABASE_URL` | Production project URL | No |
| `SUPABASE_SERVICE_ROLE_KEY` | Production `sb_secret_...` key | **Yes** |
| `CRON_SECRET` | a **new** random value, not the Preview one | **Yes** |
| `RESEND_API_KEY` | already set and working: leave unchanged | **Yes** |
| `CONTACT_TO`, `CONTACT_FROM` | leave unset (`contact@wwwdot.dev`) | |

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

- [ ] No Preview value copied into Production, and `DATABASE_URL` added nowhere in Vercel.

## 4. Merge and deploy

**Approval: merge `feat/paid-traffic-foundations` into `main` (this deploys).**

- [ ] `main` has not moved; the merge is a fast-forward.
- [ ] Build, typecheck, dependency audit and lead tests pass.
- [ ] Record the current Production deployment ID for rollback.
- [ ] Apollo stays off; no advertising or new integrations are switched on.

## 5. Checks straight after deploying

**Approval: send one labelled live test enquiry.**

- [ ] Homepage, service pages, portfolio and `/aiagent` load on desktop and mobile; no new runtime errors.
- [ ] One enquiry from your own address: success with a reference; one row; notification and acknowledgement received; campaign values stored.
- [ ] Cron addresses return 401 without the secret.
- [ ] Health returns 200:

```powershell
$s = Read-Host "Production CRON_SECRET"; curl.exe -i -H "Authorization: Bearer $s" https://www.wwwdot.dev/api/cron/lead-health
```

- [ ] Vercel, Settings, Cron Jobs: the daily retry job (06:00 UTC) is listed. Press **Run** once and confirm a 200.
- [ ] Delete the live test row (with approval) and confirm the count.

## 6. Rollback

- Site regression: Vercel Instant Rollback to the recorded deployment.
- Storage problem only: remove `SUPABASE_URL` and redeploy. Forms go back to email only; stored rows stay.
- Database: leave the tables in place. Do not drop them once real enquiries exist.

## Known limits at launch

- No one is alerted automatically. A lead that exhausts its retries makes the daily job fail in Vercel's logs; someone has to look.
- Failed notifications are retried once a day. Acknowledgements are never retried.
- Rate limiting is in memory and best effort (`rate-limiting.md`). Revisit before paid traffic.
- Free Resend plan: 100 emails a day, about 50 enquiries, shared with Preview.
- Nothing deletes old enquiries until a retention period is decided.
- WhatsApp buttons stay hidden until a number is set.

## Not covered by this release

Advertising, Apollo and analytics key events each need their own decision.

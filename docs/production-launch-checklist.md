# Production launch checklist

Status 2026-12-26: **launched; Production end-to-end PASS. Website development is frozen.** Keys go only into provider dashboards or files outside this repository (it is public).

## Completed

- [x] Preview end-to-end tests passed (`lead-funnel-e2e-test.md`, with its stated limits).
- [x] Vercel on Pro. Supabase Free chosen for now: no automatic backups, and a project can pause after a week without activity.
- [x] Separate Production Supabase project. Both migrations applied and verified (38 checks, 0 leads):
  - `0001_leads.sql` `a0ba7d073663e46ec19ce017fa086d941eb4cfdd5fed9e42cfbc886c165828c0`
  - `0002_leads_revoke_truncate.sql` `fa6e5f25b1fed2c7f4bf8a587d07e51148b9b2dc6944997f5427fe466a1ffb1f`
- [x] Vercel variables: Production has `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `CRON_SECRET`, `RESEND_API_KEY`; Preview (feature branch only) has those four names plus `CONTACT_TO`. All sensitive; values not readable.
- [x] Branch contains current `main`, the security updates, 15 dedicated service pages, the new homepage and the tested lead funnel. Dependency audit: 0 findings.
- [x] Apollo disabled in code. No Google Ads tag. Google Analytics 4 is already live on the current site.
- [x] Production Data API confirmed by the owner: HTTP 200, empty array.
- [x] Production secret key rotated: new key saved in Vercel Production, old key revoked (owner). Vercel shows the variable updated before the latest redeploy. The stored value cannot be read, and `main` does not use Supabase, so the live enquiry after launch is its first real proof.
- [x] 2026-12-26, after rotation: live site still `main` `bb719cf` (`dpl_8Moz8AaQu7EHRQEkjX4jQVpJDnXd`, READY); redesign on Preview only. No Production runtime errors. Production database read-only check: 0 leads, schema and permissions unchanged.

## Owner decisions (2026-12-26)

- Supabase stays on Free.
- Enquiries are kept 24 months from the last meaningful contact, subject to privacy law. The owner reviews monthly and deletes by hand. Go by last contact, not the `delete_after` column (which counts from receipt).
- Revised NDA, code ownership, support and custody wording approved.
- Vercel logo replaced with a text tile; other verified logos kept.
- All 15 service pages and Google Analytics kept. Apollo, advertising and new integrations stay disabled.

## Legal follow-ups (not verified by a lawyer)

- Done: the policy names M Tauheed as the individual operating under the wwwdot brand.
- Confirm the data processing terms of Supabase, Vercel, Resend and Google, which carry the international transfer safeguards.
- Review the legal bases written in the policy.
- India's DPDP Rules notice duties are reported to start in May 2027; review the policy and forms before then.
- Check the Google Analytics retention setting and whether Google signals is on.

## Launch record (2026-12-26)

- `main` fast-forwarded from `bb719cf` to `f5b293c`; Production `dpl_DPfhdim47EuoXBQ6N4kBHk2eroXX` READY. Rollback target: `dpl_8Moz8AaQu7EHRQEkjX4jQVpJDnXd`.
- 19 pages at 390 and 1280 px, 36 internal links and the mobile menu: passed.
- One synthetic lead `68c72b40-7289-4e8d-bc62-d6fa4b6e653a` (reference 68C72B40): stored with attribution and referrer; notification and acknowledgement accepted by Resend.
- Cron: 401 without or with a wrong secret; retry job run from Vercel returned 200. Owner-run health check: HTTP 200, ok true, 0 exhausted, 0 retrying, 0 stuck. No runtime errors.
- Owner confirmed both emails arrived. The test lead was verified and deleted (approved); 0 leads remain, database health counts zero, schema and permissions unchanged.

**Production end-to-end: PASS**, with these limits:
- Analytics traffic was blocked during testing, so live analytics events are unverified.
- The retry job had nothing to retry in Production; failure and retry were tested on Preview and locally.
- A live send failure and a storage outage were not forced in Production.
- The retry job was run by hand; its 06:00 UTC schedule has not yet been observed.
- Mobile was checked at an emulated width, not on a physical device.
- Rejection of the revoked key rests on the owner's confirmation.

## Merge and deploy (after approval)

1. Confirm `main` is still at `bb719cf` and the branch is a fast-forward of it.
2. Current Production deployment, the rollback target: `dpl_8Moz8AaQu7EHRQEkjX4jQVpJDnXd`. Re-check it before merging.
3. `git push origin feat/paid-traffic-foundations:main` (fast-forward, no force). Vercel deploys automatically.
4. Wait for READY; confirm the commit matches.

## Smoke tests (straight after)

1. Homepage, `/services`, the 15 service pages, portfolio, `/privacy` and `/aiagent`: load on desktop and mobile, no console errors.
2. One labelled enquiry to an owner address: success with a reference; one row in Production; notification and acknowledgement received; campaign values stored. This also proves the Production URL, key and Data API.
3. Cron addresses return 401 without the secret.
4. Health returns 200 (owner runs):

```powershell
$s = Read-Host "Production CRON_SECRET"; curl.exe -i -H "Authorization: Bearer $s" https://www.wwwdot.dev/api/cron/lead-health
```

5. Vercel, Settings, Cron Jobs: the daily retry job (06:00 UTC) is listed; press **Run** and confirm 200.
6. No new runtime errors.
7. After receipt is confirmed, delete the test row (with approval); lead count 0.

## Rollback

Stop and report before rolling back.

- Site regression: Vercel Instant Rollback to the deployment in step 2. Vercel then stops promoting new pushes until the rollback is undone. Stored leads stay.
- Storage problem only: remove Production `SUPABASE_URL` and redeploy. Forms go back to email only.
- Keep the database tables once real enquiries exist.

## Known limits at launch

- No one is alerted automatically; check Vercel errors and run the health command regularly.
- Failed notifications are retried once a day. Acknowledgements are not retried.
- Rate limiting is in memory and best effort.
- Free Resend plan: 100 emails a day, shared with Preview.
- Nothing deletes old enquiries automatically.
- WhatsApp buttons stay hidden until a number is set.

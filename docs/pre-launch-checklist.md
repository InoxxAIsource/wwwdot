# Pre-launch checklist

Items to settle before the dedicated service pages go to production. Nothing here has been actioned; each needs the owner's decision.

## Brand and trademark

- [ ] **Vercel mark: written permission.** Vercel's brand page (https://vercel.com/geist/brands) appears to require written permission for some marketing uses of its marks. Our recorded terms for the Vercel symbol in `src/data/brandAssets.ts` do not mention this, and the symbol is shown on pages that are already frozen and on the Full-Stack page. Ask brand@vercel.com, or the owner's legal adviser, whether the technology-list use is covered. If it is not, replace the symbol with text on every page that shows it.
- [ ] **Next.js and React** are shown as text only. Next.js needs written permission for marketing use of its mark; no usable terms were found for React's.
- [ ] **TypeScript logo** added 2026-12-18 on the owner's approval. The branding page encourages it for "general marketing for yourself" and forbids use for your own product, altering it or implying endorsement. Re-read https://www.typescriptlang.org/branding/ before launch in case the terms changed.
- [ ] **Ethereum and Solidity logos not used.** On 2026-12-18 neither ethereum.org/assets nor soliditylang.org stated usage terms for their marks, so both are text only on the blockchain, DeFi and tokenization pages. Check the Ethereum terms of use (https://ethereum.org/terms-of-use/) and the Solidity project's brand policy if logos are wanted.
- [ ] Other logos in `docs/brand-asset-inventory.md` were verified on 2026-12-06, 2026-12-07 and 2026-12-18. Re-verify before launch.

## Claims already on the site

- [x] The home page FAQ now presents timelines as scope-dependent estimates, not guarantees (2026-12-18). The ranges (1 to 2 weeks, 4 to 8 weeks, 2 to 4 months) are still the owner's own earlier figures; confirm you are comfortable with them as rough guides.
- [x] The unused `Testimonials.tsx` with three unattributed quotes was deleted on 2026-12-18. Add real testimonials only with the speaker's written permission.
- [x] The "50+ products shipped" and "24/7 direct team access" statistics were removed on 2026-12-18. The homepage now shows only counts taken from the site's own data (16 shipped projects, 15 service areas).
- [ ] **Public email.** The site now shows contact@wwwdot.dev everywhere (including structured data and llms.txt). Confirm the mailbox exists and is monitored, and that Resend has verified the sending domain.
- [ ] **"We reply within one business day"** is softened to "We reply by email"; decide whether to state a response time.
- [ ] The homepage says "Full codebase handed over", "NDA on request" and "One engineering lead per account". These repeat existing site wording; confirm they match how you contract.
- [ ] Lead storage: see `docs/lead-storage-proposal.md`. Leads still exist only as emails until a store is approved and built.
- [ ] The consent banner still names Apollo in its wording (version 2). Apollo stays disabled; decide whether to keep the wording while it is off.
- [ ] The MVP page's engagement models (fixed-scope, staged, ongoing) and ownership statements were drafted from the site's existing wording. Confirm they match how you actually contract.

- [ ] The blockchain, DeFi and tokenization pages describe engagement, custody ("we do not hold keys or funds") and legal limits ("no legal or investment advice, no regulator approval") in wording drafted for the pages. Have counsel review them, especially the tokenization page, before launch.
- [ ] The older directory text for these three routes ("2 to 4 months", audited-before-mainnet wording) was replaced by the new page copy in `src/data/servicePages.ts`; confirm nothing else on the site repeats the old timelines.

- [ ] The P2P, payments, marketplace and DAO pages say we do not hold funds or keys, give no legal or compliance advice and promise no approval rates, fraud prevention or participation. Have counsel and your finance adviser review that wording. The studios use made-up figures (for example a 1.5% demo fee, a 10% commission, risk scores); confirm none could be read as a recommendation.
- [ ] Provider names on the payments page (Stripe, Razorpay, PayPal, bank APIs) are text only. Confirm you are comfortable naming them.
- [ ] The four related-work sections for these pages say we have no public case study of that kind and show only existing projects in the site's own wording. P2PxBT is not used.

## Legal and consent

- [ ] Privacy policy legal details are still pending. Do not publish it as legally approved until finalised.
- [ ] Apollo stays off until the owner decides; it loads only after explicit visitor consent.

## Performance

- [ ] Mobile performance work is deferred to one consolidated phase. See `docs/performance-backlog.md`.

## Positioning update (2026-12-19)

- [ ] Verify production delivery of the portfolio projects before using "shipped" again (the site now says "showcased").
- [ ] Confirm, or keep removed: full codebase handover, NDA, single engineering lead, weekly demos, support window. Frozen and unapproved service pages may still state some of these.
- [ ] CRM and ERP is offered as a core service but has no dedicated page and no showcased CRM or ERP project; it links to the custom software page.
- [ ] Shared structured data, llms summary and service-page footers still say "AI engineering studio" (left unchanged to keep frozen pages intact).
- [ ] `RESEND_API_KEY` exists only for Production in Vercel, so Preview forms cannot send.

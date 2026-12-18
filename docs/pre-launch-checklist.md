# Pre-launch checklist

Items to settle before the dedicated service pages go to production. Nothing here has been actioned; each needs the owner's decision.

## Brand and trademark

- [ ] **Vercel mark: written permission.** Vercel's brand page (https://vercel.com/geist/brands) appears to require written permission for some marketing uses of its marks. Our recorded terms for the Vercel symbol in `src/data/brandAssets.ts` do not mention this, and the symbol is shown on pages that are already frozen and on the Full-Stack page. Ask brand@vercel.com, or the owner's legal adviser, whether the technology-list use is covered. If it is not, replace the symbol with text on every page that shows it.
- [ ] **Next.js and React** are shown as text only. Next.js needs written permission for marketing use of its mark; no usable terms were found for React's.
- [ ] **TypeScript logo** added 2026-12-18 on the owner's approval. The branding page encourages it for "general marketing for yourself" and forbids use for your own product, altering it or implying endorsement. Re-read https://www.typescriptlang.org/branding/ before launch in case the terms changed.
- [ ] **Ethereum and Solidity logos not used.** On 2026-12-18 neither ethereum.org/assets nor soliditylang.org stated usage terms for their marks, so both are text only on the blockchain, DeFi and tokenization pages. Check the Ethereum terms of use (https://ethereum.org/terms-of-use/) and the Solidity project's brand policy if logos are wanted.
- [ ] Other logos in `docs/brand-asset-inventory.md` were verified on 2026-12-06, 2026-12-07 and 2026-12-18. Re-verify before launch.

## Claims already on the site

- [ ] The home page FAQ (`src/data/site.ts`) states "an MVP 4 to 8 weeks". The new MVP page gives no timeline. Decide whether the home FAQ should still say this.
- [ ] The testimonial in `src/components/Testimonials.tsx` says "They shipped our MVP in six weeks…". Confirm it is a real, attributable quote with the speaker's permission.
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

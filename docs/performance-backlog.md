# Mobile performance backlog

Deferred by the owner to one consolidated optimisation phase after all service pages are built.

## Measurements

Lighthouse 12 against a local production build, 2026-12-17. Mobile is the median of three runs; desktop is one run. Lab figures on one machine, not field data.

| Page | Mobile perf (range) | Mobile LCP | Mobile TBT | Desktop perf | Accessibility |
| --- | --- | --- | --- | --- | --- |
| `/services/ai-saas-development` | 87 (79 to 91) | 3.5 s | 210 ms | 100 | 100 |
| `/services/custom-software-development` | 79 (67 to 84) | 3.5 s | 402 ms | 99 | 100 |
| `/services/full-stack-development` | 87 (79 to 90) | 3.4 s | 143 ms | 100 | 100 |

`/services/ai-development` scored a mobile median of 89 in its earlier run.

## Known limitations

- Mobile LCP is 3.4 to 3.5 s on the three pages above; the "good" threshold is 2.5 s.
- Custom Software has the most main-thread blocking and the widest run-to-run spread.
- The causes have not been investigated. Do not assume them; start with the LCP element and the long tasks in a trace.

## For the optimisation phase

- Measure every service page the same way, including the older frozen ones.
- Changes to frozen pages need the owner's approval first.

## Homepage mobile LCP investigation (2026-12-18)

Before: mobile median 79, LCP 5.3 to 5.4 s (Lighthouse 12, simulated throttling, local production build). The LCP element is the hero paragraph, so the cost is what loads *before* it can render, not the element itself.

Experiments (single runs, one request class blocked at a time):

| Blocked | Perf | LCP |
| --- | --- | --- |
| nothing | 79 | 5.4 s |
| `hero.mp4` (2 MB) | 78 | 5.4 s |
| Fontshare font stylesheet | 79 | 5.3 s |
| the 14 below-the-fold poster images | 87 | 3.9 s |
| all three | 86 | 4.0 s |

Conclusion: the video and the web font are not the bottleneck. The sixteen poster images were all requested on arrival and competed with the page's CSS and scripts. Fixes applied: posters load only when a project is within about 1,800 px of the viewport (each video reserves its poster's aspect ratio, so there is no layout shift), the hero video starts after the load event, and smooth scrolling starts when the browser is idle.

After (same method, local production build):

| Page | Mobile perf (median of 5) | Mobile LCP | TBT | CLS | Desktop perf |
| --- | --- | --- | --- | --- | --- |
| Homepage, before | 79 | 5.3 s | 77 to 106 ms | 0.000 | 99 |
| Homepage, after | 91 (range 84 to 91) | 3.4 s | 127 ms | 0.000 | 100 |

The LCP target of 2.5 s was **not** reached. A static text page (`/privacy`) measures 2.7 s in the same lab profile, and the homepage with JavaScript blocked measures 2.1 s, so the remaining time is the shared React, Next.js and framer-motion JavaScript every page loads, not homepage content. Getting below 2.5 s would need a site-wide change (for example replacing framer-motion with a lighter animation approach), which was out of scope.

Also changed: the homepage no longer loads GSAP (it was used only as an animation-frame ticker for Lenis), saving about 70 KB of script on that page. Other pages keep the original behaviour.

## Accepted limitation (owner decision, 2026-12-19)

The homepage conversion upgrade is accepted technically with these mobile limitations open. **No site-wide animation refactor will be undertaken.**

- Homepage mobile LCP about 3.4 s (target 2.5 s not met). Lighthouse mobile median 91, with runs from 84 to 91.
- `/work` mobile: Lighthouse 85, LCP 4.3 s, accessibility 96.
- Revisit only with targeted, page-level changes, and measure with real-visitor data before spending more on lab scores.

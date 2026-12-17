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

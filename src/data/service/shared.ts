/* Wording shared by the dedicated service pages: how engagements and ownership are described. No prices or dates. */
export const modelsFor = (a: string, b: string, c: string) => [
  { name: 'Fixed-scope build', fits: a, how: 'Scope, deliverables and figure are agreed in writing first. Changes are written down and agreed before they are made.', you: 'What is in the first release.' },
  { name: 'Staged delivery', fits: b, how: 'Work is split into stages, each agreed after the last has been demonstrated, so you can change direction or stop between them.', you: 'Whether to continue after each stage.' },
  { name: 'Ongoing engineering', fits: c, how: 'A recurring arrangement for improvements, monitoring and support, with scope agreed each period.', you: 'What the team works on next.' },
]
export const ENGAGEMENT_INTRO = 'Cost follows scope. Every figure is given in writing after discovery and before work starts, so there is no moving estimate.'
export const ownershipFor = (extra: { k: string; v: string }) => [
  { k: 'The code', v: 'You receive the repository with its history, tests and documentation. The assignment of rights is set out in the written agreement.' },
  extra,
  { k: 'The accounts', v: 'Hosting, database, provider and developer accounts are intended to be opened in your name, with access set out in the written agreement.' },
  { k: 'The licences', v: 'Open-source libraries keep their own licences and are listed. Third-party services are billed to you under their own terms. This page is a description, not a contract.' },
]

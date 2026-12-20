/*
  One ID per enquiry, reused when the same content is sent again after an error,
  so the server can tell a retry from a new enquiry. Editing the enquiry gives a
  new ID. Held in memory only.
*/
export type Submission = { key: string; id: string } | null

export function submissionFor(previous: Submission, payload: unknown): Submission {
  const key = JSON.stringify(payload)
  if (previous?.key === key) return previous
  /* randomUUID is missing on insecure origins; the server then dedupes by content. */
  return { key, id: globalThis.crypto?.randomUUID?.() ?? '' }
}

export const leadReference = (leadId: string) => leadId.slice(0, 8).toUpperCase()

/*
  Plain wa.me links: no third-party widget or script.
  Returns null for a missing or malformed number, so nothing renders.
*/
export function buildWhatsAppUrl(number: string, message: string): string | null {
  const compact = number.replace(/[\s().-]/g, '').replace(/^\+/, '')
  /* International numbers: country code first (never 0), 8 to 15 digits. */
  if (!/^[1-9]\d{7,14}$/.test(compact)) return null
  return `https://wa.me/${compact}?text=${encodeURIComponent(message)}`
}

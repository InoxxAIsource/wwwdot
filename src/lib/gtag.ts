declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

/* Safe to call before or without the Google tag: commands queue in dataLayer.
   gtag.js only understands the `arguments` object, not a plain array. */
export function gtag(...args: unknown[]) {
  window.dataLayer = window.dataLayer || []
  window.gtag =
    window.gtag ||
    function () {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments)
    }
  window.gtag(...args)
}

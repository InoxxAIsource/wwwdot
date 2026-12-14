# Consent and analytics behaviour

Google Consent Mode v2, **advanced** implementation. Code: `src/lib/consent.ts`.
Only the existing GA4 property is used. No Google Tag Manager, Google Ads tag or
other tag is added.

## Defaults

| Visitor location (as determined by Google) | `analytics_storage`, `ad_storage`, `ad_user_data`, `ad_personalization` |
|---|---|
| EU 27, IS, LI, NO, GB, CH | denied |
| Everywhere else | granted |

`ads_data_redaction` is switched on. The Google tag decides the visitor's region.

## Order at page load

1. Regional and global defaults
2. Saved choice, if less than 12 months old
3. GA4 `config`
4. Google tag loaded, **only** on `www.wwwdot.dev` and `wwwdot.dev`

On Preview and local builds the commands queue in `window.dataLayer` and nothing
is sent to Google.

## Sent before a choice

| Region | Behaviour |
|---|---|
| Denied by default | The tag loads (a request to Google, which receives the network address and browser details). It sets no analytics cookies and sends cookieless pings. |
| Granted by default | Normal GA4 measurement, including `_ga` cookies, before any click on the banner. |

## After Accept

- All four signals are updated to `granted`.
- GA4 may set `_ga` and `_ga_<container>` and measures normally.

## After Reject

- All four signals are updated to `denied`.
- Cookies whose names begin `_ga`, `_gid`, `_gat` or `_gcl_` are expired for the
  current host and its parent domains, on path `/`.
- The tag stays loaded and keeps sending cookieless pings.

Not removed: cookies on Google's own domains, cookies set on another path, data
already collected, and any other cookie or browser storage. Cookies left from
before this change stay in an undecided visitor's browser until they reject or
the cookies expire.

## Cookieless signals while denied

Pings can still contain: page address (including query parameters), referrer,
browser and device details, timestamp, consent state, a random per-page value,
and events. For `generate_lead` and `qualified_lead` that includes the random
lead ID, which also appears in the enquiry email, so it is pseudonymous rather
than anonymous. Google may use these pings for modelled measurement.

If nothing at all may be sent before consent, switch to basic consent mode (do
not load the tag until Accept).

## Events

| Event | Fires | Parameters | Where |
|---|---|---|---|
| `generate_lead` | API returns a lead ID | `lead_id`, `transaction_id`, `form_name` | Homepage and `/ai-automation` forms |
| `qualified_lead` | `/ai-automation` enquiry with a budget range of $3,000 or more (preliminary, budget-based signal, not proof of a qualified sale) | `lead_id`, `transaction_id`, `form_name`, `budget_band` | `/ai-automation` form |
| `whatsapp_click` | WhatsApp button click | `placement` (`hero`, `cta`, `form`, `floating`) | Buttons hidden until a number is set |

Each lead event fires once per lead ID. Marking key events in GA4 and importing
them into Google Ads are account changes and have not been made.

## Apollo website tracker

Apollo's tracker (`assets.apollo.io`, app ID in `src/lib/apollo.ts`) is separate from Google Consent Mode and is stricter:

- It loads **only after Accept**, and only on `www.wwwdot.dev` and `wwwdot.dev`. Not before a choice, not after Reject, and never on Preview or local builds.
- This applies everywhere, including regions where Google signals default to granted.
- Pressing Reject later stops it loading on the next page view; a copy already running in the current page is not unloaded.
- Apollo sets its own cookies and may identify visiting companies. Name it in the privacy notice before it goes live.

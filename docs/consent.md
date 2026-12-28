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
| `qualified_lead` | Enquiry with a budget range of $3,000 or more (preliminary, budget-based signal, not proof of a qualified sale). The homepage form sends it too, since its budget field is optional and defaults to "Not sure yet", which does not qualify | `lead_id`, `transaction_id`, `form_name`, `budget_band` | Homepage, `/ai-automation` and service-page forms |
| `whatsapp_click` | WhatsApp button click (not an enquiry) | `placement` (`hero`, `cta`, `form`, `floating`), `service` (`home` or a service key), `click_page_path` | Homepage and the 15 service pages |

Each lead event fires once per lead ID. Marking key events in GA4 and importing
them into Google Ads are account changes and have not been made.

## Apollo website tracker

Apollo's tracker (`assets.apollo.io`, app ID in `src/lib/apollo.ts`) is separate from Google Consent Mode and is stricter.

### When it loads

Only when all of these hold: the host is `www.wwwdot.dev` or `wwwdot.dev`; the saved choice is Accept; that choice was made against banner wording that names Apollo (version 2); and the browser does not send Global Privacy Control. This applies in every region. An Accept saved before version 2 keeps Google as it was and shows the banner again.

### What the script does (read from the script, 2026-12; not all documented by Apollo)

- Sends page views (full URL with query and fragment, external referrer, campaign parameters, a random ID) to `aplo-evnt.com`.
- Writes localStorage: `apolloAnonId` (no expiry), `<appId>_eventQueue`, `<appId>_canTrack`, `liveIntentData`. No cookies of its own.
- Loads LiveIntent (`d-code.liadm.com`) and attaches hashed email identifiers when LiveIntent returns them. LiveIntent may set cookies.
- Listens for body clicks and sends a page view when the address changed. No unload handler, history patch or timer.
- Has **no** stop, opt-out or consent method. Apollo's Knowledge Base could not be read (HTTP 403), so this rests on the script, the privacy policy and the API docs.

### Withdrawal

On Reject (in this tab or another, or on returning to a cached page) the site removes the four entries above and LiveIntent-prefixed storage and cookies it can reach, then reloads the page without the script. The reload happens only if the tracker had started. The banner warns that typed form text is lost.

Limits: data already sent stays with Apollo and LiveIntent; cookies on LiveIntent's domain cannot be removed from this site; the LiveIntent name list is a best effort; a request already in flight may complete.

### Before it goes live

Legal review of the privacy text, Apollo's role and retention, and a decision on the LiveIntent matching.

## Apollo is disabled (2026-12-19)

`APOLLO_ENABLED` in `src/lib/consent.ts` is `false`. The script is never loaded, on any host, whatever the saved choice. The banner and privacy page name only Google Analytics, and choices are stored as version 1. The section below describes the behaviour if the switch is turned on again; visitors who accepted version 1 would be asked again. Turning it on needs the owner's approval and legal review.

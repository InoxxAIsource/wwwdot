import type { Metadata } from 'next'
import { APOLLO_ENABLED } from '@/lib/consent'
import type { ReactNode } from 'react'
import { Nav } from '@/components/Nav'
import { SiteJsonLd } from '@/components/SiteJsonLd'
import { Footer } from '@/components/Footer'
import { CookieSettingsButton } from '@/components/CookieSettingsButton'
import { businessContact } from '@/data/site'

/*
  DRAFT. Several facts are still pending and are marked on the page; none may be
  filled in without confirmation. While pending, the page is not indexed and is
  left out of the sitemap. When finalised: resolve every <Pending>, remove the
  draft notice and the `robots` entry, and add /privacy to `routes` in
  data/site.ts.
*/
export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How wwwdot.dev handles personal data, cookies and enquiries.',
  alternates: { canonical: '/privacy' },
  robots: { index: false, follow: true },
}

function Pending({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-lg border border-dashed border-accent/60 bg-accent-soft px-2 py-0.5 text-sm text-ink">
      Pending: {children}
    </span>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-line py-10">
      <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
      <div className="mt-4 grid gap-4 leading-relaxed text-muted [&_a]:text-ink [&_a]:underline [&_a]:underline-offset-2 [&_li]:ml-5 [&_li]:list-disc [&_strong]:text-ink [&_ul]:grid [&_ul]:gap-2">
        {children}
      </div>
    </section>
  )
}

const mail = (
  <a href={`mailto:${businessContact.email}`}>{businessContact.email}</a>
)

export default function PrivacyPage() {
  return (
    <>
      <SiteJsonLd />
      <div id="top-sentinel" className="absolute top-0 h-24 w-px" aria-hidden="true" />
      <Nav base="/" />

      <main className="mx-auto max-w-[820px] px-6 pb-24 pt-36 md:px-12 md:pt-44">
        <p className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.32em] text-accent">
          <span aria-hidden="true" className="h-px w-9 bg-accent" />
          Legal
        </p>
        <h1 className="mt-6 text-[clamp(2.4rem,5.6vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
          Privacy policy
        </h1>

        <div className="mt-8 rounded-2xl border border-accent/40 bg-surface p-6 text-sm leading-relaxed text-muted">
          <strong className="text-ink">Draft for factual and legal review.</strong> This policy is
          incomplete and has not been legally approved. Items marked “Pending” are still to be
          confirmed.
        </div>

        <p className="mt-8 mb-12">
          Effective date: <Pending>the production release date, set when this policy goes live</Pending>
        </p>

        <Section title="Who is responsible">
          <p>
            This website, wwwdot.dev, is presented under the wwwdot.dev name and operates from
            India. Privacy questions go to {mail}.
          </p>
          <ul>
            <li>
              Legal entity or data controller name: <Pending>legal name</Pending>
            </li>
            <li>
              Registered or business postal address: <Pending>postal address</Pending>
            </li>
            <li>
              Registration details, if any: <Pending>registration details</Pending>
            </li>
            <li>
              Governing law: <Pending>governing law</Pending>
            </li>
            <li>
              EU representative requirement: <Pending>to be determined</Pending>
            </li>
            <li>
              UK representative requirement: <Pending>to be determined</Pending>
            </li>
          </ul>
        </Section>

        <Section title="What we collect">
          <p>
            <strong>Homepage enquiry form.</strong> Your email address and a description of what you
            need are required. Your name, company, project type, budget range and timeline are
            optional.
          </p>
          <p>
            <strong>Forms on service pages.</strong> Your name, work email address, company, budget
            range and a description of your project are required.
          </p>
          <p>
            <strong>Sent with an enquiry from either form:</strong>
          </p>
          <ul>
            <li>the page of this site you submitted from;</li>
            <li>
              the referring website, if you arrived from another site: its address and path, without
              any query parameters;
            </li>
            <li>
              campaign values in the page address at the moment you send, if present:{' '}
              <code>utm_source</code>, <code>utm_medium</code>, <code>utm_campaign</code>,{' '}
              <code>utm_term</code>, <code>utm_content</code>, <code>gclid</code>, <code>gbraid</code>{' '}
              and <code>wbraid</code>. These are not saved in cookies or browser storage.
            </li>
          </ul>
          <p>
            <strong>Created by us for each enquiry:</strong> a reference number, the time received, a
            one-way fingerprint of your email, form and message used to spot a repeated submission,
            and the status of the related emails.
          </p>
          <p>
            <strong>To limit abuse:</strong> one-way hashes are held in server memory, of your network
            address for about 10 minutes and of your email address for up to a day. Recent enquiries
            are also counted to limit automated emails. The forms include a hidden field to catch
            automated spam.
          </p>
          <p>
            <strong>When you browse:</strong> our hosting provider processes technical request data
            such as network address, browser details and the pages requested. Analytics data is
            described below.
          </p>
          <p>
            <strong>If you contact us by email or WhatsApp:</strong> we receive what you send, along
            with your address or number. WhatsApp handles messages under its own terms.
          </p>
          <p>Please do not send passwords, payment details or other sensitive information.</p>
        </Section>

        <Section title="What happens to an enquiry">
          <ul>
            <li>It is saved in our database.</li>
            <li>
              A notification with the details you sent is emailed to our inbox. If sending fails, it
              is tried again automatically.
            </li>
            <li>
              We aim to send one automatic acknowledgement to the address you gave, with a reference
              number, the service and next steps. It does not repeat your message, and it does not add
              you to a mailing list. It may not be sent where sending limits apply or delivery fails.
            </li>
          </ul>
        </Section>

        <Section title="Why we use it">
          <ul>
            <li>To respond to your enquiry and hold project discussions with you.</li>
            <li>To protect the forms against spam and abuse.</li>
            <li>To run and secure the website.</li>
            <li>
              To understand which pages and campaigns lead to visits and enquiries, using the values
              described above and, for analytics, in line with your cookie choice.
            </li>
          </ul>
          <p>
            Legal basis for each purpose: <Pending>legal review</Pending>
          </p>
        </Section>

        <Section title="Cookies and analytics">
          <p>
            We use Google Analytics 4 with Google Consent Mode. Visitors in the European Union,
            Iceland, Liechtenstein, Norway, the United Kingdom and Switzerland start with consent
            denied. Elsewhere it starts as granted, so analytics cookies can be set before you
            choose.
          </p>
          <ul>
            <li>
              <strong>Accept:</strong> Google Analytics may set cookies such as <code>_ga</code> and{' '}
              <code>_ga_*</code>, which can last up to two years, to recognise repeat visits. Google’s
              advertising consent signals are also set to granted, although this site does not
              currently load a Google Ads tag.
            </li>
            <li>
              <strong>Reject:</strong> consent is set to denied and we remove Google cookies
              beginning <code>_ga</code>, <code>_gid</code>, <code>_gat</code> and{' '}
              <code>_gcl_</code> that this site can access.
            </li>
            <li>
              <strong>Cookieless signals:</strong> while consent is denied, including before you
              choose where it starts as denied, the Google tag still sends limited signals without
              cookies. These can include the page address, browser details, the time, your consent
              state and enquiry events with their random reference number.
            </li>
          </ul>
          <p>
            {APOLLO_ENABLED && 'Accept also allows the Apollo tracker described below. '}Your choice is saved in your
            browser’s local storage for 12 months. When an enquiry is sent, analytics receives an event
            with its random reference number, the form used and the budget range. We do not send your
            name, email address, company or message to analytics.
          </p>
          <p className="[&_button]:text-accent [&_button]:underline [&_button]:underline-offset-2">
            Change or withdraw your choice: <CookieSettingsButton />
          </p>
        </Section>

        {APOLLO_ENABLED && (
          <Section title="Visitor identification (Apollo)">
            <p>
              <Pending>legal review of this whole section</Pending>
            </p>
            <p>
              If you press <strong>Accept</strong>, the site loads a website tracker from{' '}
              <strong>Apollo</strong> (Apollo.io), a business-contact and sales service. Its purpose is
              to tell us which companies visit and which pages they view. It does not load before you
              choose, after you reject, or if your browser sends Global Privacy Control.
            </p>
            <ul>
              <li>
                <strong>What it sends to Apollo:</strong> a random visitor identifier, the address of
                each page viewed including any parameters in it, the referring site, campaign
                parameters, and your network address and browser details, which any request carries.
              </li>
              <li>
                <strong>Identification:</strong> Apollo says it uses network addresses and device
                identifiers to infer information such as your company, industry and location.
              </li>
              <li>
                <strong>LiveIntent:</strong> Apollo&rsquo;s script also loads code from LiveIntent
                (<code>liadm.com</code>), which can return scrambled (hashed) forms of an email address
                already associated with your browser. These are sent to Apollo with page views and may
                let a visit be linked to a person. LiveIntent may set its own cookies.
              </li>
              <li>
                <strong>Stored in your browser:</strong> local storage entries named{' '}
                <code>apolloAnonId</code> and <code>liveIntentData</code>, and entries ending{' '}
                <code>_eventQueue</code> and <code>_canTrack</code>. The visitor identifier has no
                expiry date.
              </li>
            </ul>
            <p>
              In our review of its code, the tracker does not read what you type into our forms.
            </p>
            <p>
              <strong>Withdrawing consent:</strong> choose Reject under cookie settings. Apollo&rsquo;s
              script has no off switch, so we delete the entries it stored for this site and reload the
              page without it. This cannot recall data already sent, and cannot remove cookies held on
              LiveIntent&rsquo;s own domain. To ask the companies themselves, use{' '}
              <a href="https://www.apollo.io/company/privacy-center" rel="noopener noreferrer" target="_blank">Apollo&rsquo;s Privacy Center</a>{' '}
              and{' '}
              <a href="https://privacy.liveintent.com/" rel="noopener noreferrer" target="_blank">LiveIntent&rsquo;s privacy request page</a>.
            </p>
            <p>
              Apollo&rsquo;s role (processor or independent controller):{' '}
              <Pending>confirm with Apollo and legal review</Pending>
            </p>
            <p>
              Apollo and LiveIntent retention periods: <Pending>not published for the tracker</Pending>
            </p>
          </Section>
        )}

        <Section title="Who processes data for us">
          <ul>
            <li>
              <strong>Vercel</strong>: website hosting, the server code that handles enquiries, and
              server logs.
            </li>
            <li>
              <strong>Supabase</strong>: the database that stores enquiries, hosted in the United
              States.
            </li>
            <li>
              <strong>Resend</strong>: delivery of the notification and acknowledgement emails.
            </li>
            <li>
              <strong>Google</strong>: Google Analytics, and the email service for our inbox.
            </li>
            {APOLLO_ENABLED && (
              <li>
                <strong>Apollo</strong>, with <strong>LiveIntent</strong> through Apollo&rsquo;s script:
                visitor identification, only if you accept.
              </li>
            )}
            <li>
              <strong>Fontshare</strong>: a typeface loaded from its servers, which receive your
              network address.
            </li>
            <li>
              <strong>WhatsApp</strong>: only if you choose to message us there.
            </li>
          </ul>
          <p>
            The AI agent demonstrations under <code>/aiagent</code> are a separate application. Its
            data handling: <Pending>review of that application</Pending>
          </p>
          <p>
            Some of these providers process data outside India and outside your own country.
            International transfer safeguards: <Pending>legal review</Pending>
          </p>
        </Section>

        <Section title="How long we keep it">
          <p>
            Enquiry records and the related emails in our inbox:{' '}
            <strong>24 months from the last meaningful contact</strong> about the enquiry, meaning the
            last message or conversation between you and us. An automatic acknowledgement does not
            count. <Pending>approval of this proposed period</Pending>
          </p>
          <p>
            Deletion is not automated yet. We review enquiries manually once a month and delete those
            past the period. You can ask us to delete yours sooner. Copies in our providers’ logs and
            backups follow their own retention periods.
          </p>
          <p>
            Analytics data retention: <Pending>confirm the Google Analytics setting</Pending>
          </p>
        </Section>

        <Section title="Your rights">
          <p>
            Depending on where you live, you may be able to ask for access to your data, have it
            corrected or deleted, restrict or object to its use, receive a copy, or withdraw
            consent. Email {mail}. You may also complain to your local data protection authority.
          </p>
        </Section>

        <Section title="Changes">
          <p>Updates to this policy will be posted on this page with a new effective date.</p>
        </Section>
      </main>

      <Footer />
    </>
  )
}

import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Script from 'next/script'
import './globals.css'
import { SITE_URL, org } from '@/data/site'
import { SmoothScroll } from '@/components/SmoothScroll'
import { ConsentBanner } from '@/components/ConsentBanner'
import { ApolloTracker } from '@/components/ApolloTracker'
import { analyticsBootstrap } from '@/lib/consent'

/*
  General Sans is served by Fontshare under its Free Font License, which allows
  loading it from their service and forbids redistributing the files (for
  example in this public repository). The stylesheet is added by a tiny inline
  script instead of a <link rel="stylesheet">, because a stylesheet in <head>
  blocks the first paint until the third-party request finishes. The fallback
  faces in globals.css match General Sans's metrics, so the swap does not move
  the layout. Without JavaScript the <noscript> link loads it the usual way.
*/
const FONT_CSS =
  'https://api.fontshare.com/v2/css?f[]=general-sans@400,500,600,700&display=swap'
const fontLoader = `(function(){var u=${JSON.stringify(FONT_CSS)},d=false;function go(){if(d)return;d=true;var l=document.createElement('link');l.rel='stylesheet';l.href=u;document.head.appendChild(l)}try{new PerformanceObserver(function(list,o){list.getEntries().forEach(function(e){if(e.name==='first-contentful-paint'){o.disconnect();go()}})}).observe({type:'paint',buffered:true})}catch(e){}addEventListener('load',go);setTimeout(go,3000)})();`

const title = `${org.name} | ${org.kind}`

/* Google Analytics 4. Marketing site only — /aiagent is a separate application
   and is not measured here. */
const GA_MEASUREMENT_ID = 'G-TY1N2TKFP1'

/*
  Next's Metadata API replaces the static tags the Vite build injected into
  index.html. metadataBase makes every relative OG/canonical URL absolute.
*/
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: `%s | ${org.name}`,
  },
  description: org.metaDescription,
  authors: [{ name: org.name, url: SITE_URL }],
  creator: org.name,
  publisher: org.name,
  alternates: { canonical: '/' },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    siteName: org.name,
    title,
    description: org.metaDescription,
    url: '/',
    locale: 'en_US',
    images: [
      {
        url: org.ogImage,
        width: 1200,
        height: 630,
        alt: `${org.name} — ${org.kind}. ${org.slogan}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description: org.metaDescription,
    images: [org.ogImage],
  },
  icons: { icon: '/logo.png', apple: '/logo.png' },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="" />
        <script dangerouslySetInnerHTML={{ __html: fontLoader }} />
        <noscript>
          <link href={FONT_CSS} rel="stylesheet" />
        </noscript>
      </head>
      <body>
        {/* next/script rather than the raw tags Google supplies: the App Router
            streams the document, so a bare <script> in the markup has no
            ordering guarantee against hydration. afterInteractive loads the
            tag once the page is usable, so measurement never competes with
            first paint on pages carrying video.

            One script, so the order is guaranteed: consent defaults, any saved
            choice, GA4 config, then the Google tag itself (production hosts
            only). See src/lib/consent.ts. */}
        <Script id="ga4-init" strategy="afterInteractive">
          {analyticsBootstrap(GA_MEASUREMENT_ID)}
        </Script>
        <SmoothScroll />
        {children}
        <ConsentBanner />
        <ApolloTracker />
      </body>
    </html>
  )
}

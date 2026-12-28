'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { MessageCircle } from 'lucide-react'
import { businessContact } from '@/data/site'
import { buildWhatsAppUrl, serviceFromPath, whatsAppMessage } from '@/lib/whatsapp'
import { trackWhatsAppClick } from '@/lib/tracking'

/*
  Appears once the hero has scrolled away, and steps aside while the enquiry
  form is on screen (it has its own WhatsApp button) or the consent banner is
  open. Renders nothing without a configured WhatsApp number.
*/
export function FloatingWhatsApp() {
  const path = usePathname()
  const service = serviceFromPath(path)
  const href = buildWhatsAppUrl(
    businessContact.whatsappNumber,
    whatsAppMessage(service, businessContact.whatsappMessage),
  )
  const [heroVisible, setHeroVisible] = useState(true)
  const [formVisible, setFormVisible] = useState(false)

  useEffect(() => {
    if (!href) return
    const watch = (selector: string, set: (v: boolean) => void) => {
      const el = document.querySelector(selector)
      if (!el) return () => {}
      const io = new IntersectionObserver(([entry]) => set(entry.isIntersecting))
      io.observe(el)
      return () => io.disconnect()
    }
    const stopHero = watch('#hero', setHeroVisible)
    /* Service pages call their form section #enquire; the homepage, #contact. */
    const stopForm = watch('#enquire, #contact', setFormVisible)
    return () => {
      stopHero()
      stopForm()
    }
  }, [href])

  if (!href || heroVisible || formVisible) return null

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      data-cursor="hover"
      onClick={() => trackWhatsAppClick('floating', service, path)}
      className="wa-float fixed bottom-4 right-4 z-40 inline-flex min-h-11 min-w-11 items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink rounded-full bg-accent px-4 py-3 text-sm font-semibold text-bg shadow-[0_12px_32px_-8px_hsl(28_100%_55%/0.5)] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 md:bottom-6 md:right-6"
    >
      <MessageCircle size={18} strokeWidth={2} aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  )
}

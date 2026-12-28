'use client'

import { usePathname } from 'next/navigation'
import { businessContact } from '@/data/site'
import { buildWhatsAppUrl, serviceFromPath, whatsAppMessage } from '@/lib/whatsapp'
import { trackWhatsAppClick, type WhatsAppPlacement } from '@/lib/tracking'

/*
  Secondary pill button in the site's style. Renders nothing until
  businessContact.whatsappNumber holds a valid number.
*/
export function WhatsAppButton({
  placement,
  label = 'Chat on WhatsApp',
  className = '',
}: {
  placement: WhatsAppPlacement
  label?: string
  className?: string
}) {
  const path = usePathname()
  const service = serviceFromPath(path)
  const href = buildWhatsAppUrl(
    businessContact.whatsappNumber,
    whatsAppMessage(service, businessContact.whatsappMessage),
  )
  if (!href) return null

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor="hover"
      onClick={() => trackWhatsAppClick(placement, service, path)}
      className={`inline-flex items-center justify-center gap-3 rounded-full border border-line bg-raised/70 px-5 py-3.5 text-sm font-semibold text-ink md:px-7 md:py-4 md:text-[15px] backdrop-blur-sm transition-[transform,border-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-accent/50 active:translate-y-0 ${className}`}
    >
      {label}
    </a>
  )
}

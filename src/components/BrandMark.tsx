import { BRAND_ASSETS } from '@/data/brandAssets'

/*
  An official brand logo from the shared registry, served from our own origin
  (/brands). Decorative: the provider's name is always set as text beside it, so
  the image carries an empty alt. Returns nothing for a brand without an asset.
*/
const OPTICAL: Record<string, number> = { openai: 1.5, perplexity: 1.45, togetherai: 1.1 }

export function BrandMark({ brand, height = 24, className = '' }: { brand?: string; height?: number; className?: string }) {
  const a = brand ? BRAND_ASSETS[brand] : undefined
  if (!a) return null
  /* Optical balance: padded wordmarks are scaled so all logos carry similar weight */
  height = Math.round(height * (OPTICAL[a.key] ?? 1))
  const w = Math.round((height * a.width) / a.height)
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/brands/${a.file}`}
      alt=""
      width={w}
      height={height}
      loading="lazy"
      decoding="async"
      className={`block max-w-full object-contain object-left ${className}`}
      style={{ height, width: 'auto' }}
    />
  )
}

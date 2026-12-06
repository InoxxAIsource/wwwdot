import { BRAND_ASSETS } from '@/data/brandAssets'

/*
  An official graphical brand symbol from the shared registry, served from our
  own origin (/brands). Decorative: the name is always set as text beside it, so
  the image carries an empty alt. The symbol is fitted inside a fixed square so
  every tile lines up whatever the symbol's proportions. Returns nothing for a
  brand without an approved asset, so the tile falls back to typography only.
*/
export function BrandMark({ brand, size = 36, className = 'h-7 w-7 sm:h-9 sm:w-9' }: { brand?: string; size?: number; className?: string }) {
  const a = brand ? BRAND_ASSETS[brand] : undefined
  if (!a) return null
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/brands/${a.file}`}
      alt=""
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      className={`block shrink-0 object-contain ${className}`}
    />
  )
}

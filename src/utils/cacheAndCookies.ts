import { DRAGON_COMPANY, PRODUCT_FAMILIES, SERVICE_LAYERS } from '../data/dragonData'

export function setCookie(name: string, value: string, days = 365) {
  const maxAge = days * 24 * 60 * 60
  document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}; max-age=${maxAge}; path=/; SameSite=Lax`
}

export function getCookie(name: string): string | null {
  const prefix = `${encodeURIComponent(name)}=`
  const parts = document.cookie.split('; ')
  for (const part of parts) {
    if (part.startsWith(prefix)) {
      return decodeURIComponent(part.slice(prefix.length))
    }
  }
  return null
}

const preloadedSet = new Set<string>()

/**
 * Preloads all 4K enterprise images into browser HTTP & memory cache during idle time
 * for instant tab swaps and silky-smooth desktop & mobile scrolling.
 */
export function preloadEnterpriseImages() {
  const urls = [
    DRAGON_COMPANY.heroImage,
    DRAGON_COMPANY.campusImage,
    ...SERVICE_LAYERS.map((s) => s.image),
    ...PRODUCT_FAMILIES.map((p) => p.image),
  ]

  const run = () => {
    urls.forEach((url) => {
      if (preloadedSet.has(url)) return
      preloadedSet.add(url)
      const img = new Image()
      img.decoding = 'async'
      img.src = url
    })
  }

  if ('requestIdleCallback' in window) {
    ;(window as Window & { requestIdleCallback: (cb: () => void) => void }).requestIdleCallback(run)
  } else {
    setTimeout(run, 300)
  }
}

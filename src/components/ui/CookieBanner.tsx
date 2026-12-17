import { useEffect, useState } from 'react'
import { getCookie, setCookie } from '../../utils/cacheAndCookies'

export function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!getCookie('dts_cookie_consent')) {
      const t = setTimeout(() => setVisible(true), 1200)
      return () => clearTimeout(t)
    }
  }, [])

  if (!visible) return null

  const accept = () => {
    setCookie('dts_cookie_consent', 'accepted', 365)
    setVisible(false)
  }

  return (
    <div className="fixed bottom-5 left-5 z-40 max-w-sm liquid-glass-dark text-white rounded-2xl p-4 shadow-2xl border border-white/15">
      <p className="text-xs text-slate-300 leading-relaxed mb-3">
        We use performance cookies and local asset caching to deliver instant transitions across
        desktop and mobile.
      </p>
      <div className="flex items-center gap-2">
        <button
          onClick={accept}
          className="btn-crimson px-3.5 py-1.5 rounded-lg text-[11px] font-mono-tech uppercase tracking-wider cursor-pointer"
        >
          Accept
        </button>
        <button
          onClick={() => setVisible(false)}
          className="px-3 py-1.5 rounded-lg text-[11px] font-mono-tech uppercase tracking-wider text-slate-400 hover:text-white cursor-pointer"
        >
          Dismiss
        </button>
      </div>
    </div>
  )
}

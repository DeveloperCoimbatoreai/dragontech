import { Link } from 'react-router-dom'
import { Facebook, Instagram, MessageCircle, Youtube } from 'lucide-react'
import { DRAGON_COMPANY, METRO_HUBS, PRODUCT_FAMILIES } from '../../data/dragonData'

interface FooterProps {
  onOpenQuote: (preset?: string) => void
}

export function Footer({ onOpenQuote }: FooterProps) {
  return (
    <footer className="relative z-10 bg-[#0E1116] text-white pt-20 pb-10 border-t border-white/10">
      <div className="site-container">
        {/* 4 Clean Navigation Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-16 border-b border-white/10">
          {/* Column 1: Brand & Socials — Larger Logo, No White Box */}
          <div className="space-y-5">
            <Link to="/" className="inline-block">
              <img
                src="/dragon-logo.png"
                alt="Dragon TechSolutions"
                className="h-24 sm:h-28 w-auto object-contain brightness-0 invert"
              />
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed font-light">
              ISO 27001:2002-certified Enterprise IT Infrastructure, Cloud &amp; Security provider
              engineering resilient operations across India.
            </p>
            <div className="flex items-center gap-2.5">
              {[
                { label: 'WhatsApp', icon: MessageCircle, href: DRAGON_COMPANY.socials.whatsapp },
                { label: 'YouTube', icon: Youtube, href: DRAGON_COMPANY.socials.youtube },
                { label: 'Instagram', icon: Instagram, href: DRAGON_COMPANY.socials.instagram },
                { label: 'Facebook', icon: Facebook, href: DRAGON_COMPANY.socials.facebook },
              ].map((s) => {
                const Icon = s.icon
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="w-9 h-9 rounded-lg bg-white/[0.05] border border-white/10 flex items-center justify-center text-slate-400 hover:text-[#E11D48] hover:border-[#E11D48]/50 transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h4 className="font-mono-tech text-xs uppercase tracking-[0.18em] text-slate-400 mb-5">
              Navigation
            </h4>
            <ul className="space-y-3 text-sm text-slate-300">
              {[
                { label: 'Home', to: '/' },
                { label: 'About', to: '/about' },
                { label: 'Services', to: '/services' },
                { label: 'Products', to: '/products' },
                { label: 'Contact', to: '/contact' },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="hover:text-[#E11D48] transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Products */}
          <div>
            <h4 className="font-mono-tech text-xs uppercase tracking-[0.18em] text-slate-400 mb-5">
              Product Studio
            </h4>
            <ul className="space-y-3 text-sm text-slate-300">
              {PRODUCT_FAMILIES.map((p) => (
                <li key={p.id}>
                  <button
                    onClick={() => onOpenQuote(p.title)}
                    className="hover:text-[#E11D48] transition-colors cursor-pointer text-left"
                  >
                    {p.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Metro Hubs */}
          <div>
            <h4 className="font-mono-tech text-xs uppercase tracking-[0.18em] text-slate-400 mb-5">
              Metro Hubs
            </h4>
            <div className="space-y-4 text-xs">
              {METRO_HUBS.map((h) => (
                <div key={h.id}>
                  <div className="font-semibold text-white">
                    {h.city}{' '}
                    <span className="text-[#E11D48] font-mono-tech text-[10px]">• {h.role}</span>
                  </div>
                  <div className="text-slate-400 mt-0.5">{h.phone}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Full Unclipped Responsive SVG Wordmark — Guaranteed 100% Fit on Every Viewport */}
        <div className="py-8 w-full select-none">
          <svg
            viewBox="0 0 1200 105"
            className="w-full h-auto"
            aria-label="DRAGON TECHSOLUTIONS"
          >
            <text
              x="600"
              y="84"
              textAnchor="middle"
              textLength="1180"
              lengthAdjust="spacingAndGlyphs"
              fill="rgba(255,255,255,0.12)"
              fontFamily="Syne, Space Grotesk, sans-serif"
              fontWeight="800"
              fontSize="86"
            >
              DRAGON TECHSOLUTIONS
            </text>
          </svg>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>{DRAGON_COMPANY.copyright} All rights reserved.</div>
          <div className="font-mono-tech text-[11px] uppercase tracking-widest">
            ISO 27001:2002 • CHENNAI • HYDERABAD • BANGALORE
          </div>
        </div>
      </div>
    </footer>
  )
}

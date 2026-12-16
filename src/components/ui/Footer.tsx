import { Link } from 'react-router-dom'
import { Facebook, Instagram, MessageCircle, Youtube } from 'lucide-react'
import { COMPANY_INFO, ENTERPRISE_PRODUCTS, OFFICE_HUBS } from '../../data/companyData'

interface FooterProps {
  onOpenQuote: (preset?: string) => void
}

export function Footer({ onOpenQuote }: FooterProps) {
  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-[#040609]/95 backdrop-blur-xl pt-20 pb-12">
      <div className="site-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-16 border-b border-white/[0.08]">
          {/* Column 1: Brand & Socials */}
          <div className="space-y-5">
            <Link
              to="/"
              className="inline-flex items-center px-3 py-1.5 rounded-xl bg-white/95 border border-white/20 shadow-sm overflow-hidden"
            >
              <img
                src="/dragon-logo.png"
                alt="Dragon TechSolutions"
                className="h-10 w-auto object-contain scale-125"
              />
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed font-light">
              ISO 27001:2002-certified Enterprise IT Infrastructure, Cloud, and Cybersecurity
              partner engineering resilient operations across India for over a decade.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              {[
                { label: 'Facebook', icon: Facebook, href: COMPANY_INFO.socials.facebook },
                { label: 'Instagram', icon: Instagram, href: COMPANY_INFO.socials.instagram },
                { label: 'WhatsApp', icon: MessageCircle, href: COMPANY_INFO.socials.whatsapp },
                { label: 'YouTube', icon: Youtube, href: COMPANY_INFO.socials.youtube },
              ].map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-slate-400 hover:text-emerald-400 hover:border-emerald-400/40 transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-slate-300 mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3 text-sm text-slate-400">
              {[
                { label: 'Home', to: '/' },
                { label: 'About', to: '/about' },
                { label: 'Services', to: '/services' },
                { label: 'Products', to: '/products' },
                { label: 'Contact', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="hover:text-emerald-300 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Product Suite */}
          <div>
            <h4 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-slate-300 mb-5">
              Products
            </h4>
            <ul className="space-y-3 text-sm text-slate-400">
              {ENTERPRISE_PRODUCTS.map((prod) => (
                <li key={prod.id}>
                  <button
                    onClick={() => onOpenQuote(prod.title)}
                    className="hover:text-cyan-300 transition-colors cursor-pointer text-left"
                  >
                    {prod.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Regional Hubs */}
          <div>
            <h4 className="font-mono-tech text-xs uppercase tracking-[0.16em] text-slate-300 mb-5">
              Regional Hubs
            </h4>
            <div className="space-y-4">
              {OFFICE_HUBS.map((hub) => (
                <div key={hub.id} className="text-xs leading-relaxed">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="font-semibold text-white">{hub.city}</span>
                    <span className="font-mono-tech text-[9px] text-emerald-400 uppercase tracking-wider">
                      {hub.tag}
                    </span>
                  </div>
                  <div className="text-slate-400">{hub.address}</div>
                  <div className="font-mono-tech text-[11px] text-slate-500 mt-0.5">
                    {hub.phone}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>{COMPANY_INFO.copyright} All rights reserved.</div>
          <div className="font-mono-tech text-[11px] tracking-wider uppercase text-slate-500">
            ISO 27001:2002 CERTIFIED &bull; CHENNAI &bull; HYDERABAD &bull; BANGALORE
          </div>
        </div>
      </div>
    </footer>
  )
}

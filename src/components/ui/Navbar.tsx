import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

interface NavbarProps {
  isDarkSection: boolean
  onOpenQuote: () => void
}

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Products', to: '/products' },
  { label: 'Contact', to: '/contact' },
]

export function Navbar({ isDarkSection, onOpenQuote }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="fixed top-4 inset-x-0 z-40 transition-colors duration-300">
      <div className="site-container">
        <nav
          className={`rounded-2xl px-5 sm:px-7 h-20 sm:h-24 flex items-center justify-between transition-all duration-300 ${
            isDarkSection ? 'liquid-glass-dark text-white' : 'liquid-glass-light text-[#0E1116]'
          }`}
        >
          {/* Official Dragon TechSolutions Logo — Larger, No White Box */}
          <Link to="/" className="flex items-center group py-1">
            <img
              src="/dragon-logo.png"
              alt="Dragon TechSolutions"
              className={`h-16 sm:h-20 w-auto object-contain scale-125 origin-left transition-all ${
                isDarkSection ? 'brightness-0 invert' : 'mix-blend-multiply'
              }`}
            />
          </Link>

          {/* Desktop Route Links */}
          <div className="hidden md:flex items-center gap-2">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#E11D48]'
                      : isDarkSection
                        ? 'text-slate-300 hover:text-white'
                        : 'text-[#525B68] hover:text-[#0E1116]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* High-Contrast Dragon Crimson CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <button
              onClick={onOpenQuote}
              className="btn-crimson hidden sm:inline-flex items-center px-5 py-2.5 rounded-xl text-xs font-mono-tech uppercase tracking-wider cursor-pointer"
            >
              Get a Quote
            </button>

            <button
              onClick={() => setMobileOpen((o) => !o)}
              className="md:hidden p-2 rounded-lg border border-current/15"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div
            className={`md:hidden mt-2 rounded-2xl p-4 space-y-1.5 ${
              isDarkSection ? 'liquid-glass-dark text-white' : 'liquid-glass-light text-[#0E1116]'
            }`}
          >
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block px-3.5 py-2.5 rounded-lg text-sm font-medium ${
                    isActive ? 'text-[#E11D48]' : ''
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <button
              onClick={() => {
                setMobileOpen(false)
                onOpenQuote()
              }}
              className="btn-crimson w-full py-2.5 rounded-xl text-sm mt-2"
            >
              Get a Quote
            </button>
          </div>
        )}
      </div>
    </header>
  )
}

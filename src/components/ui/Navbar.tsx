import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, Moon, Sun, X } from 'lucide-react'

interface NavbarProps {
  theme: 'dark' | 'light'
  isDarkSection: boolean
  onToggleTheme: () => void
  onOpenQuote: () => void
}

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Products', to: '/products' },
  { label: 'Contact', to: '/contact' },
]

export function Navbar({ theme, isDarkSection, onToggleTheme, onOpenQuote }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const useDarkChrome = theme === 'dark' || isDarkSection

  return (
    <header className="fixed top-4 inset-x-0 z-40 transition-colors duration-300">
      <div className="site-container">
        <nav
          className={`rounded-2xl px-5 sm:px-7 h-20 sm:h-24 flex items-center justify-between transition-all duration-300 ${
            useDarkChrome
              ? 'bg-[#0B152A]/85 backdrop-blur-xl border border-slate-700/40 text-white shadow-2xl'
              : 'liquid-glass-light text-[#0E1116]'
          }`}
        >
          {/* Official Transparent Dragon TechSolutions Logo */}
          <Link to="/" className="flex items-center group py-1">
            <img
              src={useDarkChrome ? '/dragon-logo-dark.png?v=3' : '/dragon-logo.png?v=3'}
              alt="Dragon TechSolutions"
              className="h-11 sm:h-14 w-auto object-contain transition-all"
            />
          </Link>

          {/* Desktop Route Links */}
          <div className="hidden md:flex items-center gap-1.5">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-[12px] text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-[#E11D48] text-white shadow-[0_0_18px_rgba(225,29,72,0.5)]'
                      : useDarkChrome
                        ? 'text-slate-300 hover:text-white hover:bg-white/[0.05]'
                        : 'text-[#525B68] hover:text-[#0E1116] hover:bg-black/[0.04]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Theme Toggle + CTA + Mobile Menu */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={onToggleTheme}
              title={theme === 'dark' ? 'Switch to Daylight Mode' : 'Switch to Dark Mode'}
              aria-label={theme === 'dark' ? 'Switch to Daylight Mode' : 'Switch to Dark Mode'}
              className={`w-10 h-10 rounded-[12px] border flex items-center justify-center transition-colors cursor-pointer text-[#E11D48] ${
                useDarkChrome
                  ? 'bg-white/[0.06] border-[#E11D48]/35 hover:bg-[#E11D48]/15'
                  : 'bg-black/[0.04] border-[#E11D48]/30 hover:bg-[#E11D48]/10'
              }`}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              onClick={onOpenQuote}
              className="btn-crimson hidden sm:inline-flex items-center px-5 py-2.5 rounded-[12px] text-xs font-mono-tech uppercase tracking-wider cursor-pointer"
            >
              Enquiry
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

        {/* Mobile Side Menu with Black Blend Backdrop */}
        {mobileOpen && (
          <div className="md:hidden fixed inset-0 z-50 flex justify-end">
            <div
              className="absolute inset-0 bg-black/80 backdrop-blur-xl transition-opacity"
              onClick={() => setMobileOpen(false)}
            />
            <div className="relative z-10 w-72 max-w-[82vw] h-full bg-[#060d1a]/95 border-l border-white/10 p-6 flex flex-col justify-between text-white shadow-2xl">
              <div>
                <div className="flex items-center justify-between pb-5 mb-5 border-b border-white/10">
                  <img
                    src="/dragon-logo-dark.png?v=3"
                    alt="Dragon TechSolutions"
                    className="h-10 w-auto object-contain"
                  />
                  <button
                    onClick={() => setMobileOpen(false)}
                    className="p-2 rounded-[12px] border border-white/15 text-slate-300 hover:text-white"
                    aria-label="Close Menu"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-2">
                  {NAV_LINKS.map((link) => (
                    <NavLink
                      key={link.to}
                      to={link.to}
                      end={link.to === '/'}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `block px-4 py-3 rounded-[12px] text-sm font-medium transition-all ${
                          isActive
                            ? 'bg-[#E11D48] text-white shadow-[0_0_16px_rgba(225,29,72,0.45)]'
                            : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  ))}
                </div>
              </div>

              <button
                onClick={() => {
                  setMobileOpen(false)
                  onOpenQuote()
                }}
                className="btn-crimson w-full py-3 rounded-[12px] text-xs font-mono-tech uppercase tracking-wider"
              >
                Enquiry
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

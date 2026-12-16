import { useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, Moon, Sun, X } from 'lucide-react'

interface NavbarProps {
  theme: 'dark' | 'light'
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

export function Navbar({ theme, onToggleTheme, onOpenQuote }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [magPos, setMagPos] = useState({ x: 0, y: 0 })
  const btnRef = useRef<HTMLButtonElement>(null)

  const handleMagneticMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = btnRef.current?.getBoundingClientRect()
    if (!rect) return
    const x = (e.clientX - rect.left - rect.width / 2) * 0.22
    const y = (e.clientY - rect.top - rect.height / 2) * 0.22
    setMagPos({ x, y })
  }

  return (
    <header className="fixed top-4 inset-x-0 z-40">
      <div className="site-container">
        <nav className="glass-panel rounded-2xl px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Official Dragon TechSolutions Logo */}
          <Link to="/" className="flex items-center gap-3 text-left group">
            <div className="h-11 px-2.5 py-1 rounded-xl bg-white/95 border border-white/20 shadow-sm flex items-center justify-center overflow-hidden group-hover:bg-white transition-colors">
              <img
                src="/dragon-logo.png"
                alt="Dragon TechSolutions"
                className="h-9 w-auto object-contain scale-125"
              />
            </div>
          </Link>

          {/* Desktop Route Links */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `px-3.5 py-2 rounded-lg text-sm transition-all ${
                    isActive
                      ? 'text-emerald-300 bg-emerald-500/10 border border-emerald-400/30 font-medium'
                      : 'text-slate-300 hover:text-white hover:bg-white/[0.04] border border-transparent'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Daylight / Night Switch + Magnetic Get a Quote CTA + Mobile Toggle */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={onToggleTheme}
              title={theme === 'dark' ? 'Switch to Daylight Mode' : 'Switch to Night Mode'}
              aria-label={theme === 'dark' ? 'Switch to Daylight Mode' : 'Switch to Night Mode'}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/[0.05] hover:bg-emerald-500/15 border border-white/[0.1] hover:border-emerald-400/40 text-xs font-mono-tech uppercase tracking-wider text-slate-300 hover:text-emerald-300 transition-all cursor-pointer"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-4 h-4 text-amber-300" />
                  <span className="hidden lg:inline">Day</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-slate-700" />
                  <span className="hidden lg:inline">Night</span>
                </>
              )}
            </button>

            <button
              ref={btnRef}
              onMouseMove={handleMagneticMove}
              onMouseLeave={() => setMagPos({ x: 0, y: 0 })}
              onClick={onOpenQuote}
              style={{ transform: `translate(${magPos.x}px, ${magPos.y}px)` }}
              className="hidden sm:inline-flex items-center px-4 py-2 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/40 text-xs font-mono-tech uppercase tracking-wider text-emerald-200 transition-all duration-150 cursor-pointer"
            >
              Get a Quote
            </button>

            <button
              onClick={() => setMobileOpen((o) => !o)}
              className="md:hidden p-2 rounded-lg border border-white/[0.08] text-slate-300 hover:text-white"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown */}
        {mobileOpen && (
          <div className="md:hidden mt-2 glass-panel rounded-2xl p-4 space-y-1.5">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block px-3.5 py-2.5 rounded-lg text-sm ${
                    isActive
                      ? 'bg-emerald-500/15 text-emerald-300 font-medium'
                      : 'text-slate-200 hover:bg-white/[0.05]'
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
              className="btn-primary-glow w-full py-2.5 rounded-lg text-sm mt-2"
            >
              Get a Quote
            </button>
          </div>
        )}
      </div>
    </header>
  )
}

import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { FileText, MessageCircle } from 'lucide-react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { DRAGON_COMPANY } from './data/dragonData'
import { Navbar } from './components/ui/Navbar'
import { Footer } from './components/ui/Footer'
import { QuoteDrawer } from './components/ui/QuoteDrawer'
import { CookieBanner } from './components/ui/CookieBanner'
import { ConstellationCanvas } from './components/ui/ConstellationCanvas'
import { preloadEnterpriseImages } from './utils/cacheAndCookies'
import { HomePage } from './pages/HomePage'

const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })))
const ServicesPage = lazy(() =>
  import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage }))
)
const ProductsPage = lazy(() =>
  import('./pages/ProductsPage').then((m) => ({ default: m.ProductsPage }))
)
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
)

gsap.registerPlugin(ScrollTrigger)

function AppShell() {
  const location = useLocation()
  const [headerDark, setHeaderDark] = useState(false)
  const [quoteOpen, setQuoteOpen] = useState(false)
  const [quotePreset, setQuotePreset] = useState<string | null>(null)
  const [curtainKey, setCurtainKey] = useState(0)
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('dragon-theme')
    return saved === 'light' ? 'light' : 'dark'
  })

  useEffect(() => {
    const root = document.documentElement
    root.classList.remove('dark', 'light')
    root.classList.add(theme)
    localStorage.setItem('dragon-theme', theme)
  }, [theme])

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'))
  }, [])

  const lenisRef = useRef<Lenis | null>(null)
  const isFirstMount = useRef(true)

  // Preload 4K images into cache on idle & init Lenis (native touch scroll on mobile)
  useEffect(() => {
    preloadEnterpriseImages()
    const isDesktop = window.innerWidth >= 1024
    if (!isDesktop) return

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)

    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // Smooth curtain-wipe transition & scroll reset on route change
  useEffect(() => {
    setHeaderDark(false)
    if (isFirstMount.current) {
      isFirstMount.current = false
    } else {
      setCurtainKey((k) => k + 1)
    }
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo(0, 0)
    }
    ScrollTrigger.refresh()
  }, [location.pathname])

  const openQuote = useCallback((preset?: string) => {
    setQuotePreset(preset ?? null)
    setQuoteOpen(true)
  }, [])

  return (
    <div className="relative min-h-screen bg-[#F4F5F7] text-[#0E1116]">
      {/* Curtain-Wipe Page Transition Overlay */}
      {curtainKey > 0 && (
        <div
          key={curtainKey}
          className="fixed inset-0 z-50 bg-[#0E1116] pointer-events-none animate-curtain flex items-center justify-center"
        >
          <span className="font-syne text-xl sm:text-2xl font-bold tracking-widest text-white uppercase">
            Dragon <span className="text-[#E11D48]">TechSolutions</span>
          </span>
        </div>
      )}

      {/* Interactive Mouse & Drag Connected-Dots Constellation Canvas */}
      <ConstellationCanvas theme={theme} />

      <Navbar
        theme={theme}
        isDarkSection={headerDark}
        onToggleTheme={toggleTheme}
        onOpenQuote={() => openQuote()}
      />

      <main className="relative z-10 min-h-screen">
        <Suspense fallback={<div className="min-h-screen" />}>
          <Routes>
            <Route path="/" element={<HomePage onHeaderDarkChange={setHeaderDark} />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage onOpenQuote={openQuote} />} />
            <Route path="/products" element={<ProductsPage onOpenQuote={openQuote} />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<HomePage onHeaderDarkChange={setHeaderDark} />} />
          </Routes>
        </Suspense>
      </main>

      <Footer onOpenQuote={openQuote} />

      {/* Floating Bottom-Right Horizontal Icon-Only CTA Bar with Pink/Crimson Glow */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-row items-center gap-3">
        <a
          href={DRAGON_COMPANY.socials.whatsapp}
          target="_blank"
          rel="noreferrer"
          title="Message on WhatsApp"
          aria-label="Message on WhatsApp"
          className="w-12 h-12 rounded-[12px] bg-[#0B152A] text-[#E11D48] border border-[#E11D48]/45 shadow-[0_0_20px_rgba(225,29,72,0.45)] hover:shadow-[0_0_28px_rgba(225,29,72,0.8)] hover:scale-105 flex items-center justify-center transition-all"
        >
          <MessageCircle className="w-5 h-5" />
        </a>
        <button
          onClick={() => openQuote()}
          title="Request Quote"
          aria-label="Request Quote"
          className="w-12 h-12 rounded-[12px] bg-[#E11D48] text-white border border-rose-400/50 shadow-[0_0_22px_rgba(225,29,72,0.6)] hover:shadow-[0_0_32px_rgba(225,29,72,0.9)] hover:scale-105 flex items-center justify-center transition-all cursor-pointer"
        >
          <FileText className="w-5 h-5" />
        </button>
      </div>

      <CookieBanner />

      <QuoteDrawer
        open={quoteOpen}
        initialSelection={quotePreset}
        onClose={() => setQuoteOpen(false)}
      />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  )
}

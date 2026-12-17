import { useCallback, useEffect, useRef, useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { ArrowUpRight, MessageCircle } from 'lucide-react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { DRAGON_COMPANY } from './data/dragonData'
import { Navbar } from './components/ui/Navbar'
import { Footer } from './components/ui/Footer'
import { QuoteDrawer } from './components/ui/QuoteDrawer'
import { CookieBanner } from './components/ui/CookieBanner'
import { preloadEnterpriseImages } from './utils/cacheAndCookies'
import { HomePage } from './pages/HomePage'
import { AboutPage } from './pages/AboutPage'
import { ServicesPage } from './pages/ServicesPage'
import { ProductsPage } from './pages/ProductsPage'
import { ContactPage } from './pages/ContactPage'

gsap.registerPlugin(ScrollTrigger)

function AppShell() {
  const location = useLocation()
  const [headerDark, setHeaderDark] = useState(false)
  const [quoteOpen, setQuoteOpen] = useState(false)
  const [quotePreset, setQuotePreset] = useState<string | null>(null)
  const [curtainKey, setCurtainKey] = useState(0)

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

      <Navbar isDarkSection={headerDark} onOpenQuote={() => openQuote()} />

      <main className="relative z-10 min-h-screen">
        <Routes>
          <Route path="/" element={<HomePage onHeaderDarkChange={setHeaderDark} />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage onOpenQuote={openQuote} />} />
          <Route path="/products" element={<ProductsPage onOpenQuote={openQuote} />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage onHeaderDarkChange={setHeaderDark} />} />
        </Routes>
      </main>

      <Footer onOpenQuote={openQuote} />

      {/* Floating Bottom-Right CTA Bar */}
      <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5">
        <a
          href={DRAGON_COMPANY.socials.whatsapp}
          target="_blank"
          rel="noreferrer"
          aria-label="WhatsApp Dragon TechSolutions"
          className="w-12 h-12 rounded-full bg-[#0E1116] text-white border border-white/15 shadow-xl flex items-center justify-center hover:border-[#E11D48] hover:text-[#E11D48] transition-colors"
        >
          <MessageCircle className="w-5 h-5" />
        </a>
        <button
          onClick={() => openQuote()}
          className="btn-crimson inline-flex items-center gap-2 px-5 h-12 rounded-full text-xs font-mono-tech uppercase tracking-wider shadow-2xl cursor-pointer"
        >
          <span>Request Quote</span>
          <ArrowUpRight className="w-4 h-4" />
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

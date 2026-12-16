import { useCallback, useEffect, useRef, useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Persistent3DStage,
  type PersistentSceneState,
  type RouteMode,
} from './components/three/Persistent3DStage'
import { Navbar } from './components/ui/Navbar'
import { Footer } from './components/ui/Footer'
import { Preloader } from './components/ui/Preloader'
import { QuoteDrawer } from './components/ui/QuoteDrawer'
import { HomePage } from './pages/HomePage'
import { AboutPage } from './pages/AboutPage'
import { ServicesPage } from './pages/ServicesPage'
import { ProductsPage } from './pages/ProductsPage'
import { ContactPage } from './pages/ContactPage'

gsap.registerPlugin(ScrollTrigger)

function AppShell() {
  const location = useLocation()
  const [sceneReady, setSceneReady] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [quoteOpen, setQuoteOpen] = useState(false)
  const [quotePreset, setQuotePreset] = useState<string | null>(null)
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
  const sceneState = useRef<PersistentSceneState>({
    route: '/',
    progress: 0,
    chapter2Progress: 0,
    chapter3Active: false,
    chapter4Active: false,
    hoveredServiceId: null,
    activeServiceLayer: 'infrastructure',
    activeProductId: 'servers',
    mouseX: 0,
    mouseY: 0,
  })

  // Sync route to persistent 3D stage & scroll to top on navigation
  useEffect(() => {
    const validRoutes: RouteMode[] = ['/', '/about', '/services', '/products', '/contact']
    const matched = validRoutes.includes(location.pathname as RouteMode)
      ? (location.pathname as RouteMode)
      : '/'
    sceneState.current.route = matched
    sceneState.current.progress = 0
    sceneState.current.chapter2Progress = 0
    sceneState.current.chapter3Active = false
    sceneState.current.chapter4Active = false
    sceneState.current.hoveredServiceId = null

    if (!location.hash) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true })
      } else {
        window.scrollTo(0, 0)
      }
    }
    ScrollTrigger.refresh()
  }, [location.pathname, location.hash])

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    lenisRef.current = lenis

    lenis.on('scroll', (e: { progress: number }) => {
      sceneState.current.progress = e.progress
      ScrollTrigger.update()
    })

    const tick = (time: number) => {
      lenis.raf(time * 1000)
    }
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      sceneState.current.mouseX = (e.clientX / window.innerWidth) * 2 - 1
      sceneState.current.mouseY = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('mousemove', handleMouse, { passive: true })
    return () => window.removeEventListener('mousemove', handleMouse)
  }, [])

  const openQuote = useCallback((preset?: string) => {
    setQuotePreset(preset ?? null)
    setQuoteOpen(true)
  }, [])

  return (
    <div className="relative min-h-screen bg-[#05070A] text-[#F4F6F9] arch-grid">
      <div className="noise-overlay" />
      <Preloader ready={sceneReady} />

      {/* Single Persistent WebGL Canvas across all 5 routes */}
      <Persistent3DStage
        sceneState={sceneState}
        isMobile={isMobile}
        isLight={theme === 'light'}
        onReady={() => setSceneReady(true)}
      />

      <Navbar theme={theme} onToggleTheme={toggleTheme} onOpenQuote={() => openQuote()} />

      <main className="relative z-10 min-h-screen">
        <Routes>
          <Route path="/" element={<HomePage sceneState={sceneState} onOpenQuote={openQuote} />} />
          <Route path="/about" element={<AboutPage />} />
          <Route
            path="/services"
            element={<ServicesPage sceneState={sceneState} onOpenQuote={openQuote} />}
          />
          <Route
            path="/products"
            element={<ProductsPage sceneState={sceneState} onOpenQuote={openQuote} />}
          />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage sceneState={sceneState} onOpenQuote={openQuote} />} />
        </Routes>
      </main>

      <Footer onOpenQuote={openQuote} />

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

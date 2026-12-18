import { useEffect, useState } from 'react'
import { ArrowRight, FileText } from 'lucide-react'
import { COMMANDO_GALLERY, PRODUCT_CATALOG, type ProductCategory } from '../data/dragonData'
import { getCookie, setCookie } from '../utils/cacheAndCookies'

interface ProductsPageProps {
  onOpenQuote: (preset?: string) => void
}

export function ProductsPage({ onOpenQuote }: ProductsPageProps) {
  const [activeIdx, setActiveIdx] = useState<number>(() => {
    const saved = getCookie('dts_last_product')
    const idx = PRODUCT_CATALOG.findIndex((p) => p.id === saved)
    return idx >= 0 ? idx : 0
  })
  const [paused, setPaused] = useState(false)

  // Smoothly auto-switch category tabs every 1.8s (pauses on hover)
  useEffect(() => {
    if (paused) return
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % PRODUCT_CATALOG.length)
    }, 1800)
    return () => clearInterval(timer)
  }, [paused])

  const activeCategory: ProductCategory = PRODUCT_CATALOG[activeIdx] ?? PRODUCT_CATALOG[0]

  const selectIndex = (idx: number) => {
    setActiveIdx(idx)
    setCookie('dts_last_product', PRODUCT_CATALOG[idx].id, 30)
  }

  return (
    <div
      className="bg-[#F4F5F7] text-[#0E1116] pt-32 pb-24"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Header */}
      <section className="site-container mb-10 max-w-4xl">
        <div className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#E11D48] mb-3">
          ENTERPRISE PRODUCTS &amp; RENTAL STUDIO
        </div>
        <h1 className="font-syne text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.02] mb-5">
          Top-Tier Hardware, Software &amp; Flexible IT Rentals.
        </h1>
        <p className="text-base sm:text-lg text-[#525B68] leading-relaxed">
          Explore our five enterprise product families—auto-cycling every 1.8 seconds or select any
          category below.
        </p>
      </section>

      {/* 5-Category Auto-Cycling Switcher */}
      <section className="site-container mb-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3">
          {PRODUCT_CATALOG.map((cat, idx) => {
            const isActive = idx === activeIdx
            return (
              <button
                key={cat.id}
                onClick={() => selectIndex(idx)}
                className={`relative overflow-hidden text-left p-4 sm:p-5 rounded-[12px] border transition-all duration-300 active:scale-95 cursor-pointer ${
                  isActive
                    ? 'bg-[#0E1116] text-white border-[#E11D48] shadow-[0_0_20px_rgba(225,29,72,0.3)]'
                    : 'bg-white text-[#0E1116] border-[#0E1116]/10 hover:border-[#E11D48]'
                }`}
              >
                <div
                  className={`font-mono-tech text-[10px] uppercase tracking-widest mb-1 ${
                    isActive ? 'text-[#E11D48]' : 'text-[#525B68]'
                  }`}
                >
                  {cat.items.length} {cat.items.length === 1 ? 'OPTION' : 'OPTIONS'}
                </div>
                <div className="font-syne font-bold text-sm sm:text-base leading-snug">
                  {cat.title}
                </div>
                {isActive && (
                  <span
                    key={activeIdx}
                    className="absolute bottom-0 left-0 h-[3px] bg-[#E11D48] w-full origin-left"
                    style={{
                      animation: paused ? 'none' : 'tab-progress 1.8s linear forwards',
                    }}
                  />
                )}
              </button>
            )
          })}
        </div>
      </section>

      {/* Active Category Banner */}
      <section className="site-container mb-8">
        <div
          key={activeCategory.id}
          className="bg-white rounded-[12px] border border-[#0E1116]/10 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center animate-fade-slide"
        >
          <div className="lg:col-span-6 p-6 sm:p-10 space-y-4">
            <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[#E11D48]">
              {activeCategory.title}
            </div>
            <h2 className="font-syne text-3xl sm:text-4xl font-bold leading-tight">
              {activeCategory.title}
            </h2>
            <p className="text-sm sm:text-base text-[#525B68] leading-relaxed">
              {activeCategory.description}
            </p>
            <button
              onClick={() => onOpenQuote(activeCategory.title)}
              className="btn-crimson inline-flex items-center gap-2 px-5 py-3 rounded-[12px] text-xs font-mono-tech uppercase tracking-wider cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>Request Spec Sheet &amp; Quote</span>
            </button>
          </div>

          <div className="lg:col-span-6 h-56 sm:h-72 lg:h-80 overflow-hidden bg-[#0E1116]">
            <img
              src={activeCategory.heroImage}
              alt={activeCategory.title}
              loading="eager"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Brand / Hardware Item Grid — Dynamic Columns, Zero Empty Space */}
      <section className="site-container">
        <div
          key={`grid-${activeCategory.id}`}
          className={`grid gap-3 sm:gap-5 animate-fade-slide ${
            activeCategory.items.length === 2
              ? 'grid-cols-2'
              : activeCategory.items.length === 3
                ? 'grid-cols-2 lg:grid-cols-3'
                : 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4'
          }`}
        >
          {activeCategory.items.map((item, idx) => {
            const count = activeCategory.items.length
            const isLast = idx === count - 1
            const spanClass =
              isLast && count % 2 === 1
                ? count === 3
                  ? 'col-span-2 lg:col-span-1'
                  : 'col-span-2 md:col-span-2 lg:col-span-2'
                : ''
            return (
              <div
                key={item.name}
                className={`${spanClass} group bg-white rounded-[12px] border border-[#0E1116]/10 hover:border-[#E11D48] overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1`}
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#0E1116]">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#E11D48] mb-1">
                      {item.tag}
                    </div>
                    <h3 className="font-display text-sm sm:text-lg font-bold leading-snug mb-3">
                      {item.name}
                    </h3>
                  </div>

                  <button
                    onClick={() => onOpenQuote(`${activeCategory.title} — ${item.name}`)}
                    className="pt-3 border-t border-[#0E1116]/8 inline-flex items-center justify-between w-full font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-wider text-[#E11D48] hover:underline cursor-pointer"
                  >
                    <span>Enquire</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Authorized Commando Networks Categorized Gallery (Dragon Logo Top-Right) */}
      <section className="site-container mt-24">
        <div className="mb-10 max-w-3xl">
          <div className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#E11D48] mb-2">
            AUTHORIZED WITH CISCO &amp; COMMANDO NETWORKS
          </div>
          <h2 className="font-syne text-3xl sm:text-4xl font-bold mb-3">
            Commando Networks Product Lineup.
          </h2>
          <p className="text-sm sm:text-base text-[#525B68]">
            Switches, Wireless, Routers, Gateways, and Accessories—supplied, configured, and
            supported by Dragon TechSolutions.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
          {COMMANDO_GALLERY.map((item, idx) => (
            <div
              key={item.id}
              className={`${idx === COMMANDO_GALLERY.length - 1 ? 'col-span-2 lg:col-span-2' : ''} group bg-white rounded-[12px] border border-[#0E1116]/10 hover:border-[#E11D48] overflow-hidden flex flex-col justify-between transition-all`}
            >
              <div className="relative aspect-[16/10] bg-[#0E1116] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Dragon TechSolutions Logo Stamp — Top Right Corner */}
                <div className="absolute top-3 right-3 px-2 py-1 rounded-[8px] bg-white/95 shadow-md border border-black/10">
                  <img
                    src="/dragon-logo.png?v=3"
                    alt="Dragon TechSolutions"
                    className="h-5 sm:h-6 w-auto object-contain"
                  />
                </div>
              </div>

              <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#E11D48] mb-1">
                    COMMANDO // {item.category}
                  </div>
                  <h3 className="font-display text-sm sm:text-lg font-bold mb-2">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-[#525B68] leading-relaxed mb-4">
                    {item.desc}
                  </p>
                </div>

                <button
                  onClick={() => onOpenQuote(`Commando Networks — ${item.category}`)}
                  className="pt-3 border-t border-[#0E1116]/8 inline-flex items-center justify-between w-full font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-wider text-[#E11D48] hover:underline cursor-pointer"
                >
                  <span>Request Quote</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

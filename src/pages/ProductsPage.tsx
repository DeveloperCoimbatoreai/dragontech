import { useEffect, useState } from 'react'
import { ArrowRight, FileText, Package } from 'lucide-react'
import { PRODUCT_CATALOG, type ProductCategory } from '../data/dragonData'
import {
  PRODUCT_CATEGORIES,
  type Product,
  type ProductCategory as AdminProductCategory,
} from '../../packages/types/src/product'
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
  const [liveCommando, setLiveCommando] = useState<Product[]>([])
  const [commandoFilter, setCommandoFilter] = useState<'All' | AdminProductCategory>('All')
  const [loadingCommando, setLoadingCommando] = useState(true)

  const API_BASE =
    window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
      ? 'http://localhost:4000'
      : ''

  useEffect(() => {
    let active = true
    fetch(`${API_BASE}/api/products`)
      .then((res) => (res.ok ? res.json() : { products: [] }))
      .then((data) => {
        if (active) setLiveCommando(Array.isArray(data.products) ? data.products : [])
      })
      .catch(() => {
        if (active) setLiveCommando([])
      })
      .finally(() => {
        if (active) setLoadingCommando(false)
      })
    return () => {
      active = false
    }
  }, [API_BASE])

  const filteredCommando =
    commandoFilter === 'All'
      ? liveCommando
      : liveCommando.filter((p) => p.category === commandoFilter)

  const activeCategory: ProductCategory = PRODUCT_CATALOG[activeIdx] ?? PRODUCT_CATALOG[0]

  const selectIndex = (idx: number) => {
    setActiveIdx(idx)
    setCookie('dts_last_product', PRODUCT_CATALOG[idx].id, 30)
  }

  return (
    <div className="bg-[#F4F5F7] text-[#0E1116] pt-32 pb-24">
      {/* 1. AUTHORIZED WITH CISCO & COMMANDO NETWORKS (Top Section) */}
      <section className="site-container mb-24">
        <div className="mb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-3xl">
            <div className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#E11D48] mb-3">
              AUTHORIZED WITH CISCO &amp; COMMANDO NETWORKS
            </div>
            <h1 className="font-syne text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.02] mb-4">
              Commando Networks Product Lineup.
            </h1>
            <p className="text-base sm:text-lg text-[#525B68] leading-relaxed">
              Switches, Wireless, Routers, Gateways, and Accessories—managed live via the Dragon
              TechSolutions Admin Panel.
            </p>
          </div>

          {liveCommando.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {(['All', ...PRODUCT_CATEGORIES] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCommandoFilter(cat)}
                  className={`px-3.5 py-2 rounded-[12px] font-mono-tech text-[11px] uppercase tracking-wider border cursor-pointer transition-all ${
                    commandoFilter === cat
                      ? 'bg-[#E11D48] text-white border-[#E11D48]'
                      : 'bg-white text-[#525B68] border-[#0E1116]/12 hover:border-[#E11D48]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>

        {loadingCommando ? (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-64 rounded-[12px] bg-white/60 border border-[#0E1116]/10 animate-pulse"
              />
            ))}
          </div>
        ) : filteredCommando.length === 0 ? (
          <div className="bg-white rounded-[12px] border border-dashed border-[#0E1116]/20 p-12 text-center space-y-3">
            <Package className="w-9 h-9 text-[#E11D48] mx-auto opacity-75" />
            <div className="font-syne text-xl font-bold">No Products Published Yet</div>
            <p className="text-sm text-[#525B68] max-w-md mx-auto">
              This lineup is ready for live publishing. Add products from the Dragon TechSolutions
              Admin Panel to display them here automatically.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
            {filteredCommando.map((item, idx) => (
              <div
                key={item.id}
                className={`${
                  idx === filteredCommando.length - 1 && filteredCommando.length % 2 === 1
                    ? 'col-span-2 lg:col-span-1'
                    : ''
                } group bg-white rounded-[12px] border border-[#0E1116]/10 hover:border-[#E11D48] overflow-hidden flex flex-col justify-between transition-all`}
              >
                <div className="relative aspect-[16/10] bg-[#0E1116] overflow-hidden">
                  <img
                    src={item.imageUrl.startsWith('/') ? `${API_BASE}${item.imageUrl}` : item.imageUrl}
                    alt={item.name}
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
                    <h3 className="font-display text-sm sm:text-lg font-bold mb-2">{item.name}</h3>
                    <p className="text-xs sm:text-sm text-[#525B68] leading-relaxed mb-4">
                      {item.description}
                    </p>
                  </div>

                  <button
                    onClick={() => onOpenQuote(`${item.category} — ${item.name}`)}
                    className="pt-3 border-t border-[#0E1116]/8 inline-flex items-center justify-between w-full font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-wider text-[#E11D48] hover:underline cursor-pointer"
                  >
                    <span>Request Quote</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 2. ENTERPRISE PRODUCTS & RENTAL STUDIO (Under Commando Section, Manual Tabs) */}
      <section className="site-container mb-10 max-w-4xl">
        <div className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#E11D48] mb-3">
          ENTERPRISE PRODUCTS &amp; RENTAL STUDIO
        </div>
        <h2 className="font-syne text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.04] mb-4">
          Top-Tier Hardware, Software &amp; Flexible IT Rentals.
        </h2>
        <p className="text-base sm:text-lg text-[#525B68] leading-relaxed">
          Select any of our five enterprise product families below to explore brands and rental
          options.
        </p>
      </section>

      {/* 5-Category Manual Switcher (No Auto-Switch) */}
      <section className="site-container mb-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3">
          {PRODUCT_CATALOG.map((cat, idx) => {
            const isActive = idx === activeIdx
            return (
              <button
                key={cat.id}
                onClick={() => selectIndex(idx)}
                className={`text-left p-4 sm:p-5 rounded-[12px] border transition-all duration-200 active:scale-95 cursor-pointer ${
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
            <h3 className="font-syne text-3xl sm:text-4xl font-bold leading-tight">
              {activeCategory.title}
            </h3>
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

      {/* Brand / Hardware Item Grid */}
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
                <div
                  className={`aspect-[16/10] overflow-hidden flex items-center justify-center ${
                    item.isBrandLogo
                      ? 'bg-[#FFFFFF] p-5 sm:p-7 border-b border-[#0E1116]/8'
                      : 'bg-[#0E1116]'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${
                      item.isBrandLogo ? 'object-contain contrast-105 saturate-110' : 'object-cover'
                    }`}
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
    </div>
  )
}

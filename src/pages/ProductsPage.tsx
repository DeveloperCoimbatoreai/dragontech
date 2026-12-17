import { useEffect, useState } from 'react'
import { CheckCircle2, FileText } from 'lucide-react'
import { PRODUCT_FAMILIES, type ProductFamily } from '../data/dragonData'
import { getCookie, setCookie } from '../utils/cacheAndCookies'

interface ProductsPageProps {
  onOpenQuote: (preset?: string) => void
}

export function ProductsPage({ onOpenQuote }: ProductsPageProps) {
  const [activeIdx, setActiveIdx] = useState<number>(() => {
    const saved = getCookie('dts_last_product')
    const idx = PRODUCT_FAMILIES.findIndex((p) => p.id === saved)
    return idx >= 0 ? idx : 0
  })
  const [paused, setPaused] = useState(false)

  // Automatically switch product tabs every 1.8s with smooth animation
  useEffect(() => {
    if (paused) return
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % PRODUCT_FAMILIES.length)
    }, 1800)
    return () => clearInterval(timer)
  }, [paused])

  const activeProduct: ProductFamily = PRODUCT_FAMILIES[activeIdx] ?? PRODUCT_FAMILIES[0]

  const selectIndex = (idx: number) => {
    setActiveIdx(idx)
    setCookie('dts_last_product', PRODUCT_FAMILIES[idx].id, 30)
  }

  return (
    <div
      className="bg-[#F4F5F7] text-[#0E1116] pt-32 pb-24"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <section className="site-container mb-12 max-w-3xl">
        <div className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#E11D48] mb-3">
          HARDWARE &amp; SOFTWARE STUDIO
        </div>
        <h1 className="font-syne text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.02] mb-5">
          Enterprise Hardware, Engineered for Uptime.
        </h1>
        <p className="text-base sm:text-lg text-[#525B68] leading-relaxed">
          Explore our four core product families below—auto-cycling every 1.8 seconds or click any
          module to inspect specifications.
        </p>
      </section>

      {/* Interactive Auto-Cycling 4-Family Switcher */}
      <section className="site-container mb-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {PRODUCT_FAMILIES.map((prod, idx) => {
            const isActive = idx === activeIdx
            return (
              <button
                key={prod.id}
                onClick={() => selectIndex(idx)}
                className={`relative overflow-hidden text-left p-5 rounded-2xl border transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-[#0E1116] text-white border-[#0E1116] shadow-md'
                    : 'bg-white text-[#0E1116] border-[#0E1116]/10 hover:border-[#E11D48]'
                }`}
              >
                <div
                  className={`font-mono-tech text-[10px] uppercase tracking-widest mb-1.5 ${
                    isActive ? 'text-[#E11D48]' : 'text-[#525B68]'
                  }`}
                >
                  {prod.code}
                </div>
                <div className="font-syne font-bold text-base sm:text-lg">{prod.title}</div>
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

      {/* 4K Studio Photography + Smooth Transitioning Spec Sheet */}
      <section className="site-container grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6">
          <div className="relative w-full h-full min-h-[340px] sm:min-h-[420px] rounded-3xl overflow-hidden border border-[#0E1116]/10 shadow-xl bg-[#0E1116]">
            {PRODUCT_FAMILIES.map((prod, idx) => (
              <img
                key={prod.id}
                src={prod.image}
                alt={prod.title}
                loading="eager"
                decoding="async"
                className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out ${
                  activeIdx === idx ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
                }`}
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0E1116]/65 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 font-mono-tech text-[11px] uppercase tracking-widest text-white">
              {activeProduct.code}
            </div>
          </div>
        </div>

        <div
          key={activeProduct.id}
          className="lg:col-span-6 bg-white rounded-3xl p-7 sm:p-9 border border-[#0E1116]/10 flex flex-col justify-between animate-fade-slide"
        >
          <div>
            <div className="font-mono-tech text-xs uppercase tracking-widest text-[#E11D48] mb-2">
              {activeProduct.code}
            </div>
            <h2 className="font-syne text-3xl sm:text-4xl font-bold mb-2">{activeProduct.title}</h2>
            <p className="text-base text-[#0E1116] font-medium mb-3">{activeProduct.subtitle}</p>
            <p className="text-sm text-[#525B68] leading-relaxed mb-6">
              {activeProduct.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              {activeProduct.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="p-3.5 rounded-xl bg-[#F4F5F7] border border-[#0E1116]/8"
                >
                  <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#525B68]">
                    {spec.label}
                  </div>
                  <div className="text-sm font-semibold text-[#0E1116] mt-1">{spec.value}</div>
                </div>
              ))}
            </div>

            <ul className="space-y-2 mb-8">
              {activeProduct.capabilities.map((cap) => (
                <li key={cap} className="flex items-start gap-2.5 text-sm text-[#0E1116]">
                  <CheckCircle2 className="w-4 h-4 text-[#E11D48] shrink-0 mt-0.5" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-5 border-t border-[#0E1116]/10 flex flex-wrap items-center justify-between gap-4">
            <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#525B68]">
              PRE-STAGED &amp; DEPLOYED IN-HOUSE
            </span>
            <button
              onClick={() => onOpenQuote(activeProduct.title)}
              className="btn-crimson inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>Request Spec Sheet &amp; Quote</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

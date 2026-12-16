import { useEffect, useRef, useState } from 'react'
import { CheckCircle2, FileText, HardDrive, Mail, Network, ShieldCheck } from 'lucide-react'
import { ENTERPRISE_PRODUCTS, type ProductItem } from '../../data/content'
import { ProductHardwareCanvas } from '../three/ProductHardwareCanvas'
import type { ScrollSceneState } from '../three/CyberCoreScene'

interface ProductsChapterProps {
  scrollState: React.MutableRefObject<ScrollSceneState>
  onRequestQuote: (productTitle: string) => void
}

const PRODUCT_ICONS: Record<ProductItem['id'], typeof HardDrive> = {
  servers: HardDrive,
  network: Network,
  email: Mail,
  endpoint: ShieldCheck,
}

export function ProductsChapter({ scrollState, onRequestQuote }: ProductsChapterProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const activeProduct = ENTERPRISE_PRODUCTS[activeIndex]

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        scrollState.current.chapter4Active = entry.isIntersecting
      },
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [scrollState])

  return (
    <section
      id="products"
      ref={sectionRef}
      className="relative z-10 py-28 site-container"
    >
      {/* Section Header */}
      <div className="mb-12 max-w-2xl">
        <div className="font-mono-tech text-xs tracking-[0.16em] uppercase text-cyan-400 mb-3">
          ENTERPRISE HARDWARE &amp; SOFTWARE SUITE
        </div>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.08] mb-4">
          Mission-Critical Hardware &amp; Defense Modules.
        </h2>
        <p className="text-slate-400 text-base font-light">
          Procured, hardened, and deployed with enterprise-grade SLAs across Chennai, Hyderabad,
          and Bangalore.
        </p>
      </div>

      {/* Product Selector Tabs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
        {ENTERPRISE_PRODUCTS.map((product, idx) => {
          const Icon = PRODUCT_ICONS[product.id]
          const isActive = idx === activeIndex
          return (
            <button
              key={product.id}
              onClick={() => setActiveIndex(idx)}
              className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                isActive
                  ? 'bg-emerald-500/10 border-emerald-400/50 text-white'
                  : 'glass-panel text-slate-400 hover:text-slate-200 hover:border-white/20'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-400' : 'text-slate-500'}`} />
              </div>
              <div className="font-display font-semibold text-sm sm:text-base">{product.title}</div>
              <div className="font-mono-tech text-[10px] uppercase tracking-wider text-slate-400 mt-0.5">
                {product.category}
              </div>
            </button>
          )
        })}
      </div>

      {/* Interactive 3D Showcase + Architectural Spec Sheet */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Studio-Lit 3D Hardware Module */}
        <div className="lg:col-span-6 flex flex-col">
          <ProductHardwareCanvas activeId={activeProduct.id} />
        </div>

        {/* Right: Technical Specifications & Quote Trigger */}
        <div className="lg:col-span-6 glass-panel rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-4 mb-4">
              <span className="font-mono-tech text-xs tracking-[0.14em] uppercase text-emerald-400">
                {activeProduct.code}
              </span>
              <span className="font-mono-tech text-[11px] px-2.5 py-0.5 rounded bg-white/[0.05] border border-white/[0.08] text-slate-300">
                ENTERPRISE READY
              </span>
            </div>

            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-2">
              {activeProduct.title}
            </h3>
            <p className="text-sm sm:text-base text-cyan-200/90 mb-4 font-medium">
              {activeProduct.tagline}
            </p>
            <p className="text-sm text-slate-300/85 leading-relaxed mb-6">
              {activeProduct.description}
            </p>

            {/* Spec Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              {activeProduct.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="p-3 rounded-lg bg-white/[0.025] border border-white/[0.06]"
                >
                  <div className="font-mono-tech text-[10px] uppercase tracking-wider text-slate-500">
                    {spec.label}
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-slate-100 mt-1">
                    {spec.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Highlights */}
            <ul className="space-y-2 mb-8">
              {activeProduct.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
            <span className="font-mono-tech text-[11px] text-slate-400">
              CUSTOM SIZING &amp; ON-SITE DEPLOYMENT
            </span>
            <button
              onClick={() => onRequestQuote(activeProduct.title)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/[0.06] hover:bg-emerald-500/20 border border-white/[0.12] hover:border-emerald-400/50 text-xs sm:text-sm font-medium text-white transition-all cursor-pointer"
            >
              <FileText className="w-4 h-4 text-emerald-400" />
              <span>Request Spec Sheet &amp; Quote</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

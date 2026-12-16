import { useState } from 'react'
import { CheckCircle2, FileText, HardDrive, Mail, Network, ShieldCheck } from 'lucide-react'
import { ENTERPRISE_PRODUCTS, type ProductItem } from '../data/companyData'
import { ProductHardwareCanvas } from '../components/three/ProductHardwareCanvas'
import type { PersistentSceneState } from '../components/three/Persistent3DStage'

const PRODUCT_ICONS: Record<ProductItem['id'], typeof HardDrive> = {
  servers: HardDrive,
  network: Network,
  email: Mail,
  endpoint: ShieldCheck,
}

interface ProductsPageProps {
  sceneState: React.MutableRefObject<PersistentSceneState>
  onOpenQuote: (preset?: string) => void
}

export function ProductsPage({ sceneState, onOpenQuote }: ProductsPageProps) {
  const [filter, setFilter] = useState<'all' | ProductItem['id']>('all')
  const [activeStageId, setActiveStageId] = useState<ProductItem['id']>('servers')

  const handleSelect = (id: 'all' | ProductItem['id']) => {
    setFilter(id)
    if (id !== 'all') {
      setActiveStageId(id)
      sceneState.current.activeProductId = id
    }
  }

  const visibleProducts =
    filter === 'all' ? ENTERPRISE_PRODUCTS : ENTERPRISE_PRODUCTS.filter((p) => p.id === filter)

  return (
    <div className="relative z-10 pt-32 pb-24 site-container space-y-16">
      {/* Header + Interactive 3D Hardware Studio */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-6">
          <div className="font-mono-tech text-xs tracking-[0.16em] uppercase text-cyan-400">
            ENTERPRISE HARDWARE &amp; SOFTWARE CATALOG
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.06]">
            Mission-Critical{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-cyan-300">
              Hardware &amp; Defense
            </span>{' '}
            Modules.
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-light">
            Procured, burn-in tested, and deployed with enterprise SLAs across Chennai, Hyderabad,
            and Bangalore. Switch categories below to inspect each 3D hardware module.
          </p>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2.5 pt-2">
            <button
              onClick={() => handleSelect('all')}
              className={`px-4 py-2 rounded-lg text-xs font-mono-tech uppercase tracking-wider border transition-all cursor-pointer ${
                filter === 'all'
                  ? 'bg-emerald-500/15 border-emerald-400/60 text-emerald-200'
                  : 'glass-panel text-slate-400 hover:text-white'
              }`}
            >
              All Solutions
            </button>
            {ENTERPRISE_PRODUCTS.map((p) => (
              <button
                key={p.id}
                onClick={() => handleSelect(p.id)}
                className={`px-4 py-2 rounded-lg text-xs font-mono-tech uppercase tracking-wider border transition-all cursor-pointer ${
                  filter === p.id
                    ? 'bg-emerald-500/15 border-emerald-400/60 text-emerald-200'
                    : 'glass-panel text-slate-400 hover:text-white'
                }`}
              >
                {p.category}
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6">
          <ProductHardwareCanvas activeId={activeStageId} />
        </div>
      </section>

      {/* Product Catalog Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {visibleProducts.map((product) => {
          const Icon = PRODUCT_ICONS[product.id]
          return (
            <div
              key={product.id}
              onMouseEnter={() => {
                setActiveStageId(product.id)
                sceneState.current.activeProductId = product.id
              }}
              className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-emerald-400">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono-tech text-xs tracking-[0.14em] uppercase text-emerald-400">
                      {product.code}
                    </span>
                  </div>
                  <span className="font-mono-tech text-[11px] px-2.5 py-0.5 rounded bg-white/[0.05] border border-white/[0.08] text-slate-300">
                    ENTERPRISE READY
                  </span>
                </div>

                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-2">
                  {product.title}
                </h2>
                <p className="text-sm text-cyan-200/90 mb-3 font-medium">{product.tagline}</p>
                <p className="text-sm text-slate-300/85 leading-relaxed mb-6">
                  {product.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                  {product.specs.map((spec) => (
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

                <ul className="space-y-2 mb-8">
                  {product.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between gap-4">
                <span className="font-mono-tech text-[11px] text-slate-400">
                  ON-SITE DEPLOYMENT &amp; SLA
                </span>
                <button
                  onClick={() => onOpenQuote(product.title)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/[0.06] hover:bg-emerald-500/20 border border-white/[0.12] hover:border-emerald-400/50 text-xs sm:text-sm font-medium text-white transition-all cursor-pointer"
                >
                  <FileText className="w-4 h-4 text-emerald-400" />
                  <span>Request Quote / Spec Sheet</span>
                </button>
              </div>
            </div>
          )
        })}
      </section>
    </div>
  )
}

import { useEffect, useState } from 'react'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { EXECUTION_STAGES, SERVICE_LAYERS } from '../data/dragonData'

interface ServicesPageProps {
  onOpenQuote: (preset?: string) => void
}

export function ServicesPage({ onOpenQuote }: ServicesPageProps) {
  const [activeId, setActiveId] = useState(SERVICE_LAYERS[0].id)

  useEffect(() => {
    const cards = document.querySelectorAll('[data-service-card]')
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-service-card')
            if (id) setActiveId(id)
          }
        })
      },
      { rootMargin: '-35% 0px -35% 0px', threshold: 0.1 }
    )
    cards.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  const activeService = SERVICE_LAYERS.find((s) => s.id === activeId) ?? SERVICE_LAYERS[0]

  return (
    <div className="bg-[#F4F5F7] text-[#0E1116] pt-32 pb-24">
      <section className="site-container mb-16 max-w-3xl">
        <div className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#E11D48] mb-3">
          MODULAR IT ARCHITECTURE
        </div>
        <h1 className="font-syne text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.02] mb-5">
          Five Fortified Pillars of Enterprise Operations.
        </h1>
        <p className="text-base sm:text-lg text-[#525B68] leading-relaxed">
          Scroll or select any service capability on the left to inspect its corresponding 4K
          enterprise architecture visual on the right.
        </p>
      </section>

      {/* Sticky Split-Screen with Scroll-Synced 4K Visual Swap */}
      <section className="site-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-24">
        <div className="lg:col-span-6 space-y-6">
          {SERVICE_LAYERS.map((srv) => {
            const isActive = activeId === srv.id
            return (
              <div
                key={srv.id}
                data-service-card={srv.id}
                onMouseEnter={() => setActiveId(srv.id)}
                onClick={() => setActiveId(srv.id)}
                className={`rounded-2xl p-6 sm:p-8 border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-white border-[#E11D48] shadow-md'
                    : 'bg-white/70 border-[#0E1116]/10 hover:border-[#0E1116]/25'
                }`}
              >
                <div className="flex items-center justify-between gap-4 mb-3">
                  <span className="font-mono-tech text-[10px] px-2.5 py-1 rounded bg-[#F4F5F7] text-[#525B68]">
                    {srv.sla}
                  </span>
                </div>

                <h2 className="font-syne text-2xl sm:text-3xl font-bold mb-3">{srv.title}</h2>
                <p className="text-sm sm:text-base text-[#525B68] leading-relaxed mb-5">
                  {srv.fullDesc}
                </p>

                <ul className="space-y-2 border-t border-[#0E1116]/8 pt-4 mb-6">
                  {srv.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2.5 text-sm text-[#0E1116]">
                      <CheckCircle2 className="w-4 h-4 text-[#E11D48] shrink-0 mt-0.5" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    onOpenQuote(srv.title)
                  }}
                  className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-[#0E1116] hover:text-[#E11D48] transition-colors cursor-pointer"
                >
                  <span>Request Architecture Proposal</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )
          })}
        </div>

        <div className="lg:col-span-6 lg:sticky lg:top-28">
          <div className="relative rounded-3xl overflow-hidden border border-[#0E1116]/10 shadow-xl aspect-[4/3] bg-[#0E1116]">
            {SERVICE_LAYERS.map((srv) => (
              <img
                key={srv.id}
                src={srv.image}
                alt={srv.title}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                  activeId === srv.id ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
                }`}
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0E1116]/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[#E11D48] mb-1">
                DRAGON TECHSOLUTIONS
              </div>
              <div className="font-syne text-2xl sm:text-3xl font-bold">{activeService.title}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Execution Blueprint */}
      <section className="site-container">
        <div className="bg-[#0E1116] text-white rounded-3xl p-8 sm:p-12 swiss-grid-dark">
          <div className="mb-10">
            <div className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#E11D48] mb-2">
              EXECUTION BLUEPRINT
            </div>
            <h2 className="font-syne text-3xl sm:text-4xl font-bold">
              Deterministic Four-Stage Delivery.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {EXECUTION_STAGES.map((stage) => (
              <div
                key={stage.title}
                className="liquid-glass-dark rounded-2xl p-6 border border-white/10"
              >
                <div className="w-8 h-[2px] bg-[#E11D48] mb-4" />
                <h3 className="font-syne text-xl font-bold mb-2">{stage.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{stage.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

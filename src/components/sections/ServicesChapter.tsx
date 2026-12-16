import { useEffect, useRef, useState } from 'react'
import { Cloud, Cpu, Radio, Server, Shield, ArrowUpRight } from 'lucide-react'
import { CORE_SERVICES } from '../../data/content'
import type { ScrollSceneState } from '../three/CyberCoreScene'

interface ServicesChapterProps {
  scrollState: React.MutableRefObject<ScrollSceneState>
  onSelectService: (serviceTitle: string) => void
}

const SERVICE_ICONS: Record<string, typeof Server> = {
  infrastructure: Server,
  cloud: Cloud,
  security: Shield,
  systems: Cpu,
  communications: Radio,
}

export function ServicesChapter({ scrollState, onSelectService }: ServicesChapterProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeId, setActiveId] = useState<string | null>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        scrollState.current.chapter3Active = entry.isIntersecting
        if (!entry.isIntersecting) {
          scrollState.current.hoveredServiceId = null
          setActiveId(null)
        }
      },
      { threshold: 0.25 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [scrollState])

  const handleHover = (id: string | null) => {
    setActiveId(id)
    scrollState.current.hoveredServiceId = id
  }

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative z-10 py-28 site-container"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
        <div className="max-w-2xl">
          <div className="font-mono-tech text-xs tracking-[0.16em] uppercase text-emerald-400 mb-3">
            CORE ENTERPRISE CAPABILITIES
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.08]">
            Precision-Engineered IT Services.
          </h2>
        </div>
        <p className="text-sm sm:text-base text-slate-400 max-w-md font-light">
          Hover any architectural module below to focus the 3D Cyber-Core onto its corresponding
          infrastructure quadrant.
        </p>
      </div>

      {/* Asymmetric Architectural Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {CORE_SERVICES.map((service) => {
          const Icon = SERVICE_ICONS[service.id] ?? Server
          const isFocused = activeId === service.id

          return (
            <div
              key={service.id}
              onMouseEnter={() => handleHover(service.id)}
              onMouseLeave={() => handleHover(null)}
              onClick={() => onSelectService(service.title)}
              className={`${service.spanClass} group glass-panel glass-panel-hover rounded-2xl p-6 sm:p-7 flex flex-col justify-between cursor-pointer relative overflow-hidden ${
                isFocused ? 'border-emerald-400/50 bg-[#0c141d]/85' : ''
              }`}
            >
              {/* Subtle corner accent */}
              <div className="flex items-start justify-between gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-emerald-400 group-hover:border-emerald-400/40 group-hover:bg-emerald-500/10 transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono-tech text-[11px] tracking-[0.14em] text-slate-400 uppercase">
                    {service.code}
                  </span>
                </div>

                <span className="font-mono-tech text-[11px] px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/25 text-emerald-300">
                  {service.metric}
                </span>
              </div>

              <div>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-white mb-2.5 group-hover:text-emerald-200 transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-slate-300/85 leading-relaxed mb-5">
                  {service.shortDesc}
                </p>

                <ul className="space-y-2 border-t border-white/[0.06] pt-4 mb-5">
                  {service.details.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 text-xs text-slate-400">
                      <span className="w-1 h-1 rounded-full bg-cyan-400 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between pt-2 text-xs font-mono-tech uppercase tracking-wider text-slate-400 group-hover:text-emerald-300 transition-colors">
                <span>Configure Architecture</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Cloud, Cpu, Radio, Server, Shield } from 'lucide-react'
import { CORE_SERVICES, ENGAGEMENT_WORKFLOW } from '../data/companyData'
import type { PersistentSceneState } from '../components/three/Persistent3DStage'

const SERVICE_ICONS: Record<string, typeof Server> = {
  infrastructure: Server,
  cloud: Cloud,
  security: Shield,
  systems: Cpu,
  communications: Radio,
}

interface ServicesPageProps {
  sceneState: React.MutableRefObject<PersistentSceneState>
  onOpenQuote: (preset?: string) => void
}

export function ServicesPage({ sceneState, onOpenQuote }: ServicesPageProps) {
  const { hash } = useLocation()
  const [activeLayer, setActiveLayer] = useState<string>('infrastructure')

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '')
      setActiveLayer(id)
      sceneState.current.activeServiceLayer = id
      const el = document.getElementById(id)
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'center' }), 150)
      }
    }
  }, [hash, sceneState])

  const selectLayer = (id: string) => {
    setActiveLayer(id)
    sceneState.current.activeServiceLayer = id
  }

  return (
    <div className="relative z-10 pt-32 pb-24 site-container space-y-20">
      {/* Header + 3D Topology Layer Switcher */}
      <section className="max-w-3xl">
        <div className="font-mono-tech text-xs tracking-[0.16em] uppercase text-emerald-400 mb-3">
          END-TO-END IT CAPABILITIES
        </div>
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.06] mb-6">
          Precision-Engineered Enterprise{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-cyan-300">
            IT Services.
          </span>
        </h1>
        <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-light mb-8">
          Select a service layer below to highlight its corresponding architectural tier in the 3D
          network topology.
        </p>

        <div className="flex flex-wrap gap-2.5">
          {CORE_SERVICES.map((srv) => {
            const active = activeLayer === srv.id
            return (
              <button
                key={srv.id}
                onClick={() => selectLayer(srv.id)}
                className={`px-4 py-2 rounded-lg text-xs font-mono-tech uppercase tracking-wider border transition-all cursor-pointer ${
                  active
                    ? 'bg-emerald-500/15 border-emerald-400/60 text-emerald-200'
                    : 'glass-panel text-slate-400 hover:text-white'
                }`}
              >
                {srv.title}
              </button>
            )
          })}
        </div>
      </section>

      {/* Detailed Service Sections */}
      <section className="space-y-6">
        {CORE_SERVICES.map((srv) => {
          const Icon = SERVICE_ICONS[srv.id] ?? Server
          const isHighlighted = activeLayer === srv.id
          return (
            <div
              key={srv.id}
              id={srv.id}
              onMouseEnter={() => selectLayer(srv.id)}
              className={`glass-panel rounded-2xl p-6 sm:p-8 lg:p-10 transition-all ${
                isHighlighted ? 'border-emerald-400/45 bg-[#0b131d]/85' : ''
              }`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-emerald-400">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-mono-tech text-[11px] uppercase tracking-widest text-cyan-400">
                        {srv.code}
                      </div>
                      <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                        {srv.title}
                      </h2>
                    </div>
                  </div>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-light">
                    {srv.fullDesc}
                  </p>
                  <div className="inline-block font-mono-tech text-xs px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/25 text-emerald-300">
                    {srv.sla}
                  </div>
                </div>

                <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
                  <div>
                    <div className="font-mono-tech text-[11px] uppercase tracking-wider text-slate-400 mb-3">
                      Technical Deliverables
                    </div>
                    <ul className="space-y-2.5">
                      {srv.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-white/[0.08]">
                    <button
                      onClick={() => onOpenQuote(srv.title)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white/[0.06] hover:bg-emerald-500/20 border border-white/[0.12] hover:border-emerald-400/50 text-sm font-medium text-white transition-all cursor-pointer"
                    >
                      <span>Request Architecture Proposal</span>
                      <ArrowRight className="w-4 h-4 text-emerald-400" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </section>

      {/* Engagement Workflow Timeline */}
      <section>
        <div className="max-w-2xl mb-10">
          <div className="font-mono-tech text-xs tracking-[0.16em] uppercase text-cyan-400 mb-3">
            ENGAGEMENT WORKFLOW
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Deterministic Four-Stage Delivery.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {ENGAGEMENT_WORKFLOW.map((stage) => (
            <div key={stage.title} className="glass-panel rounded-2xl p-6 space-y-3">
              <div className="font-mono-tech text-xs text-emerald-400">{stage.step}</div>
              <h3 className="font-display text-lg font-semibold text-white">{stage.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{stage.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

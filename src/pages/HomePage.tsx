import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Cloud,
  Cpu,
  HardDrive,
  Lock,
  Mail,
  Network,
  Quote,
  Radio,
  Server,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Terminal,
} from 'lucide-react'
import {
  CORE_SERVICES,
  ENTERPRISE_PRODUCTS,
  FEATURED_TESTIMONIAL,
  TRUST_METRICS,
  TRUST_PILLARS,
  type ProductItem,
} from '../data/companyData'
import type { PersistentSceneState } from '../components/three/Persistent3DStage'
import { ProductHardwareCanvas } from '../components/three/ProductHardwareCanvas'

gsap.registerPlugin(ScrollTrigger)

const SERVICE_ICONS: Record<string, typeof Server> = {
  infrastructure: Server,
  cloud: Cloud,
  security: Shield,
  systems: Cpu,
  communications: Radio,
}

const PRODUCT_ICONS: Record<ProductItem['id'], typeof HardDrive> = {
  servers: HardDrive,
  network: Network,
  email: Mail,
  endpoint: ShieldCheck,
}

interface HomePageProps {
  sceneState: React.MutableRefObject<PersistentSceneState>
  onOpenQuote: (preset?: string) => void
}

export function HomePage({ sceneState, onOpenQuote }: HomePageProps) {
  const ch2Ref = useRef<HTMLElement>(null)
  const ch3Ref = useRef<HTMLElement>(null)
  const ch4Ref = useRef<HTMLElement>(null)
  const [phase, setPhase] = useState<'chaos' | 'intercept' | 'locked'>('chaos')
  const [progressPct, setProgressPct] = useState(0)
  const [hoveredService, setHoveredService] = useState<string | null>(null)
  const [previewProduct, setPreviewProduct] = useState<ProductItem['id']>('servers')

  useEffect(() => {
    const el = ch2Ref.current
    if (!el) return
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: '+=150%',
        pin: window.innerWidth >= 1024,
        scrub: 0.6,
        onUpdate: (self) => {
          const p = self.progress
          sceneState.current.chapter2Progress = p
          setProgressPct(Math.round(p * 100))
          setPhase(p < 0.35 ? 'chaos' : p < 0.72 ? 'intercept' : 'locked')
        },
        onLeave: () => {
          sceneState.current.chapter2Progress = 1
        },
        onLeaveBack: () => {
          sceneState.current.chapter2Progress = 0
        },
      })
    }, ch2Ref)

    return () => ctx.revert()
  }, [sceneState])

  useEffect(() => {
    const el3 = ch3Ref.current
    const el4 = ch4Ref.current
    const obs3 = new IntersectionObserver(
      ([entry]) => {
        sceneState.current.chapter3Active = entry.isIntersecting
        if (!entry.isIntersecting) {
          sceneState.current.hoveredServiceId = null
          setHoveredService(null)
        }
      },
      { threshold: 0.25 }
    )
    const obs4 = new IntersectionObserver(
      ([entry]) => {
        sceneState.current.chapter4Active = entry.isIntersecting
      },
      { threshold: 0.25 }
    )
    if (el3) obs3.observe(el3)
    if (el4) obs4.observe(el4)
    return () => {
      obs3.disconnect()
      obs4.disconnect()
    }
  }, [sceneState])

  return (
    <div>
      {/* CHAPTER 1: HERO */}
      <section className="relative z-10 min-h-screen flex flex-col justify-between pt-28 pb-10 site-container">
        <div className="my-auto max-w-3xl">
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[64px] font-bold leading-[1.05] text-white tracking-tight mb-6">
            Seamless{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-cyan-200 to-slate-100">
              IT Integration
            </span>{' '}
            for Every Industry.
          </h1>

          <p className="text-base sm:text-lg lg:text-[19px] leading-relaxed text-slate-300/90 max-w-2xl mb-10 font-light">
            From enterprise virtualization and zero-trust cloud solutions to ISO 27001:2002-aligned
            cybersecurity, our in-house engineers keep your operations reliable, scalable, and
            continuously defended.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/contact"
              className="btn-primary-glow inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg text-sm sm:text-base"
            >
              <span>Get a Tailored Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/services"
              className="glass-panel glass-panel-hover inline-flex items-center gap-2 px-6 py-3.5 rounded-lg text-sm sm:text-base font-medium text-slate-100"
            >
              <span>Explore Services</span>
            </Link>
          </div>
        </div>

        <div className="pt-12 mt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono-tech text-xs tracking-wider text-slate-400">
            <span className="text-emerald-400 uppercase flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse-slow" />
              Active Enterprise Hubs
            </span>
            <span className="text-slate-600 hidden sm:inline">/</span>
            <span className="text-slate-200">CHENNAI</span>
            <span className="text-slate-600">&bull;</span>
            <span className="text-slate-200">HYDERABAD</span>
            <span className="text-slate-600">&bull;</span>
            <span className="text-slate-200">BANGALORE</span>
          </div>

          <a
            href="#narrative"
            className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-slate-400 hover:text-emerald-300 transition-colors"
          >
            <span>Scroll to Initialize</span>
            <ChevronDown className="w-3.5 h-3.5 animate-bounce" />
          </a>
        </div>
      </section>

      {/* CHAPTER 2: SECURITY & RELIABILITY NARRATIVE */}
      <section
        id="narrative"
        ref={ch2Ref}
        className="relative z-10 min-h-screen flex items-center py-24 site-container"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center w-full">
          <div className="lg:col-span-6 space-y-6">
            <div className="font-mono-tech text-xs tracking-[0.16em] uppercase text-cyan-400">
              SECURITY &amp; RELIABILITY ARCHITECTURE
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.1]">
              Eliminating Downtime in a Complex Digital World.
            </h2>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-light">
              With over a decade of field-proven enterprise engineering, Dragon TechSolutions turns
              vulnerable legacy setups into continuously monitored, zero-risk IT environments
              through strategic IT audits, proactive monitoring, and custom architecture.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="glass-panel rounded-xl p-4">
                <div className="font-mono-tech text-[11px] uppercase tracking-wider text-emerald-400 mb-1.5">
                  Strategic IT Audits
                </div>
                <p className="text-sm text-slate-300/90 leading-relaxed">
                  Forensic topology diagnostics uncovering single points of failure and ISO
                  27001:2002 compliance gaps.
                </p>
              </div>
              <div className="glass-panel rounded-xl p-4">
                <div className="font-mono-tech text-[11px] uppercase tracking-wider text-cyan-400 mb-1.5">
                  Continuous Monitoring
                </div>
                <p className="text-sm text-slate-300/90 leading-relaxed">
                  24/7 NOC &amp; SOC telemetry engineered to intercept anomalies before they affect
                  business continuity.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <div className="glass-panel rounded-2xl p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                <span className="font-mono-tech text-xs uppercase tracking-widest text-slate-400">
                  DEFENSE TELEMETRY
                </span>
                <span className="font-mono-tech text-xs text-emerald-400">
                  SYNC {String(progressPct).padStart(3, '0')}%
                </span>
              </div>

              <div className="space-y-3">
                <div
                  className={`flex items-start gap-3.5 p-3.5 rounded-xl border transition-all ${
                    phase === 'chaos'
                      ? 'bg-red-500/10 border-red-500/40 text-white'
                      : 'bg-white/[0.02] border-white/[0.05] text-slate-500'
                  }`}
                >
                  <ShieldAlert className={`w-4 h-4 mt-0.5 shrink-0 ${phase === 'chaos' ? 'text-red-400' : 'text-slate-600'}`} />
                  <div>
                    <div className="font-mono-tech text-xs uppercase tracking-wider">Legacy Fragmentation</div>
                    <p className="text-xs mt-1 opacity-85">Unmanaged endpoints and unencrypted lateral traffic.</p>
                  </div>
                </div>
                <div
                  className={`flex items-start gap-3.5 p-3.5 rounded-xl border transition-all ${
                    phase === 'intercept'
                      ? 'bg-cyan-500/10 border-cyan-400/40 text-white'
                      : 'bg-white/[0.02] border-white/[0.05] text-slate-500'
                  }`}
                >
                  <Activity className={`w-4 h-4 mt-0.5 shrink-0 ${phase === 'intercept' ? 'text-cyan-400' : 'text-slate-600'}`} />
                  <div>
                    <div className="font-mono-tech text-xs uppercase tracking-wider">Telemetry Interception</div>
                    <p className="text-xs mt-1 opacity-85">Deep packet inspection and automated anomaly quarantine.</p>
                  </div>
                </div>
                <div
                  className={`flex items-start gap-3.5 p-3.5 rounded-xl border transition-all ${
                    phase === 'locked'
                      ? 'bg-emerald-500/10 border-emerald-400/45 text-white'
                      : 'bg-white/[0.02] border-white/[0.05] text-slate-500'
                  }`}
                >
                  <Lock className={`w-4 h-4 mt-0.5 shrink-0 ${phase === 'locked' ? 'text-emerald-400' : 'text-slate-600'}`} />
                  <div>
                    <div className="font-mono-tech text-xs uppercase tracking-wider">Armored Hexagonal Shield</div>
                    <p className="text-xs mt-1 opacity-85">ISO 27001:2002-aligned perimeter locked for 24/7 uptime.</p>
                  </div>
                </div>
              </div>

              <div className="h-1 w-full bg-white/[0.06] rounded-full overflow-hidden">
                <div
                  className="h-full transition-all duration-150"
                  style={{
                    width: `${Math.max(8, progressPct)}%`,
                    background:
                      phase === 'chaos' ? '#ef4444' : phase === 'intercept' ? '#06b6d4' : '#10b981',
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 3: WHAT WE DO — CORE SERVICES PREVIEW */}
      <section ref={ch3Ref} className="relative z-10 py-28 site-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="font-mono-tech text-xs tracking-[0.16em] uppercase text-emerald-400 mb-3">
              WHAT WE DO
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.08]">
              Core Enterprise IT Services.
            </h2>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-emerald-300 hover:text-emerald-200"
          >
            <span>Explore Full Capabilities</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {CORE_SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.id] ?? Server
            const isFocused = hoveredService === service.id
            return (
              <Link
                key={service.id}
                to={`/services#${service.id}`}
                onMouseEnter={() => {
                  setHoveredService(service.id)
                  sceneState.current.hoveredServiceId = service.id
                }}
                onMouseLeave={() => {
                  setHoveredService(null)
                  sceneState.current.hoveredServiceId = null
                }}
                className={`${service.spanClass} group glass-panel glass-panel-hover rounded-2xl p-6 sm:p-7 flex flex-col justify-between ${
                  isFocused ? 'border-emerald-400/50 bg-[#0c141d]/85' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-emerald-400">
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
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-white/[0.06] text-xs font-mono-tech uppercase tracking-wider text-slate-400 group-hover:text-emerald-300">
                  <span>View Architecture</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      {/* CHAPTER 4: OUR PRODUCTS — ENTERPRISE SUITE PREVIEW */}
      <section ref={ch4Ref} className="relative z-10 py-28 site-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="font-mono-tech text-xs tracking-[0.16em] uppercase text-cyan-400 mb-3">
              OUR PRODUCTS
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.08]">
              Enterprise Hardware &amp; Software Suite.
            </h2>
          </div>
          <Link
            to="/products"
            className="btn-primary-glow inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm"
          >
            <span>View Full Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-6">
            <ProductHardwareCanvas activeId={previewProduct} />
          </div>
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ENTERPRISE_PRODUCTS.map((product) => {
              const Icon = PRODUCT_ICONS[product.id]
              const active = previewProduct === product.id
              return (
                <div
                  key={product.id}
                  onMouseEnter={() => setPreviewProduct(product.id)}
                  onClick={() => setPreviewProduct(product.id)}
                  className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                    active
                      ? 'bg-emerald-500/10 border-emerald-400/50'
                      : 'glass-panel hover:border-white/20'
                  }`}
                >
                  <div>
                    <Icon className={`w-5 h-5 mb-3 ${active ? 'text-emerald-400' : 'text-slate-400'}`} />
                    <h3 className="font-display text-lg font-semibold text-white mb-1.5">
                      {product.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed mb-4">{product.tagline}</p>
                  </div>
                  <Link
                    to="/products"
                    className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-wider text-emerald-300"
                  >
                    <span>Inspect Specs</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CHAPTER 5: WHY CHOOSE DRAGON TECHSOLUTIONS & CLIENT PROOF */}
      <section className="relative z-10 py-28 site-container">
        <div className="mb-14 max-w-2xl">
          <div className="font-mono-tech text-xs tracking-[0.16em] uppercase text-emerald-400 mb-3">
            WHY CHOOSE DRAGON TECHSOLUTIONS
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.08]">
            Verified Governance. Deterministic Uptime.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-white/[0.08] rounded-2xl overflow-hidden bg-[#070b12]/80 backdrop-blur-md mb-12">
          {TRUST_METRICS.map((m, idx) => (
            <div
              key={m.label}
              className={`p-7 ${idx !== 0 ? 'border-t sm:border-t-0 sm:border-l border-white/[0.08]' : ''}`}
            >
              <div className="font-display text-3xl sm:text-4xl font-bold text-white mb-1.5">
                {m.prefix ?? ''}
                {m.value}
                {m.suffix ?? ''}
              </div>
              <div className="text-sm font-semibold text-emerald-300">{m.label}</div>
              <div className="font-mono-tech text-[11px] text-slate-400 mt-1">{m.sub}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {TRUST_PILLARS.map((pillar) => (
            <div key={pillar.title} className="glass-panel glass-panel-hover rounded-2xl p-6">
              <h3 className="font-display text-lg font-semibold text-white mb-2">{pillar.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{pillar.desc}</p>
            </div>
          ))}
        </div>

        {/* Featured Client Testimonial */}
        <div className="glass-panel rounded-2xl p-8 mb-12 border-cyan-500/20">
          <Quote className="w-6 h-6 text-emerald-400 mb-4 opacity-80" />
          <p className="text-lg sm:text-xl text-slate-200 font-light leading-relaxed max-w-4xl mb-5">
            &ldquo;{FEATURED_TESTIMONIAL.quote}&rdquo;
          </p>
          <div className="text-sm font-semibold text-white">{FEATURED_TESTIMONIAL.author}</div>
          <div className="font-mono-tech text-xs text-slate-400 mt-0.5">
            {FEATURED_TESTIMONIAL.role}
          </div>
        </div>

        {/* Full-Width Conversion Banner */}
        <div className="glass-panel rounded-2xl p-8 sm:p-10 lg:p-12 border-emerald-500/25 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest text-emerald-400 mb-3">
              <ShieldCheck className="w-4 h-4" />
              <span>ISO 27001:2002 ENTERPRISE CONSULTATION</span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-3">
              Ready to Harden Your Enterprise Infrastructure?
            </h3>
            <p className="text-slate-300 text-sm sm:text-base font-light">
              Configure your required services, hardware modules, and metro hub to receive a
              tailored architecture proposal from our in-house engineers.
            </p>
          </div>
          <button
            onClick={() => onOpenQuote()}
            className="btn-primary-glow inline-flex items-center gap-3 px-7 py-4 rounded-xl text-sm sm:text-base shrink-0 cursor-pointer"
          >
            <Terminal className="w-4 h-4" />
            <span>Get a Quote</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  )
}

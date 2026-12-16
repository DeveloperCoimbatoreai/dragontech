import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ShieldCheck, Terminal } from 'lucide-react'
import { TRUST_METRICS, TRUST_PILLARS } from '../../data/content'

interface TrustChapterProps {
  onOpenQuote: () => void
}

function AnimatedCounter({
  target,
  prefix = '',
  suffix = '',
  decimals = 0,
  isStatic = false,
  start,
}: {
  target: number
  prefix?: string
  suffix?: string
  decimals?: number
  isStatic?: boolean
  start: boolean
}) {
  const [val, setVal] = useState(isStatic ? target : 0)

  useEffect(() => {
    if (!start || isStatic) return
    let frame = 0
    const duration = 1200
    const startTime = performance.now()

    const tick = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setVal(target * eased)
      if (progress < 1) {
        frame = requestAnimationFrame(tick)
      }
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [start, target, isStatic])

  const formatted = isStatic
    ? `${prefix}${target}${suffix}`
    : `${prefix}${decimals > 0 ? val.toFixed(decimals) : Math.round(val)}${suffix}`

  return <span>{formatted}</span>
}

export function TrustChapter({ onOpenQuote }: TrustChapterProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="iso"
      ref={sectionRef}
      className="relative z-10 py-28 site-container"
    >
      <div className="mb-14 max-w-2xl">
        <div className="font-mono-tech text-xs tracking-[0.16em] uppercase text-emerald-400 mb-3">
          WHY CHOOSE DRAGON TECHSOLUTIONS
        </div>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.08]">
          Verified Governance. Deterministic Uptime.
        </h2>
      </div>

      {/* High-Contrast Architectural Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-white/[0.08] rounded-2xl overflow-hidden bg-[#070b12]/80 backdrop-blur-md mb-12">
        {TRUST_METRICS.map((metric, idx) => (
          <div
            key={metric.label}
            className={`p-7 sm:p-8 flex flex-col justify-between ${
              idx !== 0 ? 'border-t sm:border-t-0 sm:border-l border-white/[0.08]' : ''
            }`}
          >
            <div className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight mb-2">
              <AnimatedCounter
                target={metric.value}
                prefix={metric.prefix}
                suffix={metric.suffix}
                decimals={metric.decimals}
                isStatic={metric.isStatic}
                start={visible}
              />
            </div>
            <div>
              <div className="text-sm font-semibold text-emerald-300">{metric.label}</div>
              <div className="font-mono-tech text-[11px] text-slate-400 mt-1">{metric.sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* 4 Architectural Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
        {TRUST_PILLARS.map((pillar) => (
          <div
            key={pillar.code}
            className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between"
          >
            <div>
              <h3 className="font-display text-lg font-semibold text-white mb-2">{pillar.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{pillar.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Conversion Terminal Banner */}
      <div className="glass-panel rounded-2xl p-8 sm:p-10 lg:p-12 relative overflow-hidden border-emerald-500/25">
        <div
          className="absolute inset-0 pointer-events-none opacity-40"
          style={{
            background:
              'radial-gradient(circle at 85% 20%, rgba(16,185,129,0.22), transparent 55%)',
          }}
        />
        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest text-emerald-400 mb-3">
              <ShieldCheck className="w-4 h-4" />
              <span>ISO 27001:2002 ENTERPRISE CONSULTATION</span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-3">
              Ready to Harden Your Enterprise Infrastructure?
            </h3>
            <p className="text-slate-300 text-sm sm:text-base font-light">
              Configure your required services, hardware modules, and metro hub in our interactive
              engineering terminal to receive a tailored architecture proposal.
            </p>
          </div>

          <button
            onClick={onOpenQuote}
            className="btn-primary-glow inline-flex items-center gap-3 px-7 py-4 rounded-xl text-sm sm:text-base shrink-0 cursor-pointer"
          >
            <Terminal className="w-4 h-4" />
            <span>Launch Quote Terminal</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  )
}

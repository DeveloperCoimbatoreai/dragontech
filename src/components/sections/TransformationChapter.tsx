import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Activity, Lock, ShieldAlert } from 'lucide-react'
import type { ScrollSceneState } from '../three/CyberCoreScene'

gsap.registerPlugin(ScrollTrigger)

interface TransformationChapterProps {
  scrollState: React.MutableRefObject<ScrollSceneState>
}

export function TransformationChapter({ scrollState }: TransformationChapterProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const [phase, setPhase] = useState<'chaos' | 'intercept' | 'locked'>('chaos')
  const [progressPct, setProgressPct] = useState(0)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: '+=160%',
        pin: window.innerWidth >= 1024,
        scrub: 0.6,
        onUpdate: (self) => {
          const p = self.progress
          scrollState.current.chapter2Progress = p
          setProgressPct(Math.round(p * 100))
          if (p < 0.35) {
            setPhase('chaos')
          } else if (p < 0.72) {
            setPhase('intercept')
          } else {
            setPhase('locked')
          }
        },
        onLeave: () => {
          scrollState.current.chapter2Progress = 1
        },
        onLeaveBack: () => {
          scrollState.current.chapter2Progress = 0
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [scrollState])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative z-10 min-h-screen flex items-center py-24 site-container"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center w-full">
        {/* Left Narrative Column */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 font-mono-tech text-xs tracking-[0.16em] uppercase text-cyan-400">
            <span>TRANSFORMATION ARCHITECTURE</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.1]">
            Eliminating Downtime in a Complex Digital World.
          </h2>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-light">
            Fragmented legacy servers, unpatched endpoints, and siloed networks expose modern
            enterprises to silent operational risk. Dragon TechSolutions acts as your strategic
            engineering partner—conducting forensic IT audits and re-architecting vulnerable
            environments into continuously monitored, zero-risk ecosystems.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="glass-panel rounded-xl p-4">
              <div className="font-mono-tech text-[11px] uppercase tracking-wider text-emerald-400 mb-1.5">
                Proactive IT Audits
              </div>
              <p className="text-sm text-slate-300/90 leading-relaxed">
                Deep topology diagnostics uncovering bottlenecks, single points of failure, and
                ISO 27001 compliance gaps before they impact uptime.
              </p>
            </div>
            <div className="glass-panel rounded-xl p-4">
              <div className="font-mono-tech text-[11px] uppercase tracking-wider text-cyan-400 mb-1.5">
                Custom Engineering
              </div>
              <p className="text-sm text-slate-300/90 leading-relaxed">
                Bespoke hardware, virtualization, and perimeter defense engineered by our in-house
                architects for deterministic performance.
              </p>
            </div>
          </div>
        </div>

        {/* Right Telemetry HUD Column (leaves center-right open for 3D morphing) */}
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

            {/* Phase Indicators */}
            <div className="space-y-3">
              <div
                className={`flex items-start gap-3.5 p-3.5 rounded-xl border transition-all duration-300 ${
                  phase === 'chaos'
                    ? 'bg-red-500/10 border-red-500/40 text-white'
                    : 'bg-white/[0.02] border-white/[0.05] text-slate-500'
                }`}
              >
                <ShieldAlert
                  className={`w-4 h-4 mt-0.5 shrink-0 ${
                    phase === 'chaos' ? 'text-red-400' : 'text-slate-600'
                  }`}
                />
                <div>
                  <div className="font-mono-tech text-xs uppercase tracking-wider">
                    Legacy Fragmentation
                  </div>
                  <p className="text-xs mt-1 leading-relaxed opacity-85">
                    Unencrypted lateral traffic and unmanaged endpoints creating high-latency blind
                    spots.
                  </p>
                </div>
              </div>

              <div
                className={`flex items-start gap-3.5 p-3.5 rounded-xl border transition-all duration-300 ${
                  phase === 'intercept'
                    ? 'bg-cyan-500/10 border-cyan-400/40 text-white'
                    : 'bg-white/[0.02] border-white/[0.05] text-slate-500'
                }`}
              >
                <Activity
                  className={`w-4 h-4 mt-0.5 shrink-0 ${
                    phase === 'intercept' ? 'text-cyan-400' : 'text-slate-600'
                  }`}
                />
                <div>
                  <div className="font-mono-tech text-xs uppercase tracking-wider">
                    Telemetry Interception
                  </div>
                  <p className="text-xs mt-1 leading-relaxed opacity-85">
                    Real-time packet inspection, VLAN segmentation, and automated anomaly quarantine.
                  </p>
                </div>
              </div>

              <div
                className={`flex items-start gap-3.5 p-3.5 rounded-xl border transition-all duration-300 ${
                  phase === 'locked'
                    ? 'bg-emerald-500/10 border-emerald-400/45 text-white'
                    : 'bg-white/[0.02] border-white/[0.05] text-slate-500'
                }`}
              >
                <Lock
                  className={`w-4 h-4 mt-0.5 shrink-0 ${
                    phase === 'locked' ? 'text-emerald-400' : 'text-slate-600'
                  }`}
                />
                <div>
                  <div className="font-mono-tech text-xs uppercase tracking-wider">
                    Armored Hexagonal Shield
                  </div>
                  <p className="text-xs mt-1 leading-relaxed opacity-85">
                    ISO 27001:2002-aligned perimeter locked with 24/7 NOC & SOC resilience.
                  </p>
                </div>
              </div>
            </div>

            {/* Progress bar */}
            <div className="h-1 w-full bg-white/[0.06] rounded-full overflow-hidden">
              <div
                className="h-full transition-all duration-150"
                style={{
                  width: `${Math.max(8, progressPct)}%`,
                  background:
                    phase === 'chaos'
                      ? '#ef4444'
                      : phase === 'intercept'
                        ? '#06b6d4'
                        : '#10b981',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Activity,
  ArrowRight,
  ArrowRightLeft,
  Briefcase,
  Cloud,
  Cpu,
  Database,
  Eye,
  FileSearch,
  Fish,
  Gauge,
  Globe,
  GlobeLock,
  HardDrive,
  Headphones,
  Laptop,
  Layers,
  Lock,
  MailCheck,
  Network,
  RefreshCw,
  Scale,
  Server,
  Shield,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
  UserCheck,
  Video,
  Workflow,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import { EXECUTION_STAGES, SERVICE_DOMAINS, type SubService } from '../data/dragonData'

gsap.registerPlugin(ScrollTrigger)

interface ServicesPageProps {
  onOpenQuote: (preset?: string) => void
}

const ICON_MAP: Record<SubService['icon'], LucideIcon> = {
  Briefcase,
  Layers,
  Cloud,
  HardDrive,
  Server,
  Network,
  Globe,
  Lock,
  ShieldAlert,
  Shield,
  Laptop,
  MailCheck,
  Database,
  Eye,
  Scale,
  RefreshCw,
  Gauge,
  TrendingUp,
  ArrowRightLeft,
  Workflow,
  Wrench,
  Cpu,
  Headphones,
  Video,
  Fish,
  FileSearch,
  Activity,
  ShieldCheck,
  GlobeLock,
  UserCheck,
}

export function ServicesPage({ onOpenQuote }: ServicesPageProps) {
  const [selectedDomain, setSelectedDomain] = useState<string>('all')
  const containerRef = useRef<HTMLDivElement>(null)

  const visibleDomains =
    selectedDomain === 'all'
      ? SERVICE_DOMAINS
      : SERVICE_DOMAINS.filter((d) => d.id === selectedDomain)

  // Smooth catchy transition on filter switch + scroll-triggered card intro animations
  useEffect(() => {
    const scope = containerRef.current
    if (!scope) return

    const ctx = gsap.context(() => {
      // Animate domain banners smoothly on switch
      gsap.fromTo(
        '.service-domain-banner',
        { y: 24, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      )

      // Set initial hidden state for cards, then reveal in staggered batches on scroll
      gsap.set('.service-reveal-card', { y: 32, opacity: 0, scale: 0.96 })

      ScrollTrigger.batch('.service-reveal-card', {
        start: 'top 90%',
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            stagger: 0.06,
            ease: 'power3.out',
            clearProps: 'transform',
          })
        },
      })

      ScrollTrigger.refresh()
    }, containerRef)

    return () => ctx.revert()
  }, [selectedDomain])

  return (
    <div ref={containerRef} className="bg-[#F4F5F7] text-[#0E1116] pt-32 pb-24">
      {/* Page Header */}
      <section className="site-container mb-12 max-w-4xl">
        <div className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#E11D48] mb-3">
          ENTERPRISE SERVICE ARCHITECTURE
        </div>
        <h1 className="font-syne text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.02] mb-5">
          Comprehensive IT, Security &amp; Communications Engineering.
        </h1>
        <p className="text-base sm:text-lg text-[#525B68] leading-relaxed">
          Explore our five specialized enterprise practices—spanning 30 end-to-end IT
          infrastructure, cybersecurity, systems management, and communications services.
        </p>
      </section>

      {/* Domain Filter Bar */}
      <section className="site-container mb-14">
        <div className="flex flex-wrap gap-2.5">
          <button
            onClick={() => setSelectedDomain('all')}
            className={`px-4 py-2.5 rounded-[12px] text-xs font-mono-tech uppercase tracking-wider border transition-all duration-200 active:scale-95 cursor-pointer ${
              selectedDomain === 'all'
                ? 'bg-[#E11D48] text-white border-[#E11D48] shadow-[0_0_20px_rgba(225,29,72,0.5)] scale-[1.02]'
                : 'bg-white text-[#525B68] border-[#0E1116]/12 hover:border-[#E11D48] hover:-translate-y-0.5'
            }`}
          >
            All Practices (30)
          </button>
          {SERVICE_DOMAINS.map((domain) => {
            const active = selectedDomain === domain.id
            return (
              <button
                key={domain.id}
                onClick={() => setSelectedDomain(domain.id)}
                className={`px-4 py-2.5 rounded-[12px] text-xs font-mono-tech uppercase tracking-wider border transition-all duration-200 active:scale-95 cursor-pointer ${
                  active
                    ? 'bg-[#E11D48] text-white border-[#E11D48] shadow-[0_0_20px_rgba(225,29,72,0.5)] scale-[1.02]'
                    : 'bg-white text-[#525B68] border-[#0E1116]/12 hover:border-[#E11D48] hover:-translate-y-0.5'
                }`}
              >
                {domain.title}
              </button>
            )
          })}
        </div>
      </section>

      {/* 5 Architectural Service Domains */}
      <div className="site-container space-y-20 mb-24">
        {visibleDomains.map((domain) => (
          <section key={`${selectedDomain}-${domain.id}`} id={domain.id} className="space-y-6">
            {/* Domain Hero Banner */}
            <div className="service-domain-banner bg-white rounded-[12px] border border-[#0E1116]/10 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
              <div className="lg:col-span-7 p-6 sm:p-10 space-y-4">
                <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-widest text-[#E11D48]">
                  <span>{domain.services.length} SPECIALIZED SERVICES</span>
                </div>
                <h2 className="font-syne text-2xl sm:text-4xl font-bold leading-tight">
                  {domain.title}
                </h2>
                <p className="text-sm sm:text-base text-[#525B68] leading-relaxed max-w-2xl">
                  {domain.tagline}
                </p>
                <button
                  onClick={() => onOpenQuote(domain.title)}
                  className="btn-crimson inline-flex items-center gap-2 px-5 py-2.5 rounded-[12px] text-xs font-mono-tech uppercase tracking-wider cursor-pointer"
                >
                  <span>Request Practice Proposal</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              <div className="lg:col-span-5 h-52 lg:h-full min-h-[220px] overflow-hidden bg-[#0E1116]">
                <img
                  src={domain.image}
                  alt={domain.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Sub-Services Card Grid — Dynamic Columns, Zero Empty Gaps */}
            <div
              className={`grid gap-3 sm:gap-5 ${
                domain.services.length === 2 ? 'grid-cols-2' : 'grid-cols-2 lg:grid-cols-3'
              }`}
            >
              {domain.services.map((srv, idx) => {
                const Icon = ICON_MAP[srv.icon]
                const isLastOddMobile =
                  idx === domain.services.length - 1 && domain.services.length % 2 === 1
                const isLastDesktopRemainder1 =
                  idx === domain.services.length - 1 && domain.services.length % 3 === 1
                const spanClass = isLastDesktopRemainder1
                  ? 'col-span-2 lg:col-span-3'
                  : isLastOddMobile
                    ? 'col-span-2 lg:col-span-1'
                    : ''
                return (
                  <div
                    key={srv.title}
                    className={`${spanClass} service-reveal-card group bg-white rounded-[12px] p-4 sm:p-6 border border-[#0E1116]/10 hover:border-[#E11D48] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between`}
                  >
                    <div>
                      <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-[12px] bg-[#E11D48]/10 border border-[#E11D48]/25 flex items-center justify-center text-[#E11D48] mb-3.5 sm:mb-5 group-hover:bg-[#E11D48] group-hover:text-white transition-colors">
                        <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                      </div>
                      <h3 className="font-display text-sm sm:text-xl font-bold leading-snug mb-2">
                        {srv.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#525B68] leading-relaxed mb-4 sm:mb-6">
                        {srv.description}
                      </p>
                    </div>

                    <div className="pt-3 sm:pt-4 border-t border-[#0E1116]/8">
                      <button
                        onClick={() => onOpenQuote(srv.title)}
                        className="inline-flex items-center gap-1 sm:gap-1.5 font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-wider text-[#E11D48] hover:underline cursor-pointer"
                      >
                        <span>Enquire</span>
                        <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        ))}
      </div>

      {/* Execution Blueprint */}
      <section className="site-container">
        <div className="bg-[#0E1116] text-white rounded-[12px] p-8 sm:p-12 swiss-grid-dark">
          <div className="mb-10">
            <div className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#E11D48] mb-2">
              EXECUTION BLUEPRINT
            </div>
            <h2 className="font-syne text-3xl sm:text-4xl font-bold">
              Deterministic Four-Stage Delivery.
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {EXECUTION_STAGES.map((stage) => (
              <div
                key={stage.title}
                className="liquid-glass-dark rounded-[12px] p-5 sm:p-6 border border-white/10"
              >
                <div className="w-8 h-[2px] bg-[#E11D48] mb-4" />
                <h3 className="font-syne text-lg sm:text-xl font-bold mb-2">{stage.title}</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{stage.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, ArrowUpRight, CheckCircle2, Quote } from 'lucide-react'
import {
  CLIENT_TESTIMONIAL,
  DRAGON_COMPANY,
  MARQUEE_ITEMS,
  PILLARS,
  PRODUCT_FAMILIES,
  SERVICE_LAYERS,
} from '../data/dragonData'
import { DisassemblyGridCanvas } from '../components/ui/DisassemblyGridCanvas'
import { ConstellationCanvas } from '../components/ui/ConstellationCanvas'
import { CircuitPulseCanvas } from '../components/ui/CircuitPulseCanvas'

gsap.registerPlugin(ScrollTrigger)

interface HomePageProps {
  onHeaderDarkChange: (isDark: boolean) => void
}

export function HomePage({ onHeaderDarkChange }: HomePageProps) {
  const heroRef = useRef<HTMLElement>(null)
  const heroMediaRef = useRef<HTMLDivElement>(null)
  const heroTextRef = useRef<HTMLDivElement>(null)
  const disassemblyRef = useRef<HTMLElement>(null)
  const horizWrapRef = useRef<HTMLElement>(null)
  const horizTrackRef = useRef<HTMLDivElement>(null)

  const [activeSplitIdx, setActiveSplitIdx] = useState(0)

  useEffect(() => {
    const mm = gsap.matchMedia()

    // Desktop-only scroll animations (keeps mobile native scrolling silky smooth)
    mm.add('(min-width: 1024px)', () => {
      // 1. Hero trailing-to-center scroll animation
      if (heroRef.current && heroMediaRef.current && heroTextRef.current) {
        gsap.to(heroMediaRef.current, {
          xPercent: -42,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.7,
          },
        })
        gsap.to(heroTextRef.current, {
          y: -60,
          opacity: 0.15,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: '70% top',
            scrub: 0.7,
          },
        })
      }

      // 2. Scroll-Scrubbed Horizontal Track (Products)
      if (horizWrapRef.current && horizTrackRef.current) {
        const track = horizTrackRef.current
        const getScrollAmount = () => -(track.scrollWidth - window.innerWidth + 96)

        gsap.to(track, {
          x: getScrollAmount,
          ease: 'none',
          scrollTrigger: {
            trigger: horizWrapRef.current,
            start: 'top top',
            end: () => `+=${Math.abs(getScrollAmount())}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        })
      }
    })

    // Adaptive header color on dark Disassembly section (all viewports)
    const headerTrigger = disassemblyRef.current
      ? ScrollTrigger.create({
          trigger: disassemblyRef.current,
          start: 'top 12%',
          end: 'bottom 12%',
          onEnter: () => onHeaderDarkChange(true),
          onEnterBack: () => onHeaderDarkChange(true),
          onLeave: () => onHeaderDarkChange(false),
          onLeaveBack: () => onHeaderDarkChange(false),
        })
      : null

    return () => {
      onHeaderDarkChange(false)
      headerTrigger?.kill()
      mm.revert()
    }
  }, [onHeaderDarkChange])

  // Sticky Split-Screen Scroll-Synced Visual Swap observer
  useEffect(() => {
    const els = document.querySelectorAll('[data-split-index]')
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-split-index'))
            if (!Number.isNaN(idx)) setActiveSplitIdx(idx)
          }
        })
      },
      { rootMargin: '-35% 0px -35% 0px', threshold: 0.1 }
    )
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <div className="bg-[#F4F5F7] text-[#0E1116]">
      {/* =========================================================
          1. HERO SECTION — White in Day Mode / Dark Navy in Night Mode
          ========================================================= */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden bg-white text-[#0E1116] hero-surface transition-colors duration-300"
      >
        <ConstellationCanvas contained />
        <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-center w-full relative z-10">
          <div ref={heroTextRef} className="lg:col-span-6 relative z-10">
            <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] sm:text-xs uppercase tracking-[0.16em] text-[#E11D48] mb-5">
              <span className="w-2 h-2 rounded-full bg-[#E11D48]" />
              <span>{DRAGON_COMPANY.authorizedSubtitle}</span>
            </div>

            <h1 className="font-syne text-5xl sm:text-6xl lg:text-[72px] font-bold leading-[0.98] tracking-tight text-[#0E1116] mb-6">
              Seamless IT Integration for Every Industry.
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-[#525B68] max-w-xl leading-relaxed font-normal mb-9">
              Enterprise virtualization, hybrid cloud resilience, and ISO 27001:2002-certified
              security engineered by our in-house architects for over a decade.
            </p>

            {/* Partner Buttons -> Navigate directly to Enquiry Page */}
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/contact?partner=Commando+Networks"
                className="btn-crimson inline-flex items-center gap-2 px-6 py-4 rounded-[12px] text-sm sm:text-base font-medium"
              >
                <span>Commando Networks</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/contact?partner=Cisco+Partner"
                className="liquid-glass-light inline-flex items-center gap-2 px-6 py-4 rounded-[12px] text-sm sm:text-base font-medium hover:border-[#E11D48] transition-colors"
              >
                <span>Cisco Partner</span>
                <ArrowRight className="w-4 h-4 text-[#E11D48]" />
              </Link>
            </div>
          </div>

          {/* Trailing Hero Showcase Image — Cleanly Styled for Both Light & Dark Modes */}
          <div ref={heroMediaRef} className="lg:col-span-6 relative z-10 will-change-transform">
            <div className="rounded-[12px] p-4 sm:p-6 liquid-glass-light border border-[#0E1116]/10 shadow-2xl">
              <img
                src={DRAGON_COMPANY.heroImage}
                alt="Authorized Cisco & Commando Networks Enterprise Hardware"
                className="w-full h-auto object-contain drop-shadow-[0_18px_36px_rgba(0,0,0,0.28)]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          2. CONTINUOUS INFINITE MARQUEE
          ========================================================= */}
      <div className="bg-[#0E1116] text-white py-5 overflow-hidden border-y border-white/10">
        <div className="animate-marquee flex items-center gap-12">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-12 font-mono-tech text-xs sm:text-sm uppercase tracking-[0.22em] text-slate-300 whitespace-nowrap"
            >
              <span>{item}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#E11D48]" />
            </div>
          ))}
        </div>
      </div>

      {/* =========================================================
          3. THE DISASSEMBLY — Technical Grid + Signal Ripples (#07101f)
          ========================================================= */}
      <section
        ref={disassemblyRef}
        className="relative overflow-hidden bg-[#07101f] text-white py-28"
      >
        <DisassemblyGridCanvas />
        <div className="site-container relative z-10">
          <div className="max-w-3xl mb-14">
            <div className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#E11D48] mb-3">
              THE DISASSEMBLY
            </div>
            <h2 className="font-syne text-4xl sm:text-5xl font-bold leading-[1.04] mb-5">
              Eliminating Downtime Through Precision Engineering.
            </h2>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-light">
              With over a decade of in-house expertise, Dragon TechSolutions executes forensic
              Strategic IT Audits and proactive 24/7 monitoring—transforming fragmented setups into
              resilient enterprise infrastructure.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
            {SERVICE_LAYERS.map((service, idx) => (
              <Link
                key={service.id}
                to="/services"
                className={`${idx === SERVICE_LAYERS.length - 1 ? 'col-span-2 lg:col-span-2' : ''} group rounded-[12px] overflow-hidden bg-[#151A22] border border-white/10 hover:border-[#E11D48] transition-all flex flex-col`}
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#0E1116]">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-sm sm:text-xl font-bold text-white mb-1.5 sm:mb-2 group-hover:text-[#E11D48] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed line-clamp-3 sm:line-clamp-none">
                      {service.shortDesc}
                    </p>
                  </div>
                  <div className="pt-3 sm:pt-4 mt-4 sm:mt-5 border-t border-white/10 flex items-center justify-between font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-wider text-slate-300">
                    <span>Explore</span>
                    <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#E11D48]" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          4. STICKY SPLIT-SCREEN — Circuit Board / Data Pulse Backdrop
          ========================================================= */}
      <section className="relative overflow-x-clip py-28">
        <CircuitPulseCanvas />
        <div className="site-container relative z-10">
        <div className="max-w-2xl mb-16">
          <div className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#E11D48] mb-3">
            MODULAR CAPABILITIES
          </div>
          <h2 className="font-syne text-4xl sm:text-5xl font-bold leading-[1.04]">
            Engineered Across Every Layer of Your Enterprise.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Scrollable Text Blocks */}
          <div className="lg:col-span-5 space-y-16">
            {SERVICE_LAYERS.map((srv, idx) => {
              const active = activeSplitIdx === idx
              return (
                <div
                  key={srv.id}
                  data-split-index={idx}
                  className={`p-7 rounded-2xl border transition-all duration-300 ${
                    active
                      ? 'bg-white border-[#E11D48] shadow-md'
                      : 'bg-white/60 border-[#0E1116]/10 opacity-75'
                  }`}
                >
                  <h3 className="font-syne text-2xl sm:text-3xl font-bold mb-3">{srv.title}</h3>
                  <p className="text-sm sm:text-base text-[#525B68] leading-relaxed mb-5">
                    {srv.fullDesc}
                  </p>
                  <ul className="space-y-2">
                    {srv.deliverables.slice(0, 3).map((d) => (
                      <li key={d} className="flex items-start gap-2.5 text-sm text-[#0E1116]">
                        <CheckCircle2 className="w-4 h-4 text-[#E11D48] shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>

          {/* Right Sticky Scroll-Synced 4K Image Frame */}
          <div className="lg:col-span-7 lg:sticky lg:top-28">
            <div className="relative rounded-3xl overflow-hidden border border-[#0E1116]/10 shadow-xl aspect-[16/11] bg-[#0E1116]">
              {SERVICE_LAYERS.map((srv, idx) => (
                <img
                  key={srv.id}
                  src={srv.image}
                  alt={srv.title}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                    activeSplitIdx === idx ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
                  }`}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E1116]/75 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[#E11D48] mb-1">
                  ACTIVE ARCHITECTURE
                </div>
                <div className="font-syne text-2xl sm:text-3xl font-bold">
                  {SERVICE_LAYERS[activeSplitIdx]?.title}
                </div>
              </div>
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* =========================================================
          5. SCROLL-SCRUBBED HORIZONTAL TRACK (Enterprise Products)
          ========================================================= */}
      <section
        ref={horizWrapRef}
        className="relative bg-[#0E1116] text-white py-24 lg:h-screen lg:flex lg:flex-col lg:justify-center overflow-hidden"
      >
        <div className="site-container mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#E11D48] mb-2">
              HARDWARE &amp; SOFTWARE STUDIO
            </div>
            <h2 className="font-syne text-3xl sm:text-5xl font-bold">
              Enterprise Product Suite.
            </h2>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest text-slate-300 hover:text-[#E11D48]"
          >
            <span>Open Full Catalog</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div
          ref={horizTrackRef}
          className="grid grid-cols-2 lg:flex lg:flex-row gap-3 sm:gap-6 site-container lg:max-w-none lg:px-12 will-change-transform"
        >
          {PRODUCT_FAMILIES.map((prod) => (
            <Link
              key={prod.id}
              to="/products"
              className="group lg:w-[540px] shrink-0 rounded-3xl overflow-hidden bg-[#151A22] border border-white/10 hover:border-[#E11D48] transition-all flex flex-col"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={prod.image}
                  alt={prod.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-7 flex-1 flex flex-col justify-between">
                <div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#E11D48] mb-2">
                    {prod.code}
                  </div>
                  <h3 className="font-syne text-2xl font-bold text-white mb-2">{prod.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{prod.subtitle}</p>
                </div>
                <div className="pt-5 mt-6 border-t border-white/10 flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-wider text-slate-300 group-hover:text-white">
                  <span>Inspect Specifications</span>
                  <ArrowUpRight className="w-4 h-4 text-[#E11D48]" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* =========================================================
          6. STACKING / OVERLAPPING CARDS ("Why Choose Dragon TechSolutions?")
          ========================================================= */}
      <section className="py-28 site-container">
        <div className="max-w-2xl mb-16">
          <div className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#E11D48] mb-3">
            WHY CHOOSE DRAGON TECHSOLUTIONS
          </div>
          <h2 className="font-syne text-4xl sm:text-5xl font-bold leading-[1.04]">
            Built for Deterministic Uptime.
          </h2>
        </div>

        <div className="space-y-8">
          {PILLARS.map((pillar, idx) => (
            <div
              key={pillar.title}
              style={{ top: `${96 + idx * 24}px` }}
              className="sticky bg-white rounded-3xl border border-[#0E1116]/12 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center"
            >
              <div className="lg:col-span-6 p-8 sm:p-12 space-y-4">
                <div className="w-10 h-[2px] bg-[#E11D48]" />
                <h3 className="font-syne text-3xl sm:text-4xl font-bold">{pillar.title}</h3>
                <p className="text-base sm:text-lg text-[#525B68] leading-relaxed">{pillar.desc}</p>
              </div>
              <div className="lg:col-span-6 h-64 lg:h-80 overflow-hidden">
                <img
                  src={pillar.image}
                  alt={pillar.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================
          7. STANDARD VERTICAL SCROLL — Testimonial & Portals
          ========================================================= */}
      <section className="pb-28 site-container space-y-12">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#0E1116]/10">
          <Quote className="w-7 h-7 text-[#E11D48] mb-5" />
          <p className="font-display text-xl sm:text-3xl font-medium leading-relaxed max-w-4xl mb-6">
            &ldquo;{CLIENT_TESTIMONIAL.quote}&rdquo;
          </p>
          <div className="text-sm font-semibold">{CLIENT_TESTIMONIAL.author}</div>
          <div className="font-mono-tech text-xs text-[#525B68] mt-0.5">
            {CLIENT_TESTIMONIAL.title}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-6">
          <Link
            to="/services"
            className="group bg-[#0E1116] text-white rounded-[12px] p-5 sm:p-12 flex flex-col justify-between min-h-[240px] sm:min-h-[340px] border border-white/10 hover:border-[#E11D48] transition-all"
          >
            <div>
              <div className="flex items-center justify-between mb-4 sm:mb-6">
                <span className="font-mono-tech text-[10px] sm:text-xs uppercase tracking-[0.18em] text-[#E11D48]">
                  WHAT WE DO
                </span>
                <ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6 text-slate-400 group-hover:text-[#E11D48] transition-colors" />
              </div>
              <h3 className="font-syne text-lg sm:text-4xl font-bold mb-2 sm:mb-4">
                Modular Enterprise IT Services.
              </h3>
              <p className="text-xs sm:text-sm text-slate-400">
                IT Infrastructure, Cloud Services, Security Solutions, Systems Management &amp;
                Unified Communications.
              </p>
            </div>
            <div className="pt-4 sm:pt-6 mt-4 sm:mt-6 border-t border-white/10 font-mono-tech text-[10px] sm:text-xs uppercase tracking-widest text-slate-300">
              EXPLORE SERVICES →
            </div>
          </Link>

          <Link
            to="/products"
            className="group bg-white text-[#0E1116] rounded-[12px] p-5 sm:p-12 flex flex-col justify-between min-h-[240px] sm:min-h-[340px] border border-[#0E1116]/12 hover:border-[#E11D48] transition-all"
          >
            <div>
              <div className="flex items-center justify-between mb-4 sm:mb-6">
                <span className="font-mono-tech text-[10px] sm:text-xs uppercase tracking-[0.18em] text-[#E11D48]">
                  OUR PRODUCTS
                </span>
                <ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6 text-[#525B68] group-hover:text-[#E11D48] transition-colors" />
              </div>
              <h3 className="font-syne text-lg sm:text-4xl font-bold mb-2 sm:mb-4">
                Enterprise Hardware &amp; Software Studio.
              </h3>
              <p className="text-xs sm:text-sm text-[#525B68]">
                Servers &amp; Storage, Network Appliances, Email Solutions, Antivirus &amp; Rentals.
              </p>
            </div>
            <div className="pt-4 sm:pt-6 mt-4 sm:mt-6 border-t border-[#0E1116]/10 font-mono-tech text-[10px] sm:text-xs uppercase tracking-widest text-[#525B68]">
              EXPLORE PRODUCTS →
            </div>
          </Link>
        </div>
      </section>
    </div>
  )
}

import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, MapPin, ShieldCheck } from 'lucide-react'
import { OFFICE_HUBS, TRUST_PILLARS } from '../data/companyData'

const ISO_PILLARS = [
  {
    title: 'Data Protection & Confidentiality',
    desc: 'Strict access governance, encryption-at-rest and in-transit, and zero-trust network segmentation safeguarding mission-critical enterprise assets.',
  },
  {
    title: 'Proactive Risk Management',
    desc: 'Continuous vulnerability assessments, forensic IT audits, and documented incident response playbooks minimizing operational exposure.',
  },
  {
    title: 'Audited Continuous Compliance',
    desc: 'Standardized ISMS processes verified against ISO 27001:2002 controls, ensuring audit-readiness across manufacturing, fintech, and healthcare.',
  },
]

export function AboutPage() {
  return (
    <div className="relative z-10 pt-32 pb-24 site-container space-y-24">
      {/* Header */}
      <section className="max-w-3xl">
        <div className="font-mono-tech text-xs tracking-[0.16em] uppercase text-emerald-400 mb-3">
          ORGANIZATION &amp; HERITAGE
        </div>
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.06] mb-6">
          Over a Decade of Engineering{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-cyan-300">
            Resilient Operations
          </span>{' '}
          Across India.
        </h1>
        <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-light">
          Dragon TechSolutions empowers seamless enterprise operations across Chennai, Hyderabad,
          and Bangalore through strategic IT audits, custom infrastructure engineering, and
          ISO 27001:2002-certified cybersecurity governance.
        </p>
      </section>

      {/* ISO 27001:2002 Compliance Spotlight */}
      <section className="glass-panel rounded-2xl p-8 sm:p-10 lg:p-12 border-emerald-500/25">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 mb-8 border-b border-white/[0.08]">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest text-emerald-400 mb-3">
              <ShieldCheck className="w-4 h-4" />
              <span>ISO 27001:2002 COMPLIANCE SPOTLIGHT</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Security Embedded Into Every Layer of Delivery.
            </h2>
          </div>
          <Link
            to="/contact"
            className="btn-primary-glow inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm shrink-0"
          >
            <span>Request Compliance Audit</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ISO_PILLARS.map((item) => (
            <div key={item.title} className="p-5 rounded-xl bg-white/[0.025] border border-white/[0.06]">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 mb-3" />
              <h3 className="font-display text-lg font-semibold text-white mb-2">{item.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4 Core Differentiators */}
      <section>
        <div className="max-w-2xl mb-10">
          <div className="font-mono-tech text-xs tracking-[0.16em] uppercase text-cyan-400 mb-3">
            CORE DIFFERENTIATORS
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Why Enterprises Standardize on Dragon TechSolutions.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {TRUST_PILLARS.map((pillar) => (
            <div key={pillar.title} className="glass-panel glass-panel-hover rounded-2xl p-6">
              <h3 className="font-display text-lg font-semibold text-white mb-2">{pillar.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Regional Footprint Cards */}
      <section>
        <div className="max-w-2xl mb-10">
          <div className="font-mono-tech text-xs tracking-[0.16em] uppercase text-emerald-400 mb-3">
            REGIONAL FOOTPRINT
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Three Strategic Metro Hubs Across South India.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {OFFICE_HUBS.map((hub) => (
            <div key={hub.id} className="glass-panel glass-panel-hover rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-[11px] uppercase tracking-wider text-emerald-400">
                  {hub.tag}
                </span>
                <MapPin className="w-4 h-4 text-cyan-400" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold text-white mb-1">{hub.city}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{hub.address}</p>
              </div>
              <div className="pt-3 border-t border-white/[0.06] font-mono-tech text-xs text-slate-400 space-y-1">
                <div>{hub.phone}</div>
                <div className="text-cyan-300">{hub.email}</div>
                <div className="text-[10px] text-slate-500">{hub.latLng}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

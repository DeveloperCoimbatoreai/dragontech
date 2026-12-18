import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, MapPin, ShieldCheck, Users } from 'lucide-react'
import {
  DRAGON_COMPANY,
  HERITAGE_TIMELINE,
  ISO_PROTOCOLS,
  METRO_HUBS,
  type MetroHub,
} from '../data/dragonData'

export function AboutPage() {
  const [activeHub, setActiveHub] = useState<MetroHub['id']>('chennai')
  const selectedHub = METRO_HUBS.find((h) => h.id === activeHub) ?? METRO_HUBS[0]

  return (
    <div className="bg-[#F4F5F7] text-[#0E1116] pt-32 pb-24">
      {/* Header + 4K South India Enterprise Campus Visual */}
      <section className="site-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-24">
        <div className="lg:col-span-6 space-y-6">
          <div className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#E11D48]">
            HERITAGE, PEOPLE &amp; ISO RIGOR
          </div>
          <h1 className="font-syne text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.02]">
            Over a Decade of Architectural IT Precision.
          </h1>
          <p className="text-base sm:text-lg text-[#525B68] leading-relaxed">
            Dragon TechSolutions partners with enterprises across Chennai, Hyderabad, and
            Bangalore—combining in-house engineering discipline, ISO 27001:2002 governance, and
            proactive IT audits to eliminate operational downtime.
          </p>
          <div className="flex flex-wrap gap-2.5 pt-2">
            {METRO_HUBS.map((hub) => (
              <button
                key={hub.id}
                onClick={() => setActiveHub(hub.id)}
                className={`px-4 py-2 rounded-lg font-mono-tech text-xs uppercase tracking-wider border transition-all cursor-pointer ${
                  activeHub === hub.id
                    ? 'bg-[#0E1116] text-white border-[#0E1116]'
                    : 'bg-white text-[#525B68] border-[#0E1116]/12 hover:border-[#E11D48]'
                }`}
              >
                {hub.city}
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative rounded-3xl overflow-hidden border border-[#0E1116]/10 shadow-xl aspect-[16/10] bg-[#0E1116]">
            <img
              src={DRAGON_COMPANY.campusImage}
              alt="Dragon TechSolutions South India Enterprise Hub"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0E1116]/75 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
              <div>
                <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#E11D48]">
                  {selectedHub.role}
                </div>
                <div className="font-syne text-2xl font-bold">{selectedHub.city} Hub</div>
              </div>
              <div className="font-mono-tech text-[10px] text-slate-300">{selectedHub.coords}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Over a Decade of Trust — Editorial Timeline */}
      <section className="site-container mb-24">
        <div className="mb-12">
          <div className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#E11D48] mb-2">
            TIMELINE
          </div>
          <h2 className="font-syne text-3xl sm:text-4xl font-bold">Over a Decade of Trust.</h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {HERITAGE_TIMELINE.map((item) => (
            <div
              key={item.year}
              className="bg-white rounded-[12px] p-4 sm:p-6 border border-[#0E1116]/10 flex flex-col justify-between"
            >
              <div className="font-syne text-2xl sm:text-3xl font-bold text-[#E11D48] mb-3 sm:mb-5">
                {item.year}
              </div>
              <div>
                <h3 className="font-display text-sm sm:text-lg font-bold mb-1.5 sm:mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#525B68] leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ISO 27001:2002 Compliance Vault */}
      <section className="bg-[#0E1116] text-white py-24 mb-24 swiss-grid-dark">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.18em] text-[#E11D48]">
                <ShieldCheck className="w-4 h-4" />
                <span>ISO 27001:2002 COMPLIANCE VAULT</span>
              </div>
              <h2 className="font-syne text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.06]">
                Security Verified by International Standards.
              </h2>
              <p className="text-slate-300 leading-relaxed font-light">
                Our ISO 27001:2002 certification governs how we audit, architect, and monitor client
                environments—ensuring deterministic data protection, risk minimization, and
                continuous regulatory readiness.
              </p>
              <Link
                to="/contact"
                className="btn-crimson inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm mt-2"
              >
                <span>Schedule ISO Security Audit</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {ISO_PROTOCOLS.map((proto) => (
                <div
                  key={proto.title}
                  className="liquid-glass-dark rounded-2xl p-6 border border-white/10"
                >
                  <h3 className="font-display text-xl font-semibold text-white mb-2">
                    {proto.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{proto.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership & In-House Team Culture */}
      <section className="site-container mb-24">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#0E1116]/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.18em] text-[#E11D48]">
              <Users className="w-4 h-4" />
              <span>IN-HOUSE ENGINEERING CULTURE</span>
            </div>
            <h2 className="font-syne text-3xl sm:text-4xl font-bold">
              Why In-House Engineers Beat Outsourced Support.
            </h2>
            <p className="text-[#525B68] leading-relaxed">
              Outsourced ticket queues slow down critical recovery. Every Dragon TechSolutions
              architect, cloud specialist, and field engineer is a full-time in-house team member
              who knows your topology firsthand—delivering accountable, rapid resolution.
            </p>
          </div>
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {[
              { stat: '100%', label: 'In-House Engineers' },
              { stat: '24/7', label: 'Proactive NOC/SOC' },
              { stat: '4 HR', label: 'Metro On-Site SLA' },
              { stat: '10+ YRS', label: 'Enterprise Track Record' },
            ].map((item) => (
              <div key={item.label} className="p-5 rounded-2xl bg-[#F4F5F7] border border-[#0E1116]/8">
                <div className="font-syne text-2xl sm:text-3xl font-bold text-[#0E1116]">
                  {item.stat}
                </div>
                <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[#525B68] mt-1">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The 3 Metro Hubs */}
      <section className="site-container">
        <div className="mb-10">
          <div className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#E11D48] mb-2">
            OPERATIONAL FOOTPRINT
          </div>
          <h2 className="font-syne text-3xl sm:text-4xl font-bold">The 3 Metro Hubs.</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-6">
          {METRO_HUBS.map((hub, idx) => (
            <div
              key={hub.id}
              onMouseEnter={() => setActiveHub(hub.id)}
              className={`${idx === METRO_HUBS.length - 1 ? 'col-span-2 md:col-span-1' : ''} bg-white rounded-[12px] p-4 sm:p-7 border transition-all space-y-3 sm:space-y-4 ${
                activeHub === hub.id ? 'border-[#E11D48] shadow-md' : 'border-[#0E1116]/10'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#E11D48]">
                  {hub.role}
                </span>
                <MapPin className="w-4 h-4 text-[#0E1116]" />
              </div>
              <div>
                <h3 className="font-syne text-2xl font-bold mb-1.5">{hub.city}</h3>
                <p className="text-sm text-[#525B68] leading-relaxed">{hub.address}</p>
              </div>
              <div className="p-3 rounded-xl bg-[#F4F5F7] text-xs font-medium text-[#0E1116]">
                {hub.supportHighlight}
              </div>
              <div className="pt-3 border-t border-[#0E1116]/10 font-mono-tech text-[11px] sm:text-xs text-[#525B68] space-y-1">
                <div>{hub.phone}</div>
                <div className="break-all">{hub.email}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

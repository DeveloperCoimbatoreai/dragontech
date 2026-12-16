import { useState } from 'react'
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Youtube,
} from 'lucide-react'
import { COMPANY_INFO, CORE_SERVICES, ENTERPRISE_PRODUCTS, OFFICE_HUBS } from '../data/companyData'

const INQUIRY_TYPES = ['IT Services', 'Hardware/Software Products', 'Strategic IT Audit']
const HUB_CHOICES = ['Chennai', 'Hyderabad', 'Bangalore', 'Pan-India']

const ALL_SOLUTIONS = [
  ...CORE_SERVICES.map((s) => s.title),
  ...ENTERPRISE_PRODUCTS.map((p) => p.title),
]

export function ContactPage() {
  const [inquiryType, setInquiryType] = useState(INQUIRY_TYPES[0])
  const [selectedSolutions, setSelectedSolutions] = useState<string[]>(['IT Infrastructure Management'])
  const [preferredHub, setPreferredHub] = useState('Chennai')
  const [activeMapHub, setActiveMapHub] = useState(OFFICE_HUBS[0])
  const [submitted, setSubmitted] = useState(false)

  const [company, setCompany] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [scope, setScope] = useState('')

  const toggleSolution = (item: string) => {
    setSelectedSolutions((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="relative z-10 pt-32 pb-24 site-container space-y-14">
      {/* Header */}
      <div className="max-w-3xl">
        <div className="font-mono-tech text-xs tracking-[0.16em] uppercase text-emerald-400 mb-3">
          MULTI-CITY HUBS &amp; QUOTE TERMINAL
        </div>
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.06] mb-5">
          Connect With Our{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-cyan-300">
            In-House Architects.
          </span>
        </h1>
        <p className="text-base sm:text-lg text-slate-300 font-light">
          Configure your infrastructure scope below or connect directly with our Chennai,
          Hyderabad, or Bangalore engineering hubs.
        </p>
      </div>

      {/* Split-Screen Enterprise Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: Tailored Quote Builder */}
        <div className="lg:col-span-7 glass-panel rounded-2xl p-6 sm:p-8 lg:p-10">
          {submitted ? (
            <div className="py-10 space-y-5">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-400/40 flex items-center justify-center text-emerald-400">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Tailored Quote Request Logged
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Thank you, <span className="text-white font-medium">{name}</span> ({company}). Your{' '}
                <span className="text-emerald-300">{inquiryType}</span> inquiry has been routed to
                our <span className="text-cyan-300">{preferredHub}</span> engineering desk.
              </p>
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] font-mono-tech text-xs text-slate-400 space-y-1">
                <div>SOLUTIONS // {selectedSolutions.join(', ') || 'General Consultation'}</div>
                <div>SLA // RESPONSE WITHIN 4 BUSINESS HOURS</div>
              </div>
              <button
                onClick={() => setSubmitted(false)}
                className="px-5 py-2.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-sm text-white cursor-pointer"
              >
                Submit Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <h2 className="font-display text-2xl font-bold text-white mb-1">
                  Tailored Quote Builder
                </h2>
                <p className="text-sm text-slate-400">
                  Specify your requirements for a customized technical and commercial proposal.
                </p>
              </div>

              {/* Inquiry Type */}
              <div>
                <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-slate-400 mb-2.5">
                  Inquiry Type
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {INQUIRY_TYPES.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setInquiryType(type)}
                      className={`px-3.5 py-2.5 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                        inquiryType === type
                          ? 'bg-emerald-500/15 border-emerald-400/60 text-emerald-200'
                          : 'bg-white/[0.02] border-white/[0.08] text-slate-300 hover:border-white/25'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Specific Solutions Multi-Select */}
              <div>
                <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-slate-400 mb-2.5">
                  Specific Solutions
                </label>
                <div className="flex flex-wrap gap-2">
                  {ALL_SOLUTIONS.map((sol) => {
                    const active = selectedSolutions.includes(sol)
                    return (
                      <button
                        key={sol}
                        type="button"
                        onClick={() => toggleSolution(sol)}
                        className={`px-3 py-1.5 rounded-lg text-xs border transition-all cursor-pointer ${
                          active
                            ? 'bg-cyan-500/15 border-cyan-400/60 text-cyan-200'
                            : 'bg-white/[0.02] border-white/[0.08] text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {sol}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Preferred Hub */}
              <div>
                <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-slate-400 mb-2.5">
                  Preferred Hub
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {HUB_CHOICES.map((h) => (
                    <button
                      key={h}
                      type="button"
                      onClick={() => setPreferredHub(h)}
                      className={`px-3 py-2 rounded-lg text-xs font-mono-tech border transition-all cursor-pointer ${
                        preferredHub === h
                          ? 'bg-emerald-500/15 border-emerald-400/60 text-emerald-200'
                          : 'bg-white/[0.02] border-white/[0.08] text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {h}
                    </button>
                  ))}
                </div>
              </div>

              {/* Contact Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-slate-400 mb-1.5">
                    Company Name *
                  </label>
                  <input
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Organization Name"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.1] text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-emerald-400/60"
                  />
                </div>
                <div>
                  <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-slate-400 mb-1.5">
                    Contact Name *
                  </label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full Name"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.1] text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-emerald-400/60"
                  />
                </div>
                <div>
                  <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-slate-400 mb-1.5">
                    Work Email *
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.1] text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-emerald-400/60"
                  />
                </div>
                <div>
                  <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-slate-400 mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.1] text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-emerald-400/60"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-slate-400 mb-1.5">
                  Project Scope &amp; Timeline
                </label>
                <textarea
                  rows={3}
                  value={scope}
                  onChange={(e) => setScope(e.target.value)}
                  placeholder="Describe your infrastructure scale, compliance goals, or hardware requirements..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.1] text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-emerald-400/60 resize-none"
                />
              </div>

              <button
                type="submit"
                className="btn-primary-glow w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl text-sm sm:text-base cursor-pointer"
              >
                <span>Submit Tailored Quote Request</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>

        {/* RIGHT COLUMN: Regional Hubs & Dark-Mode Interactive Map */}
        <div className="lg:col-span-5 space-y-6">
          {/* Interactive Hub Map Switcher */}
          <div className="glass-panel rounded-2xl p-6 space-y-5">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-xs uppercase tracking-widest text-slate-300">
                SOUTH INDIA NETWORK MAP
              </span>
              <span className="font-mono-tech text-[11px] text-emerald-400">
                {activeMapHub.latLng}
              </span>
            </div>

            {/* Hub Tabs */}
            <div className="grid grid-cols-3 gap-2">
              {OFFICE_HUBS.map((hub) => (
                <button
                  key={hub.id}
                  onClick={() => setActiveMapHub(hub)}
                  className={`py-2 rounded-lg text-xs font-mono-tech uppercase tracking-wider border transition-all cursor-pointer ${
                    activeMapHub.id === hub.id
                      ? 'bg-emerald-500/15 border-emerald-400/60 text-emerald-200'
                      : 'bg-white/[0.02] border-white/[0.08] text-slate-400 hover:text-white'
                  }`}
                >
                  {hub.city}
                </button>
              ))}
            </div>

            {/* Dark-Mode Schematic Radar Map */}
            <div className="relative h-56 rounded-xl bg-[#05080e] border border-white/[0.08] overflow-hidden">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                {/* Subtle grid lines */}
                {[20, 40, 60, 80].map((v) => (
                  <g key={v}>
                    <line x1={v} y1="0" x2={v} y2="100" stroke="rgba(255,255,255,0.04)" strokeWidth="0.3" />
                    <line x1="0" y1={v} x2="100" y2={v} stroke="rgba(255,255,255,0.04)" strokeWidth="0.3" />
                  </g>
                ))}
                {/* Fiber backbone arcs connecting Chennai, Hyderabad, Bangalore */}
                <path
                  d="M 58 74 Q 58 62 52 55"
                  fill="none"
                  stroke="#06b6d4"
                  strokeWidth="0.6"
                  strokeDasharray="1.5 1.5"
                />
                <path
                  d="M 52 55 Q 46 62 46 72"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="0.6"
                  strokeDasharray="1.5 1.5"
                />
                <path
                  d="M 46 72 Q 52 76 58 74"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="0.6"
                />
                {/* Interactive Hub Pins */}
                {OFFICE_HUBS.map((hub) => {
                  const isSelected = activeMapHub.id === hub.id
                  return (
                    <g
                      key={hub.id}
                      onClick={() => setActiveMapHub(hub)}
                      className="cursor-pointer"
                    >
                      {isSelected && (
                        <circle
                          cx={hub.coords.x}
                          cy={hub.coords.y}
                          r="6"
                          fill="rgba(16,185,129,0.18)"
                          stroke="#10b981"
                          strokeWidth="0.5"
                        />
                      )}
                      <circle
                        cx={hub.coords.x}
                        cy={hub.coords.y}
                        r={isSelected ? 2.4 : 1.7}
                        fill={isSelected ? '#10b981' : '#06b6d4'}
                      />
                      <text
                        x={hub.coords.x + 3.5}
                        y={hub.coords.y + 1.2}
                        fill={isSelected ? '#f8fafc' : '#94a3b8'}
                        fontSize="3.6"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {hub.city.toUpperCase()}
                      </text>
                    </g>
                  )
                })}
              </svg>
            </div>

            {/* Active Hub Details */}
            <div className="space-y-3 pt-1">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl font-bold text-white">
                  {activeMapHub.city} Office
                </h3>
                <span className="font-mono-tech text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
                  {activeMapHub.tag}
                </span>
              </div>
              <div className="space-y-2 text-sm text-slate-300">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{activeMapHub.address}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span className="font-mono-tech text-xs">{activeMapHub.phone}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span className="font-mono-tech text-xs">{activeMapHub.email}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                  <span className="text-xs text-slate-400">{activeMapHub.hours}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Direct Channels */}
          <div className="glass-panel rounded-2xl p-6">
            <div className="font-mono-tech text-xs uppercase tracking-widest text-slate-400 mb-4">
              DIRECT CHANNELS
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'WhatsApp', href: COMPANY_INFO.socials.whatsapp, icon: MessageCircle },
                { label: 'YouTube', href: COMPANY_INFO.socials.youtube, icon: Youtube },
                { label: 'Instagram', href: COMPANY_INFO.socials.instagram, icon: Instagram },
                { label: 'Facebook', href: COMPANY_INFO.socials.facebook, icon: Facebook },
              ].map((s) => {
                const Icon = s.icon
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-white/[0.03] hover:bg-emerald-500/10 border border-white/[0.08] hover:border-emerald-400/40 text-sm text-slate-200 transition-all"
                  >
                    <Icon className="w-4 h-4 text-emerald-400" />
                    <span>{s.label}</span>
                  </a>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

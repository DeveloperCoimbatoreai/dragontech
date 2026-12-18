import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  ArrowRight,
  CheckCircle2,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react'
import {
  DRAGON_COMPANY,
  METRO_HUBS,
  PRODUCT_FAMILIES,
  SERVICE_LAYERS,
} from '../data/dragonData'

const NEEDS = ['Services', 'Products', 'Strategic IT Audit']
const ALL_CHIPS = [
  ...SERVICE_LAYERS.map((s) => s.title),
  ...PRODUCT_FAMILIES.map((p) => p.title),
]

export function ContactPage() {
  const [searchParams] = useSearchParams()
  const partnerParam = searchParams.get('partner')

  const [need, setNeed] = useState(partnerParam ? 'Products' : NEEDS[0])
  const [chips, setChips] = useState<string[]>(
    partnerParam ? ['Network Appliances'] : ['IT Infrastructure Management']
  )
  const [hub, setHub] = useState('Chennai')
  const [darkCardMode, setDarkCardMode] = useState(true)
  const [submitted, setSubmitted] = useState(false)

  const [company, setCompany] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [notes, setNotes] = useState(
    partnerParam ? `Interested in ${partnerParam} enterprise solutions.` : ''
  )

  useEffect(() => {
    if (partnerParam) {
      setNeed('Products')
      setNotes(`Interested in ${partnerParam} enterprise solutions.`)
    }
  }, [partnerParam])

  const toggleChip = (item: string) => {
    setChips((prev) => (prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]))
  }

  return (
    <div className="bg-[#F4F5F7] text-[#0E1116] pt-32 pb-24">
      <section className="site-container mb-12 max-w-3xl">
        <div className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.18em] text-[#E11D48] mb-3">
          <span className="w-2 h-2 rounded-full bg-[#E11D48]" />
          <span>{DRAGON_COMPANY.authorizedSubtitle}</span>
        </div>
        <h1 className="font-syne text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.02] mb-5">
          Start an Architecture Conversation.
        </h1>
        <p className="text-base sm:text-lg text-[#525B68]">
          Authorized partner with Cisco &amp; Commando Networks. Call{' '}
          <strong className="text-[#0E1116]">{DRAGON_COMPANY.phone}</strong> or email{' '}
          <strong className="text-[#0E1116]">{DRAGON_COMPANY.emails[0]}</strong> /{' '}
          <strong className="text-[#0E1116]">{DRAGON_COMPANY.emails[1]}</strong>.
        </p>
      </section>

      <section className="site-container grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Interactive Inquiry Builder */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-7 sm:p-10 border border-[#0E1116]/10">
          {submitted ? (
            <div className="py-10 space-y-5">
              <div className="w-12 h-12 rounded-2xl bg-[#E11D48]/10 text-[#E11D48] flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h2 className="font-syne text-3xl font-bold">Inquiry Dispatched</h2>
              <p className="text-[#525B68] leading-relaxed">
                Thank you, <strong className="text-[#0E1116]">{name}</strong> ({company}). Your{' '}
                <strong className="text-[#E11D48]">{need}</strong> request has been assigned to our{' '}
                <strong className="text-[#0E1116]">{hub}</strong> engineering desk.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="px-5 py-2.5 rounded-xl bg-[#0E1116] text-white text-sm cursor-pointer"
              >
                Submit Another Inquiry
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                setSubmitted(true)
              }}
              className="space-y-6"
            >
              <div>
                <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#525B68] mb-2.5">
                  Primary Requirement
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {NEEDS.map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setNeed(n)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                        need === n
                          ? 'bg-[#0E1116] text-white border-[#0E1116]'
                          : 'bg-[#F4F5F7] text-[#525B68] border-transparent hover:border-[#0E1116]/25'
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#525B68] mb-2.5">
                  Specific Solutions
                </label>
                <div className="flex flex-wrap gap-2">
                  {ALL_CHIPS.map((c) => {
                    const active = chips.includes(c)
                    return (
                      <button
                        key={c}
                        type="button"
                        onClick={() => toggleChip(c)}
                        className={`px-3 py-1.5 rounded-lg text-xs border transition-all cursor-pointer ${
                          active
                            ? 'bg-[#E11D48]/10 text-[#E11D48] border-[#E11D48]/50 font-medium'
                            : 'bg-[#F4F5F7] text-[#525B68] border-transparent hover:border-[#0E1116]/20'
                        }`}
                      >
                        {c}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div>
                <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#525B68] mb-2.5">
                  Nearest Metro Hub
                </label>
                <div className="grid grid-cols-3 gap-2.5">
                  {['Chennai', 'Hyderabad', 'Bangalore'].map((h) => (
                    <button
                      key={h}
                      type="button"
                      onClick={() => setHub(h)}
                      className={`py-2.5 rounded-xl font-mono-tech text-xs uppercase tracking-wider border transition-all cursor-pointer ${
                        hub === h
                          ? 'bg-[#0E1116] text-white border-[#0E1116]'
                          : 'bg-[#F4F5F7] text-[#525B68] border-transparent hover:border-[#0E1116]/25'
                      }`}
                    >
                      {h}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Company Name *"
                  className="px-4 py-3 rounded-xl bg-[#F4F5F7] border border-[#0E1116]/10 text-sm focus:outline-none focus:border-[#E11D48]"
                />
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name *"
                  className="px-4 py-3 rounded-xl bg-[#F4F5F7] border border-[#0E1116]/10 text-sm focus:outline-none focus:border-[#E11D48]"
                />
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Work Email *"
                  className="px-4 py-3 rounded-xl bg-[#F4F5F7] border border-[#0E1116]/10 text-sm focus:outline-none focus:border-[#E11D48]"
                />
                <input
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone Number *"
                  className="px-4 py-3 rounded-xl bg-[#F4F5F7] border border-[#0E1116]/10 text-sm focus:outline-none focus:border-[#E11D48]"
                />
              </div>

              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Project scope, infrastructure scale, or compliance timeline..."
                className="w-full px-4 py-3 rounded-xl bg-[#F4F5F7] border border-[#0E1116]/10 text-sm focus:outline-none focus:border-[#E11D48] resize-none"
              />

              <button
                type="submit"
                className="btn-crimson inline-flex items-center gap-2.5 px-7 py-4 rounded-xl text-sm sm:text-base cursor-pointer"
              >
                <span>Submit Engineering Inquiry</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>

        {/* Right Column: Switchable Dark/Light Hub Directory & Direct Channels */}
        <div className="lg:col-span-5 space-y-6">
          <div
            className={`rounded-3xl p-7 border transition-colors ${
              darkCardMode
                ? 'bg-[#0E1116] text-white border-white/10'
                : 'bg-white text-[#0E1116] border-[#0E1116]/10'
            }`}
          >
            <div className="flex items-center justify-between mb-6">
              <span className="font-mono-tech text-xs uppercase tracking-widest text-[#E11D48]">
                METRO HUB DIRECTORY
              </span>
              <button
                onClick={() => setDarkCardMode((d) => !d)}
                className="font-mono-tech text-[10px] uppercase tracking-wider px-2.5 py-1 rounded border border-current/20 opacity-75 hover:opacity-100 cursor-pointer"
              >
                {darkCardMode ? 'Light View' : 'Dark View'}
              </button>
            </div>

            <div className="space-y-5">
              {METRO_HUBS.map((h) => (
                <div
                  key={h.id}
                  className={`pb-5 border-b last:border-b-0 last:pb-0 ${
                    darkCardMode ? 'border-white/10' : 'border-[#0E1116]/10'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-syne text-lg font-bold">{h.city}</h3>
                    <span className="font-mono-tech text-[10px] text-[#E11D48] uppercase">
                      {h.role}
                    </span>
                  </div>
                  <div className="space-y-1.5 text-xs opacity-80">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#E11D48]" />
                      <span>{h.address}</span>
                    </div>
                    <div className="flex items-center gap-2 font-mono-tech">
                      <Phone className="w-3.5 h-3.5 shrink-0 text-[#E11D48]" />
                      <span>{h.phone}</span>
                    </div>
                    <div className="flex items-center gap-2 font-mono-tech">
                      <Mail className="w-3.5 h-3.5 shrink-0 text-[#E11D48]" />
                      <span>{h.email}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-[#0E1116]/10">
            <div className="font-mono-tech text-xs uppercase tracking-widest text-[#525B68] mb-4">
              DIRECT CHANNELS
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: 'WhatsApp', href: DRAGON_COMPANY.socials.whatsapp, icon: MessageCircle },
                { label: 'Instagram', href: DRAGON_COMPANY.socials.instagram, icon: Instagram },
                { label: 'Facebook', href: DRAGON_COMPANY.socials.facebook, icon: Facebook },
              ].map((s) => {
                const Icon = s.icon
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#F4F5F7] hover:bg-[#0E1116] hover:text-white text-sm font-medium transition-colors"
                  >
                    <Icon className="w-4 h-4 text-[#E11D48]" />
                    <span>{s.label}</span>
                  </a>
                )
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

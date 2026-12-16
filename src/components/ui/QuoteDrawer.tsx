import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, CheckCircle2, Terminal, X } from 'lucide-react'

interface QuoteDrawerProps {
  open: boolean
  initialSelection?: string | null
  onClose: () => void
}

const CAPABILITY_OPTIONS = [
  'IT Infrastructure Management',
  'Cloud Services',
  'Security Solutions & Audits',
  'Systems Management',
  'Unified Communications',
  'Servers & Storage Hardware',
  'Network Appliances',
  'Email Solutions',
  'Antivirus & Endpoint Solutions',
]

const HUB_OPTIONS = ['Chennai', 'Hyderabad', 'Bangalore', 'Multi-Site / Pan-India']

export function QuoteDrawer({ open, initialSelection, onClose }: QuoteDrawerProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [selected, setSelected] = useState<string[]>([])
  const [hub, setHub] = useState('Chennai')
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [email, setEmail] = useState('')
  const [notes, setNotes] = useState('')

  useEffect(() => {
    if (open) {
      setStep(1)
      if (initialSelection) {
        setSelected([initialSelection])
      }
    }
  }, [open, initialSelection])

  if (!open) return null

  const toggleItem = (item: string) => {
    setSelected((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStep(3)
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Terminal Drawer */}
      <div className="relative z-10 w-full max-w-xl bg-[#070a10] border-l border-white/[0.1] h-full flex flex-col justify-between overflow-y-auto">
        <div>
          {/* Top Terminal Bar */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-white/[0.08]">
            <div className="flex items-center gap-2.5">
              <Terminal className="w-4 h-4 text-emerald-400" />
              <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-slate-200">
                DRAGON // QUOTE TERMINAL
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.06] cursor-pointer"
              aria-label="Close Quote Terminal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 sm:p-8">
            {/* Step Indicator */}
            <div className="flex items-center gap-2 font-mono-tech text-[11px] text-slate-400 mb-6">
              <span className={step >= 1 ? 'text-emerald-400' : ''}>SCOPE</span>
              <span>/</span>
              <span className={step >= 2 ? 'text-emerald-400' : ''}>DETAILS</span>
              <span>/</span>
              <span className={step >= 3 ? 'text-emerald-400' : ''}>DISPATCH</span>
            </div>

            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white mb-1.5">
                    Select Required Capabilities
                  </h3>
                  <p className="text-sm text-slate-400">
                    Choose the services, hardware modules, or security audits you want included in
                    your proposal.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {CAPABILITY_OPTIONS.map((item) => {
                    const active = selected.includes(item)
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => toggleItem(item)}
                        className={`px-3.5 py-2 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                          active
                            ? 'bg-emerald-500/15 border-emerald-400/60 text-emerald-200'
                            : 'bg-white/[0.025] border-white/[0.08] text-slate-300 hover:border-white/25'
                        }`}
                      >
                        {item}
                      </button>
                    )
                  })}
                </div>

                <div className="pt-2">
                  <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-slate-400 mb-2.5">
                    Primary Enterprise Hub
                  </label>
                  <div className="grid grid-cols-2 gap-2.5">
                    {HUB_OPTIONS.map((h) => (
                      <button
                        key={h}
                        type="button"
                        onClick={() => setHub(h)}
                        className={`px-3.5 py-2.5 rounded-lg text-xs font-mono-tech border text-left transition-all cursor-pointer ${
                          hub === h
                            ? 'bg-cyan-500/15 border-cyan-400/60 text-cyan-200'
                            : 'bg-white/[0.02] border-white/[0.08] text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {h}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <form id="quote-form" onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white mb-1.5">
                    Engineering Contact Details
                  </h3>
                  <p className="text-sm text-slate-400">
                    An in-house solutions architect from our {hub} desk will respond within 4
                    business hours.
                  </p>
                </div>

                <div>
                  <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-slate-400 mb-1.5">
                    Full Name *
                  </label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Karthik Subramanian"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.1] text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-emerald-400/60"
                  />
                </div>

                <div>
                  <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-slate-400 mb-1.5">
                    Organization *
                  </label>
                  <input
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="e.g. Apex Precision Industries Pvt. Ltd."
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
                    Infrastructure Notes (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Endpoints count, server rack specs, or compliance timeline..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white/[0.03] border border-white/[0.1] text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-emerald-400/60 resize-none"
                  />
                </div>
              </form>
            )}

            {step === 3 && (
              <div className="py-8 space-y-5">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-400/40 flex items-center justify-center text-emerald-400">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-display text-2xl font-bold text-white">
                  Architecture Inquiry Logged
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Thank you, <span className="text-white font-medium">{name || 'Partner'}</span>.
                  Your request for{' '}
                  <span className="text-emerald-300">
                    {selected.length > 0 ? selected.join(', ') : 'Enterprise IT Consultation'}
                  </span>{' '}
                  has been routed to our <span className="text-cyan-300">{hub}</span> engineering
                  desk.
                </p>
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] font-mono-tech text-xs text-slate-400 space-y-1">
                  <div>TICKET // DTS-2026-{Math.floor(1000 + Math.random() * 9000)}</div>
                  <div>SLA // RESPONSE WITHIN 4 BUSINESS HOURS</div>
                  <div>ENCRYPTION // ISO 27001:2002 PROTECTED</div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-6 border-t border-white/[0.08] flex items-center justify-between gap-3">
          {step === 1 && (
            <>
              <span className="font-mono-tech text-[11px] text-slate-500">
                {selected.length} MODULE(S) SELECTED
              </span>
              <button
                type="button"
                onClick={() => setStep(2)}
                className="btn-primary-glow inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm cursor-pointer"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </>
          )}

          {step === 2 && (
            <>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-white cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              <button
                type="submit"
                form="quote-form"
                className="btn-primary-glow inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm cursor-pointer"
              >
                <span>Submit Inquiry</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </>
          )}

          {step === 3 && (
            <button
              type="button"
              onClick={onClose}
              className="w-full py-2.5 rounded-lg bg-white/[0.07] hover:bg-white/[0.12] text-sm font-medium text-white cursor-pointer"
            >
              Return to Overview
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

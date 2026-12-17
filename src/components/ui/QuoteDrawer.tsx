import { useEffect, useState } from 'react'
import { ArrowRight, CheckCircle2, X } from 'lucide-react'
import { PRODUCT_FAMILIES, SERVICE_LAYERS } from '../../data/dragonData'

interface QuoteDrawerProps {
  open: boolean
  initialSelection?: string | null
  onClose: () => void
}

const ALL_OPTIONS = [
  ...SERVICE_LAYERS.map((s) => s.title),
  ...PRODUCT_FAMILIES.map((p) => p.title),
]

export function QuoteDrawer({ open, initialSelection, onClose }: QuoteDrawerProps) {
  const [selected, setSelected] = useState<string[]>([])
  const [hub, setHub] = useState('Chennai')
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (open) {
      setSubmitted(false)
      if (initialSelection) setSelected([initialSelection])
    }
  }, [open, initialSelection])

  if (!open) return null

  const toggle = (item: string) => {
    setSelected((prev) => (prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]))
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-[#0E1116]/65 backdrop-blur-sm" onClick={onClose} />

      <div className="relative z-10 w-full max-w-lg bg-white text-[#0E1116] h-full overflow-y-auto p-6 sm:p-8 flex flex-col justify-between shadow-2xl">
        <div>
          <div className="flex items-center justify-between pb-5 mb-6 border-b border-[#0E1116]/10">
            <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#E11D48]">
              REQUEST SPEC SHEET &amp; QUOTE
            </span>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-[#F4F5F7] cursor-pointer"
              aria-label="Close Quote Drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {submitted ? (
            <div className="py-10 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#E11D48]/10 text-[#E11D48] flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="font-syne text-2xl font-bold">Request Logged</h3>
              <p className="text-sm text-[#525B68] leading-relaxed">
                Thank you, <strong className="text-[#0E1116]">{name}</strong>. Our{' '}
                <strong className="text-[#0E1116]">{hub}</strong> engineering desk will send your
                spec sheet and commercial proposal within 4 business hours.
              </p>
            </div>
          ) : (
            <form
              id="drawer-quote-form"
              onSubmit={(e) => {
                e.preventDefault()
                setSubmitted(true)
              }}
              className="space-y-5"
            >
              <div>
                <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#525B68] mb-2">
                  Selected Modules
                </label>
                <div className="flex flex-wrap gap-2">
                  {ALL_OPTIONS.map((item) => {
                    const active = selected.includes(item)
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => toggle(item)}
                        className={`px-3 py-1.5 rounded-lg text-xs border transition-all cursor-pointer ${
                          active
                            ? 'bg-[#E11D48]/10 text-[#E11D48] border-[#E11D48]/50 font-medium'
                            : 'bg-[#F4F5F7] text-[#525B68] border-transparent hover:border-[#0E1116]/20'
                        }`}
                      >
                        {item}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div>
                <label className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#525B68] mb-2">
                  Metro Hub
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {['Chennai', 'Hyderabad', 'Bangalore'].map((h) => (
                    <button
                      key={h}
                      type="button"
                      onClick={() => setHub(h)}
                      className={`py-2 rounded-lg font-mono-tech text-xs uppercase border cursor-pointer ${
                        hub === h
                          ? 'bg-[#0E1116] text-white border-[#0E1116]'
                          : 'bg-[#F4F5F7] text-[#525B68] border-transparent'
                      }`}
                    >
                      {h}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full Name *"
                  className="w-full px-4 py-3 rounded-xl bg-[#F4F5F7] border border-[#0E1116]/10 text-sm focus:outline-none focus:border-[#E11D48]"
                />
                <input
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Company Name *"
                  className="w-full px-4 py-3 rounded-xl bg-[#F4F5F7] border border-[#0E1116]/10 text-sm focus:outline-none focus:border-[#E11D48]"
                />
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Work Email *"
                  className="w-full px-4 py-3 rounded-xl bg-[#F4F5F7] border border-[#0E1116]/10 text-sm focus:outline-none focus:border-[#E11D48]"
                />
              </div>
            </form>
          )}
        </div>

        <div className="pt-6 border-t border-[#0E1116]/10">
          {submitted ? (
            <button
              onClick={onClose}
              className="w-full py-3 rounded-xl bg-[#0E1116] text-white text-sm font-medium cursor-pointer"
            >
              Close
            </button>
          ) : (
            <button
              type="submit"
              form="drawer-quote-form"
              className="btn-crimson w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm cursor-pointer"
            >
              <span>Dispatch Quote Request</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

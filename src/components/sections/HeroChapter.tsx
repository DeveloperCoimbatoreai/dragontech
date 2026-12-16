import { ArrowRight, ChevronDown } from 'lucide-react'

interface HeroChapterProps {
  onRequestAudit: () => void
  onExplore: () => void
}

export function HeroChapter({ onRequestAudit, onExplore }: HeroChapterProps) {
  return (
    <section
      id="hero"
      className="relative z-10 min-h-screen flex flex-col justify-between pt-28 pb-10 site-container"
    >
      <div className="my-auto max-w-3xl">
        {/* Display Headline */}
        <h1 className="font-display text-4xl sm:text-5xl lg:text-[64px] font-bold leading-[1.05] text-white tracking-tight mb-6">
          Architecting Resilient{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-cyan-200 to-slate-100">
            IT Ecosystems
          </span>{' '}
          for Every Industry.
        </h1>

        {/* Subheadline */}
        <p className="text-base sm:text-lg lg:text-[19px] leading-relaxed text-slate-300/90 max-w-2xl mb-10 font-light">
          From enterprise virtualization to zero-trust cloud infrastructure, our in-house engineers
          keep your operations reliable, scalable, and continuously defended.
        </p>

        {/* Primary & Secondary CTAs */}
        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={onRequestAudit}
            className="btn-primary-glow inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg text-sm sm:text-base cursor-pointer"
          >
            <span>Request Infrastructure Audit</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={onExplore}
            className="glass-panel glass-panel-hover inline-flex items-center gap-2 px-6 py-3.5 rounded-lg text-sm sm:text-base font-medium text-slate-100 cursor-pointer"
          >
            <span>Explore Capabilities</span>
          </button>
        </div>
      </div>

      {/* Presence Bar & Scroll Indicator */}
      <div className="pt-12 mt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono-tech text-xs tracking-wider text-slate-400">
          <span className="text-emerald-400 uppercase flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse-slow" />
            Active Enterprise Hubs
          </span>
          <span className="text-slate-600 hidden sm:inline">/</span>
          <span className="text-slate-200">CHENNAI</span>
          <span className="text-slate-600">&bull;</span>
          <span className="text-slate-200">HYDERABAD</span>
          <span className="text-slate-600">&bull;</span>
          <span className="text-slate-200">BANGALORE</span>
        </div>

        <button
          onClick={onExplore}
          className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-slate-400 hover:text-emerald-300 transition-colors cursor-pointer"
        >
          <span>Scroll to Initialize</span>
          <ChevronDown className="w-3.5 h-3.5 animate-bounce" />
        </button>
      </div>
    </section>
  )
}

import { useEffect, useState } from 'react'

interface PreloaderProps {
  ready: boolean
}

export function Preloader({ ready }: PreloaderProps) {
  const [percent, setPercent] = useState(0)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setPercent((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        const cap = ready ? 100 : 88
        const step = ready ? 9 : 5
        return Math.min(cap, prev + step)
      })
    }, 28)
    return () => clearInterval(interval)
  }, [ready])

  useEffect(() => {
    if (percent >= 100) {
      const t = setTimeout(() => setDismissed(true), 280)
      return () => clearTimeout(t)
    }
  }, [percent])

  if (dismissed) return null

  return (
    <div
      className={`fixed inset-0 z-50 bg-[#05070A] flex flex-col items-center justify-center transition-opacity duration-500 ${
        percent >= 100 ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="w-72 sm:w-80 space-y-5">
        <div className="flex items-center justify-between">
          <div className="px-2.5 py-1 rounded-lg bg-white/95 flex items-center justify-center overflow-hidden">
            <img
              src="/dragon-logo.png"
              alt="Dragon TechSolutions"
              className="h-7 w-auto object-contain scale-125"
            />
          </div>
          <span className="font-mono-tech text-sm font-semibold text-emerald-400">
            {String(percent).padStart(2, '0')}%
          </span>
        </div>

        <div className="h-[2px] w-full bg-white/[0.08] overflow-hidden rounded-full">
          <div
            className="h-full bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all duration-75"
            style={{ width: `${percent}%` }}
          />
        </div>

        <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-widest text-slate-500">
          <span>INITIALIZING WEBGL LATTICE</span>
          <span>ISO 27001:2002</span>
        </div>
      </div>
    </div>
  )
}

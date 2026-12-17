import { useEffect, useRef } from 'react'

interface DustParticle {
  x: number
  y: number
  r: number
  vx: number
  vy: number
  alpha: number
  isCyan: boolean
  blur: number
  phase: number
}

export function HeroDustCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let w = (canvas.width = canvas.offsetWidth)
    let h = (canvas.height = canvas.offsetHeight)
    const count = w < 768 ? 55 : 115

    const particles: DustParticle[] = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.7 + Math.random() * 2.4,
      vx: 0.08 + Math.random() * 0.22,
      vy: -(0.12 + Math.random() * 0.3),
      alpha: 0.12 + Math.random() * 0.36,
      isCyan: Math.random() > 0.45,
      blur: Math.random() > 0.65 ? 2.6 : 1.0,
      phase: Math.random() * Math.PI * 2,
    }))

    const onResize = () => {
      if (!canvas) return
      w = canvas.width = canvas.offsetWidth
      h = canvas.height = canvas.offsetHeight
    }

    window.addEventListener('resize', onResize)
    let raf = 0
    let t = 0

    const draw = () => {
      t += 0.008
      ctx.clearRect(0, 0, w, h)

      for (const p of particles) {
        p.x += p.vx + Math.sin(t + p.phase) * 0.08
        p.y += p.vy

        if (p.y < -12) {
          p.y = h + 12
          p.x = Math.random() * w
        }
        if (p.x > w + 12) {
          p.x = -12
          p.y = Math.random() * h
        }

        const radius = p.r * p.blur
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius * 2.2)
        const rgb = p.isCyan ? '56, 189, 248' : '148, 163, 184'
        const shimmer = p.alpha * (0.78 + 0.22 * Math.sin(t * 1.4 + p.phase))
        grad.addColorStop(0, `rgba(${rgb}, ${shimmer.toFixed(3)})`)
        grad.addColorStop(1, `rgba(${rgb}, 0)`)

        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(p.x, p.y, radius * 2.2, 0, Math.PI * 2)
        ctx.fill()
      }

      raf = requestAnimationFrame(draw)
    }

    raf = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  )
}

import { useEffect, useRef } from 'react'

export function HeroFieldAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let w = (canvas.width = canvas.offsetWidth * window.devicePixelRatio)
    let h = (canvas.height = canvas.offsetHeight * window.devicePixelRatio)

    const onResize = () => {
      if (!canvas) return
      w = canvas.width = canvas.offsetWidth * window.devicePixelRatio
      h = canvas.height = canvas.offsetHeight * window.devicePixelRatio
    }
    window.addEventListener('resize', onResize)

    let t = 0
    let raf = 0

    const rings = [
      { rx: 0.4, ry: 0.24, rot: 0.35, speed: 0.32, nodes: 3 },
      { rx: 0.32, ry: 0.32, rot: -0.45, speed: -0.24, nodes: 4 },
      { rx: 0.22, ry: 0.16, rot: 0.85, speed: 0.45, nodes: 2 },
    ]

    const draw = () => {
      t += 0.012
      ctx.clearRect(0, 0, w, h)

      const isDark = document.documentElement.classList.contains('dark')
      const cx = w * 0.52
      const cy = h * 0.5
      const base = Math.min(w, h)

      const lineColor = isDark ? 'rgba(103, 232, 249, 0.22)' : 'rgba(37, 99, 235, 0.2)'
      const coreColor = isDark ? 'rgba(56, 189, 248, 0.9)' : 'rgba(37, 99, 235, 0.85)'
      const accentColor = isDark ? 'rgba(147, 197, 253, 0.85)' : 'rgba(14, 116, 144, 0.85)'

      // Subtle central geometric core pulse
      const pulseR = base * (0.045 + Math.sin(t * 2) * 0.006)
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, base * 0.26)
      grad.addColorStop(0, isDark ? 'rgba(37, 99, 235, 0.28)' : 'rgba(37, 99, 235, 0.14)')
      grad.addColorStop(1, 'rgba(37, 99, 235, 0)')
      ctx.fillStyle = grad
      ctx.beginPath()
      ctx.arc(cx, cy, base * 0.26, 0, Math.PI * 2)
      ctx.fill()

      // Draw core hexagon
      ctx.strokeStyle = coreColor
      ctx.lineWidth = 1.6 * window.devicePixelRatio
      ctx.beginPath()
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + t * 0.25
        const px = cx + Math.cos(a) * pulseR * 1.8
        const py = cy + Math.sin(a) * pulseR * 1.8
        if (i === 0) ctx.moveTo(px, py)
        else ctx.lineTo(px, py)
      }
      ctx.closePath()
      ctx.stroke()

      // Collect orbiting node coordinates to connect them
      const orbitPoints: { x: number; y: number }[] = []

      rings.forEach((ring, rIdx) => {
        const rx = base * ring.rx
        const ry = base * ring.ry
        const angle = ring.rot + Math.sin(t * 0.3 + rIdx) * 0.12

        ctx.save()
        ctx.translate(cx, cy)
        ctx.rotate(angle)

        ctx.strokeStyle = lineColor
        ctx.lineWidth = 1.1 * window.devicePixelRatio
        ctx.beginPath()
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2)
        ctx.stroke()

        // Orbiting nodes on this ring
        for (let n = 0; n < ring.nodes; n++) {
          const theta = t * ring.speed + (n / ring.nodes) * Math.PI * 2
          const lx = Math.cos(theta) * rx
          const ly = Math.sin(theta) * ry

          // Transform back to canvas coords for cross-ring links
          const gx = cx + lx * Math.cos(angle) - ly * Math.sin(angle)
          const gy = cy + lx * Math.sin(angle) + ly * Math.cos(angle)
          orbitPoints.push({ x: gx, y: gy })

          ctx.fillStyle = n % 2 === 0 ? coreColor : accentColor
          ctx.beginPath()
          ctx.arc(lx, ly, 3.2 * window.devicePixelRatio, 0, Math.PI * 2)
          ctx.fill()
        }

        ctx.restore()
      })

      // Subtle dynamic geometric links between orbiting nodes & center
      ctx.strokeStyle = isDark ? 'rgba(103, 232, 249, 0.14)' : 'rgba(37, 99, 235, 0.12)'
      ctx.lineWidth = 0.85 * window.devicePixelRatio
      for (let i = 0; i < orbitPoints.length; i++) {
        const a = orbitPoints[i]
        ctx.beginPath()
        ctx.moveTo(cx, cy)
        ctx.lineTo(a.x, a.y)
        ctx.stroke()

        for (let j = i + 1; j < orbitPoints.length; j++) {
          const b = orbitPoints[j]
          if (Math.hypot(a.x - b.x, a.y - b.y) < base * 0.34) {
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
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
    <div className="relative w-full h-[320px] sm:h-[420px] lg:h-[520px] flex items-center justify-center">
      <canvas ref={canvasRef} className="w-full h-full" aria-hidden="true" />
    </div>
  )
}

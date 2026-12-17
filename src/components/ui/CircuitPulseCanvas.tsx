import { useEffect, useRef } from 'react'

interface TracePacket {
  horizontal: boolean
  trackIdx: number
  pos: number
  speed: number
  len: number
}

export function CircuitPulseCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const cell = 72
    let w = (canvas.width = canvas.offsetWidth)
    let h = (canvas.height = canvas.offsetHeight)

    const packetCount = w < 768 ? 10 : 18
    const packets: TracePacket[] = Array.from({ length: packetCount }, (_, i) => ({
      horizontal: i % 2 === 0,
      trackIdx: Math.floor(Math.random() * 18) + 1,
      pos: Math.random() * 1400,
      speed: 1.1 + Math.random() * 1.4,
      len: 75 + Math.random() * 85,
    }))

    const onResize = () => {
      if (!canvas) return
      w = canvas.width = canvas.offsetWidth
      h = canvas.height = canvas.offsetHeight
    }

    window.addEventListener('resize', onResize)
    let raf = 0

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      const isDark = document.documentElement.classList.contains('dark')

      // 1. Faint vertical & horizontal circuit-board trace lines
      ctx.strokeStyle = isDark ? 'rgba(56, 189, 248, 0.065)' : 'rgba(37, 99, 235, 0.075)'
      ctx.lineWidth = 1
      ctx.beginPath()
      for (let x = cell; x < w; x += cell) {
        ctx.moveTo(x, 0)
        ctx.lineTo(x, h)
      }
      for (let y = cell; y < h; y += cell) {
        ctx.moveTo(0, y)
        ctx.lineTo(w, y)
      }
      ctx.stroke()

      // Subtle circuit solder-pad nodes at alternating intersections
      ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.14)' : 'rgba(37, 99, 235, 0.14)'
      for (let x = cell; x < w; x += cell * 2) {
        for (let y = cell; y < h; y += cell * 2) {
          ctx.beginPath()
          ctx.arc(x, y, 2.2, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      // 2. Glowing blue data-packet pulses traveling along circuit traces
      const pulseRgb = isDark ? '56, 189, 248' : '37, 99, 235'
      for (const p of packets) {
        p.pos += p.speed
        const limit = (p.horizontal ? w : h) + p.len
        if (p.pos > limit) {
          p.pos = -p.len
          const maxTracks = Math.max(1, Math.floor((p.horizontal ? h : w) / cell))
          p.trackIdx = Math.floor(Math.random() * maxTracks) + 1
        }

        const coord = p.trackIdx * cell
        const grad = p.horizontal
          ? ctx.createLinearGradient(p.pos - p.len, coord, p.pos, coord)
          : ctx.createLinearGradient(coord, p.pos - p.len, coord, p.pos)
        grad.addColorStop(0, `rgba(${pulseRgb}, 0)`)
        grad.addColorStop(0.7, `rgba(${pulseRgb}, ${isDark ? 0.45 : 0.35})`)
        grad.addColorStop(1, `rgba(${pulseRgb}, ${isDark ? 0.95 : 0.85})`)

        ctx.strokeStyle = grad
        ctx.lineWidth = 2
        ctx.beginPath()
        if (p.horizontal) {
          ctx.moveTo(p.pos - p.len, coord)
          ctx.lineTo(p.pos, coord)
        } else {
          ctx.moveTo(coord, p.pos - p.len)
          ctx.lineTo(coord, p.pos)
        }
        ctx.stroke()

        // Glowing leading data-packet head
        const hx = p.horizontal ? p.pos : coord
        const hy = p.horizontal ? coord : p.pos
        ctx.fillStyle = `rgba(${pulseRgb}, ${isDark ? 0.28 : 0.2})`
        ctx.beginPath()
        ctx.arc(hx, hy, 6.5, 0, Math.PI * 2)
        ctx.fill()

        ctx.fillStyle = `rgba(${pulseRgb}, 0.95)`
        ctx.beginPath()
        ctx.arc(hx, hy, 2.6, 0, Math.PI * 2)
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
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
      aria-hidden="true"
    />
  )
}

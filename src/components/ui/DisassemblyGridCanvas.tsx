import { useEffect, useRef } from 'react'

interface GridRunner {
  horizontal: boolean
  lineIdx: number
  pos: number
  speed: number
  len: number
  isTeal: boolean
}

export function DisassemblyGridCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const grid = 64
    let w = (canvas.width = canvas.offsetWidth)
    let h = (canvas.height = canvas.offsetHeight)

    const runners: GridRunner[] = Array.from({ length: 12 }, (_, i) => ({
      horizontal: i % 2 === 0,
      lineIdx: Math.floor(Math.random() * 14) + 1,
      pos: Math.random() * 1200,
      speed: 0.45 + Math.random() * 0.65,
      len: 80 + Math.random() * 90,
      isTeal: i % 3 === 0,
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
      t += 0.006
      ctx.clearRect(0, 0, w, h)

      // 1. Very faint, low-contrast technical grid
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.055)'
      ctx.lineWidth = 1
      ctx.beginPath()
      for (let x = 0; x <= w; x += grid) {
        ctx.moveTo(x, 0)
        ctx.lineTo(x, h)
      }
      for (let y = 0; y <= h; y += grid) {
        ctx.moveTo(0, y)
        ctx.lineTo(w, y)
      }
      ctx.stroke()

      // 2. Subtle horizontal signal wave rippling gently across the frame
      const waveY = ((t * 55) % (h + 260)) - 130
      const hGrad = ctx.createLinearGradient(0, waveY - 120, 0, waveY + 120)
      hGrad.addColorStop(0, 'rgba(34, 211, 238, 0)')
      hGrad.addColorStop(0.5, 'rgba(34, 211, 238, 0.045)')
      hGrad.addColorStop(1, 'rgba(34, 211, 238, 0)')
      ctx.fillStyle = hGrad
      ctx.fillRect(0, waveY - 120, w, 240)

      // 3. Subtle radial signal ripples
      const cx = w * 0.72
      const cy = h * 0.38
      for (let i = 0; i < 3; i++) {
        const radius = ((t * 55 + i * 180) % 540) + 40
        const alpha = Math.max(0, 1 - radius / 580) * 0.11
        ctx.strokeStyle = `rgba(45, 212, 191, ${alpha.toFixed(3)})`
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.arc(cx, cy, radius, 0, Math.PI * 2)
        ctx.stroke()
      }

      // 4. Soft cyan & cool-teal micro-highlights traveling slowly along grid intersections
      for (const r of runners) {
        r.pos += r.speed
        const maxPos = r.horizontal ? w + r.len : h + r.len
        if (r.pos > maxPos) {
          r.pos = -r.len
          const maxLines = Math.max(1, Math.floor((r.horizontal ? h : w) / grid))
          r.lineIdx = Math.floor(Math.random() * maxLines)
        }

        const coord = r.lineIdx * grid
        const rgb = r.isTeal ? '45, 212, 191' : '56, 189, 248'
        const grad = r.horizontal
          ? ctx.createLinearGradient(r.pos - r.len, coord, r.pos, coord)
          : ctx.createLinearGradient(coord, r.pos - r.len, coord, r.pos)
        grad.addColorStop(0, `rgba(${rgb}, 0)`)
        grad.addColorStop(1, `rgba(${rgb}, 0.34)`)

        ctx.strokeStyle = grad
        ctx.lineWidth = 1.25
        ctx.beginPath()
        if (r.horizontal) {
          ctx.moveTo(r.pos - r.len, coord)
          ctx.lineTo(r.pos, coord)
        } else {
          ctx.moveTo(coord, r.pos - r.len)
          ctx.lineTo(coord, r.pos)
        }
        ctx.stroke()

        // Larger intersection dot highlight with soft halo
        const dotX = r.horizontal ? r.pos : coord
        const dotY = r.horizontal ? coord : r.pos
        ctx.fillStyle = `rgba(${rgb}, 0.22)`
        ctx.beginPath()
        ctx.arc(dotX, dotY, 7.5, 0, Math.PI * 2)
        ctx.fill()

        ctx.fillStyle = `rgba(${rgb}, 0.85)`
        ctx.beginPath()
        ctx.arc(dotX, dotY, 3.6, 0, Math.PI * 2)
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

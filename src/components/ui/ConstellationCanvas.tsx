import { useEffect, useRef } from 'react'

interface ConstellationCanvasProps {
  theme?: 'dark' | 'light'
  contained?: boolean
}

interface MicroNode {
  x: number
  y: number
  vx: number
  vy: number
  baseVx: number
  baseVy: number
  r: number
  isCyan: boolean
  snapTimer: number // > 0 when recently snapped/repelled by a fast swish
  phase: number
}

export function ConstellationCanvas({ theme, contained = false }: ConstellationCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = (canvas.width = contained ? canvas.offsetWidth : window.innerWidth)
    let height = (canvas.height = contained ? canvas.offsetHeight : window.innerHeight)
    const isMobile = width < 768
    const nodeCount = isMobile ? 42 : 84
    const linkDist = isMobile ? 115 : 150
    const hoverRadius = isMobile ? 140 : 185
    const swishSpeedThreshold = 26 // px per frame threshold to trigger snap + scatter

    const nodes: MicroNode[] = Array.from({ length: nodeCount }, () => {
      const bvx = (Math.random() - 0.5) * 0.28
      const bvy = (Math.random() - 0.5) * 0.28
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: bvx,
        vy: bvy,
        baseVx: bvx,
        baseVy: bvy,
        r: 2.2 + Math.random() * 2.4,
        isCyan: Math.random() > 0.5,
        snapTimer: 0,
        phase: Math.random() * Math.PI * 2,
      }
    })

    const pointer = {
      x: -9999,
      y: -9999,
      prevX: -9999,
      prevY: -9999,
      vx: 0,
      vy: 0,
      speed: 0,
      active: false,
      snapped: false,
      globalSnapCooldown: 0,
    }

    const onResize = () => {
      if (!canvas) return
      width = canvas.width = contained ? canvas.offsetWidth : window.innerWidth
      height = canvas.height = contained ? canvas.offsetHeight : window.innerHeight
    }

    const onPointerMove = (e: PointerEvent) => {
      const rect = contained ? canvas.getBoundingClientRect() : { left: 0, top: 0 }
      const cx = e.clientX - rect.left
      const cy = e.clientY - rect.top
      if (!pointer.active) {
        pointer.prevX = cx
        pointer.prevY = cy
      } else {
        pointer.prevX = pointer.x
        pointer.prevY = pointer.y
      }
      pointer.x = cx
      pointer.y = cy
      pointer.vx = pointer.x - pointer.prevX
      pointer.vy = pointer.y - pointer.prevY
      pointer.speed = Math.hypot(pointer.vx, pointer.vy)
      pointer.active = true

      // Detect fast drag / swish exceeding velocity threshold
      if (pointer.speed > swishSpeedThreshold) {
        pointer.snapped = true
        pointer.globalSnapCooldown = 28 // ~0.46s before reconnecting smoothly

        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i]
          const dx = n.x - pointer.x
          const dy = n.y - pointer.y
          const dist = Math.hypot(dx, dy)
          if (dist < hoverRadius * 1.25 && dist > 0.1) {
            const force = (1 - dist / (hoverRadius * 1.25)) * Math.min(pointer.speed * 0.18, 7.5)
            n.vx += (dx / dist) * force + pointer.vx * 0.06
            n.vy += (dy / dist) * force + pointer.vy * 0.06
            n.snapTimer = 42 // disconnect & settle gracefully
          }
        }
      }
    }

    const onPointerLeave = () => {
      pointer.active = false
      pointer.speed = 0
    }

    window.addEventListener('resize', onResize)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerleave', onPointerLeave)

    let rafId = 0
    let t = 0

    const render = () => {
      t += 0.012
      ctx.clearRect(0, 0, width, height)

      // Decay pointer speed & global snap cooldown each frame
      pointer.speed *= 0.85
      if (pointer.globalSnapCooldown > 0) {
        pointer.globalSnapCooldown -= 1
      } else {
        pointer.snapped = false
      }

      const isDark = theme ? theme === 'dark' : document.documentElement.classList.contains('dark')
      const cyanRgb = isDark ? '103, 232, 249' : '14, 116, 144'
      const blueRgb = isDark ? '147, 197, 253' : '37, 99, 235'

      // 1. Update node physics (elastic follow on slow hover, damped scatter on fast swish)
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i]
        if (n.snapTimer > 0) n.snapTimer -= 1

        // Gentle organic ambient parallax drift
        const targetVx = n.baseVx + Math.sin(t + n.phase) * 0.06
        const targetVy = n.baseVy + Math.cos(t * 0.8 + n.phase) * 0.06

        // Elastic damping back toward calm ambient drift
        n.vx += (targetVx - n.vx) * 0.045
        n.vy += (targetVy - n.vy) * 0.045

        // Hover follow & elastic attraction when moving slowly and not snapped
        if (pointer.active && !pointer.snapped && n.snapTimer === 0) {
          const dx = pointer.x - n.x
          const dy = pointer.y - n.y
          const dist = Math.hypot(dx, dy)
          if (dist < hoverRadius && dist > 18) {
            const pull = (1 - dist / hoverRadius) * 0.032
            n.vx += (dx / dist) * pull
            n.vy += (dy / dist) * pull
          }
        }

        n.x += n.vx
        n.y += n.vy

        // Seamless viewport wrap
        if (n.x < -10) n.x = width + 10
        if (n.x > width + 10) n.x = -10
        if (n.y < -10) n.y = height + 10
        if (n.y > height + 10) n.y = -10
      }

      // 2. Draw ultra-thin, low-opacity constellation lines between nearby nodes
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const dist = Math.hypot(a.x - b.x, a.y - b.y)
          if (dist < linkDist) {
            const pulse = 0.82 + 0.18 * Math.sin(t * 1.6 + a.phase)
            const alpha = (1 - dist / linkDist) * (isDark ? 0.19 : 0.12) * pulse
            ctx.strokeStyle = `rgba(${a.isCyan ? cyanRgb : blueRgb}, ${alpha.toFixed(3)})`
            ctx.lineWidth = 0.65
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }

        // 3. Draw temporary ultra-thin cursor links (immediately broken on fast swish!)
        if (pointer.active && !pointer.snapped && a.snapTimer === 0) {
          const pDist = Math.hypot(a.x - pointer.x, a.y - pointer.y)
          if (pDist < hoverRadius) {
            const alpha = (1 - pDist / hoverRadius) * (isDark ? 0.36 : 0.24)
            ctx.strokeStyle = `rgba(${cyanRgb}, ${alpha.toFixed(3)})`
            ctx.lineWidth = 0.75
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(pointer.x, pointer.y)
            ctx.stroke()
          }
        }

        // 4. Draw subtle micro-node dot
        const dotAlpha = isDark ? 0.62 : 0.45
        ctx.fillStyle = `rgba(${a.isCyan ? cyanRgb : blueRgb}, ${dotAlpha})`
        ctx.beginPath()
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2)
        ctx.fill()
      }

      rafId = requestAnimationFrame(render)
    }

    rafId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [theme, contained])

  return (
    <canvas
      ref={canvasRef}
      className={
        contained
          ? 'absolute inset-0 w-full h-full z-0 pointer-events-none'
          : 'fixed inset-0 z-[5] pointer-events-none'
      }
      aria-hidden="true"
    />
  )
}

import { useEffect, useRef } from 'react'

type Node = { x: number; y: number; vx: number; vy: number; r: number; hub: boolean }

/**
 * A slow-moving network topology: nodes drift, nearby nodes link, and the cursor
 * acts as a temporary router that connects to everything around it.
 * Pauses off screen and renders a single still frame for reduced-motion users.
 */
export default function NetworkField() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0
    let h = 0
    let nodes: Node[] = []
    let raf = 0
    let visible = true
    const pointer = { x: -9999, y: -9999, active: false }

    const color = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim()

    function seed() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas!.getBoundingClientRect()
      w = rect.width
      h = rect.height
      canvas!.width = Math.round(w * dpr)
      canvas!.height = Math.round(h * dpr)
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round(Math.min(90, Math.max(28, (w * h) / 16000)))
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: i % 9 === 0 ? 2.6 : 1.4,
        hub: i % 9 === 0,
      }))
    }

    function draw() {
      const cyan = color('--cyan')
      const violet = color('--violet')
      const link = Math.min(170, Math.max(110, w / 9))
      ctx!.clearRect(0, 0, w, h)

      for (const n of nodes) {
        if (!reduced) {
          n.x += n.vx
          n.y += n.vy
          if (n.x < -20) n.x = w + 20
          if (n.x > w + 20) n.x = -20
          if (n.y < -20) n.y = h + 20
          if (n.y > h + 20) n.y = -20
        }
      }

      ctx!.lineWidth = 1
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const d = Math.hypot(a.x - b.x, a.y - b.y)
          if (d < link) {
            ctx!.globalAlpha = (1 - d / link) * 0.35
            ctx!.strokeStyle = a.hub || b.hub ? violet : cyan
            ctx!.beginPath()
            ctx!.moveTo(a.x, a.y)
            ctx!.lineTo(b.x, b.y)
            ctx!.stroke()
          }
        }
        if (pointer.active) {
          const d = Math.hypot(a.x - pointer.x, a.y - pointer.y)
          if (d < link * 1.4) {
            ctx!.globalAlpha = (1 - d / (link * 1.4)) * 0.8
            ctx!.strokeStyle = cyan
            ctx!.beginPath()
            ctx!.moveTo(a.x, a.y)
            ctx!.lineTo(pointer.x, pointer.y)
            ctx!.stroke()
          }
        }
      }

      for (const n of nodes) {
        ctx!.globalAlpha = n.hub ? 0.95 : 0.6
        ctx!.fillStyle = n.hub ? violet : cyan
        ctx!.beginPath()
        ctx!.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx!.fill()
      }
      ctx!.globalAlpha = 1
    }

    function loop() {
      if (visible) draw()
      raf = requestAnimationFrame(loop)
    }

    seed()
    if (reduced) draw()
    else loop()

    const onResize = () => {
      seed()
      if (reduced) draw()
    }
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = e.clientX - rect.left
      pointer.y = e.clientY - rect.top
      pointer.active = pointer.y >= 0 && pointer.y <= rect.height
    }
    const onLeave = () => (pointer.active = false)
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting))
    io.observe(canvas)
    // Redraw once when the theme changes so a still canvas picks up new colours.
    const mo = new MutationObserver(() => reduced && draw())
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })

    window.addEventListener('resize', onResize)
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      mo.disconnect()
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <canvas ref={ref} aria-hidden className="absolute inset-0 h-full w-full" />
}

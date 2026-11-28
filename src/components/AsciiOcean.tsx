import { useEffect, useRef } from 'react'

interface AsciiOceanProps {
  darkMode: boolean
}

const GLYPHS = [' ', ' ', '·', ':', '-', '=', '+', '*', '#', '%', '@']

/**
 * Interactive organic ASCII character wave field with real-time cursor ripple physics
 * and subtle electric-blue crest highlights, inspired by khqrpay.dev's ASCII ocean.
 */
export function AsciiOcean({ darkMode }: AsciiOceanProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const pointerRef = useRef({ x: -999, y: -999, active: false, energy: 0 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let rafId = 0
    let width = 0
    let height = 0

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = Math.max(200, rect.width)
      height = Math.max(150, rect.height)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null
    ro?.observe(canvas)

    const cellW = 10
    const cellH = 13

    const drawFrame = (timeMs: number) => {
      const t = timeMs * 0.00085
      const ptr = pointerRef.current
      ptr.energy += ((ptr.active ? 1 : 0) - ptr.energy) * 0.08

      ctx.clearRect(0, 0, width, height)
      ctx.font = '11px "Geist Mono", ui-monospace, monospace'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'

      const cols = Math.floor(width / cellW)
      const rows = Math.floor(height / cellH)
      const baseRgb = darkMode ? '249, 251, 255' : '39, 39, 42'

      for (let r = 0; r < rows; r++) {
        const py = r * cellH + cellH * 0.5
        const ny = r / Math.max(1, rows - 1)
        const vFade = Math.sin(ny * Math.PI)

        for (let c = 0; c < cols; c++) {
          const px = c * cellW + cellW * 0.5
          const nx = c / Math.max(1, cols - 1)
          const hFade = Math.sin(nx * Math.PI)

          const w1 = Math.sin(nx * 7.6 + t * 1.2 + Math.cos(ny * 4.8 - t * 0.9))
          const w2 = Math.cos(nx * 12.2 - t * 1.0 + ny * 6.4)
          const w3 = Math.sin((nx - 0.5) * 9.5 - ny * 4.2 + t * 0.7)
          let ridge = (w1 * 0.46 + w2 * 0.34 + w3 * 0.2) * 0.5 + 0.5

          // Real-time interactive cursor ripple wave
          let blueMix = 0
          if (ptr.energy > 0.01) {
            const dx = px - ptr.x
            const dy = py - ptr.y
            const dist = Math.hypot(dx, dy)
            if (dist < 170) {
              const falloff = 1 - dist / 170
              const ripple = Math.sin(dist * 0.085 - t * 5.2) * 0.5 + 0.5
              ridge += falloff * ripple * 0.52 * ptr.energy
              blueMix = falloff * ptr.energy
            }
          }

          const intensity = ridge * vFade * (0.35 + 0.65 * hFade)
          if (intensity < 0.37) continue

          const norm = Math.min(1, (intensity - 0.37) / 0.63)
          const glyphIdx = Math.min(
            GLYPHS.length - 1,
            Math.floor(norm * (GLYPHS.length - 2)) + 2,
          )
          const ch = GLYPHS[glyphIdx]
          if (ch === ' ') continue

          const alpha = (darkMode ? 0.1 + norm * 0.44 : 0.1 + norm * 0.36).toFixed(3)
          if (blueMix > 0.28) {
            ctx.fillStyle = `rgba(0, 110, 232, ${Math.min(0.92, Number(alpha) + blueMix * 0.45).toFixed(3)})`
          } else {
            ctx.fillStyle = `rgba(${baseRgb}, ${alpha})`
          }
          ctx.fillText(ch, px, py)
        }
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(drawFrame)
      }
    }

    rafId = window.requestAnimationFrame(drawFrame)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      ro?.disconnect()
    }
  }, [darkMode])

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    pointerRef.current.x = e.clientX - rect.left
    pointerRef.current.y = e.clientY - rect.top
    pointerRef.current.active = true
  }

  const onMouseLeave = () => {
    pointerRef.current.active = false
  }

  return (
    <div
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="relative h-[195px] w-full cursor-crosshair overflow-hidden select-none sm:h-[220px]"
    >
      <span className="sr-only">Animated interactive ocean of ASCII characters</span>
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  )
}

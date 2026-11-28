import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react'
import { useEffect, useId, useRef, useState } from 'react'
import { playTick } from '../../lib/sound'

interface AnimatedWordmarkProps {
  soundEnabled: boolean
}

/**
 * Interactive cursor-spotlight + diagonal-hatch + spring-press architectural wordmark,
 * directly modeled on ncdai/chanhdai.com's ChanhDaiMarkIsometric SVG technique.
 */
export function AnimatedWordmark({ soundEnabled }: AnimatedWordmarkProps) {
  const uid = useId().replace(/:/g, '')
  const svgRef = useRef<SVGSVGElement | null>(null)
  const isInView = useInView(svgRef, { margin: '80px' })
  const reduced = useReducedMotion()

  const [isPointerInside, setIsPointerInside] = useState(false)
  const [pulseCount, setPulseCount] = useState(0)

  const normX = useMotionValue(0.5)
  const normY = useMotionValue(0.55)

  const cx = useSpring(useTransform(normX, [0, 1], [60, 940]), {
    stiffness: 260,
    damping: 28,
    mass: 0.14,
  })
  const cy = useSpring(useTransform(normY, [0, 1], [10, 150]), {
    stiffness: 260,
    damping: 28,
    mass: 0.14,
  })

  // Ambient titanium light sweep when pointer is outside, seamlessly yielding to live mouse tracking
  useEffect(() => {
    if (reduced || !isInView || isPointerInside) return
    let raf = 0
    const start = performance.now()
    const loop = (now: number) => {
      const elapsed = (now - start) * 0.00055
      normX.set(0.5 + Math.sin(elapsed) * 0.44)
      normY.set(0.54 + Math.cos(elapsed * 1.4) * 0.14)
      raf = window.requestAnimationFrame(loop)
    }
    raf = window.requestAnimationFrame(loop)
    return () => window.cancelAnimationFrame(raf)
  }, [reduced, isInView, isPointerInside, normX, normY])

  // Global gentle pointer follow while visible (just like chanhdai-mark-isometric.tsx)
  useEffect(() => {
    if (reduced || !isInView) return
    if (window.matchMedia('(hover: none)').matches) return

    const onWindowMove = (e: MouseEvent) => {
      const el = svgRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const nearY = e.clientY > rect.top - 160 && e.clientY < rect.bottom + 120
      if (!nearY) return
      setIsPointerInside(true)
      const rx = Math.min(1, Math.max(0, (e.clientX - rect.left) / Math.max(1, rect.width)))
      const ry = Math.min(1, Math.max(0, (e.clientY - rect.top) / Math.max(1, rect.height)))
      normX.set(rx)
      normY.set(ry)
    }

    window.addEventListener('mousemove', onWindowMove, { passive: true })
    return () => window.removeEventListener('mousemove', onWindowMove)
  }, [reduced, isInView, normX, normY])

  const ids = {
    hatch: `ki-hatch-${uid}`,
    strokeSpot: `ki-stroke-spot-${uid}`,
    fillMaskGrad: `ki-fill-mask-grad-${uid}`,
    fillMask: `ki-fill-mask-${uid}`,
    blueGlow: `ki-blue-glow-${uid}`,
  }

  return (
    <div
      className="group relative overflow-hidden px-3 pt-6 pb-8 select-none sm:px-6 sm:pt-8 sm:pb-10"
      onMouseLeave={() => setIsPointerInside(false)}
    >
      {/* Subtle architectural dimension header that brightens on hover */}
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2 px-1 font-mono text-[9.5px] text-[var(--muted)]/60 transition-opacity duration-300 group-hover:text-[var(--muted)] sm:text-[10px]">
        <span>1024 × 156 · PIXEL WORDMARK</span>
        <span className="hidden sm:inline">
          {pulseCount > 0 ? `CLICKED ×${pulseCount} · ` : ''}MOVE CURSOR · CLICK FOR METAL CLICK
        </span>
        <span className="sm:hidden">
          {pulseCount > 0 ? `TAPPED ×${pulseCount}` : 'TAP FOR SOUND'}
        </span>
      </div>

      <motion.svg
        ref={svgRef}
        viewBox="0 0 1000 156"
        className="block h-auto w-full cursor-pointer overflow-hidden touch-manipulation"
        role="img"
        aria-label="KramaIsland interactive wordmark"
        whileTap={{ y: 4, scale: 0.992 }}
        transition={{ type: 'spring', mass: 0.45, stiffness: 320, damping: 20 }}
        onClick={() => {
          playTick(soundEnabled, 'metal')
          setPulseCount((c) => c + 1)
        }}
      >
        <defs>
          {/* 45-degree blueprint hatch pattern revealed under the spotlight */}
          <pattern
            id={ids.hatch}
            x="0"
            y="0"
            width="8"
            height="8"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M-1 1l2-2M0 8l8-8M7 9l2-2"
              stroke="var(--ink)"
              strokeOpacity="0.16"
              strokeWidth="1"
            />
          </pattern>

          {/* Spring-tracked radial spotlight for illuminated stroke */}
          <motion.radialGradient
            id={ids.strokeSpot}
            cx={cx}
            cy={cy}
            r={isPointerInside ? 230 : 190}
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#006ee8" stopOpacity="1" />
            <stop offset="45%" stopColor="#38bdf8" stopOpacity="0.85" />
            <stop offset="78%" stopColor="var(--ink)" stopOpacity="0.35" />
            <stop offset="100%" stopColor="var(--ink)" stopOpacity="0" />
          </motion.radialGradient>

          {/* Soft ambient glow halo inside the spotlight */}
          <motion.radialGradient
            id={ids.blueGlow}
            cx={cx}
            cy={cy}
            r={200}
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#006ee8" stopOpacity="0.14" />
            <stop offset="60%" stopColor="#38bdf8" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#006ee8" stopOpacity="0" />
          </motion.radialGradient>

          {/* Mask so the diagonal blueprint hatch appears smoothly inside the spotlight */}
          <motion.radialGradient
            id={ids.fillMaskGrad}
            cx={cx}
            cy={cy}
            r={220}
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="65%" stopColor="#ffffff" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </motion.radialGradient>

          <mask id={ids.fillMask}>
            <rect x="0" y="0" width="1000" height="156" fill={`url(#${ids.fillMaskGrad})`} />
          </mask>
        </defs>

        {/* Subtle dashed isometric/architectural guide hairlines */}
        <g
          stroke="var(--rule)"
          strokeWidth="1"
          strokeDasharray="4 4"
          className="opacity-70 transition-opacity duration-300 group-hover:opacity-100"
        >
          <line x1="0" y1="22" x2="1000" y2="22" />
          <line x1="0" y1="130" x2="1000" y2="130" />
        </g>

        {/* Layer 1: Soft blue ambient fill under spotlight */}
        <text
          x="500"
          y="128"
          textAnchor="middle"
          fill={`url(#${ids.blueGlow})`}
          style={{
            fontFamily: 'var(--font-pixel)',
            fontSize: '132px',
            fontWeight: 600,
            letterSpacing: '0.02em',
          }}
        >
          KramaIsland
        </text>

        {/* Layer 2: Blueprint diagonal hatch fill masked by cursor spotlight */}
        <text
          x="500"
          y="128"
          textAnchor="middle"
          fill={`url(#${ids.hatch})`}
          mask={`url(#${ids.fillMask})`}
          style={{
            fontFamily: 'var(--font-pixel)',
            fontSize: '132px',
            fontWeight: 600,
            letterSpacing: '0.02em',
          }}
        >
          KramaIsland
        </text>

        {/* Layer 3: Base crisp architectural outline (always clearly legible in light & dark) */}
        <motion.text
          x="500"
          y="128"
          textAnchor="middle"
          fill="none"
          stroke="var(--edge)"
          strokeOpacity="0.72"
          strokeWidth="1.5"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.23, 1, 0.32, 1] }}
          style={{
            fontFamily: 'var(--font-pixel)',
            fontSize: '132px',
            fontWeight: 600,
            letterSpacing: '0.02em',
          }}
        >
          KramaIsland
        </motion.text>

        {/* Layer 4: Illuminated cursor-following glowing stroke overlay */}
        <text
          x="500"
          y="128"
          textAnchor="middle"
          fill="none"
          stroke={`url(#${ids.strokeSpot})`}
          strokeWidth="2.1"
          style={{
            fontFamily: 'var(--font-pixel)',
            fontSize: '132px',
            fontWeight: 600,
            letterSpacing: '0.02em',
          }}
        >
          KramaIsland
        </text>
      </motion.svg>
    </div>
  )
}

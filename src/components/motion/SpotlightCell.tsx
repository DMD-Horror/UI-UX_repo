import { motion, useMotionTemplate, useMotionValue, useSpring } from 'motion/react'
import type { ReactNode } from 'react'

interface SpotlightCellProps {
  children: ReactNode
  className?: string
}

/**
 * Swiss hairline grid cell with a whisper-soft cursor-tracking radial spotlight sheen
 * inspired by Apple / Linear / chanhdai.com micro-interactions.
 */
export function SpotlightCell({ children, className = '' }: SpotlightCellProps) {
  const mx = useMotionValue(-300)
  const my = useMotionValue(-300)
  const sx = useSpring(mx, { stiffness: 320, damping: 30, mass: 0.15 })
  const sy = useSpring(my, { stiffness: 320, damping: 30, mass: 0.15 })

  const bg = useMotionTemplate`radial-gradient(240px circle at ${sx}px ${sy}px, color-mix(in oklab, #006ee8 9%, transparent), transparent 72%)`

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    mx.set(e.clientX - rect.left)
    my.set(e.clientY - rect.top)
  }

  const handleLeave = () => {
    mx.set(-300)
    my.set(-300)
  }

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`group relative overflow-hidden ${className}`}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: bg }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  )
}

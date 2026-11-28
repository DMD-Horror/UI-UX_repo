import { ArrowUp, ChevronDown } from 'lucide-react'
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  type Transition,
  type Variants,
} from 'motion/react'
import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react'
import { EASE_SETTLE, SPRING_SNAPPY } from './motionConfig'

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}

/* -------------------------------------------------------------------------- */
/* 1. Crisp Spring Scroll Reveal + Staggered Group                            */
/* -------------------------------------------------------------------------- */
interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
}

export function Reveal({ children, className = '', delay = 0, y = 20 }: RevealProps) {
  const reduced = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduced ? { opacity: 0 } : { opacity: 0, y, scale: 0.988, filter: 'blur(4px)' }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        type: 'spring',
        stiffness: 240,
        damping: 26,
        mass: 0.72,
        delay,
      }}
    >
      {children}
    </motion.div>
  )
}

const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.068,
      delayChildren: 0.04,
    },
  },
}

const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 18, scale: 0.985, filter: 'blur(3px)' },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      type: 'spring',
      stiffness: 250,
      damping: 26,
      mass: 0.7,
    },
  },
}

export function RevealGroup({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <motion.div
      className={className}
      variants={staggerContainerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
    >
      {children}
    </motion.div>
  )
}

export function RevealItem({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <motion.div className={className} variants={staggerItemVariants}>
      {children}
    </motion.div>
  )
}

/* -------------------------------------------------------------------------- */
/* 2. Animated SVG Stroke-Drawing Curved Margin Arrow (apple-hello-effect)    */
/* -------------------------------------------------------------------------- */
export function AnimatedCurvedArrow({ delay = 0.45 }: { delay?: number }) {
  return (
    <motion.svg
      viewBox="0 0 64 42"
      fill="none"
      aria-hidden="true"
      className="mt-1 h-9 w-14 text-[var(--muted)]/75"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <motion.path
        d="M54 4C46 22 28 31 8 31"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        variants={{
          hidden: { pathLength: 0, opacity: 0 },
          visible: {
            pathLength: 1,
            opacity: 1,
            transition: { duration: 0.65, delay, ease: EASE_SETTLE },
          },
        }}
      />
      <motion.path
        d="M15 24.5L6.5 31L14.5 37"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
        variants={{
          hidden: { pathLength: 0, opacity: 0 },
          visible: {
            pathLength: 1,
            opacity: 1,
            transition: { duration: 0.28, delay: delay + 0.52, ease: EASE_SETTLE },
          },
        }}
      />
    </motion.svg>
  )
}

/* -------------------------------------------------------------------------- */
/* 3. TextSwap (exact ncdai/chanhdai.com spring blur-slide cycler)            */
/* -------------------------------------------------------------------------- */
const textSwapTransition: Transition = {
  type: 'spring',
  visualDuration: 0.35,
  bounce: 0,
}

const textSwapVariants: Variants = {
  initial: { y: '-0.35em', opacity: 0, filter: 'blur(3px)' },
  animate: { y: '0em', opacity: 1, filter: 'blur(0px)' },
  exit: {
    y: '0.35em',
    opacity: 0,
    filter: 'blur(3px)',
    transition: { duration: 0.18, ease: 'easeOut' },
  },
}

export function TextSwap({
  items,
  intervalSec = 3,
  className = '',
}: {
  items: string[]
  intervalSec?: number
  className?: string
}) {
  const [index, setIndex] = useState(0)
  const ref = useRef<HTMLDivElement | null>(null)
  const inView = useInView(ref)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (!inView || reduced || items.length <= 1) return
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length)
    }, intervalSec * 1000)
    return () => window.clearInterval(timer)
  }, [inView, reduced, intervalSec, items.length])

  return (
    <div
      ref={ref}
      className="inline-flex min-h-[1.5em] max-w-full items-center justify-center overflow-hidden text-center"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={index}
          className={`inline-block max-w-full truncate ${className}`}
          variants={textSwapVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={textSwapTransition}
        >
          {items[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* 4. ShimmeringText (exact ncdai/chanhdai.com 300% highlight band sweep)     */
/* -------------------------------------------------------------------------- */
const SHIMMER_GRADIENT =
  'linear-gradient(90deg, var(--shimmer-base) 0%, var(--shimmer-base) 40%, var(--shimmer-hi) 50%, var(--shimmer-base) 60%, var(--shimmer-base) 100%)'

export function ShimmeringText({
  text,
  duration = 2.0,
  className = '',
}: {
  text: string
  duration?: number
  className?: string
}) {
  const ref = useRef<HTMLSpanElement | null>(null)
  const inView = useInView(ref)
  const reduced = useReducedMotion()
  const stopped = reduced === true || !inView

  return (
    <motion.span
      ref={ref}
      className={`inline-block select-none [--shimmer-base:var(--muted)] [--shimmer-hi:var(--ink)] ${className}`}
      initial={{ backgroundPosition: '100% 0%' }}
      animate={
        stopped ? { backgroundPosition: '0% 0%' } : { backgroundPosition: ['100% 0%', '0% 0%'] }
      }
      transition={
        stopped
          ? { duration: 0.4, ease: 'easeOut' }
          : {
              duration,
              ease: 'easeInOut',
              repeat: Number.POSITIVE_INFINITY,
              repeatType: 'loop',
              repeatDelay: duration * 0.45,
            }
      }
      style={{
        backgroundImage: SHIMMER_GRADIENT,
        backgroundSize: '300% 100%',
        backgroundRepeat: 'no-repeat',
        backgroundClip: 'text',
        WebkitBackgroundClip: 'text',
        color: 'transparent',
        WebkitTextFillColor: 'transparent',
      }}
    >
      {text}
    </motion.span>
  )
}

/* -------------------------------------------------------------------------- */
/* 5. IconSwap (smooth blur+scale morph between Copy & Check icons)           */
/* -------------------------------------------------------------------------- */
export function IconSwap({ activeKey, children }: { activeKey: string; children: ReactNode }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={activeKey}
        className="inline-flex items-center justify-center"
        initial={{ opacity: 0, scale: 0.65, filter: 'blur(2px)' }}
        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        exit={{ opacity: 0, scale: 0.65, filter: 'blur(2px)' }}
        transition={{ duration: 0.16, ease: EASE_SETTLE }}
      >
        {children}
      </motion.span>
    </AnimatePresence>
  )
}

/* -------------------------------------------------------------------------- */
/* 6. DarkSideIcon (toggles.dev / chanhdai.com 180-deg contrast morph)        */
/* -------------------------------------------------------------------------- */
export function DarkSideIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
      <path
        d="M16 .5C7.4.5.5 7.4.5 16S7.4 31.5 16 31.5 31.5 24.6 31.5 16 24.6.5 16 .5zm0 28.1V3.4C23 3.4 28.6 9 28.6 16S23 28.6 16 28.6z"
        className="origin-center transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] dark:rotate-180"
      />
    </svg>
  )
}

/* -------------------------------------------------------------------------- */
/* 7. AnimatedVolumeIcon (exact chanhdai.com sequential wave arc hover)       */
/* -------------------------------------------------------------------------- */
export function AnimatedVolumeIcon({
  muted,
  className = 'h-3.5 w-3.5',
}: {
  muted: boolean
  className?: string
}) {
  const [hovered, setHovered] = useState(false)

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      className={className}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-hidden="true"
    >
      <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
      {muted ? (
        <>
          <line x1="22" x2="16" y1="9" y2="15" />
          <line x1="16" x2="22" y1="9" y2="15" />
        </>
      ) : (
        <AnimatePresence initial={false} mode="wait">
          {hovered ? (
            <Fragment key="vol-anim">
              <motion.path
                d="M16 9a5 5 0 0 1 0 6"
                initial={{ opacity: 0, pathLength: 0.4 }}
                animate={{ opacity: 1, pathLength: 1 }}
                transition={{ delay: 0.06, duration: 0.2 }}
              />
              <motion.path
                d="M19.364 18.364a9 9 0 0 0 0-12.728"
                initial={{ opacity: 0, pathLength: 0.4 }}
                animate={{ opacity: 1, pathLength: 1 }}
                transition={{ delay: 0.14, duration: 0.22 }}
              />
            </Fragment>
          ) : (
            <Fragment key="vol-static">
              <path d="M16 9a5 5 0 0 1 0 6" />
              <path d="M19.364 18.364a9 9 0 0 0 0-12.728" />
            </Fragment>
          )}
        </AnimatePresence>
      )}
    </svg>
  )
}

/* -------------------------------------------------------------------------- */
/* 8. ScrollProgressBar (1.5px spring hairline along sticky header)           */
/* -------------------------------------------------------------------------- */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  })

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute right-0 bottom-0 left-0 h-[1.5px] origin-left bg-[#006ee8]"
      style={{ scaleX }}
    />
  )
}

/* -------------------------------------------------------------------------- */
/* 9. ScrollToTop (exact ncdai/chanhdai.com scroll-direction aware button)    */
/* -------------------------------------------------------------------------- */
export function ScrollToTop({ onTrigger }: { onTrigger?: () => void }) {
  const { scrollY } = useScroll()
  const [visible, setVisible] = useState(false)
  const [direction, setDirection] = useState<'up' | 'down'>('down')

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const prev = scrollY.getPrevious() ?? 0
    setVisible(latest > 260)
    if (Math.abs(latest - prev) > 2) {
      setDirection(latest > prev ? 'down' : 'up')
    }
  })

  return (
    <motion.button
      type="button"
      aria-label="Scroll to top"
      onClick={() => {
        onTrigger?.()
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }}
      initial={false}
      animate={{
        opacity: !visible ? 0 : direction === 'up' ? 1 : 0.35,
        y: visible ? 0 : 14,
        scale: visible ? 1 : 0.9,
      }}
      whileHover={{ opacity: 1, scale: 1.06 }}
      whileTap={{ scale: 0.92 }}
      transition={SPRING_SNAPPY}
      className={`fixed right-3 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-50 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[var(--edge)] bg-[var(--paper)]/90 text-[var(--ink)] shadow-sm backdrop-blur-md sm:right-4 sm:h-9 sm:w-9 lg:right-7 ${
        visible ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
    >
      <ArrowUp className="h-4 w-4" />
    </motion.button>
  )
}

/* -------------------------------------------------------------------------- */
/* 10. CursorTiltIcon (global 3D spring tilt following cursor anywhere nearby)*/
/* -------------------------------------------------------------------------- */
export function CursorTiltIcon({
  src,
  alt,
  onClick,
}: {
  src: string
  alt: string
  onClick?: () => void
}) {
  const ref = useRef<HTMLButtonElement | null>(null)
  const inView = useInView(ref, { margin: '100px' })
  const reduced = useReducedMotion()
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const rotateX = useSpring(rx, { stiffness: 280, damping: 20, mass: 0.25 })
  const rotateY = useSpring(ry, { stiffness: 280, damping: 20, mass: 0.25 })

  useEffect(() => {
    if (reduced || !inView) return
    if (window.matchMedia('(hover: none)').matches) return

    const onMove = (e: MouseEvent) => {
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = Math.max(-1, Math.min(1, (e.clientX - cx) / 360))
      const dy = Math.max(-1, Math.min(1, (e.clientY - cy) / 320))
      ry.set(dx * 24)
      rx.set(-dy * 24)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [reduced, inView, rx, ry])

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.09 }}
      whileTap={{ scale: 0.88 }}
      transition={SPRING_SNAPPY}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 520,
      }}
      title="Follows your cursor · click for a metal sound"
      className="inline-flex h-14 w-14 cursor-pointer items-center justify-center rounded-2xl bg-[var(--surface)] p-1 shadow-md ring-1 ring-[var(--edge)]"
    >
      <img src={src} alt={alt} className="pointer-events-none h-full w-full rounded-xl" />
    </motion.button>
  )
}

/* -------------------------------------------------------------------------- */
/* 11. AnimatedFaqItem (spring height + opacity accordion)                    */
/* -------------------------------------------------------------------------- */
export function AnimatedFaqItem({
  question,
  children,
  defaultOpen = false,
  onToggle,
}: {
  question: string
  children: ReactNode
  defaultOpen?: boolean
  onToggle?: () => void
}) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div className="rule-b transition-colors hover:bg-[var(--surface)]">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => {
          onToggle?.()
          setOpen((v) => !v)
        }}
        className="flex min-h-[52px] w-full cursor-pointer items-center justify-between gap-4 px-5 py-3.5 text-left text-sm font-medium text-[var(--ink)] select-none sm:px-8"
      >
        <span>{question}</span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={SPRING_SNAPPY}
          className="inline-flex shrink-0 text-[var(--muted)]"
        >
          <ChevronDown className="h-4 w-4" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="faq-body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.26, ease: EASE_SETTLE }}
            className="overflow-hidden"
          >
            <div className="px-5 pt-0.5 pb-4 text-sm leading-relaxed text-[var(--muted)] sm:px-8">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

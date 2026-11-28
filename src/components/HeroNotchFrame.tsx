import { BellOff, Volume2, VolumeX } from 'lucide-react'
import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useSpring } from 'motion/react'
import { useEffect, useState } from 'react'
import { SHOWCASE_STATES, type ShowcaseState } from '../data/kramaData'
import { playTick } from '../lib/sound'
import { EASE_SETTLE, SPRING_SNAPPY } from './motion/motionConfig'

interface HeroNotchFrameProps {
  soundEnabled: boolean
  activeStateId: ShowcaseState['id']
  onSelectState: (id: ShowcaseState['id']) => void
}

const EQ_BARS = [
  { h: ['30%', '95%', '45%', '80%', '30%'], d: 1.05 },
  { h: ['65%', '35%', '100%', '40%', '65%'], d: 0.85 },
  { h: ['40%', '85%', '30%', '95%', '40%'], d: 1.15 },
  { h: ['80%', '40%', '75%', '30%', '80%'], d: 0.95 },
]

export function HeroNotchFrame({
  soundEnabled,
  activeStateId,
  onSelectState,
}: HeroNotchFrameProps) {
  const [volume, setVolume] = useState(68)
  const [muted, setMuted] = useState(false)
  const [quiet, setQuiet] = useState(false)

  // Cursor-tracked top specular highlight across the dark macOS showcase stage
  const mx = useMotionValue(450)
  const sx = useSpring(mx, { stiffness: 220, damping: 28, mass: 0.2 })
  const stageGlow = useMotionTemplate`radial-gradient(520px 260px at ${sx}px 0px, rgba(0, 110, 232, 0.22), transparent 72%)`

  useEffect(() => {
    for (const s of SHOWCASE_STATES) {
      const img = new Image()
      img.src = s.image
    }
  }, [])

  const active = SHOWCASE_STATES.find((s) => s.id === activeStateId) ?? SHOWCASE_STATES[0]
  const effectiveVolume = muted ? 0 : volume

  return (
    <div
      className="hero-stage relative mx-auto w-full"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        mx.set(e.clientX - rect.left)
      }}
    >
      {/* Inner macOS Desktop Window Stage */}
      <div className="relative overflow-hidden rounded-[11px] border border-[var(--rule)] bg-[#0b0b0c] text-white">
        {/* Authentic macOS Menu Bar + Live Spring-Morphing Dynamic Island Notch */}
        <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#141416] px-2.5 py-2 text-[11px] text-zinc-400 sm:px-4">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <span className="shrink-0 text-xs font-semibold text-white"></span>
            <span className="hidden font-medium text-zinc-200 sm:inline">KramaIsland</span>
            <span className="hidden text-zinc-500 md:inline">AirDrop</span>
            <span className="hidden text-zinc-500 md:inline">Window Layout</span>
            <span className="hidden text-zinc-500 lg:inline">Quiet Mode</span>
          </div>

          {/* Center Dynamic Island Notch Pill with Live Audio Equalizer + Spring Layout */}
          <motion.div
            layout
            transition={{ type: 'spring', stiffness: 360, damping: 26, mass: 0.6 }}
            className="flex shrink-0 items-center gap-1.5 rounded-full border border-white/12 bg-black px-2.5 py-1 font-mono text-[10px] text-zinc-100 shadow-inner sm:gap-2 sm:px-3"
          >
            {/* Live dancing audio equalizer bars (pauses smoothly in Quiet mode) */}
            <div className="flex h-2.5 items-end gap-[2px]" aria-hidden="true">
              {EQ_BARS.map((bar, i) => (
                <motion.span
                  key={i}
                  animate={quiet || muted ? { height: '28%' } : { height: bar.h }}
                  transition={
                    quiet || muted
                      ? { duration: 0.2 }
                      : {
                          duration: bar.d,
                          repeat: Number.POSITIVE_INFINITY,
                          ease: 'easeInOut',
                        }
                  }
                  className={`w-[2px] rounded-full ${quiet ? 'bg-amber-400' : 'bg-[#38bdf8]'}`}
                />
              ))}
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={quiet ? 'quiet' : active.id}
                initial={{ opacity: 0, y: -4, filter: 'blur(2px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: 4, filter: 'blur(2px)' }}
                transition={{ duration: 0.18, ease: EASE_SETTLE }}
                className="whitespace-nowrap"
              >
                {quiet ? 'Quiet · 1h' : active.label}
              </motion.span>
            </AnimatePresence>
            {quiet && <BellOff className="h-3 w-3 text-amber-400" />}
          </motion.div>

          <div className="flex shrink-0 items-center gap-2 font-mono text-[10px] text-zinc-400 tabular-nums sm:gap-2.5">
            <span>{effectiveVolume}%</span>
            <span className="hidden sm:inline">Thu 10:14</span>
          </div>
        </div>

        {/* Interactive State Selector Strip with layoutId Spring Sliding Pill */}
        <div className="flex flex-col gap-2 border-b border-white/8 bg-[#101012] px-2.5 py-2 sm:px-3 md:flex-row md:items-center md:justify-between">
          <div className="no-scrollbar flex flex-nowrap items-center gap-1 overflow-x-auto sm:flex-wrap sm:overflow-visible">
            {SHOWCASE_STATES.map((item) => {
              const selected = item.id === active.id
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    playTick(soundEnabled, 'soft')
                    onSelectState(item.id)
                  }}
                  className={`relative shrink-0 cursor-pointer rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors sm:py-1 ${
                    selected ? 'text-white' : 'text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="hero-notch-tab-pill"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 rounded-md bg-[#006ee8]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </motion.button>
              )
            })}
          </div>

          {/* Mini CoreAudio Volume + Quiet Live Control */}
          <div className="flex items-center justify-between gap-2 border-t border-white/6 pt-1.5 md:justify-end md:border-t-0 md:pt-0">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  playTick(soundEnabled, 'metal')
                  setMuted((m) => !m)
                }}
                aria-label="Toggle mute preview"
                className="cursor-pointer rounded p-1 text-zinc-400 hover:bg-white/10 hover:text-white"
              >
                {muted ? (
                  <VolumeX className="h-3.5 w-3.5 text-rose-400" />
                ) : (
                  <Volume2 className="h-3.5 w-3.5" />
                )}
              </button>
              <input
                type="range"
                min={0}
                max={100}
                value={effectiveVolume}
                onChange={(e) => {
                  const v = Number(e.target.value)
                  setVolume(v)
                  setMuted(v === 0)
                }}
                aria-label="CoreAudio volume HUD preview"
                className="h-1.5 w-24 cursor-pointer accent-[#006ee8] md:w-20"
              />
            </div>
            <button
              type="button"
              onClick={() => {
                playTick(soundEnabled, 'metal')
                setQuiet((q) => !q)
              }}
              className={`shrink-0 cursor-pointer rounded-md border px-2 py-0.5 font-mono text-[10px] transition ${
                quiet
                  ? 'border-amber-400/50 bg-amber-400/15 text-amber-300'
                  : 'border-white/10 text-zinc-400 hover:text-white'
              }`}
            >
              {quiet ? 'Quiet: On' : 'Quiet: Off'}
            </button>
          </div>
        </div>

        {/* Real KramaIsland Screenshot Stage with Cursor-Tracked Specular Glow + Spring Crossfade */}
        <motion.div
          style={{ backgroundImage: stageGlow }}
          className="relative flex flex-col items-center justify-start px-3 pt-5 pb-12 sm:px-4 sm:pt-6 sm:pb-16"
        >
          <div className="flex min-h-[220px] w-full items-center justify-center sm:h-[365px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 12, scale: 0.955, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -8, scale: 0.97, filter: 'blur(3px)' }}
                transition={{ type: 'spring', stiffness: 320, damping: 28, mass: 0.65 }}
                className="max-w-full overflow-hidden rounded-2xl border border-white/12 bg-black shadow-2xl shadow-black/75"
              >
                <img
                  src={active.image}
                  alt={`KramaIsland ${active.label} macOS preview`}
                  className={`block h-auto w-auto max-w-full object-contain ${
                    active.id === 'shade'
                      ? 'max-h-[280px] sm:max-h-[350px]'
                      : active.id === 'hover'
                        ? 'max-h-[260px] sm:max-h-[330px]'
                        : active.id === 'launcher'
                          ? 'max-h-[220px] sm:max-h-[260px]'
                          : 'max-h-[180px] sm:max-h-[210px]'
                  }`}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`cap-${active.id}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: EASE_SETTLE }}
              className="mt-4 max-w-md px-1 text-center sm:mt-5"
            >
              <div className="font-mono text-[11px] text-sky-400">{active.badge}</div>
              <div className="mt-1 text-sm font-medium text-white">{active.headline}</div>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">{active.caption}</p>
            </motion.div>
          </AnimatePresence>

          {/* Signature khqrpay.dev soft bottom melt fade into --paper */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20"
            style={{
              background:
                'linear-gradient(to bottom, transparent 0%, color-mix(in oklab, var(--paper) 92%, transparent) 100%)',
            }}
          />
        </motion.div>
      </div>
    </div>
  )
}

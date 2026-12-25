import {
  BatteryCharging,
  Bell,
  BellOff,
  Bluetooth,
  Camera,
  Check,
  ChevronDown,
  ChevronUp,
  Coffee,
  Folder,
  Keyboard,
  Lock,
  Mic,
  MicOff,
  Moon,
  Power,
  Radio,
  ScanFace,
  Search,
  Settings,
  SlidersHorizontal,
  Sun,
  Timer,
  Volume2,
  VolumeX,
  Wifi,
} from 'lucide-react'
import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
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

type TilingPresetId = 'fill' | 'left' | 'right' | 'center' | 'cols3' | 'grid4' | 'focus2'

interface TilingPresetDef {
  id: TilingPresetId
  label: string
  title: string
  multi: boolean
  slots: { x: number; y: number; w: number; h: number; app: string }[]
}

const TILING_PRESETS: TilingPresetDef[] = [
  {
    id: 'fill',
    label: 'Fill',
    title: 'Fill Screen',
    multi: false,
    slots: [{ x: 0, y: 0, w: 100, h: 100, app: 'Safari · KramaIsland' }],
  },
  {
    id: 'left',
    label: 'Left',
    title: 'Left Half',
    multi: false,
    slots: [{ x: 0, y: 0, w: 49, h: 100, app: 'Safari · KramaIsland' }],
  },
  {
    id: 'right',
    label: 'Right',
    title: 'Right Half',
    multi: false,
    slots: [{ x: 51, y: 0, w: 49, h: 100, app: 'Safari · KramaIsland' }],
  },
  {
    id: 'center',
    label: 'Center',
    title: 'Centered Window',
    multi: false,
    slots: [{ x: 14, y: 9, w: 72, h: 82, app: 'Safari · KramaIsland' }],
  },
  {
    id: 'cols3',
    label: '3 Cols',
    title: 'Three Columns',
    multi: true,
    slots: [
      { x: 0, y: 0, w: 32, h: 100, app: 'Xcode' },
      { x: 34, y: 0, w: 32, h: 100, app: 'Safari' },
      { x: 68, y: 0, w: 32, h: 100, app: 'Terminal' },
    ],
  },
  {
    id: 'grid4',
    label: '2×2 Grid',
    title: 'Four Grid (2×2)',
    multi: true,
    slots: [
      { x: 0, y: 0, w: 49, h: 48, app: 'Xcode' },
      { x: 51, y: 0, w: 49, h: 48, app: 'Safari' },
      { x: 0, y: 52, w: 49, h: 48, app: 'Terminal' },
      { x: 51, y: 52, w: 49, h: 48, app: 'Notes' },
    ],
  },
  {
    id: 'focus2',
    label: 'Focus + 2',
    title: 'Focus + Two Side',
    multi: true,
    slots: [
      { x: 0, y: 0, w: 61, h: 100, app: 'Xcode · Main' },
      { x: 63, y: 0, w: 37, h: 48, app: 'Safari' },
      { x: 63, y: 52, w: 37, h: 48, app: 'Terminal' },
    ],
  },
]

export function HeroNotchFrame({
  soundEnabled,
  activeStateId,
  onSelectState,
}: HeroNotchFrameProps) {
  const [volume, setVolume] = useState(68)
  const [muted, setMuted] = useState(false)
  const [quiet, setQuiet] = useState(false)

  // Live Interactive Control Center simulator state
  const [ccTab, setCcTab] = useState<'controls' | 'shelf' | 'inbox'>('controls')
  const [ccDark, setCcDark] = useState(true)
  const [ccWifi, setCcWifi] = useState(true)
  const [ccAwake, setCcAwake] = useState(false)
  const [ccMirror, setCcMirror] = useState(false)
  const [ccFocus, setCcFocus] = useState(false)
  const [ccMore, setCcMore] = useState(false)
  const [ccBt, setCcBt] = useState(true)
  const [ccMicMuted, setCcMicMuted] = useState(false)
  const [ccDisplay, setCcDisplay] = useState(74)
  const [ccKeyboard, setCcKeyboard] = useState(42)
  const [ccTimerMin, setCcTimerMin] = useState<number | null>(null)
  const [ccCopiedOtp, setCcCopiedOtp] = useState(false)

  // Live Interactive Smart Tiling simulator state
  const [tilingPreset, setTilingPreset] = useState<TilingPresetId>('focus2')

  // Live Interactive Face Scan simulator state
  const reduceMotion = useReducedMotion()
  const [faceUnlocked, setFaceUnlocked] = useState(false)
  const [faceScanning, setFaceScanning] = useState(false)
  const [faceGestureRequired, setFaceGestureRequired] = useState(false)
  const [faceStage, setFaceStage] = useState<'idle' | 'gesture' | 'comparing' | 'verified'>('idle')

  // Cursor-tracked subtle monochrome specular glow across the dark macOS stage
  const mx = useMotionValue(450)
  const sx = useSpring(mx, { stiffness: 220, damping: 28, mass: 0.2 })
  const stageGlow = useMotionTemplate`radial-gradient(520px 260px at ${sx}px 0px, rgba(255, 255, 255, 0.08), transparent 72%)`

  useEffect(() => {
    for (const s of SHOWCASE_STATES) {
      if (!s.interactive) {
        const img = new Image()
        img.src = s.image
      }
    }
  }, [])

  const active = SHOWCASE_STATES.find((s) => s.id === activeStateId) ?? SHOWCASE_STATES[0]
  const effectiveVolume = muted ? 0 : volume
  const activeTiling = TILING_PRESETS.find((p) => p.id === tilingPreset) ?? TILING_PRESETS[0]

  const triggerFaceScanDemo = () => {
    if (faceScanning) return
    playTick(soundEnabled, 'soft')
    setFaceUnlocked(false)
    setFaceScanning(true)
    if (faceGestureRequired) {
      setFaceStage('gesture')
      window.setTimeout(() => setFaceStage('comparing'), 900)
      window.setTimeout(() => {
        playTick(soundEnabled, 'confirm')
        setFaceScanning(false)
        setFaceUnlocked(true)
        setFaceStage('verified')
      }, 1900)
    } else {
      setFaceStage('comparing')
      window.setTimeout(() => {
        playTick(soundEnabled, 'confirm')
        setFaceScanning(false)
        setFaceUnlocked(true)
        setFaceStage('verified')
      }, 1450)
    }
  }

  return (
    <div
      className="hero-stage relative mx-auto w-full"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        mx.set(e.clientX - rect.left)
      }}
    >
      {/* Inner macOS Desktop Window Stage */}
      <div className="relative overflow-hidden rounded-[11px] border border-[var(--rule)] bg-[#09090b] text-white">
        {/* Authentic macOS Menu Bar + Live Spring-Morphing Dynamic Island Notch */}
        <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#121214] px-2.5 py-2 text-[11px] text-zinc-400 sm:px-4">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <span className="shrink-0 text-xs font-semibold text-white"></span>
            <span className="hidden font-medium text-zinc-200 sm:inline">KramaIsland</span>
            <span className="hidden text-zinc-500 md:inline">Control Center</span>
            <span className="hidden text-zinc-500 md:inline">Smart Tiling</span>
            <span className="hidden text-zinc-500 lg:inline">Privacy Shield</span>
          </div>

          {/* Center Dynamic Island Notch Pill with Live Audio Equalizer + Spring Layout */}
          <motion.div
            layout
            transition={{ type: 'spring', stiffness: 360, damping: 26, mass: 0.6 }}
            className="flex shrink-0 items-center gap-1.5 rounded-full border border-white/14 bg-black px-2.5 py-1 font-mono text-[10px] text-zinc-100 shadow-inner sm:gap-2 sm:px-3"
          >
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
                  className={`w-[2px] rounded-full ${quiet ? 'bg-amber-400' : 'bg-white/85'}`}
                />
              ))}
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={quiet ? 'quiet' : active.id}
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.16, ease: EASE_SETTLE }}
                className="whitespace-nowrap"
              >
                {quiet ? 'Quiet · 1h' : active.label}
              </motion.span>
            </AnimatePresence>
            {quiet && <BellOff className="h-3 w-3 text-amber-400" />}
          </motion.div>

          <div className="flex shrink-0 items-center gap-2 font-mono text-[10px] text-zinc-400 tabular-nums sm:gap-2.5">
            <span>{effectiveVolume}%</span>
            <span className="hidden sm:inline">Sun 2:08 PM</span>
          </div>
        </div>

        {/* Interactive State Selector Strip with layoutId Spring Sliding Pill */}
        <div className="flex flex-col gap-2 border-b border-white/8 bg-[#0f0f11] px-2.5 py-2 sm:px-3 md:flex-row md:items-center md:justify-between">
          <div className="no-scrollbar flex flex-nowrap items-center gap-1 overflow-x-auto sm:flex-wrap sm:overflow-visible">
            {SHOWCASE_STATES.map((item) => {
              const selected = item.id === active.id
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => {
                    playTick(soundEnabled, 'soft')
                    onSelectState(item.id)
                  }}
                  className={`relative shrink-0 cursor-pointer rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors sm:py-1 ${
                    selected ? 'text-zinc-950' : 'text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="hero-notch-tab-pill"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 rounded-md bg-white/95"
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
                className="h-1.5 w-24 cursor-pointer accent-white md:w-20"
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
                  ? 'border-white/40 bg-white/90 text-zinc-950'
                  : 'border-white/10 text-zinc-400 hover:text-white'
              }`}
            >
              {quiet ? 'Quiet: On' : 'Quiet: Off'}
            </button>
          </div>
        </div>

        {/* Interactive Stage */}
        <motion.div
          style={{ backgroundImage: stageGlow }}
          className="relative flex flex-col items-center justify-start px-3 pt-4 pb-12 sm:px-5 sm:pt-5 sm:pb-16"
        >
          <div className="flex min-h-[290px] w-full items-start justify-center sm:min-h-[365px]">
            <AnimatePresence mode="wait" initial={false}>
              {/* 1. LIVE MONOCHROME HORIZONTAL CONTROL CENTER */}
              {active.id === 'shade' && (
                <motion.div
                  key="sim-shade"
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.98 }}
                  transition={{ duration: 0.22, ease: EASE_SETTLE }}
                  className="w-full max-w-[532px] rounded-[22px] border border-white/14 bg-[#111113]/95 p-3 text-left shadow-2xl shadow-black/80 backdrop-blur-xl sm:p-3.5"
                >
                  {/* Compact Header */}
                  <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 px-0.5">
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-mono text-sm font-semibold tracking-tight text-white tabular-nums">
                        2:08 PM
                      </span>
                      <span className="text-[10.5px] text-zinc-400">Sun, 13 Dec</span>
                    </div>

                    <div className="flex items-center gap-0.5 rounded-full border border-white/10 bg-white/[0.05] p-0.5">
                      {(['controls', 'shelf', 'inbox'] as const).map((tab) => {
                        const sel = ccTab === tab
                        return (
                          <button
                            key={tab}
                            type="button"
                            onClick={() => {
                              playTick(soundEnabled, 'soft')
                              setCcTab(tab)
                            }}
                            className={`cursor-pointer rounded-full px-2.5 py-0.5 text-[10.5px] font-medium capitalize transition ${
                              sel
                                ? 'bg-white/16 text-white ring-1 ring-white/20'
                                : 'text-zinc-400 hover:text-zinc-200'
                            }`}
                          >
                            {tab}
                            {tab === 'inbox' && (
                              <span className="ml-1 rounded-full bg-white/90 px-1 text-[8.5px] font-bold text-zinc-950">
                                2
                              </span>
                            )}
                          </button>
                        )
                      })}
                    </div>

                    <div className="hidden items-center gap-1 sm:flex">
                      <button
                        type="button"
                        onClick={() => onSelectState('launcher')}
                        aria-label="Open Search launcher preview"
                        title="Search (⌥ Space)"
                        className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-white/8 bg-white/10 text-zinc-300 hover:bg-white/16 hover:text-white"
                      >
                        <Search className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectState('facescan')}
                        aria-label="Open Privacy Shield preview"
                        title="Lock with Dynamic Island (⌃⌥L)"
                        className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-white/8 bg-white/10 text-zinc-300 hover:bg-white/16 hover:text-white"
                      >
                        <Power className="h-3 w-3" />
                      </button>
                      <span
                        aria-hidden="true"
                        className="flex h-6 w-6 items-center justify-center rounded-full border border-white/8 bg-white/10 text-zinc-300"
                      >
                        <Settings className="h-3 w-3" />
                      </span>
                    </div>
                  </div>

                  {/* TAB: CONTROLS */}
                  {ccTab === 'controls' && (
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {/* Left Column: Shared Quick Controls + Battery */}
                      <div className="space-y-2">
                        <div className="rounded-[13px] border border-white/10 bg-white/[0.045] p-2.5">
                          <div className="mb-2 flex items-center gap-1.5 text-[9px] font-semibold tracking-wider text-zinc-400 uppercase">
                            <SlidersHorizontal className="h-2.5 w-2.5" />
                            Quick Controls
                          </div>
                          <div className="grid grid-cols-2 gap-1.5">
                            {[
                              { label: 'Dark Mode', on: ccDark, toggle: () => setCcDark((v) => !v), Icon: Moon },
                              { label: 'Wi-Fi', on: ccWifi, toggle: () => setCcWifi((v) => !v), Icon: Wifi },
                              { label: 'Awake', on: ccAwake, toggle: () => setCcAwake((v) => !v), Icon: Coffee },
                              { label: 'Quiet', on: quiet, toggle: () => setQuiet((v) => !v), Icon: BellOff },
                              ...(ccMore ? [{ label: 'Mirror', on: ccMirror, toggle: () => setCcMirror((v) => !v), Icon: Camera },
                              { label: 'Focus', on: ccFocus, toggle: () => setCcFocus((v) => !v), Icon: Moon }] : []),
                            ].map((tile) => (
                              <button
                                key={tile.label}
                                type="button"
                                onClick={() => {
                                  playTick(soundEnabled, 'soft')
                                  tile.toggle()
                                }}
                                className={`flex h-9 cursor-pointer items-center gap-2 rounded-[9px] border px-2 text-left transition ${
                                  tile.on
                                    ? 'border-white/22 bg-white/[0.13]'
                                    : 'border-white/[0.07] bg-white/[0.035] hover:bg-white/[0.07]'
                                }`}
                              >
                                <span
                                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                                    tile.on ? 'bg-white/95 text-zinc-950' : 'bg-white/10 text-zinc-300'
                                  }`}
                                >
                                  <tile.Icon className="h-3 w-3" />
                                </span>
                                <span className="min-w-0">
                                  <span className="block truncate text-[10.5px] font-medium text-white/95">
                                    {tile.label}
                                  </span>
                                  <span className="block text-[9px] text-zinc-400">
                                    {tile.on ? 'On' : 'Off'}
                                  </span>
                                </span>
                              </button>
                            ))}
                          </div>

                          <div className="my-2 h-px bg-white/[0.07]" />

                          {/* Expandable More Controls Disclosure */}
                          <button
                            type="button"
                            onClick={() => {
                              playTick(soundEnabled, 'soft')
                              setCcMore((v) => !v)
                            }}
                            className="flex w-full cursor-pointer items-center justify-between rounded-md px-1.5 py-1 text-[10px] text-zinc-300 transition hover:bg-white/[0.05]"
                          >
                            <span className="font-medium">
                              More Controls{' '}
                              {!ccMore && (
                                <span className="font-normal text-zinc-500">
                                  · BT · Mic · Tools · VPN
                                </span>
                              )}
                            </span>
                            {ccMore ? (
                              <ChevronUp className="h-3 w-3 text-zinc-400" />
                            ) : (
                              <ChevronDown className="h-3 w-3 text-zinc-400" />
                            )}
                          </button>

                          {ccMore && (
                            <div className="mt-1.5 space-y-1.5">
                              <div className="grid grid-cols-2 gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => {
                                    playTick(soundEnabled, 'soft')
                                    setCcBt((v) => !v)
                                  }}
                                  className={`flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border px-2 text-[10px] ${
                                    ccBt
                                      ? 'border-white/20 bg-white/[0.12] text-white'
                                      : 'border-white/8 bg-white/[0.03] text-zinc-400'
                                  }`}
                                >
                                  <Bluetooth className="h-3 w-3" />
                                  <span className="truncate">
                                    {ccBt ? 'AirPods Pro' : 'Bluetooth Off'}
                                  </span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    playTick(soundEnabled, 'metal')
                                    setCcMicMuted((v) => !v)
                                  }}
                                  className={`flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border px-2 text-[10px] ${
                                    ccMicMuted
                                      ? 'border-rose-400/35 bg-rose-500/15 text-rose-300'
                                      : 'border-white/8 bg-white/[0.03] text-zinc-300'
                                  }`}
                                >
                                  {ccMicMuted ? (
                                    <MicOff className="h-3 w-3" />
                                  ) : (
                                    <Mic className="h-3 w-3" />
                                  )}
                                  <span>{ccMicMuted ? 'Mic Muted' : 'Mic Live'}</span>
                                </button>
                              </div>
                              <div className="flex items-center justify-between rounded-lg border border-white/8 bg-white/[0.03] px-2 py-1 font-mono text-[9.5px] text-zinc-300">
                                <span>↓ 4.2 MB/s · ↑ 640 KB/s</span>
                                <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-1.5 py-0.5 text-[9px] text-emerald-400">
                                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                                  Shield Max
                                </span>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Battery Card */}
                        <div className="rounded-[13px] border border-white/10 bg-white/[0.045] p-2.5">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="flex h-6 w-6 items-center justify-center rounded-md border border-white/8 bg-white/[0.04] text-emerald-400">
                                <BatteryCharging className="h-3.5 w-3.5" />
                              </span>
                              <div>
                                <div className="flex items-baseline gap-1.5">
                                  <span className="font-mono text-xs font-semibold text-white">
                                    84%
                                  </span>
                                  <span className="text-[10px] text-zinc-400">Charging</span>
                                </div>
                                <div className="text-[9px] text-zinc-500">68W Adapter · 28m to full</div>
                              </div>
                            </div>
                            <div className="text-right font-mono text-[9.5px] text-zinc-400">
                              <div>97% Health</div>
                              <div className="text-zinc-500">124 cycles</div>
                            </div>
                          </div>
                          <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/12">
                            <div className="h-full w-[84%] rounded-full bg-emerald-400" />
                          </div>
                        </div>
                      </div>

                      {/* Right Column: Brightness + Audio + Timer */}
                      <div className="space-y-2">
                        <div className="space-y-2 rounded-[13px] border border-white/10 bg-white/[0.045] p-2.5">
                          <div>
                            <div className="mb-1 flex items-center justify-between text-[9px] font-semibold tracking-wider text-zinc-400 uppercase">
                              <span className="inline-flex items-center gap-1">
                                <Sun className="h-2.5 w-2.5" /> Display
                              </span>
                              <span className="font-mono text-white/85">{ccDisplay}%</span>
                            </div>
                            <input
                              type="range"
                              min={5}
                              max={100}
                              value={ccDisplay}
                              onChange={(e) => setCcDisplay(Number(e.target.value))}
                              aria-label="Display brightness preview"
                              className="h-1.5 w-full cursor-pointer accent-white"
                            />
                          </div>
                          <div className="h-px bg-white/[0.07]" />
                          <div>
                            <div className="mb-1 flex items-center justify-between text-[9px] font-semibold tracking-wider text-zinc-400 uppercase">
                              <span className="inline-flex items-center gap-1">
                                <Keyboard className="h-2.5 w-2.5" /> Keyboard
                              </span>
                              <span className="font-mono text-white/85">{ccKeyboard}%</span>
                            </div>
                            <input
                              type="range"
                              min={0}
                              max={100}
                              value={ccKeyboard}
                              onChange={(e) => setCcKeyboard(Number(e.target.value))}
                              aria-label="Keyboard backlight preview"
                              className="h-1.5 w-full cursor-pointer accent-white"
                            />
                          </div>
                        </div>

                        {/* Audio Controls */}
                        <div className="rounded-[13px] border border-white/10 bg-white/[0.045] p-2.5">
                          <div className="mb-1.5 flex items-center justify-between text-[9px] font-semibold tracking-wider text-zinc-400 uppercase">
                            <span className="inline-flex items-center gap-1 truncate">
                              <Volume2 className="h-2.5 w-2.5" /> MacBook Pro Speakers
                            </span>
                            <span className={`font-mono ${muted ? 'text-rose-400' : 'text-white/85'}`}>
                              {muted ? 'Muted' : `${effectiveVolume}%`}
                            </span>
                          </div>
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
                            aria-label="Speakers volume preview"
                            className="h-1.5 w-full cursor-pointer accent-white"
                          />
                        </div>

                        {/* Compact Monochrome Timer */}
                        <div className="rounded-[13px] border border-white/10 bg-white/[0.045] p-2.5">
                          <div className="mb-1.5 flex items-center justify-between text-[9px] font-semibold tracking-wider text-zinc-400 uppercase">
                            <span className="inline-flex items-center gap-1">
                              <Timer className="h-2.5 w-2.5" /> Timer
                            </span>
                            {ccTimerMin && (
                              <button
                                type="button"
                                onClick={() => setCcTimerMin(null)}
                                className="cursor-pointer font-mono text-[9px] text-zinc-300 hover:text-white"
                              >
                                {ccTimerMin}:00 · Stop
                              </button>
                            )}
                          </div>
                          <div className="grid grid-cols-5 gap-1">
                            {[5, 10, 15, 25, 45].map((m) => (
                              <button
                                key={m}
                                type="button"
                                onClick={() => {
                                  playTick(soundEnabled, 'soft')
                                  setCcTimerMin(ccTimerMin === m ? null : m)
                                }}
                                className={`h-6 cursor-pointer rounded-md border font-mono text-[10px] font-medium transition ${
                                  ccTimerMin === m
                                    ? 'border-white bg-white/95 text-zinc-950'
                                    : 'border-white/8 bg-white/[0.04] text-zinc-300 hover:bg-white/10'
                                }`}
                              >
                                {m}m
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* TAB: SHELF */}
                  {ccTab === 'shelf' && (
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      <div className="space-y-2">
                        <div className="rounded-[13px] border border-white/10 bg-white/[0.045] p-2.5">
                          <div className="mb-1.5 flex items-center justify-between text-[9px] font-semibold tracking-wider text-zinc-400 uppercase">
                            <span className="inline-flex items-center gap-1">
                              <Radio className="h-2.5 w-2.5" /> AirDrop &amp; Shelf
                            </span>
                            <span className="rounded-full bg-white/10 px-1.5 py-0.5 text-[8.5px] text-zinc-300">
                              Send Files…
                            </span>
                          </div>
                          <p className="text-[10.5px] leading-relaxed text-zinc-400">
                            Drag any file or browser image onto the notch to AirDrop instantly, or
                            park here to drag out later.
                          </p>
                        </div>
                        <div className="rounded-[13px] border border-white/10 bg-white/[0.045] p-2.5">
                          <div className="mb-1.5 flex items-center gap-1 text-[9px] font-semibold tracking-wider text-zinc-400 uppercase">
                            <Folder className="h-2.5 w-2.5" /> Quick Files · Recent
                          </div>
                          <div className="space-y-1 text-[10.5px]">
                            {['KramaIsland-v1.6.26.dmg', 'Design-Spec.pdf', 'Demo-Capture.png'].map(
                              (file) => (
                                <div
                                  key={file}
                                  className="flex items-center justify-between rounded-md bg-white/[0.03] px-2 py-1 text-zinc-200"
                                >
                                  <span className="truncate">{file}</span>
                                  <span className="font-mono text-[9px] text-zinc-500">2m ago</span>
                                </div>
                              ),
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="rounded-[13px] border border-white/10 bg-white/[0.045] p-2.5">
                          <div className="mb-1.5 text-[9px] font-semibold tracking-wider text-zinc-400 uppercase">
                            Quick Launch
                          </div>
                          <div className="grid grid-cols-4 gap-1 text-center text-[9px] text-zinc-300">
                            {['Safari', 'Xcode', 'Terminal', 'Notes'].map((app) => (
                              <div
                                key={app}
                                className="rounded-lg border border-white/8 bg-white/[0.04] py-2"
                              >
                                {app}
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="rounded-[13px] border border-white/10 bg-white/[0.045] p-2.5">
                          <div className="mb-1.5 flex items-center justify-between text-[9px] font-semibold tracking-wider text-zinc-400 uppercase">
                            <span>Clipboard · Session</span>
                            <span className="font-normal text-zinc-500">Auto-clears</span>
                          </div>
                          <div className="space-y-1 text-[10.5px] text-zinc-300">
                            <div className="truncate rounded-md bg-white/[0.03] px-2 py-1 font-mono text-[10px]">
                              swift build -c release
                            </div>
                            <div className="truncate rounded-md bg-white/[0.03] px-2 py-1">
                              https://kramaisland-landing.vercel.app/
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* TAB: INBOX */}
                  {ccTab === 'inbox' && (
                    <div className="space-y-2">
                      <div className="rounded-[13px] border border-white/10 bg-white/[0.045] p-2.5">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-semibold text-white">
                            Messages · Verification Code
                          </span>
                          <span className="font-mono text-[9.5px] text-zinc-500">Just now</span>
                        </div>
                        <p className="mt-1 text-[10.5px] text-zinc-400">
                          Your Apple sign-in code is 482910. Valid for 5 minutes.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            playTick(soundEnabled, 'confirm')
                            setCcCopiedOtp(true)
                            window.setTimeout(() => setCcCopiedOtp(false), 1400)
                          }}
                          className={`mt-2 inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold transition ${
                            ccCopiedOtp
                              ? 'bg-emerald-400 text-zinc-950'
                              : 'bg-white/15 text-white hover:bg-white/25'
                          }`}
                        >
                          {ccCopiedOtp ? <Check className="h-3 w-3" /> : null}
                          {ccCopiedOtp ? 'Copied 482910' : 'Copy 482910'}
                        </button>
                      </div>
                      <div className="rounded-[13px] border border-white/10 bg-white/[0.045] p-2.5">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-semibold text-white">
                            GitHub · Seavik2142/KramaIsland
                          </span>
                          <span className="font-mono text-[9.5px] text-zinc-500">4m ago</span>
                        </div>
                        <p className="mt-1 text-[10.5px] text-zinc-400">
                          Release v1.6.26 published — signed DMG ready for automatic in-app update.
                        </p>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}

              {/* 2. LIVE INTERACTIVE SMART WINDOW TILING DEMO */}
              {active.id === 'tiling' && (
                <motion.div
                  key="sim-tiling"
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.98 }}
                  transition={{ duration: 0.22, ease: EASE_SETTLE }}
                  className="w-full max-w-[660px] space-y-3"
                >
                  {/* Expanded Dynamic Island 7-Layout Monochrome Picker */}
                  <div className="rounded-[20px] border border-white/16 bg-[#111113]/95 p-3 text-left shadow-2xl shadow-black/80">
                    <div className="mb-2 flex items-center justify-between px-0.5">
                      <span className="text-[11px] font-semibold text-white">
                        Safari · Dragged onto Dynamic Island
                      </span>
                      <span className="rounded-full border border-white/15 bg-white/12 px-2 py-0.5 font-mono text-[9.5px] text-white">
                        {activeTiling.title}
                        {activeTiling.multi ? ` · ${activeTiling.slots.length} slots` : ''}
                      </span>
                    </div>

                    <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-7">
                      {TILING_PRESETS.map((preset) => {
                        const selected = preset.id === tilingPreset
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            onMouseEnter={() => setTilingPreset(preset.id)}
                            onClick={() => {
                              playTick(soundEnabled, 'soft')
                              setTilingPreset(preset.id)
                            }}
                            className={`cursor-pointer rounded-[10px] border p-1.5 text-center transition ${
                              selected
                                ? 'border-white/45 bg-white/[0.14]'
                                : 'border-white/8 bg-white/[0.04] hover:border-white/25'
                            }`}
                          >
                            <div className="relative h-8 w-full rounded bg-white/[0.04] ring-1 ring-white/10">
                              {preset.slots.map((s, idx) => (
                                <span
                                  key={idx}
                                  style={{
                                    left: `${s.x + 3}%`,
                                    top: `${s.y + 6}%`,
                                    width: `${Math.max(12, s.w - 6)}%`,
                                    height: `${Math.max(20, s.h - 12)}%`,
                                  }}
                                  className={`absolute rounded-[2px] ${
                                    selected
                                      ? idx === 0
                                        ? 'bg-white/95'
                                        : 'bg-white/40'
                                      : idx === 0
                                        ? 'bg-white/30'
                                        : 'bg-white/15'
                                  }`}
                                />
                              ))}
                            </div>
                            <span
                              className={`mt-1 block truncate text-[9px] font-medium ${
                                selected ? 'text-white' : 'text-zinc-400'
                              }`}
                            >
                              {preset.label}
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Live Animated MacBook Desktop Preview Showing Arranged Windows */}
                  <div className="relative h-[165px] w-full overflow-hidden rounded-xl border border-white/10 bg-[#141417] p-2.5 sm:h-[190px]">
                    <div className="relative h-full w-full">
                      {activeTiling.slots.map((slot, idx) => (
                        <motion.div
                          key={`${activeTiling.id}-${idx}`}
                          layout
                          initial={{ opacity: 0, scale: 0.94 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={SPRING_SNAPPY}
                          style={{
                            left: `${slot.x}%`,
                            top: `${slot.y}%`,
                            width: `${slot.w}%`,
                            height: `${slot.h}%`,
                          }}
                          className={`absolute flex flex-col justify-between rounded-lg border p-2 text-left ${
                            idx === 0
                              ? 'border-white/35 bg-white/[0.10]'
                              : 'border-white/14 bg-white/[0.05]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1">
                            <div className="flex items-center gap-1">
                              <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                              <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
                              <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
                            </div>
                            <span className="font-mono text-[8.5px] text-zinc-400">
                              Slot {idx + 1}
                            </span>
                          </div>
                          <div className="truncate font-mono text-[10px] font-medium text-white/90">
                            {slot.app}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* 3. LIVE REFINED MONOCHROME HOVER ISLAND */}
              {active.id === 'hover' && (
                <motion.div
                  key="sim-hover"
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.98 }}
                  transition={{ duration: 0.22, ease: EASE_SETTLE }}
                  className="mt-6 w-full max-w-[390px] rounded-[24px] border border-white/14 bg-[#111113]/95 p-3.5 text-left shadow-2xl shadow-black/80"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="font-mono text-base font-semibold tracking-tight text-white tabular-nums">
                        2:08 PM
                      </div>
                      <div className="text-[10.5px] text-zinc-400">Sun, 13 Dec</div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="inline-flex h-6 items-center gap-1 rounded-full border border-white/10 bg-white/10 px-2 font-mono text-[10px] font-semibold text-white">
                        <BatteryCharging className="h-3 w-3 text-emerald-400" />
                        84%
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectState('launcher')}
                        aria-label="Open Launcher preview"
                        className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-white/8 bg-white/10 text-zinc-300 hover:text-white"
                      >
                        <Search className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setCcTab('inbox')
                          onSelectState('shade')
                        }}
                        aria-label="Open Inbox preview"
                        className="relative flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-white/8 bg-white/10 text-zinc-300 hover:text-white"
                      >
                        <Bell className="h-3 w-3" />
                        <span className="absolute -top-0.5 -right-0.5 flex h-3 w-3 items-center justify-center rounded-full bg-white text-[7.5px] font-bold text-zinc-950">
                          2
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setCcTab('controls')
                          onSelectState('shade')
                        }}
                        aria-label="Open Control Center preview"
                        className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-white/8 bg-white/10 text-zinc-300 hover:text-white"
                      >
                        <SlidersHorizontal className="h-3 w-3" />
                      </button>
                    </div>
                  </div>

                  <div className="my-2.5 h-px bg-white/[0.08]" />

                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        playTick(soundEnabled, 'metal')
                        setMuted((m) => !m)
                      }}
                      className="inline-flex h-6 cursor-pointer items-center gap-1.5 rounded-full border border-white/8 bg-white/[0.045] px-2.5 text-[10px] text-zinc-300 transition hover:bg-white/10"
                    >
                      {muted ? (
                        <VolumeX className="h-3 w-3 text-rose-400" />
                      ) : (
                        <Volume2 className="h-3 w-3 text-zinc-400" />
                      )}
                      <span className="truncate">MacBook Pro Speakers</span>
                      <span className="text-zinc-600">·</span>
                      <span className={`font-mono font-semibold ${muted ? 'text-rose-400' : 'text-white'}`}>
                        {muted ? 'Muted' : `${effectiveVolume}%`}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        playTick(soundEnabled, 'soft')
                        onSelectState('shade')
                      }}
                      className="inline-flex h-6 shrink-0 cursor-pointer items-center gap-1 rounded-full border border-white/10 bg-white/10 px-2.5 text-[10px] font-semibold text-white transition hover:bg-white/18"
                    >
                      <ChevronDown className="h-2.5 w-2.5" />
                      Control Center
                    </button>
                  </div>
                </motion.div>
              )}

              {/* 4. LIVE INTERACTIVE FACE SCAN & PRIVACY SHIELD */}
              {active.id === 'facescan' && (
                <motion.div
                  key="sim-facescan"
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.98 }}
                  transition={{ duration: 0.22, ease: EASE_SETTLE }}
                  className="flex w-full max-w-[440px] flex-col items-center gap-4 pt-2"
                >
                  {/* Dynamic Island Face Scan Capsule */}
                  <div className="flex items-center gap-3 rounded-[26px] border border-white/16 bg-black px-5 py-3 shadow-2xl">
                    <svg aria-hidden="true" viewBox="0 0 32 32" className="size-9 shrink-0" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path stroke={faceUnlocked ? '#64ce81' : '#86c9ef'} d="M3 10V7Q3 3 7 3H10 M22 3H25Q29 3 29 7V10 M29 22V25Q29 29 25 29H22 M10 29H7Q3 29 3 25V22" />
                      {faceUnlocked ? (
                        <motion.path d="m9 16 5 5 9-10" stroke="#64ce81" strokeWidth="2.5"
                          initial={{ pathLength: reduceMotion ? 1 : 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.38 }} />
                      ) : (
                        <path stroke="#eee" d="M10.5 11.5V14 M21.5 11.5V14 M16.5 12V17Q16.5 18.5 14.5 18.5 M11 21Q16 26 21 21" />
                      )}
                      {faceScanning && <motion.path d="M5 5H27" stroke="#86c9ef" opacity="0.7"
                        initial={{ y: reduceMotion ? 11 : 0 }} animate={{ y: reduceMotion ? 11 : [0, 22, 0] }}
                        transition={{ duration: 1.65, repeat: reduceMotion ? 0 : Infinity, ease: 'easeInOut' }} />}
                    </svg>
                    <div className="text-left">
                      <div className="text-xs font-semibold text-white">
                        {faceUnlocked
                          ? 'Face verified'
                          : faceStage === 'gesture'
                            ? 'Open your mouth'
                            : faceScanning
                              ? 'Comparing profile…'
                              : 'MacBook Privacy Shield Active'}
                      </div>
                      <div className="font-mono text-[10px] text-zinc-400">
                        {faceUnlocked
                          ? 'Scoped access granted · Keychain profile'
                          : faceStage === 'gesture'
                            ? 'Optional movement liveness check'
                            : '⌃⌥L · Touch ID & Mac password fallback'}
                      </div>
                    </div>
                  </div>

                  {/* Frosted Lock Shield Card */}
                  <div className="w-full rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-center backdrop-blur-md">
                    <div className="font-mono text-2xl font-semibold tracking-tight text-white tabular-nums">
                      2:08
                    </div>
                    <div className="mt-0.5 text-xs text-zinc-400">Sunday, December 13</div>
                    <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={triggerFaceScanDemo}
                        className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full bg-white/95 px-3.5 text-xs font-semibold text-zinc-950 transition hover:bg-white"
                      >
                        <ScanFace className="h-3.5 w-3.5" />
                        {faceScanning ? 'Verifying…' : faceUnlocked ? 'Scan Again' : 'Scan Face'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          playTick(soundEnabled, 'soft')
                          setFaceGestureRequired((v) => !v)
                          setFaceUnlocked(false)
                          setFaceStage('idle')
                        }}
                        className={`inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border px-3 font-mono text-[11px] transition ${
                          faceGestureRequired
                            ? 'border-white/35 bg-white/15 text-white'
                            : 'border-white/12 bg-white/[0.06] text-zinc-300 hover:border-white/25'
                        }`}
                      >
                        <Lock className="h-3 w-3" />
                        Gesture: {faceGestureRequired ? 'On' : 'Off'}
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* REAL SCREENSHOT STATES (HOME STRIP, WIDGET EDITOR, CALENDAR, LAUNCHER, NOTIFICATIONS) */}
              {!active.interactive && (
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.98 }}
                  transition={{ duration: 0.22, ease: EASE_SETTLE }}
                  className={
                    active.id === 'home' || active.id === 'widgets'
                      ? 'mt-3 max-w-full overflow-hidden rounded-2xl'
                      : 'mt-4 max-w-full overflow-hidden rounded-2xl border border-white/12 bg-black shadow-2xl shadow-black/75'
                  }
                >
                  <img
                    src={active.image}
                    alt={`KramaIsland ${active.label} macOS preview`}
                    className={`block h-auto w-auto max-w-full object-contain ${
                      active.id === 'home' || active.id === 'widgets'
                        ? 'max-h-[250px] sm:max-h-[300px]'
                        : active.id === 'launcher'
                          ? 'max-h-[220px] sm:max-h-[260px]'
                          : 'max-h-[180px] sm:max-h-[220px]'
                    }`}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`cap-${active.id}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: EASE_SETTLE }}
              className="mt-4 max-w-lg px-1 text-center sm:mt-5"
            >
              <div className="font-mono text-[11px] text-zinc-300">{active.badge}</div>
              <div className="mt-1 text-sm font-medium text-white">{active.headline}</div>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">{active.caption}</p>
            </motion.div>
          </AnimatePresence>

          {/* Signature soft bottom melt fade into --paper */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16"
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

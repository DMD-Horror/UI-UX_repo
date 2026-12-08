import { Minus, Plus } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'
import { playTick } from '../lib/sound'
import { SPRING_SNAPPY } from './motion/motionConfig'

type SmartPresetKey = 'fill' | 'left' | 'right' | 'center' | 'cols3' | 'grid4' | 'focus2' | 'custom'

const SMART_PRESETS: { key: SmartPresetKey; label: string; rows?: number; cols?: number }[] = [
  { key: 'fill', label: 'Fill', rows: 1, cols: 1 },
  { key: 'left', label: 'Left' },
  { key: 'right', label: 'Right' },
  { key: 'center', label: 'Center' },
  { key: 'cols3', label: '3 Cols', rows: 1, cols: 3 },
  { key: 'grid4', label: '2×2', rows: 2, cols: 2 },
  { key: 'focus2', label: 'Focus + 2' },
]

const SAMPLE_WINDOWS = [
  'Xcode · KramaIsland',
  'Safari · Documentation',
  'Terminal · swift run',
  'Notes · Roadmap',
  'Figma · Notch UI',
  'Spotify · Focus',
  'Messages',
  'Calendar',
  'Finder',
  'Preview',
  'Shortcuts',
  'Slack',
  'Mail',
  'VLC',
  'Arc · PR #10',
  'Activity Monitor',
]

export function ProjectGridPreview({ soundEnabled }: { soundEnabled: boolean }) {
  const [mode, setMode] = useState<SmartPresetKey>('focus2')
  const [rows, setRows] = useState(2)
  const [cols, setCols] = useState(3)
  const [gapPx, setGapPx] = useState<0 | 6 | 12>(6)
  const [selectedCell, setSelectedCell] = useState(0)

  const updateGrid = (nextRows: number, nextCols: number) => {
    playTick(soundEnabled)
    const r = Math.min(4, Math.max(1, nextRows))
    const c = Math.min(4, Math.max(1, nextCols))
    setMode('custom')
    setRows(r)
    setCols(c)
    if (selectedCell >= r * c) setSelectedCell(0)
  }

  const selectSmartPreset = (preset: (typeof SMART_PRESETS)[number]) => {
    playTick(soundEnabled)
    setMode(preset.key)
    if (preset.rows && preset.cols) {
      setRows(preset.rows)
      setCols(preset.cols)
    }
    setSelectedCell(0)
  }

  const headingLabel =
    mode === 'custom'
      ? `Custom Project Grid (${rows}×${cols})`
      : `Smart Tiling · ${SMART_PRESETS.find((p) => p.key === mode)?.label ?? 'Layout'}`

  const totalCells = rows * cols

  return (
    <div className="min-w-0 p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div>
          <h3 className="text-base font-medium text-[var(--ink)]">{headingLabel}</h3>
          <p className="mt-0.5 font-mono text-xs text-[var(--muted)]">
            Drag any window to Dynamic Island · or press ⌃⌥G
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1">
          {SMART_PRESETS.map((p) => {
            const active = mode === p.key
            return (
              <button
                key={p.key}
                type="button"
                onClick={() => selectSmartPreset(p)}
                className={`relative cursor-pointer rounded-md border px-2 py-1 font-mono text-[11px] transition-colors ${
                  active
                    ? 'border-[var(--ink)] text-[var(--paper)]'
                    : 'border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="grid-preset-active"
                    transition={SPRING_SNAPPY}
                    className="absolute inset-0 rounded-[5px] bg-[var(--ink)]"
                  />
                )}
                <span className="relative z-10">{p.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Steppers + Gap controls */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2">
          <div className="inline-flex items-center gap-1 rounded-md border border-[var(--line)] bg-[var(--surface)] px-1.5 py-1">
            <span className="px-1 font-mono text-[var(--muted)]">Rows</span>
            <button
              type="button"
              onClick={() => updateGrid(rows - 1, cols)}
              aria-label="Decrease rows"
              className="cursor-pointer rounded p-0.5 text-[var(--ink)] hover:bg-[var(--fill)]"
            >
              <Minus className="h-3 w-3" />
            </button>
            <span className="w-4 text-center font-mono font-medium text-[var(--ink)] tabular-nums">
              {rows}
            </span>
            <button
              type="button"
              onClick={() => updateGrid(rows + 1, cols)}
              aria-label="Increase rows"
              className="cursor-pointer rounded p-0.5 text-[var(--ink)] hover:bg-[var(--fill)]"
            >
              <Plus className="h-3 w-3" />
            </button>
          </div>

          <div className="inline-flex items-center gap-1 rounded-md border border-[var(--line)] bg-[var(--surface)] px-1.5 py-1">
            <span className="px-1 font-mono text-[var(--muted)]">Cols</span>
            <button
              type="button"
              onClick={() => updateGrid(rows, cols - 1)}
              aria-label="Decrease columns"
              className="cursor-pointer rounded p-0.5 text-[var(--ink)] hover:bg-[var(--fill)]"
            >
              <Minus className="h-3 w-3" />
            </button>
            <span className="w-4 text-center font-mono font-medium text-[var(--ink)] tabular-nums">
              {cols}
            </span>
            <button
              type="button"
              onClick={() => updateGrid(rows, cols + 1)}
              aria-label="Increase columns"
              className="cursor-pointer rounded p-0.5 text-[var(--ink)] hover:bg-[var(--fill)]"
            >
              <Plus className="h-3 w-3" />
            </button>
          </div>
        </div>

        <div className="inline-flex rounded-md border border-[var(--line)] bg-[var(--surface)] p-0.5">
          {([0, 6, 12] as const).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => {
                playTick(soundEnabled)
                setGapPx(g)
              }}
              className={`relative cursor-pointer rounded px-2 py-0.5 font-mono text-[11px] transition-colors ${
                gapPx === g ? 'font-medium text-[var(--ink)]' : 'text-[var(--muted)]'
              }`}
            >
              {gapPx === g && (
                <motion.span
                  layoutId="grid-gap-pill"
                  transition={SPRING_SNAPPY}
                  className="absolute inset-0 rounded bg-[var(--paper)] shadow-2xs"
                />
              )}
              <span className="relative z-10">{g} pt gap</span>
            </button>
          ))}
        </div>
      </div>

      {/* Live Miniature Screen Preview */}
      <div className="mt-4 overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--surface)] p-2 sm:p-2.5">
        <div className="mx-auto mb-2 h-2 w-20 rounded-b-md bg-[var(--ink)]/25" />

        {mode === 'focus2' ? (
          <div className="flex h-44 w-full sm:h-48" style={{ gap: `${gapPx}px` }}>
            <motion.button
              layout
              transition={SPRING_SNAPPY}
              type="button"
              onClick={() => {
                playTick(soundEnabled)
                setSelectedCell(0)
              }}
              className={`flex h-full w-[62%] cursor-pointer flex-col items-start justify-between rounded-lg border p-2 text-left transition-colors ${
                selectedCell === 0
                  ? 'border-[#006ee8] bg-[#006ee8]/10 text-[var(--ink)]'
                  : 'border-[var(--line)] bg-[var(--paper)] text-[var(--muted)]'
              }`}
            >
              <span className="font-mono text-[10px] font-medium text-[#006ee8]">Primary · 62%</span>
              <span className="w-full truncate text-[11px]">Xcode · KramaIsland</span>
            </motion.button>
            <div className="flex h-full w-[38%] flex-col" style={{ gap: `${gapPx}px` }}>
              {[1, 2].map((slotIdx) => (
                <motion.button
                  key={slotIdx}
                  layout
                  transition={SPRING_SNAPPY}
                  type="button"
                  onClick={() => {
                    playTick(soundEnabled)
                    setSelectedCell(slotIdx)
                  }}
                  className={`flex min-h-0 flex-1 cursor-pointer flex-col items-start justify-between rounded-lg border p-2 text-left transition-colors ${
                    selectedCell === slotIdx
                      ? 'border-[#006ee8] bg-[#006ee8]/10 text-[var(--ink)]'
                      : 'border-[var(--line)] bg-[var(--paper)] text-[var(--muted)]'
                  }`}
                >
                  <span className="font-mono text-[10px] font-medium text-[#006ee8]">
                    Side {slotIdx}
                  </span>
                  <span className="w-full truncate text-[11px]">{SAMPLE_WINDOWS[slotIdx]}</span>
                </motion.button>
              ))}
            </div>
          </div>
        ) : mode === 'left' || mode === 'right' || mode === 'center' ? (
          <div className="relative h-44 w-full sm:h-48">
            <motion.div
              layout
              transition={SPRING_SNAPPY}
              style={{
                left: mode === 'left' ? '0%' : mode === 'right' ? '50%' : '14%',
                top: mode === 'center' ? '9%' : '0%',
                width: mode === 'center' ? '72%' : '50%',
                height: mode === 'center' ? '82%' : '100%',
              }}
              className="absolute flex flex-col items-start justify-between rounded-lg border border-[#006ee8] bg-[#006ee8]/10 p-2.5 text-left text-[var(--ink)]"
            >
              <span className="font-mono text-[10px] font-medium text-[#006ee8]">
                {mode === 'left' ? 'Left Half' : mode === 'right' ? 'Right Half' : 'Centered Window'}
              </span>
              <span className="w-full truncate text-[11px]">Safari · KramaIsland</span>
            </motion.div>
          </div>
        ) : (
          <div
            className="grid h-44 w-full sm:h-48"
            style={{
              gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
              gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
              gap: `${gapPx}px`,
            }}
          >
            {Array.from({ length: totalCells }).map((_, idx) => {
              const r = Math.floor(idx / cols) + 1
              const c = (idx % cols) + 1
              const active = selectedCell === idx
              return (
                <motion.button
                  key={idx}
                  layout
                  transition={SPRING_SNAPPY}
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={() => {
                    playTick(soundEnabled)
                    setSelectedCell(idx)
                  }}
                  className={`relative flex min-w-0 cursor-pointer flex-col items-start justify-between overflow-hidden rounded-lg border p-1.5 text-left transition-colors sm:p-2 ${
                    active
                      ? 'border-[#006ee8] bg-[#006ee8]/10 text-[var(--ink)]'
                      : 'border-[var(--line)] bg-[var(--paper)] text-[var(--muted)] hover:border-[var(--edge)]'
                  }`}
                >
                  <span className="font-mono text-[9.5px] font-medium text-[#006ee8] sm:text-[10px]">
                    {mode === 'fill' ? 'Fill Screen' : `R${r}·C${c}`}
                  </span>
                  <span className="w-full truncate text-[10px] sm:text-[11px]">
                    {SAMPLE_WINDOWS[idx % SAMPLE_WINDOWS.length]}
                  </span>
                </motion.button>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

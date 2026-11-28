import { Minus, Plus } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'
import { playTick } from '../lib/sound'
import { SPRING_SNAPPY } from './motion/motionConfig'

const PRESETS: { label: string; rows: number; cols: number }[] = [
  { label: '1×2', rows: 1, cols: 2 },
  { label: '1×3', rows: 1, cols: 3 },
  { label: '2×2', rows: 2, cols: 2 },
  { label: '2×3', rows: 2, cols: 3 },
  { label: '3×2', rows: 3, cols: 2 },
  { label: '3×3', rows: 3, cols: 3 },
]

const SAMPLE_WINDOWS = [
  'Xcode · KramaIsland',
  'Terminal · swift run',
  'Arc · GitHub PR',
  'Notes · Roadmap',
  'Figma · Notch UI',
  'Spotify · Focus',
  'Messages',
  'Calendar',
  'Finder',
  'Safari',
  'Preview',
  'Shortcuts',
  'Activity Monitor',
  'Slack',
  'Mail',
  'VLC',
]

export function ProjectGridPreview({ soundEnabled }: { soundEnabled: boolean }) {
  const [rows, setRows] = useState(2)
  const [cols, setCols] = useState(3)
  const [gapPx, setGapPx] = useState<0 | 6 | 12>(6)
  const [selectedCell, setSelectedCell] = useState(0)

  const totalCells = rows * cols

  const updateGrid = (nextRows: number, nextCols: number) => {
    playTick(soundEnabled)
    const r = Math.min(4, Math.max(1, nextRows))
    const c = Math.min(4, Math.max(1, nextCols))
    setRows(r)
    setCols(c)
    if (selectedCell >= r * c) setSelectedCell(0)
  }

  return (
    <div className="min-w-0 p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div>
          <h3 className="text-base font-medium text-[var(--ink)]">
            Interactive project grid ({rows}×{cols})
          </h3>
          <p className="mt-0.5 font-mono text-xs text-[var(--muted)]">
            1–4 rows × 1–4 columns · ⌃⌥G
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1">
          {PRESETS.map((p) => {
            const active = rows === p.rows && cols === p.cols
            return (
              <button
                key={p.label}
                type="button"
                onClick={() => updateGrid(p.rows, p.cols)}
                className={`relative rounded-md border px-2 py-1 font-mono text-xs transition-colors ${
                  active
                    ? 'border-[#0062cc] text-white'
                    : 'border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--ink)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="grid-preset-active"
                    transition={SPRING_SNAPPY}
                    className="absolute inset-0 rounded-[5px] bg-[#006ee8]"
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
              className="rounded p-0.5 text-[var(--ink)] hover:bg-[var(--fill)]"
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
              className="rounded p-0.5 text-[var(--ink)] hover:bg-[var(--fill)]"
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
              className="rounded p-0.5 text-[var(--ink)] hover:bg-[var(--fill)]"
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
              className="rounded p-0.5 text-[var(--ink)] hover:bg-[var(--fill)]"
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
              className={`relative rounded px-2 py-0.5 font-mono text-[11px] transition-colors ${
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

      {/* Live Miniature Screen Grid with Spring Layout Choreography */}
      <div className="mt-4 overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--surface)] p-2 sm:p-2.5">
        <div className="mx-auto mb-2 h-2 w-16 rounded-b-md bg-[var(--ink)]/20" />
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
                className={`relative flex min-w-0 flex-col items-start justify-between overflow-hidden rounded-lg border p-1.5 text-left transition-colors sm:p-2 ${
                  active
                    ? 'border-[#006ee8] bg-[#006ee8]/10 text-[var(--ink)]'
                    : 'border-[var(--line)] bg-[var(--paper)] text-[var(--muted)] hover:border-[var(--edge)]'
                }`}
              >
                <span className="font-mono text-[9.5px] font-medium text-[#006ee8] sm:text-[10px]">
                  R{r}·C{c}
                </span>
                <span className="w-full truncate text-[10px] sm:text-[11px]">
                  {SAMPLE_WINDOWS[idx % SAMPLE_WINDOWS.length]}
                </span>
              </motion.button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

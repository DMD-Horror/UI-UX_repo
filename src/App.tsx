import {
  ArrowRight,
  Bell,
  Calendar,
  Check,
  Code2,
  Copy,
  Cpu,
  Download,
  ExternalLink,
  Grid2X2,
  HardDrive,
  Lock,
  Menu,
  Monitor,
  Music,
  Radio,
  RefreshCw,
  ScanFace,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Terminal,
  Volume2,
  WifiOff,
  X,
} from 'lucide-react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { HeroNotchFrame } from './components/HeroNotchFrame'
import {
  AnimatedFaqItem,
  AnimatedVolumeIcon,
  DarkSideIcon,
  IconSwap,
  MotionProvider,
  Reveal,
  RevealGroup,
  RevealItem,
  ScrollProgressBar,
  ScrollToTop,
  TextSwap,
} from './components/motion/MotionPrimitives'
import { SpotlightCell } from './components/motion/SpotlightCell'
import { EASE_SETTLE, SPRING_SNAPPY } from './components/motion/motionConfig'
import { ProjectGridPreview } from './components/ProjectGridPreview'
import {
  APP_META,
  CHANGELOG_ENTRIES,
  FAQS,
  KEYBOARD_SHORTCUTS,
  LINKS,
  MARQUEE_ROW_ONE,
  MARQUEE_ROW_TWO,
  PERMISSIONS_MATRIX,
  SHOWCASE_STATES,
  buildCodeTabs,
  type CodeTabId,
  type ShowcaseState,
} from './data/kramaData'
import { useLatestRelease } from './hooks/useLatestRelease'
import { playTick } from './lib/sound'

function GitHubIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  )
}

function InlineCodeText({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`)/g)
  return (
    <>
      {parts.map((part, idx) =>
        part.startsWith('`') && part.endsWith('`') ? (
          <code
            key={idx}
            className="rounded bg-[var(--fill)] px-1.5 py-0.5 font-mono text-[12px] break-words [overflow-wrap:anywhere] text-[var(--ink)] sm:text-[12.5px]"
          >
            {part.slice(1, -1)}
          </code>
        ) : (
          <span key={idx}>{part}</span>
        ),
      )}
    </>
  )
}

const FEATURE_CELLS = [
  {
    icon: SlidersHorizontal,
    tint: 'text-[#006ee8] dark:text-[#90c5ff]',
    badge: 'Home · Dock',
    title: 'Customizable Home Strip & Widget Editor',
    desc: 'Adaptive 920 pt Strip and 532 pt Compact Home canvas with a detached floating dock and drag-to-reorder editor across Now Playing, Focus Timer, System Monitor, Quick Notes, Tasks, Calendar, Weather, Shelf & Sound.',
  },
  {
    icon: Grid2X2,
    tint: 'text-[#006ee8] dark:text-[#90c5ff]',
    badge: '7 layouts',
    title: 'Dynamic Island Smart Tiling',
    desc: 'Drag any window onto the notch to snap into 7 layouts (Fill, Halves, Center, 3 Columns, 2×2 Grid, Focus + 2) with multi-window slot sessions, live previews, Esc cancel, and Undo.',
  },
  {
    icon: ScanFace,
    tint: 'text-[#008138] dark:text-[#05df72]',
    badge: '⌃⌥L',
    title: 'Guided Face Scan & Privacy Shield',
    desc: 'Continuous 8-sample guided enrollment in macOS Keychain, optional mouth-movement liveness check, surface-scoped Shade & Shield access, and Touch ID / Mac password fallback.',
  },
  {
    icon: ShieldAlert,
    tint: 'text-[#008138] dark:text-[#05df72]',
    badge: 'On-Device',
    title: 'Security Guard & Hidden-File Audit',
    desc: 'Real-time ~/Downloads and ~/Library/Caches watchers, UF_HIDDEN & patched-app scanner, BTM/LaunchAgent persistence checks, browser :9222 cookie-theft guard, and 10-point Mac posture.',
  },
  {
    icon: Sun,
    tint: 'text-[#006ee8] dark:text-[#90c5ff]',
    title: '18 Native macOS Controls',
    desc: 'Real DisplayServices brightness, Apple Silicon keyboard backlight, IOBluetooth devices, CoreAudio Output/Input & Mic Mute, Battery Health, Power menu, Network speed & VPN.',
  },
  {
    icon: Bell,
    tint: 'text-[#006ee8] dark:text-[#90c5ff]',
    title: 'Compact & iPhone Mirroring Alerts',
    desc: 'Sleek 332 pt drop-in banners with native takeover, iPhone Mirroring Continuity badges & one-click launch, persistent Clear, smart Refresh, one-click 2FA/OTP copy, and meeting Join links.',
  },
  {
    icon: Radio,
    tint: 'text-[#006ee8] dark:text-[#90c5ff]',
    title: 'Zero-Lag AirDrop & File Shelf',
    desc: 'Drag any file, folder, or web image near the notch to reveal AirDrop, File Shelf, and Scan File zones with pre-warmed native NSSharingService and instant drag-out.',
  },
  {
    icon: Volume2,
    tint: 'text-[#006ee8] dark:text-[#90c5ff]',
    title: 'Native CoreAudio Volume HUD',
    desc: 'Intercepts hardware volume and mute keys via CGEventTap, replaces macOS’s default overlay, supports ⌥⇧ 1/64 fine steps, switches audio devices, and toggles hardware Mic Mute.',
  },
  {
    icon: Calendar,
    tint: 'text-[#006ee8] dark:text-[#90c5ff]',
    badge: 'Live Activity',
    title: 'Focus Ruler, Teleprompter, Tasks & Siri Skills',
    desc: '1–60 min Focus/Break ruler timer with interactive Live Activities, camera-line Quick Note Teleprompter (0.5×–2×), persistent Tasks, live CPU/Memory sparklines, 9 Siri AI App Skills & Calendar Join.',
  },
  {
    icon: Music,
    tint: 'text-[#006ee8] dark:text-[#90c5ff]',
    title: 'Universal Now Playing',
    desc: 'Bundled MediaRemoteAdapter dylib for macOS 15.4+ plus direct controls for Apple Music, Spotify, VLC, Apple TV, Podcasts, IINA, Safari, and Chromium browser tabs.',
  },
  {
    icon: Monitor,
    tint: 'text-[#006ee8] dark:text-[#90c5ff]',
    title: 'Multi-Display & Adaptive Placement',
    desc: 'Runs across built-in and external displays with Automatic below-menu-bar placement for multi-touch screens, Top edge overrides, per-display sizing, and automatic full-screen video hiding.',
  },
  {
    icon: RefreshCw,
    tint: 'text-[#008138] dark:text-[#05df72]',
    title: 'Signed Auto-Updates & Studio Audio',
    desc: 'Zero-quota GitHub Releases ETag checks verify the signing certificate before swapping in place (preserving TCC grants), alongside 48 kHz Mouse Sound Studio and ⌥ Space Launcher.',
  },
]

const PRIVACY_CELLS = [
  {
    icon: Lock,
    tint: 'text-[#008138] dark:text-[#05df72]',
    title: '100% on-device processing',
    desc: 'No user accounts, no cloud backend, no analytics, and zero telemetry. Every notification, clipboard entry, biometric print, and audio meter stays strictly on your Mac.',
  },
  {
    icon: WifiOff,
    tint: 'text-[#006ee8] dark:text-[#90c5ff]',
    title: 'Strict Offline Mode',
    desc: 'The only optional network call is a lightweight ETag check against GitHub Releases. Flip Strict Offline Mode in Settings to cut off network access completely.',
  },
  {
    icon: HardDrive,
    tint: 'text-[#006ee8] dark:text-[#90c5ff]',
    title: 'Auto-wiping boot clipboard',
    desc: 'Skips concealed password-manager items, persists across app restarts only within the active kern.boottime, and clears automatically on macOS shutdown.',
  },
  {
    icon: ShieldCheck,
    tint: 'text-[#008138] dark:text-[#05df72]',
    title: 'Keychain-backed & read-only',
    desc: 'Face Scan stores Vision prints in macOS Keychain with zero saved photos, and Notification Center reads usernoted SQLite/WAL strictly read-only.',
  },
  {
    icon: Sparkles,
    tint: 'text-[#006ee8] dark:text-[#90c5ff]',
    title: 'Signature-verified updates',
    desc: 'In-app updates verify the downloaded bundle matches your running certificate before swapping in place, keeping every macOS TCC permission intact.',
  },
  {
    icon: Cpu,
    tint: 'text-[#006ee8] dark:text-[#90c5ff]',
    title: '~0.8% idle CPU · zero dependencies',
    desc: 'Pure Swift, SwiftUI, AppKit, and CoreAudio with off-main-thread watchers, zero pasteboard IPC on mouse moves, and zero third-party Swift packages.',
  },
]

const ENGINEERING_METRICS = [
  { value: '120 fps', label: 'ProMotion NSPanel', detail: 'Click-through native rendering' },
  { value: 'Swift', label: 'Native macOS stack', detail: 'SwiftUI, AppKit, CoreAudio & SwiftTerm' },
  { value: '63 / 63', label: 'Automated tests', detail: 'Agents, Settings, Home & compat' },
  { value: '100%', label: 'On-device · MIT', detail: 'Zero accounts, zero telemetry' },
]

const SHORTCUTS_JSON = `echo '{"title":"Build Complete","subtitle":"main · 12s","symbol":"hammer.fill","progress":1,"seconds":5}' > ~/Library/Application\\ Support/KramaIsland/activity.json`

function LandingContent() {
  const release = useLatestRelease()
  const [darkMode, setDarkMode] = useState(false)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [heroStateId, setHeroStateId] = useState<ShowcaseState['id']>('home')
  const [selectedCodeTab, setSelectedCodeTab] = useState<CodeTabId>('dmg')
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [headerScrolled, setHeaderScrolled] = useState(false)

  const heroTaglines = useMemo(
    () => [
      `${release.tag} · Redesigned Executive Notifications & Inbox · Liquid Glass & Live Subtitles`,
      'Native Swift at 120 fps · Clear Refractive Liquid Glass · 100% On-Device',
      'One-Click Synced Lyrics & On-Device Video Subtitles (L) · Auto-Connected Agents',
      '6-Tab Dock with Inbox · Interactive Live Activities · iPhone Mirroring Alerts',
    ],
    [release.tag],
  )

  const codeTabs = useMemo(
    () => buildCodeTabs(release.version, release.dmgUrl),
    [release.version, release.dmgUrl],
  )

  const installCmd = `curl -fL "${release.dmgUrl}" -o ~/Downloads/KramaIsland.dmg && open ~/Downloads/KramaIsland.dmg`

  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (latest) => {
    setHeaderScrolled(latest > 12)
  })

  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = darkMode ? 'dark' : 'light'
    root.classList.toggle('dark', darkMode)
  }, [darkMode])

  const toggleTheme = useCallback(
    (e?: React.MouseEvent<HTMLElement>) => {
      playTick(soundEnabled, 'metal')
      const root = document.documentElement
      if (e) {
        const rect = e.currentTarget.getBoundingClientRect()
        root.style.setProperty('--theme-origin-x', `${Math.round(rect.left + rect.width / 2)}px`)
        root.style.setProperty('--theme-origin-y', `${Math.round(rect.top + rect.height / 2)}px`)
      } else {
        root.style.setProperty('--theme-origin-x', '50%')
        root.style.setProperty('--theme-origin-y', '28px')
      }

      const applyNext = () => setDarkMode((prev) => !prev)
      const docWithTransition = document as Document & {
        startViewTransition?: (cb: () => void) => void
      }

      if (
        docWithTransition.startViewTransition &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        docWithTransition.startViewTransition(applyNext)
      } else {
        applyNext()
      }
    },
    [soundEnabled],
  )

  useEffect(() => {
    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.metaKey || ev.ctrlKey || ev.altKey) return
      const target = ev.target as HTMLElement | null
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
      ) {
        return
      }
      if (ev.key.toLowerCase() === 'd') {
        ev.preventDefault()
        toggleTheme()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [toggleTheme])

  const activeCode = codeTabs.find((t) => t.id === selectedCodeTab) ?? codeTabs[0]

  const copyWithFeedback = async (id: string, text: string) => {
    await navigator.clipboard.writeText(text)
    playTick(soundEnabled, 'confirm')
    setCopiedId(id)
    window.setTimeout(() => setCopiedId(null), 1800)
  }

  const toggleSound = () => {
    const next = !soundEnabled
    setSoundEnabled(next)
    if (next) playTick(true, 'confirm')
  }

  const cycleHeroState = () => {
    playTick(soundEnabled)
    const idx = SHOWCASE_STATES.findIndex((s) => s.id === heroStateId)
    const next = SHOWCASE_STATES[(idx + 1) % SHOWCASE_STATES.length]
    setHeroStateId(next.id)
  }

  return (
    <div className="flex min-h-dvh flex-col bg-[var(--paper)] text-[var(--ink)]">
      {/* STICKY NAVIGATION HEADER */}
      <header
        className={`sticky top-0 z-50 border-b border-[var(--rule)] bg-[color-mix(in_oklab,var(--paper)_88%,transparent)] px-0 backdrop-blur-md transition-shadow duration-200 sm:px-2 ${
          headerScrolled
            ? 'shadow-[0_1px_12px_rgba(0,0,0,0.05)] dark:shadow-[0_1px_16px_rgba(0,0,0,0.35)]'
            : ''
        }`}
      >
        <div className="mx-auto flex h-[56px] max-w-[1024px] items-center justify-between gap-2 px-3 sm:px-4">
          <a
            href="#"
            onClick={() => playTick(soundEnabled)}
            className="mr-auto flex items-center gap-2 text-sm tracking-tight"
          >
            <img
              src="/assets/icon.png"
              alt="KramaIsland icon"
              className="size-5 rounded-[5px] ring-1 ring-black/10 dark:ring-white/15"
            />
            <span className="font-semibold text-[var(--ink)]">KramaIsland</span>
            <span className="hidden rounded-full border border-[var(--line)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[var(--muted)] tabular-nums sm:inline">
              {release.tag}
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {[
              { href: '#how-it-works', label: 'Overview' },
              { href: '#features', label: 'Features' },
              { href: '#release-notes', label: "What's new" },
              { href: '#privacy', label: 'Security' },
              { href: '#install', label: 'Install' },
              { href: '#questions', label: 'FAQ' },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => playTick(soundEnabled)}
                className="inline-flex h-8 items-center rounded-md px-2.5 text-sm text-[var(--muted)] transition hover:bg-[var(--fill)] hover:text-[var(--ink)]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <a
              href={LINKS.repo}
              target="_blank"
              rel="noreferrer"
              aria-label="KramaIsland GitHub repository"
              className="inline-flex size-8 items-center justify-center rounded-md text-[var(--muted)] transition hover:bg-[var(--fill)] hover:text-[var(--ink)]"
            >
              <GitHubIcon className="size-4" />
            </a>

            <button
              type="button"
              onClick={(e) => toggleTheme(e)}
              aria-label="Toggle light and dark mode (press D)"
              title="Toggle theme (D)"
              className="inline-flex size-8 cursor-pointer items-center justify-center rounded-md text-[var(--muted)] transition hover:bg-[var(--fill)] hover:text-[var(--ink)]"
            >
              <DarkSideIcon className="size-3.5" />
            </button>

            <a
              href={release.dmgUrl}
              onClick={() => playTick(soundEnabled, 'confirm')}
              className="krama-pill-btn hidden sm:inline-flex"
            >
              Download {release.tag}
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="inline-flex size-8 cursor-pointer items-center justify-center rounded-md text-[var(--muted)] hover:bg-[var(--fill)] md:hidden"
            >
              {mobileMenuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>

        <ScrollProgressBar />

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2, ease: EASE_SETTLE }}
              className="mx-auto max-w-[1024px] overflow-hidden border-t border-[var(--rule)] bg-[var(--paper)] px-4 md:hidden"
            >
              <div className="flex flex-col gap-1 py-3">
                {[
                  { href: '#how-it-works', label: 'Overview' },
                  { href: '#features', label: 'Features' },
                  { href: '#release-notes', label: "What's new" },
                  { href: '#privacy', label: 'Security & Privacy' },
                  { href: '#install', label: 'Install' },
                  { href: '#questions', label: 'FAQ' },
                ].map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-md px-2.5 py-2 text-sm text-[var(--ink-soft)] hover:bg-[var(--fill)]"
                  >
                    {link.label}
                  </a>
                ))}
                <a href={release.dmgUrl} className="krama-btn-primary mt-2 w-full">
                  Download KramaIsland {release.tag}
                  <ArrowRight className="size-4" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* MAIN ARCHITECTURAL SHEET */}
      <main className="sheet-dots flex w-full flex-1 flex-col overflow-x-clip px-0 sm:px-2">
        <div className="sheet-frame relative">
          {/* ================= 1. HERO SECTION ================= */}
          <section className="relative">
            <div className="px-4 pt-10 pb-6 text-center sm:pt-16">
              <motion.a
                href="#release-notes"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: EASE_SETTLE }}
                className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 transition hover:border-[var(--edge)]"
              >
                <span className="size-1.5 shrink-0 rounded-full bg-[var(--brand-blue)]" />
                <TextSwap
                  items={heroTaglines}
                  intervalSec={3.8}
                  className="font-mono text-[11px] font-medium text-[var(--ink-soft)] sm:text-xs"
                />
              </motion.a>

              <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.38, delay: 0.05, ease: EASE_SETTLE }}
                className="mx-auto max-w-[40rem] text-[2rem] leading-[1.08] font-medium tracking-[-0.03em] text-balance text-[var(--ink)] sm:text-[2.85rem]"
              >
                Turn your MacBook notch into a{' '}
                <em className="font-serif-accent text-[1.12em] font-normal italic">
                  Dynamic Island
                </em>{' '}
                at 120 fps.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.36, delay: 0.1, ease: EASE_SETTLE }}
                className="mx-auto mt-4 max-w-[38rem] text-sm leading-[22px] text-pretty text-[var(--muted)] sm:text-[15.5px] sm:leading-[24px]"
              >
                A native Swift workspace for Apple Silicon: monochrome horizontal Control Center,
                Smart Window Tiling, guided Face Scan &amp; Privacy Shield (<code>⌃⌥L</code>),
                on-device Security Guard, zero-lag AirDrop, and real macOS notifications.
              </motion.p>
            </div>

            {/* Dual Tactile CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.36, delay: 0.15, ease: EASE_SETTLE }}
              className="rule-b flex flex-col items-stretch justify-center gap-2.5 px-4 pb-8 sm:flex-row sm:flex-wrap sm:items-center sm:pb-10"
            >
              <a
                href={release.dmgUrl}
                onClick={() => playTick(soundEnabled, 'confirm')}
                className="krama-btn-primary group w-full sm:w-auto"
              >
                <span className="sm:hidden">Download for Mac</span>
                <span className="hidden sm:inline">Download KramaIsland.dmg</span>
                <span className="shrink-0 rounded bg-white/15 px-1.5 py-0.5 font-mono text-[11px] font-normal tabular-nums">
                  {release.tag} · {release.dmgSizeLabel}
                </span>
                <ArrowRight className="size-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" />
              </a>

              <button
                type="button"
                onClick={() => void copyWithFeedback('hero-install', installCmd)}
                className="krama-btn-secondary w-full sm:w-auto"
              >
                <IconSwap activeKey={copiedId === 'hero-install' ? 'copied' : 'idle'}>
                  {copiedId === 'hero-install' ? (
                    <Check className="size-3.5 text-[var(--success)]" />
                  ) : (
                    <Terminal className="size-3.5 text-[var(--muted)]" />
                  )}
                </IconSwap>
                <span>
                  {copiedId === 'hero-install' ? 'Copied install command' : 'Copy install command'}
                </span>
                {copiedId !== 'hero-install' && (
                  <span className="ml-1 inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-[var(--muted)]">
                    <span className="rounded bg-[var(--fill)] px-1 py-0.5">macOS 13+</span>
                    <span className="rounded bg-[var(--fill)] px-1 py-0.5">MIT</span>
                  </span>
                )}
              </button>
            </motion.div>

            {/* Interactive Product Showcase Stage */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.2, ease: EASE_SETTLE }}
              className="relative px-3 pt-6 pb-7 sm:px-8 sm:pt-8 sm:pb-9"
            >
              <HeroNotchFrame
                soundEnabled={soundEnabled}
                activeStateId={heroStateId}
                onSelectState={setHeroStateId}
              />
            </motion.div>
          </section>

          {/* ================= 2. ENGINEERING METRICS + ECOSYSTEM MARQUEE ================= */}
          <section className="rule-t">
            <RevealGroup className="rule-b grid grid-cols-2 lg:grid-cols-4">
              {ENGINEERING_METRICS.map((metric, idx) => (
                <RevealItem
                  key={metric.label}
                  className={`p-5 sm:p-6 ${
                    idx % 2 === 0 ? 'border-r border-[var(--rule)]' : ''
                  } ${idx < 2 ? 'border-b border-[var(--rule)] lg:border-b-0' : ''} ${
                    idx < 3 ? 'lg:border-r lg:border-[var(--rule)]' : ''
                  }`}
                >
                  <div className="font-mono text-xl font-semibold tracking-tight text-[var(--ink)] tabular-nums sm:text-2xl">
                    {metric.value}
                  </div>
                  <div className="mt-1 text-sm font-medium text-[var(--ink)]">{metric.label}</div>
                  <div className="mt-0.5 text-xs text-[var(--muted)]">{metric.detail}</div>
                </RevealItem>
              ))}
            </RevealGroup>

            <div className="rule-b py-10 sm:py-12">
              <Reveal>
                <p className="mx-auto max-w-2xl px-5 text-center text-[15px] leading-relaxed text-pretty text-[var(--ink-soft)]">
                  Built from scratch in Swift, SwiftUI, AppKit, and CoreAudio — invisible while
                  idle, instant at 120 fps across every connected display, with zero external
                  dependencies and zero background telemetry.
                </p>

                <h2 className="mt-7 text-center font-mono text-xs font-medium tracking-wider text-[var(--muted)] uppercase">
                  Works seamlessly across your macOS apps &amp; hardware
                </h2>
              </Reveal>

              <div className="marquee-mask mt-5 space-y-2.5 overflow-hidden py-1">
                <div className="animate-marquee-left flex w-max items-center gap-2.5">
                  {[...MARQUEE_ROW_ONE, ...MARQUEE_ROW_ONE].map((name, idx) => (
                    <span
                      key={`r1-${name}-${idx}`}
                      className="inline-flex h-8 items-center rounded-lg border border-[var(--rule)] bg-[var(--surface)] px-3 text-xs font-medium text-[var(--muted)] transition hover:border-[var(--edge)] hover:text-[var(--ink)]"
                    >
                      {name}
                    </span>
                  ))}
                </div>

                <div className="animate-marquee-right flex w-max items-center gap-2.5">
                  {[...MARQUEE_ROW_TWO, ...MARQUEE_ROW_TWO].map((name, idx) => (
                    <span
                      key={`r2-${name}-${idx}`}
                      className="inline-flex h-8 items-center rounded-lg border border-[var(--rule)] bg-[var(--surface)] px-3 text-xs font-medium text-[var(--muted)] transition hover:border-[var(--edge)] hover:text-[var(--ink)]"
                    >
                      {name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <div className="hatch-band" />

          {/* ================= 3. HOW IT WORKS ================= */}
          <section id="how-it-works" className="scroll-mt-[60px]">
            <Reveal className="rule-b px-5 py-7 sm:px-8">
              <h2 className="text-[26px] leading-[32px] font-medium tracking-[-0.025em] text-balance text-[var(--ink)] sm:text-[30px] sm:leading-[36px]">
                How it works
              </h2>
              <p className="mt-1.5 text-sm text-pretty text-[var(--muted)]">
                Native installation with transparent on-demand macOS permissions and zero cloud
                setup.
              </p>
            </Reveal>

            <RevealGroup className="rule-b grid grid-cols-1 md:grid-cols-3">
              {[
                {
                  num: '01',
                  title: 'Install KramaIsland.dmg',
                  spec: `${release.tag} · ${release.dmgSizeLabel} · Apple Silicon`,
                  body: 'Drag KramaIsland into Applications and approve once in System Settings ▸ Privacy & Security (or clear quarantine with one xattr command). Future releases update in place.',
                  meta: 'Stable local certificate preserves TCC grants',
                },
                {
                  num: '02',
                  title: 'Grant only what you use',
                  spec: 'Settings ▸ Privacy · On-demand',
                  body: 'Enable Accessibility for CoreAudio Volume HUD, native banner takeover, and window tiling, or Full Disk Access for read-only Notification Center sync. Every module is optional.',
                  meta: 'Accessibility · Full Disk · Calendar · Camera',
                },
                {
                  num: '03',
                  title: 'Work directly from the notch',
                  spec: 'Multi-display 120 fps NSPanel',
                  body: 'Click the notch for Control Center (⌘1–⌘3), drag any window to tile across 7 layouts, drop files to AirDrop or scan for threats, or press ⌃⌥L for Privacy Shield + Face Scan.',
                  meta: 'Controls · Tiling · Security Guard · Notes',
                },
              ].map((step, idx) => (
                <RevealItem
                  key={step.num}
                  className={`flex flex-col justify-between p-6 transition-colors hover:bg-[var(--surface)]/60 sm:p-7 ${
                    idx < 2 ? 'border-b border-[var(--rule)] md:border-r md:border-b-0' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded bg-[var(--fill)] px-1.5 py-0.5 font-mono text-[11px] font-medium text-[var(--muted)] tabular-nums">
                        {step.num}
                      </span>
                      <span className="font-mono text-[11px] text-[var(--muted)]">{step.spec}</span>
                    </div>
                    <h3 className="mt-3 text-base font-medium text-balance text-[var(--ink)]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[21px] text-pretty text-[var(--muted)]">
                      {step.body}
                    </p>
                  </div>
                  <div className="mt-4 border-t border-[var(--rule)] pt-3 font-mono text-[11px] text-[var(--muted)]">
                    {step.meta}
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </section>

          {/* ================= 4. FEATURES (3×4 SWISS HAIRLINE GRID) ================= */}
          <section id="features" className="scroll-mt-[60px]">
            <Reveal className="rule-b px-5 py-7 sm:px-8">
              <h2 className="text-[26px] leading-[32px] font-medium tracking-[-0.025em] text-balance text-[var(--ink)] sm:text-[30px] sm:leading-[36px]">
                Everything your notch needs{' '}
                <sup className="font-mono text-xs font-normal text-[var(--muted)] tabular-nums">
                  ({FEATURE_CELLS.length})
                </sup>
              </h2>
              <p className="mt-1.5 text-sm text-pretty text-[var(--muted)]">
                Twelve native macOS modules engineered into one cohesive obsidian surface.
              </p>
            </Reveal>

            <RevealGroup className="rule-b grid grid-cols-1 md:grid-cols-3">
              {FEATURE_CELLS.map((item, idx) => (
                <RevealItem
                  key={item.title}
                  className={`${
                    idx % 3 !== 2 ? 'md:border-r md:border-[var(--rule)]' : ''
                  } ${
                    idx < FEATURE_CELLS.length - 3
                      ? 'border-b border-[var(--rule)]'
                      : idx < FEATURE_CELLS.length - 1
                        ? 'border-b border-[var(--rule)] md:border-b-0'
                        : ''
                  }`}
                >
                  <SpotlightCell className="h-full p-6 sm:p-7">
                    <div className="flex items-center gap-2">
                      <item.icon
                        className={`size-4 shrink-0 transition-transform duration-150 group-hover:scale-110 ${item.tint}`}
                      />
                      <h3 className="text-[15px] font-medium text-[var(--ink)]">{item.title}</h3>
                      {'badge' in item && item.badge && (
                        <span className="ml-auto shrink-0 rounded-full border border-[var(--line)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[var(--muted)]">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <p className="mt-2.5 text-[13.5px] leading-[21px] text-pretty text-[var(--muted)]">
                      {item.desc}
                    </p>
                  </SpotlightCell>
                </RevealItem>
              ))}
            </RevealGroup>
          </section>

          {/* ================= 5. LIVE GITHUB RELEASE HIGHLIGHTS ================= */}
          <section id="release-notes" className="scroll-mt-[60px]">
            <Reveal className="rule-b flex flex-col gap-3 px-4 py-6 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-8">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-[22px] leading-[28px] font-medium tracking-[-0.025em] text-balance text-[var(--ink)] sm:text-[26px] sm:leading-[30px]">
                    What’s new in {release.tag}
                  </h2>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[10.5px] font-medium text-[var(--ink-soft)]">
                    <span className="size-1.5 shrink-0 rounded-full bg-[var(--success)]" />
                    {release.isLive ? 'Live from GitHub Releases' : 'Latest Release'}
                  </span>
                </div>
                <p className="mt-1 font-mono text-[11.5px] leading-relaxed text-[var(--muted)] tabular-nums sm:text-xs">
                  Released {release.publishedDate} · {release.dmgSizeLabel} signed DMG · automatic
                  in-app update alerts for existing users
                </p>
              </div>
              <a
                href={release.releaseUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => playTick(soundEnabled)}
                className="krama-btn-secondary h-9 w-full text-xs sm:w-auto"
              >
                Release {release.tag} on GitHub
                <ExternalLink className="size-3.5 text-[var(--muted)]" />
              </a>
            </Reveal>

            <RevealGroup className="rule-b divide-y divide-[var(--rule)] bg-[var(--surface)]/45">
              {release.highlights.map((item, idx) => (
                <RevealItem
                  key={`${release.tag}-${idx}`}
                  className="flex min-w-0 items-start gap-2.5 px-4 py-3.5 text-[13.5px] leading-relaxed text-pretty text-[var(--ink-soft)] sm:gap-3 sm:px-8 sm:text-sm"
                >
                  <span className="mt-0.5 shrink-0 rounded bg-[var(--fill)] px-1.5 py-0.5 font-mono text-[10.5px] font-medium text-[var(--muted)] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="min-w-0 break-words">
                    <InlineCodeText text={item} />
                  </span>
                </RevealItem>
              ))}
            </RevealGroup>
          </section>

          <div className="hatch-band" />

          {/* ================= 6. PRIVACY, SECURITY & PERMISSIONS ================= */}
          <section id="privacy" className="scroll-mt-[60px]">
            <Reveal className="rule-b px-5 py-7 sm:px-8">
              <h2 className="text-[26px] leading-[32px] font-medium tracking-[-0.025em] text-balance text-[var(--ink)] sm:text-[30px] sm:leading-[36px]">
                Private by architecture{' '}
                <sup className="font-mono text-xs font-normal text-[var(--muted)] tabular-nums">
                  ({PRIVACY_CELLS.length})
                </sup>
              </h2>
              <p className="mt-1.5 text-sm text-pretty text-[var(--muted)]">
                Auditable open-source Swift with Keychain-backed storage, on-demand permissions, and
                zero background data collection.
              </p>
            </Reveal>

            <RevealGroup className="rule-b grid grid-cols-1 md:grid-cols-3">
              {PRIVACY_CELLS.map((item, idx) => (
                <RevealItem
                  key={item.title}
                  className={`${
                    idx % 3 !== 2 ? 'md:border-r md:border-[var(--rule)]' : ''
                  } ${
                    idx < 3
                      ? 'border-b border-[var(--rule)]'
                      : idx < 5
                        ? 'border-b border-[var(--rule)] md:border-b-0'
                        : ''
                  }`}
                >
                  <SpotlightCell className="h-full p-6 sm:p-7">
                    <div className="flex items-center gap-2">
                      <item.icon
                        className={`size-4 shrink-0 transition-transform duration-150 group-hover:scale-110 ${item.tint}`}
                      />
                      <h3 className="text-[15px] font-medium text-[var(--ink)]">{item.title}</h3>
                    </div>
                    <p className="mt-2.5 text-[13.5px] leading-[21px] text-pretty text-[var(--muted)]">
                      {item.desc}
                    </p>
                  </SpotlightCell>
                </RevealItem>
              ))}
            </RevealGroup>

            {/* Transparent On-Demand macOS Permissions Matrix */}
            <Reveal className="rule-b">
              <div className="rule-b flex flex-wrap items-baseline justify-between gap-2 bg-[var(--surface)]/55 px-5 py-4 sm:px-8">
                <h3 className="text-sm font-medium text-[var(--ink)]">
                  macOS Permissions Transparency
                </h3>
                <span className="font-mono text-[11px] text-[var(--muted)]">
                  Requested strictly on demand · zero cloud uploads
                </span>
              </div>
              <div className="divide-y divide-[var(--rule)]">
                {PERMISSIONS_MATRIX.map((perm) => (
                  <div
                    key={perm.name}
                    className="grid grid-cols-1 gap-1.5 px-5 py-3.5 text-xs sm:grid-cols-12 sm:items-baseline sm:gap-4 sm:px-8"
                  >
                    <div className="font-mono font-medium text-[var(--ink)] sm:col-span-3">
                      {perm.name}
                    </div>
                    <div className="text-pretty text-[var(--ink-soft)] sm:col-span-5">
                      {perm.requiredFor}
                    </div>
                    <div className="text-pretty text-[var(--muted)] sm:col-span-4">
                      {perm.privacyNote}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Interactive Snap Grid + Keyboard Shortcuts Split Band */}
            <Reveal className="rule-b grid grid-cols-1 lg:grid-cols-2">
              <div className="border-b border-[var(--rule)] lg:border-r lg:border-b-0">
                <ProjectGridPreview soundEnabled={soundEnabled} />
              </div>

              <div className="min-w-0 p-4 sm:p-6">
                <div>
                  <h3 className="text-base font-medium text-[var(--ink)]">Keyboard shortcuts</h3>
                  <p className="mt-0.5 font-mono text-xs text-[var(--muted)]">
                    Global hotkeys · configurable in Settings
                  </p>
                </div>

                <div className="mt-4 divide-y divide-[var(--rule)] text-xs">
                  {KEYBOARD_SHORTCUTS.map((row) => (
                    <div
                      key={row.action}
                      className="flex flex-col items-start justify-between gap-1.5 py-2.5 sm:flex-row sm:items-center sm:gap-2"
                    >
                      <span className="text-[var(--ink-soft)]">{row.action}</span>
                      <span className="flex shrink-0 flex-wrap items-center gap-1">
                        {row.keys.map((k) => (
                          <kbd
                            key={k}
                            className="rounded border border-[var(--line)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--ink)]"
                          >
                            {k}
                          </kbd>
                        ))}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </section>

          <div className="hatch-band" />

          {/* ================= 7. GET KRAMAISLAND (SYMMETRICAL 3-COL) ================= */}
          <section id="install" className="relative scroll-mt-[60px]">
            <Reveal className="rule-b px-5 py-7 sm:px-8">
              <h2 className="text-[26px] leading-[32px] font-medium tracking-[-0.025em] text-balance text-[var(--ink)] sm:text-[30px] sm:leading-[36px]">
                Get KramaIsland{' '}
                <sup className="font-mono text-xs font-normal text-[var(--muted)] tabular-nums">
                  (3)
                </sup>
              </h2>
              <p className="mt-1.5 text-sm text-pretty text-[var(--muted)]">
                Free and open source under the MIT License. Download the signed DMG, compile from
                source with SwiftPM, or script Live Activities.
              </p>
            </Reveal>

            <RevealGroup className="rule-b grid grid-cols-1 md:grid-cols-3">
              {/* Column 1: Build from Source */}
              <RevealItem className="flex flex-col justify-between border-b border-[var(--rule)] p-6 sm:p-7 md:border-r md:border-b-0">
                <div>
                  <h3 className="text-sm font-medium text-[var(--muted)]">Build from Source</h3>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-2xl font-medium tracking-tight text-[var(--ink)]">
                      SwiftPM
                    </span>
                    <span className="font-mono text-xs text-[var(--muted)]">Swift 5.9+</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)]">
                    Clone the repository and compile natively with Xcode 15+ and Swift 5.9+.
                  </p>

                  <div className="mt-6 space-y-2.5 text-xs">
                    {[
                      { k: 'Requirement', v: 'macOS 13+' },
                      { k: 'Dependencies', v: '0' },
                      { k: 'Unit tests', v: 'swift test (30)' },
                      { k: 'Command', v: 'swift run' },
                      { k: 'License', v: 'MIT' },
                    ].map((row) => (
                      <div key={row.k} className="flex items-baseline">
                        <span className="text-[var(--muted)]">{row.k}</span>
                        <span className="dotted-leader" />
                        <span className="font-mono text-[var(--ink)] tabular-nums">{row.v}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <a
                  href={LINKS.repo}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => playTick(soundEnabled)}
                  className="krama-btn-secondary mt-8 min-h-[42px] w-full"
                >
                  View source on GitHub
                </a>
              </RevealItem>

              {/* Column 2 (Recommended): Prebuilt DMG */}
              <RevealItem className="flex flex-col justify-between border-b border-[var(--rule)] bg-[var(--surface)]/45 p-6 sm:p-7 md:border-r md:border-b-0">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-medium text-[var(--muted)]">Prebuilt DMG</h3>
                    <span className="rounded bg-[var(--fill)] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[var(--ink)]">
                      recommended
                    </span>
                  </div>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-2xl font-medium tracking-tight text-[var(--ink)] tabular-nums">
                      {release.tag}
                    </span>
                    <span className="font-mono text-xs text-[var(--muted)] tabular-nums">
                      {release.dmgSizeLabel} · Apple Silicon
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)]">
                    Ready-to-run signed app bundle with automatic update alerts and 1-click in-place
                    upgrades.
                  </p>

                  <div className="mt-6 space-y-2.5 text-xs">
                    {[
                      { k: 'Architecture', v: 'Apple Silicon' },
                      { k: 'Auto-updates', v: 'HUD + 1-click' },
                      { k: 'Signing', v: 'Stable cert' },
                      { k: 'Telemetry', v: 'None' },
                    ].map((row) => (
                      <div key={row.k} className="flex items-baseline">
                        <span className="text-[var(--muted)]">{row.k}</span>
                        <span className="dotted-leader" />
                        <span className="font-mono text-[var(--ink)]">{row.v}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 space-y-1.5 border-t border-[var(--rule)] pt-3 font-mono text-[11px] text-[var(--muted)] tabular-nums">
                    {CHANGELOG_ENTRIES.slice(0, 4).map((c, idx) => (
                      <div key={c.version} className="flex justify-between">
                        <span className={idx === 0 ? 'font-medium text-[var(--ink)]' : ''}>
                          {idx === 0 ? release.tag : `v${c.version}`}
                        </span>
                        <span>{c.tag}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <a
                  href={release.dmgUrl}
                  onClick={() => playTick(soundEnabled, 'confirm')}
                  className="krama-btn-primary mt-8 min-h-[42px] w-full"
                >
                  Download KramaIsland {release.tag}
                </a>
              </RevealItem>

              {/* Column 3: Shortcuts & CLI */}
              <RevealItem className="flex flex-col justify-between p-6 sm:p-7">
                <div>
                  <h3 className="text-sm font-medium text-[var(--muted)]">Shortcuts &amp; CLI</h3>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-2xl font-medium tracking-tight text-[var(--ink)]">
                      Scriptable
                    </span>
                    <span className="font-mono text-xs text-[var(--muted)]">JSON &amp; flags</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)]">
                    Push live build rings via JSON or boot straight into any Dynamic Island preview
                    state.
                  </p>

                  <div className="mt-6 space-y-2.5 text-xs">
                    {[
                      { k: 'Custom activities', v: 'activity.json' },
                      { k: 'Preview states', v: '9 env flags' },
                      { k: 'Demo mode', v: 'KRAMAISLAND_DEMO=1' },
                      { k: 'DMG builder', v: 'make-dmg.sh' },
                      { k: 'Signed tags', v: 'sign-release-tag.sh' },
                    ].map((row) => (
                      <div key={row.k} className="flex items-baseline">
                        <span className="text-[var(--muted)]">{row.k}</span>
                        <span className="dotted-leader" />
                        <span className="font-mono text-[var(--ink)]">{row.v}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => void copyWithFeedback('shortcuts-cta', SHORTCUTS_JSON)}
                  className="krama-btn-secondary mt-8 min-h-[42px] w-full"
                >
                  <IconSwap activeKey={copiedId === 'shortcuts-cta' ? 'ok' : 'idle'}>
                    {copiedId === 'shortcuts-cta' ? (
                      <Check className="size-4 text-[var(--success)]" />
                    ) : (
                      <Copy className="size-3.5 text-[var(--muted)]" />
                    )}
                  </IconSwap>
                  <span>
                    {copiedId === 'shortcuts-cta'
                      ? 'Copied activity.json command'
                      : 'Copy Shortcuts snippet'}
                  </span>
                </button>
              </RevealItem>
            </RevealGroup>

            {/* Tabbed CLI & Architecture Strip */}
            <Reveal className="rule-b min-w-0 bg-[var(--surface)] px-4 py-5 sm:px-8">
              <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                <div className="no-scrollbar flex flex-nowrap items-center gap-1 overflow-x-auto pb-0.5 sm:flex-wrap sm:overflow-visible sm:pb-0">
                  {codeTabs.map((tab) => {
                    const selected = selectedCodeTab === tab.id
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => {
                          playTick(soundEnabled)
                          setSelectedCodeTab(tab.id)
                        }}
                        className={`relative shrink-0 cursor-pointer rounded-md px-2.5 py-1.5 font-mono text-xs whitespace-nowrap transition-colors sm:py-1 ${
                          selected
                            ? 'font-medium text-[var(--ink)]'
                            : 'text-[var(--muted)] hover:text-[var(--ink)]'
                        }`}
                      >
                        {selected && (
                          <motion.span
                            layoutId="code-tab-pill"
                            transition={SPRING_SNAPPY}
                            className="absolute inset-0 rounded-md bg-[var(--paper)] shadow-2xs ring-1 ring-[var(--line)]"
                          />
                        )}
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    )
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => void copyWithFeedback(`tab-${activeCode.id}`, activeCode.code)}
                  className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 self-start rounded-md border border-[var(--line)] bg-[var(--paper)] px-2.5 py-1 font-mono text-xs text-[var(--ink)] hover:bg-[var(--fill)] sm:self-auto"
                >
                  <IconSwap activeKey={copiedId === `tab-${activeCode.id}` ? 'ok' : 'copy'}>
                    {copiedId === `tab-${activeCode.id}` ? (
                      <Check className="size-3.5 text-[var(--success)]" />
                    ) : (
                      <Copy className="size-3.5 text-[var(--muted)]" />
                    )}
                  </IconSwap>
                  {copiedId === `tab-${activeCode.id}` ? 'Copied' : 'Copy'}
                </button>
              </div>

              <div className="mt-3 min-w-0 max-w-full overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--paper)]">
                <div className="flex items-center justify-between gap-2 border-b border-[var(--rule)] px-3 py-2 font-mono text-[11px] text-[var(--muted)] sm:px-3.5">
                  <span className="min-w-0 truncate">{activeCode.commandHint}</span>
                  <Code2 className="size-3.5 shrink-0" />
                </div>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.pre
                    key={activeCode.id}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16, ease: EASE_SETTLE }}
                    className="max-w-full overflow-x-auto p-3 font-mono text-[11px] leading-relaxed text-[var(--ink)] sm:p-4 sm:text-xs"
                  >
                    <code>{activeCode.code}</code>
                  </motion.pre>
                </AnimatePresence>
              </div>
            </Reveal>

            <div className="rule-b flex justify-end px-5 py-3 sm:px-8">
              <a
                href={LINKS.changelog}
                target="_blank"
                rel="noreferrer"
                className="editorial-link inline-flex items-center gap-1 text-xs font-medium text-[var(--ink-soft)] hover:text-[var(--ink)]"
              >
                See full changelog &amp; GitHub releases
                <ArrowRight className="size-3.5" />
              </a>
            </div>
          </section>

          <div className="hatch-band" />

          {/* ================= 8. FAQ ACCORDION ================= */}
          <section id="questions" className="scroll-mt-[60px]">
            <Reveal className="rule-b px-5 py-7 sm:px-8">
              <h2 className="text-[26px] leading-[32px] font-medium tracking-[-0.025em] text-balance text-[var(--ink)] sm:text-[30px] sm:leading-[36px]">
                Questions{' '}
                <sup className="font-mono text-xs font-normal text-[var(--muted)] tabular-nums">
                  ({FAQS.length})
                </sup>
              </h2>
            </Reveal>

            <div>
              {FAQS.map((item, idx) => (
                <AnimatedFaqItem
                  key={item.q}
                  question={item.q}
                  defaultOpen={idx === 0}
                  onToggle={() => playTick(soundEnabled)}
                >
                  <InlineCodeText text={item.a} />
                </AnimatedFaqItem>
              ))}
            </div>

            <div className="rule-b px-5 py-4 text-sm text-[var(--muted)] sm:px-8">
              Still have a question? Open an{' '}
              <a
                href={LINKS.issues}
                target="_blank"
                rel="noreferrer"
                className="editorial-link text-[var(--ink)]"
              >
                issue on GitHub
              </a>{' '}
              or review{' '}
              <a
                href={LINKS.releases}
                target="_blank"
                rel="noreferrer"
                className="editorial-link text-[var(--ink)]"
              >
                GitHub Releases
              </a>
              .
            </div>
          </section>

          <div className="hatch-band" />

          {/* ================= 9. BOTTOM CTA BAND ================= */}
          <Reveal className="rule-b px-5 py-14 text-center sm:px-8">
            <h2 className="text-[26px] leading-[32px] font-medium tracking-[-0.025em] text-balance text-[var(--ink)] sm:text-[30px] sm:leading-[36px]">
              Ready for a better notch?
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-pretty text-[var(--muted)]">
              Free, MIT open source, pure Swift at 120 fps. Drop KramaIsland into Applications and
              keep every byte on your Mac.
            </p>
            <div className="mt-6 flex flex-col items-stretch justify-center gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={release.dmgUrl}
                onClick={() => playTick(soundEnabled, 'confirm')}
                className="krama-btn-primary group w-full sm:w-auto"
              >
                Download KramaIsland {release.tag}
                <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
              </a>
              <a
                href={LINKS.repo}
                target="_blank"
                rel="noreferrer"
                onClick={() => playTick(soundEnabled)}
                className="krama-btn-secondary w-full sm:w-auto"
              >
                Inspect source on GitHub
                <ExternalLink className="size-3.5 text-[var(--muted)]" />
              </a>
            </div>
          </Reveal>
        </div>
      </main>

      {/* ================= 10. ARCHITECTURAL FOOTER ================= */}
      <footer className="sheet-dots overflow-x-clip px-0 sm:px-2">
        <div className="sheet-frame">
          {/* Brand Header Bar */}
          <div className="rule-b flex flex-wrap items-center justify-between gap-2 px-5 py-5 text-sm sm:px-8">
            <div className="flex items-center gap-2">
              <img
                src="/assets/icon.png"
                alt=""
                aria-hidden="true"
                className="size-4 rounded-[4px] ring-1 ring-black/10 dark:ring-white/15"
              />
              <span className="font-semibold text-[var(--ink)]">KramaIsland</span>
            </div>
            <span className="font-mono text-xs text-[var(--muted)]">
              Native 120 fps Dynamic Island for macOS
            </span>
          </div>

          {/* 4-Column Hairline Grid */}
          <div className="rule-b grid grid-cols-2 md:grid-cols-4">
            <div className="border-r border-b border-[var(--rule)] p-5 sm:p-6 md:border-b-0">
              <div className="font-mono text-[11px] font-medium tracking-wider text-[var(--muted)] uppercase">
                Product
              </div>
              <ul className="mt-3 space-y-2 text-sm text-[var(--ink-soft)]">
                <li>
                  <a href="#how-it-works" className="editorial-link hover:text-[var(--ink)]">
                    Overview
                  </a>
                </li>
                <li>
                  <a href="#features" className="editorial-link hover:text-[var(--ink)]">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#privacy" className="editorial-link hover:text-[var(--ink)]">
                    Security &amp; Privacy
                  </a>
                </li>
                <li>
                  <a href="#install" className="editorial-link hover:text-[var(--ink)]">
                    Install &amp; CLI
                  </a>
                </li>
              </ul>
            </div>

            <div className="border-b border-[var(--rule)] p-5 sm:p-6 md:border-r md:border-b-0">
              <div className="font-mono text-[11px] font-medium tracking-wider text-[var(--muted)] uppercase">
                Project
              </div>
              <ul className="mt-3 space-y-2 text-sm text-[var(--ink-soft)]">
                <li>
                  <a
                    href={LINKS.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="editorial-link hover:text-[var(--ink)]"
                  >
                    GitHub Repository
                  </a>
                </li>
                <li>
                  <a
                    href={LINKS.releases}
                    target="_blank"
                    rel="noreferrer"
                    className="editorial-link hover:text-[var(--ink)]"
                  >
                    Releases
                  </a>
                </li>
                <li>
                  <a
                    href={LINKS.issues}
                    target="_blank"
                    rel="noreferrer"
                    className="editorial-link hover:text-[var(--ink)]"
                  >
                    Issue Tracker
                  </a>
                </li>
                <li>
                  <a
                    href={LINKS.license}
                    target="_blank"
                    rel="noreferrer"
                    className="editorial-link hover:text-[var(--ink)]"
                  >
                    MIT License
                  </a>
                </li>
              </ul>
            </div>

            <div className="border-r border-[var(--rule)] p-5 sm:p-6">
              <div className="font-mono text-[11px] font-medium tracking-wider text-[var(--muted)] uppercase">
                Stack
              </div>
              <div className="mt-3 space-y-1.5 font-mono text-xs text-[var(--ink-soft)]">
                <div>Swift 5.9+ · SwiftUI</div>
                <div>AppKit · CoreAudio</div>
                <div>Apple Vision · Keychain</div>
                <div>MediaRemoteAdapter</div>
              </div>
            </div>

            <div className="p-5 sm:p-6">
              <div className="font-mono text-[11px] font-medium tracking-wider text-[var(--muted)] uppercase">
                Platform
              </div>
              <div className="mt-3 space-y-1.5 font-mono text-xs text-[var(--ink-soft)]">
                <div>macOS 13.0+</div>
                <div>Apple Silicon</div>
                <div className="tabular-nums">
                  {release.tag} · {release.publishedDate}
                </div>
                <div>100% On-device</div>
              </div>
            </div>
          </div>

          {/* Interactive Controls + Repository Verification Bar */}
          <div className="rule-b grid grid-cols-1 sm:grid-cols-3">
            <div className="border-b border-[var(--rule)] p-5 sm:border-r sm:border-b-0 sm:p-6">
              <div className="font-mono text-[11px] font-medium tracking-wider text-[var(--muted)] uppercase">
                Theme (Press D)
              </div>
              <button
                type="button"
                onClick={(e) => toggleTheme(e)}
                className="mt-2.5 inline-flex h-8 cursor-pointer items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-2.5 font-mono text-xs text-[var(--ink)] transition hover:bg-[var(--fill)]"
              >
                <DarkSideIcon className="size-3.5" />
                {darkMode ? 'Dark' : 'Light'}
              </button>
            </div>

            <div className="border-b border-[var(--rule)] p-5 sm:border-r sm:border-b-0 sm:p-6">
              <div className="font-mono text-[11px] font-medium tracking-wider text-[var(--muted)] uppercase">
                Interface Audio
              </div>
              <button
                type="button"
                onClick={toggleSound}
                className="mt-2.5 inline-flex h-8 cursor-pointer items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-2.5 font-mono text-xs text-[var(--ink)] transition hover:bg-[var(--fill)]"
              >
                <AnimatedVolumeIcon muted={!soundEnabled} className="size-3.5" />
                {soundEnabled ? 'On' : 'Off'}
              </button>
            </div>

            <div className="p-5 sm:p-6">
              <div className="font-mono text-[11px] font-medium tracking-wider text-[var(--muted)] uppercase">
                Interactive Preview
              </div>
              <button
                type="button"
                onClick={cycleHeroState}
                className="mt-2.5 inline-flex h-8 cursor-pointer items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-2.5 font-mono text-xs text-[var(--ink)] transition hover:bg-[var(--fill)]"
              >
                <span className="size-1.5 rounded-full bg-[var(--brand-blue)]" />
                {SHOWCASE_STATES.find((s) => s.id === heroStateId)?.label} (next)
              </button>
            </div>
          </div>

          {/* Legal & Author Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-5 text-xs text-[var(--muted)] sm:px-8">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>© 2026 KramaIsland · MIT License</span>
              <span>·</span>
              <span>
                Built by{' '}
                <a
                  href={LINKS.author}
                  target="_blank"
                  rel="noreferrer"
                  className="editorial-link text-[var(--ink-soft)] hover:text-[var(--ink)]"
                >
                  {APP_META.authorName} ({APP_META.authorHandle})
                </a>
              </span>
            </div>
            <div className="flex items-center gap-3">
              <a
                href={LINKS.repo}
                target="_blank"
                rel="noreferrer"
                aria-label="KramaIsland on GitHub"
                className="transition hover:text-[var(--ink)]"
              >
                <GitHubIcon className="size-4" />
              </a>
              <a
                href={release.dmgUrl}
                aria-label={`Download KramaIsland ${release.tag} DMG`}
                className="transition hover:text-[var(--ink)]"
              >
                <Download className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </footer>

      <ScrollToTop onTrigger={() => playTick(soundEnabled)} />
    </div>
  )
}

export default function App() {
  return (
    <MotionProvider>
      <LandingContent />
    </MotionProvider>
  )
}

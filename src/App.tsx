import {
  ArrowRight,
  Bell,
  Check,
  ClipboardCheck,
  Code2,
  Copy,
  Cpu,
  Download,
  ExternalLink,
  Grid2X2,
  HardDrive,
  Layers,
  Lock,
  Menu,
  Monitor,
  Music,
  Radio,
  RefreshCw,
  ScanFace,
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
import { AsciiOcean } from './components/AsciiOcean'
import { HeroNotchFrame } from './components/HeroNotchFrame'
import { AnimatedWordmark } from './components/motion/AnimatedWordmark'
import {
  AnimatedCurvedArrow,
  AnimatedFaqItem,
  AnimatedVolumeIcon,
  CursorTiltIcon,
  DarkSideIcon,
  IconSwap,
  MotionProvider,
  Reveal,
  RevealGroup,
  RevealItem,
  ScrollProgressBar,
  ScrollToTop,
  ShimmeringText,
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
    tint: 'text-[#1447e6] dark:text-[#90c5ff]',
    badge: 'v1.6',
    title: 'Monochrome horizontal Control Center',
    desc: 'Apple Native dark glass horizontal workspace with Controls, Shelf & Inbox tabs (⌘1–⌘3), shared Quick Controls, expandable More Controls, and a clean monochrome Hover Island.',
  },
  {
    icon: Grid2X2,
    tint: 'text-[#b75000] dark:text-[#ffd236]',
    badge: 'v1.6',
    title: 'Dynamic Island Smart Window Tiling',
    desc: 'Drag any window onto the notch to pick from 7 layouts (Fill, Left/Right, Center, 3 Columns, 2×2 Grid, Focus + 2) with multi-window slot sessions, Auto-Fill preview, Esc restore & Undo.',
  },
  {
    icon: Sun,
    tint: 'text-[#007492] dark:text-[#53eafd]',
    badge: 'v1.6',
    title: '18 native macOS controls & tools',
    desc: 'Real DisplayServices brightness, Apple Silicon keyboard backlight, IOBluetooth devices, CoreAudio Output/Input & Mic Mute, Battery Health, Power menu, Network/VPN, Quick Files & Launch.',
  },
  {
    icon: ScanFace,
    tint: 'text-[#008138] dark:text-[#05df72]',
    badge: '⌃⌥L',
    title: 'Face Scan & Privacy Shield lock',
    desc: 'On-device 360° Apple Vision biometrics encrypted in Keychain, MacBook password gate, sleep/lid-open Privacy Shield handoff, Touch ID fallback, and instant ⌃⌥L Lock with Dynamic Island.',
  },
  {
    icon: Radio,
    tint: 'text-[#007492] dark:text-[#53eafd]',
    title: 'Zero-lag AirDrop & File Shelf',
    desc: 'Drag any file, folder, or web image near the notch to reveal dual AirDrop | File Shelf zones with pre-warmed native sharing and instant O(1) drag-out.',
  },
  {
    icon: Volume2,
    tint: 'text-[#1447e6] dark:text-[#90c5ff]',
    title: 'Native CoreAudio Volume & devices',
    desc: 'Intercepts hardware volume and mute keys via CGEventTap, replaces macOS’s default HUD, switches Output/Input devices, and toggles hardware Microphone Mute.',
  },
  {
    icon: Monitor,
    tint: 'text-[#1447e6] dark:text-[#90c5ff]',
    title: 'Multi-display & full-screen auto-hide',
    desc: 'Runs across MacBook built-in notch + external monitors with per-display sizing, stacked-display seam support, and automatic per-screen hiding during full-screen videos.',
  },
  {
    icon: Music,
    tint: 'text-[#7008e7] dark:text-[#c4b4ff]',
    title: 'Universal Now Playing',
    desc: 'Bundled MediaRemoteAdapter dylib for macOS 15.4+ plus direct controls for Apple Music, Spotify, VLC, TV, Podcasts, IINA, Safari, and Chromium browser tabs.',
  },
  {
    icon: Bell,
    tint: 'text-[#c20039] dark:text-[#ffa2ae]',
    title: 'Banner takeover & 2FA copy',
    desc: 'Dual-engine Notification Center capture auto-dismisses macOS’s top-right banners, detects 2FA/OTP codes for one-click copy, and extracts meeting Join links.',
  },
  {
    icon: ClipboardCheck,
    tint: 'text-[#008138] dark:text-[#05df72]',
    title: 'Boot-session clipboard & launcher',
    desc: 'Raycast-style ⌥ Space launcher with fuzzy search, Spotlight files, calculator, and unit converter — plus clipboard history that wipes automatically on shutdown.',
  },
  {
    icon: Layers,
    tint: 'text-[#7008e7] dark:text-[#c4b4ff]',
    title: 'Studio Mouse Sounds & cursive "hello"',
    desc: '48 kHz polyphonic left/right click acoustic studio (8 smooth profiles, 0% idle CPU) plus a synchronized 120 Hz Apple-style cursive "hello" startup greeting.',
  },
  {
    icon: RefreshCw,
    tint: 'text-[#008138] dark:text-[#05df72]',
    title: 'Automatic signed in-place updates',
    desc: 'Zero-quota ETag checks pop an interactive Dynamic Island HUD, native Update Alert window, and Menu Bar badge — verifying the signature and preserving macOS permissions.',
  },
]

const PRIVACY_CELLS = [
  {
    icon: Lock,
    tint: 'text-[#008138] dark:text-[#05df72]',
    title: '100% on-device processing',
    desc: 'No user accounts, no cloud backend, no analytics, and zero telemetry. Every notification, clipboard entry, and audio meter stays strictly on your Mac.',
  },
  {
    icon: WifiOff,
    tint: 'text-[#1447e6] dark:text-[#90c5ff]',
    title: 'Strict Offline Mode',
    desc: 'The only optional network call is a lightweight ETag check against GitHub Releases. Flip Strict Offline Mode in Settings to cut off network access completely.',
  },
  {
    icon: HardDrive,
    tint: 'text-[#b75000] dark:text-[#ffd236]',
    title: 'Auto-wiping boot clipboard',
    desc: 'Skips concealed password-manager items, persists across app restarts only within the active kern.boottime, and clears automatically on shutdown.',
  },
  {
    icon: ShieldCheck,
    tint: 'text-[#007492] dark:text-[#53eafd]',
    title: 'Read-only notification watch',
    desc: 'Full Disk Access reads macOS’s usernoted SQLite/WAL strictly read-only. Calendar, Camera Mirror, and Bluetooth are only requested when enabled.',
  },
  {
    icon: Sparkles,
    tint: 'text-[#7008e7] dark:text-[#c4b4ff]',
    title: 'Signature-verified updater',
    desc: 'In-app updates verify the downloaded bundle matches your running certificate before swapping in place, keeping every macOS TCC grant intact.',
  },
  {
    icon: Cpu,
    tint: 'text-[#c20039] dark:text-[#ffa2ae]',
    title: '~0.8% idle CPU · zero dependencies',
    desc: 'Pure Swift, SwiftUI, AppKit, and CoreAudio with off-main-thread watchers, zero pasteboard IPC on mouse moves, and zero third-party packages.',
  },
]

const SHORTCUTS_JSON = `echo '{"title":"Build Complete","subtitle":"main · 12s","symbol":"hammer.fill","progress":1,"seconds":5}' > ~/Library/Application\\ Support/KramaIsland/activity.json`

function LandingContent() {
  const release = useLatestRelease()
  const [darkMode, setDarkMode] = useState(false)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [heroStateId, setHeroStateId] = useState<ShowcaseState['id']>('shade')
  const [selectedCodeTab, setSelectedCodeTab] = useState<CodeTabId>('dmg')
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [headerScrolled, setHeaderScrolled] = useState(false)

  const heroTaglines = useMemo(
    () => [
      `${release.tag} · Sleek 332 pt Real Notifications & Compact Pro UI`,
      'Compact Pro Control Center (548 × 296 pt) · Zero-Truncation Polish',
      'Deep Hidden Files & Patched-App Scanner · Very High Security Guard',
      'Instant ⌃⌥L Lock · Symmetrical Monochrome Control Center',
      'Drag Any Window to Dynamic Island · Smart Tiling',
      '18 Native macOS Controls · Brightness, BT, Audio & VPN',
      'Pure Swift · 100% on-device · MIT',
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

  /**
   * chanhdai.com circular-blur View Transition theme switch
   */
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

  // chanhdai.com global `D` hotkey for instant Light / Dark switching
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
    <div className="flex min-h-screen flex-col bg-[var(--paper)] text-[var(--ink)]">
      {/* STICKY HEADER with chanhdai.com ScrollProgressBar + Scroll-aware shadow */}
      <header
        className={`sticky top-0 z-50 border-b border-[var(--rule)] bg-[color-mix(in_oklab,var(--paper)_86%,transparent)] px-0 backdrop-blur-md transition-shadow duration-200 sm:px-2 ${
          headerScrolled ? 'shadow-[0_1px_12px_rgba(0,0,0,0.05)] dark:shadow-[0_1px_16px_rgba(0,0,0,0.35)]' : ''
        }`}
      >
        <div className="mx-auto flex h-[56px] max-w-[1024px] items-center justify-between gap-2 px-3 sm:px-4">
          {/* Brand Wordmark */}
          <a
            href="#"
            onClick={() => playTick(soundEnabled)}
            className="mr-auto flex items-center gap-2 text-sm tracking-tight"
          >
            <motion.img
              whileHover={{ rotate: -6, scale: 1.08 }}
              transition={SPRING_SNAPPY}
              src="/assets/icon.png"
              alt="KramaIsland icon"
              className="h-5 w-5 rounded-[5px] ring-1 ring-black/10 dark:ring-white/15"
            />
            <span className="font-bold text-[#006ee8]">
              Krama<span className="font-mono font-medium text-[var(--ink)]">[Island]</span>
            </span>
            <span className="hidden rounded-full border border-[var(--line)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[var(--muted)] sm:inline">
              {release.tag}
            </span>
          </a>

          {/* Nav Links */}
          <nav className="hidden items-center gap-1 md:flex">
            {[
              { href: '#how-it-works', label: 'How it works' },
              { href: '#features', label: 'Features' },
              { href: '#release-notes', label: "What's new" },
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
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[var(--muted)] transition hover:bg-[var(--fill)] hover:text-[var(--ink)]"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>

            {/* chanhdai.com DarkSideIcon Theme Toggle + [D] shortcut hint */}
            <button
              type="button"
              onClick={(e) => toggleTheme(e)}
              aria-label="Toggle light and dark mode (press D)"
              title="Toggle theme (D)"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[var(--muted)] transition hover:bg-[var(--fill)] hover:text-[var(--ink)]"
            >
              <DarkSideIcon className="h-3.5 w-3.5" />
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
              aria-label="Open menu"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[var(--muted)] hover:bg-[var(--fill)] md:hidden"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Spring Scroll Progress Hairline */}
        <ScrollProgressBar />

        {/* Animated Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: EASE_SETTLE }}
              className="mx-auto max-w-[1024px] overflow-hidden border-t border-[var(--rule)] bg-[var(--paper)] px-4 md:hidden"
            >
              <div className="flex flex-col gap-1 py-3">
                {[
                  { href: '#how-it-works', label: 'How it works' },
                  { href: '#features', label: 'Features' },
                  { href: '#release-notes', label: "What's new" },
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
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* MAIN DOT-MATRIX CANVAS WITH CENTERED 1024px ARCHITECTURAL SHEET */}
      <main className="sheet-dots flex w-full flex-1 flex-col overflow-x-clip px-0 sm:px-2">
        <div className="sheet-frame relative">
          {/* ================= 1. HERO SECTION (Choreographed Entrance Flow) ================= */}
          <section className="relative">
            <div className="px-4 pt-9 pb-6 text-center sm:pt-15">
              {/* chanhdai.com TextSwap live rotating capability pill */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.36, ease: EASE_SETTLE }}
                className="mb-4 inline-flex max-w-full items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#006ee8]" />
                <TextSwap
                  items={heroTaglines}
                  intervalSec={3.4}
                  className="font-mono text-[11px] font-medium text-[var(--ink-soft)] sm:text-xs"
                />
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 12, filter: 'blur(3px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.48, delay: 0.06, ease: EASE_SETTLE }}
                className="mx-auto max-w-[38rem] text-[1.85rem] leading-[1.08] font-medium tracking-[-0.03em] text-balance text-[var(--ink)] sm:text-[2.6rem]"
              >
                Turn your notch into a
                <br />
                <em className="font-serif-accent text-[1.12em] font-normal italic">
                  Dynamic Island
                </em>{' '}
                at 120 fps.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.14, ease: EASE_SETTLE }}
                className="mx-auto mt-4 max-w-[36rem] text-sm leading-[22px] text-[var(--muted)] sm:text-[15px]"
              >
                Monochrome horizontal Control Center, drag-to-notch Smart Window Tiling, 18 native
                macOS controls, on-device Face Scan &amp; Privacy Shield (<code>⌃⌥L</code>), zero-lag
                AirDrop &amp; automatic updates — pure Swift, 100% on-device.
              </motion.p>
            </div>

            {/* Centered Dual Tactile Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.44, delay: 0.2, ease: EASE_SETTLE }}
              className="rule-b flex flex-col items-stretch justify-center gap-2.5 px-4 pb-8 sm:flex-row sm:flex-wrap sm:items-center sm:pb-11"
            >
              <a
                href={release.dmgUrl}
                onClick={() => playTick(soundEnabled, 'confirm')}
                className="krama-btn-primary group w-full sm:w-auto"
              >
                <span className="sm:hidden">Download for Mac</span>
                <span className="hidden sm:inline">Download KramaIsland.dmg</span>
                <span className="shrink-0 rounded bg-white/15 px-1.5 py-0.5 font-mono text-[11px] font-normal">
                  {release.tag} · {release.dmgSizeLabel}
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>

              <button
                type="button"
                onClick={() => void copyWithFeedback('hero-install', installCmd)}
                className="krama-btn-secondary w-full sm:w-auto"
              >
                <IconSwap activeKey={copiedId === 'hero-install' ? 'copied' : 'idle'}>
                  {copiedId === 'hero-install' ? (
                    <Check className="h-3.5 w-3.5 text-[var(--success)]" />
                  ) : (
                    <Terminal className="h-3.5 w-3.5 text-[var(--muted)]" />
                  )}
                </IconSwap>
                <span>
                  {copiedId === 'hero-install' ? 'Copied install command' : 'Copy install command'}
                </span>
                {copiedId !== 'hero-install' && (
                  <span className="ml-1 inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-[var(--muted)]">
                    <span className="rounded bg-[var(--fill)] px-1 py-0.5">{release.tag}</span>
                    <span className="rounded bg-[var(--fill)] px-1 py-0.5">MIT</span>
                  </span>
                )}
              </button>
            </motion.div>

            {/* Hero Framed Product Showcase + Right Gutter Caveat Note */}
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.56, delay: 0.26, ease: EASE_SETTLE }}
              className="relative px-3 pt-6 pb-6 sm:px-10 sm:pt-10"
            >
              <HeroNotchFrame
                soundEnabled={soundEnabled}
                activeStateId={heroStateId}
                onSelectState={setHeroStateId}
              />

              {/* Signature Handwritten Gutter Annotation */}
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.45, ease: EASE_SETTLE }}
                className="pointer-events-none absolute top-28 -right-44 hidden w-40 select-none xl:block"
              >
                <p className="font-hand text-[19px] leading-snug text-[var(--muted)]">
                  every state, the moment you hover
                </p>
                <AnimatedCurvedArrow delay={0.5} />
              </motion.div>
            </motion.div>
          </section>

          <div className="hatch-band" />

          {/* ================= 2. SUMMARY INTRO + 2-ROW MARQUEE ================= */}
          <section className="rule-b py-12 sm:py-14">
            <Reveal>
              <p className="mx-auto max-w-xl px-5 text-center text-[15px] leading-relaxed text-[var(--ink-soft)]">
                KramaIsland is a native Dynamic Island for macOS built from scratch in Swift,
                SwiftUI, AppKit, and CoreAudio — invisible while idle, instant at 120 fps, with zero
                external dependencies and zero background telemetry.
              </p>

              <h2 className="mt-10 text-center text-sm font-medium text-[var(--muted)]">
                <ShimmeringText text="Works across every macOS app & stream" duration={2.4} />
              </h2>
            </Reveal>

            {/* 2-Row Monochrome Infinite Marquee */}
            <div className="marquee-mask mt-6 space-y-3 overflow-hidden py-1">
              <div className="animate-marquee-left flex w-max items-center gap-3">
                {[...MARQUEE_ROW_ONE, ...MARQUEE_ROW_ONE].map((name, idx) => (
                  <span
                    key={`r1-${name}-${idx}`}
                    className="inline-flex h-9 items-center rounded-lg border border-[var(--rule)] bg-[var(--surface)] px-3.5 text-xs font-medium tracking-tight text-[var(--muted)] transition hover:border-[var(--edge)] hover:text-[var(--ink)]"
                  >
                    {name}
                  </span>
                ))}
              </div>

              <div className="animate-marquee-right flex w-max items-center gap-3">
                {[...MARQUEE_ROW_TWO, ...MARQUEE_ROW_TWO].map((name, idx) => (
                  <span
                    key={`r2-${name}-${idx}`}
                    className="inline-flex h-9 items-center rounded-lg border border-[var(--rule)] bg-[var(--surface)] px-3.5 text-xs font-medium tracking-tight text-[var(--muted)] transition hover:border-[var(--edge)] hover:text-[var(--ink)]"
                  >
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* ================= 3. FINE PRINT IN NUMBERS + 3D TILT EQUATION + ASCII OCEAN ================= */}
          <section className="pt-12 pb-2">
            <Reveal>
              <h2 className="text-center text-sm font-medium text-[var(--muted)]">
                The fine print, in numbers
              </h2>
            </Reveal>

            {/* Dotted-Leader Ledger with Staggered Reveal */}
            <RevealGroup className="mt-6 space-y-3 px-4 text-xs sm:px-10 sm:text-sm">
              {[
                {
                  label: 'Frame rate on ProMotion displays (click-through NSPanel)',
                  value: '120 fps',
                },
                { label: 'Third-party dependencies, accounts, or telemetry', value: '0' },
                { label: 'Open-source license, auditable on GitHub', value: 'MIT' },
              ].map((row) => (
                <RevealItem key={row.label} className="flex items-baseline gap-1">
                  <span className="min-w-0 text-[var(--ink-soft)]">{row.label}</span>
                  <span className="dotted-leader" />
                  <span className="shrink-0 font-mono font-medium whitespace-nowrap tabular-nums text-[var(--ink)]">
                    {row.value}
                  </span>
                </RevealItem>
              ))}
            </RevealGroup>

            {/* Centerpiece Equation with chanhdai-inspired 3D Cursor-Following Icon */}
            <Reveal delay={0.08} className="mt-14 px-4 text-center">
              <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
                <span className="text-xl font-medium tracking-[-0.02em] text-[var(--ink)] sm:text-2xl">
                  One Notch
                </span>
                <CursorTiltIcon
                  src="/assets/icon.png"
                  alt="KramaIsland interactive 3D icon"
                  onClick={() => playTick(soundEnabled, 'metal')}
                />
                <span className="text-xl font-medium tracking-[-0.02em] text-[var(--ink)] sm:text-2xl">
                  Every Mac workflow
                </span>
              </div>
              <p className="mt-2 font-hand text-[15px] text-[var(--muted)]">
                icon follows your cursor · click for a sound
              </p>
            </Reveal>

            {/* Signature Animated ASCII Character Ocean */}
            <div className="mt-3">
              <AsciiOcean darkMode={darkMode} />
            </div>
          </section>

          <div className="hatch-band" />

          {/* ================= 4. HOW IT WORKS (#1 #2 #3 STACKED BANDS) ================= */}
          <section id="how-it-works" className="scroll-mt-[60px]">
            <Reveal className="rule-b px-5 py-7 sm:px-8">
              <h2 className="text-[28px] leading-[34px] font-medium tracking-[-0.025em] text-[var(--ink)] sm:text-[30px] sm:leading-[36px]">
                How it works
              </h2>
            </Reveal>

            <RevealGroup>
              {[
                {
                  num: '#1',
                  title: 'Download KramaIsland.dmg',
                  spec: `KramaIsland.dmg  ·  ${release.tag}  ·  ${release.dmgSizeLabel}`,
                  body: 'Drag KramaIsland into Applications and confirm Gatekeeper once in System Settings ▸ Privacy & Security, or clear quarantine with one xattr command. Future updates alert and install in place.',
                  meta: `${release.tag}  ·  macOS 13+ Apple Silicon  ·  Auto-Updates via GitHub Releases`,
                },
                {
                  num: '#2',
                  title: 'Enable only the permissions you want',
                  spec: 'Settings ▸ Privacy  ·  on-demand',
                  body: 'Grant Accessibility for CoreAudio Volume HUD, native notification banner takeover, and window tiling, or Full Disk Access for read-only Notification Center mirroring. Everything stays local.',
                  meta: 'Accessibility  ·  Full Disk Access  ·  Calendar  ·  Camera  ·  Bluetooth',
                },
                {
                  num: '#3',
                  title: 'Hover, open Control Center, drag windows to tile, or lock with ⌃⌥L',
                  spec: 'Multi-display 120 fps NSPanel  ·  Monochrome Dark Glass  ·  0% idle network CPU',
                  body: 'Click the notch for the horizontal Control Center (⌘1–⌘3), drag any window onto the Dynamic Island to tile across 7 layouts and multi-window sessions, drag files to AirDrop, or press ⌃⌥L for Privacy Shield + Face Scan.',
                  meta: 'Horizontal Control Center  ·  Smart Window Tiling  ·  18 Native Controls  ·  ⌃⌥L Privacy Shield',
                },
              ].map((step) => (
                <RevealItem
                  key={step.num}
                  className="rule-b px-5 py-6 transition-colors hover:bg-[var(--surface)]/60 sm:px-8"
                >
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-[var(--fill)] px-1.5 py-0.5 font-mono text-[11px] font-medium text-[var(--muted)]">
                      {step.num}
                    </span>
                    <h3 className="text-base font-medium text-[var(--ink)]">{step.title}</h3>
                  </div>
                  <div className="mt-1 font-mono text-xs text-[var(--muted)]">{step.spec}</div>
                  <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-[var(--ink-soft)]">
                    {step.body}
                  </p>
                  <div className="mt-3 font-mono text-[11px] text-[var(--muted)]">{step.meta}</div>
                </RevealItem>
              ))}
            </RevealGroup>
          </section>

          {/* ================= 5. FEATURES (3×3 SWISS HAIRLINE GRID) ================= */}
          <section id="features" className="scroll-mt-[60px]">
            <Reveal className="rule-b px-5 py-7 sm:px-8">
              <h2 className="text-[28px] leading-[34px] font-medium tracking-[-0.025em] text-[var(--ink)] sm:text-[30px] sm:leading-[36px]">
                Everything your notch needs{' '}
                <sup className="font-mono text-xs font-normal text-[var(--muted)]">
                  ({FEATURE_CELLS.length})
                </sup>
              </h2>
            </Reveal>

            <RevealGroup className="rule-b grid grid-cols-1 md:grid-cols-3">
              {FEATURE_CELLS.map((item, idx) => (
                <RevealItem
                  key={item.title}
                  className={`${
                    idx % 3 !== 2 ? 'md:border-r md:border-[var(--rule)]' : ''
                  } ${idx < FEATURE_CELLS.length - 3 ? 'border-b border-[var(--rule)]' : idx < FEATURE_CELLS.length - 1 ? 'border-b border-[var(--rule)] md:border-b-0' : ''}`}
                >
                  <SpotlightCell className="h-full p-6 sm:p-7">
                    <div className="flex items-center gap-2">
                      <item.icon
                        className={`h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-115 ${item.tint}`}
                      />
                      <h3 className="text-[15px] font-medium text-[var(--ink)]">{item.title}</h3>
                      {'badge' in item && item.badge && (
                        <span className="ml-auto rounded-full bg-[#006ee8]/10 px-1.5 py-0.5 font-mono text-[10px] font-medium text-[#006ee8] dark:bg-[#90c5ff]/15 dark:text-[#90c5ff]">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <p className="mt-2.5 text-[13.5px] leading-[21px] text-[var(--muted)]">
                      {item.desc}
                    </p>
                  </SpotlightCell>
                </RevealItem>
              ))}
            </RevealGroup>
          </section>

          {/* ================= 5B. LIVE GITHUB RELEASE HIGHLIGHTS ================= */}
          <section id="release-notes" className="scroll-mt-[60px]">
            <Reveal className="rule-b flex flex-col gap-3 px-4 py-6 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-8">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-[22px] leading-[28px] font-medium tracking-[-0.025em] text-[var(--ink)] sm:text-[26px] sm:leading-[30px]">
                    What’s new in {release.tag}
                  </h2>
                  <span className="inline-flex items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[10.5px] font-medium text-[#006ee8] dark:text-[#90c5ff]">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#05df72]" />
                    {release.isLive ? 'Live from GitHub Releases' : 'Latest Release'}
                  </span>
                </div>
                <p className="mt-1 font-mono text-[11.5px] leading-relaxed text-[var(--muted)] sm:text-xs">
                  Released {release.publishedDate} · {release.dmgSizeLabel} signed DMG · existing
                  users receive an automatic in-app update alert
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
                <ExternalLink className="h-3.5 w-3.5 text-[var(--muted)]" />
              </a>
            </Reveal>

            <RevealGroup className="rule-b divide-y divide-[var(--rule)] bg-[var(--surface)]/45">
              {release.highlights.map((item, idx) => (
                <RevealItem
                  key={`${release.tag}-${idx}`}
                  className="flex min-w-0 items-start gap-2.5 px-4 py-3.5 text-[13.5px] leading-relaxed text-[var(--ink-soft)] sm:gap-3 sm:px-8 sm:text-sm"
                >
                  <span className="mt-0.5 shrink-0 rounded bg-[var(--fill)] px-1.5 py-0.5 font-mono text-[10.5px] font-medium text-[var(--muted)] tabular-nums">
                    0{idx + 1}
                  </span>
                  <span className="min-w-0 break-words">
                    <InlineCodeText text={item} />
                  </span>
                </RevealItem>
              ))}
            </RevealGroup>
          </section>

          {/* ================= 6. PRIVACY & ENGINEERING (3×2 HAIRLINE GRID) ================= */}
          <section id="privacy" className="scroll-mt-[60px]">
            <Reveal className="rule-b px-5 py-7 sm:px-8">
              <h2 className="text-[28px] leading-[34px] font-medium tracking-[-0.025em] text-[var(--ink)] sm:text-[30px] sm:leading-[36px]">
                What keeps your Mac private and fast{' '}
                <sup className="font-mono text-xs font-normal text-[var(--muted)]">(6)</sup>
              </h2>
            </Reveal>

            <RevealGroup className="rule-b grid grid-cols-1 md:grid-cols-3">
              {PRIVACY_CELLS.map((item, idx) => (
                <RevealItem
                  key={item.title}
                  className={`${
                    idx % 3 !== 2 ? 'md:border-r md:border-[var(--rule)]' : ''
                  } ${idx < 3 ? 'border-b border-[var(--rule)]' : idx < 5 ? 'border-b border-[var(--rule)] md:border-b-0' : ''}`}
                >
                  <SpotlightCell className="h-full p-6 sm:p-7">
                    <div className="flex items-center gap-2">
                      <item.icon
                        className={`h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-115 ${item.tint}`}
                      />
                      <h3 className="text-[15px] font-medium text-[var(--ink)]">{item.title}</h3>
                    </div>
                    <p className="mt-2.5 text-[13.5px] leading-[21px] text-[var(--muted)]">
                      {item.desc}
                    </p>
                  </SpotlightCell>
                </RevealItem>
              ))}
            </RevealGroup>

            {/* Interactive Snap Grid + Keyboard Shortcuts Split Band */}
            <Reveal className="rule-b grid grid-cols-1 lg:grid-cols-2">
              <div className="border-b border-[var(--rule)] lg:border-r lg:border-b-0">
                <ProjectGridPreview soundEnabled={soundEnabled} />
              </div>

              <div className="min-w-0 p-4 sm:p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-medium text-[var(--ink)]">Keyboard shortcuts</h3>
                    <p className="mt-0.5 font-mono text-xs text-[var(--muted)]">
                      Global hotkeys · configurable in Settings
                    </p>
                  </div>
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

          {/* ================= 7. WAYS TO RUN / EDITIONS (EXACT 3-COL PRICING UI) ================= */}
          <section id="install" className="relative scroll-mt-[60px]">
            <Reveal className="rule-b px-5 py-7 sm:px-8">
              <h2 className="text-[28px] leading-[34px] font-medium tracking-[-0.025em] text-[var(--ink)] sm:text-[30px] sm:leading-[36px]">
                Get KramaIsland{' '}
                <sup className="font-mono text-xs font-normal text-[var(--muted)]">(3)</sup>
              </h2>
              <p className="mt-1.5 text-sm text-[var(--muted)]">
                Open source under the MIT License. Pick the prebuilt DMG, compile with SwiftPM, or
                script Live Activities.
              </p>
            </Reveal>

            {/* Right Gutter Handwritten Margin Note */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-44 -right-44 hidden w-40 select-none xl:block"
            >
              <p className="font-hand text-[19px] leading-snug text-[var(--muted)]">
                open source · no license keys
              </p>
              <AnimatedCurvedArrow delay={0.35} />
            </div>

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
                  <p className="mt-1.5 text-xs text-[var(--muted)]">
                    Clone the repository and run natively with Xcode 15+ / Swift 5.9+.
                  </p>

                  <div className="mt-6 space-y-2.5 text-xs">
                    {[
                      { k: 'Requirement', v: 'macOS 13+' },
                      { k: 'Dependencies', v: '0' },
                      { k: 'Command', v: 'swift run' },
                      { k: 'License', v: 'MIT' },
                    ].map((row) => (
                      <div key={row.k} className="flex items-baseline">
                        <span className="text-[var(--muted)]">{row.k}</span>
                        <span className="dotted-leader" />
                        <span className="font-mono text-[var(--ink)]">{row.v}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <a
                  href={LINKS.repo}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => playTick(soundEnabled)}
                  className="krama-btn-secondary mt-8 min-h-[44px] w-full"
                >
                  View source on GitHub
                </a>
              </RevealItem>

              {/* Column 2 (Recommended): Prebuilt DMG */}
              <RevealItem className="flex flex-col justify-between border-b border-[var(--rule)] p-6 sm:p-7 md:border-r md:border-b-0">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-medium text-[var(--muted)]">Prebuilt DMG</h3>
                    <span className="rounded bg-[var(--fill)] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[var(--ink)]">
                      recommended
                    </span>
                  </div>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-2xl font-medium tracking-tight text-[var(--ink)]">
                      {release.tag}
                    </span>
                    <span className="font-mono text-xs text-[var(--muted)]">
                      {release.dmgSizeLabel} · Apple Silicon · MIT
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-[var(--muted)]">
                    Ready-to-run signed app bundle with automatic ETag update alerts &amp; 1-click
                    in-place updates.
                  </p>

                  <div className="mt-6 space-y-2.5 text-xs">
                    {[
                      { k: 'Architecture', v: 'Apple Silicon' },
                      { k: 'Auto-updates', v: 'Alert HUD + 1-click' },
                      { k: 'AirDrop & Displays', v: 'Included' },
                      { k: 'Telemetry', v: 'None' },
                    ].map((row) => (
                      <div key={row.k} className="flex items-baseline">
                        <span className="text-[var(--muted)]">{row.k}</span>
                        <span className="dotted-leader" />
                        <span className="font-mono text-[var(--ink)]">{row.v}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 space-y-1 border-t border-[var(--rule)] pt-3 font-mono text-[11px] text-[var(--muted)]">
                    {CHANGELOG_ENTRIES.map((c, idx) => (
                      <div key={c.version} className="flex justify-between">
                        <span>{idx === 0 ? release.tag : `v${c.version}`}</span>
                        <span>{c.tag}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <a
                  href={release.dmgUrl}
                  onClick={() => playTick(soundEnabled, 'confirm')}
                  className="krama-btn-primary mt-8 min-h-[44px] w-full"
                >
                  Download KramaIsland {release.tag}
                </a>
              </RevealItem>

              {/* Column 3: Shortcuts & Dev Flags */}
              <RevealItem className="flex flex-col justify-between p-6 sm:p-7">
                <div>
                  <h3 className="text-sm font-medium text-[var(--muted)]">Shortcuts &amp; CLI</h3>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-2xl font-medium tracking-tight text-[var(--ink)]">
                      Scriptable
                    </span>
                    <span className="font-mono text-xs text-[var(--muted)]">JSON &amp; flags</span>
                  </div>
                  <p className="mt-1.5 text-xs text-[var(--muted)]">
                    Push live build rings via JSON or boot straight into any preview state.
                  </p>

                  <div className="mt-6 space-y-2.5 text-xs">
                    {[
                      { k: 'Custom activities', v: 'activity.json' },
                      { k: 'Preview states', v: '7 env flags' },
                      { k: 'Demo data', v: 'KRAMAISLAND_DEMO=1' },
                      { k: 'DMG builder', v: 'make-dmg.sh' },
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
                  className="krama-btn-secondary mt-8 min-h-[44px] w-full"
                >
                  <IconSwap activeKey={copiedId === 'shortcuts-cta' ? 'ok' : 'idle'}>
                    {copiedId === 'shortcuts-cta' ? (
                      <Check className="h-4 w-4 text-[var(--success)]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 text-[var(--muted)]" />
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

            {/* Compact Tabbed CLI & Architecture Strip with layoutId Spring Indicator */}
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
                        className={`relative shrink-0 rounded-md px-2.5 py-1.5 font-mono text-xs whitespace-nowrap transition-colors sm:py-1 ${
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
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 self-start rounded-md border border-[var(--line)] bg-[var(--paper)] px-2.5 py-1 font-mono text-xs text-[var(--ink)] hover:bg-[var(--fill)] sm:self-auto"
                >
                  <IconSwap activeKey={copiedId === `tab-${activeCode.id}` ? 'ok' : 'copy'}>
                    {copiedId === `tab-${activeCode.id}` ? (
                      <Check className="h-3.5 w-3.5 text-[var(--success)]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 text-[var(--muted)]" />
                    )}
                  </IconSwap>
                  {copiedId === `tab-${activeCode.id}` ? 'Copied' : 'Copy'}
                </button>
              </div>

              <div className="mt-3 min-w-0 max-w-full overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--paper)]">
                <div className="flex items-center justify-between gap-2 border-b border-[var(--rule)] px-3 py-2 font-mono text-[11px] text-[var(--muted)] sm:px-3.5">
                  <span className="min-w-0 truncate">{activeCode.commandHint}</span>
                  <Code2 className="h-3.5 w-3.5 shrink-0" />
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

            {/* Bottom-right Releases link bar */}
            <div className="rule-b flex justify-end px-5 py-3 sm:px-8">
              <a
                href={LINKS.changelog}
                target="_blank"
                rel="noreferrer"
                className="editorial-link inline-flex items-center gap-1 text-xs font-medium text-[var(--ink-soft)] hover:text-[var(--ink)]"
              >
                See full changelog &amp; GitHub releases
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </section>

          <div className="hatch-band" />

          {/* ================= 8. ANIMATED SPRING FAQ ACCORDION ("Questions (7)") ================= */}
          <section id="questions" className="scroll-mt-[60px]">
            <Reveal className="rule-b px-5 py-7 sm:px-8">
              <h2 className="text-[28px] leading-[34px] font-medium tracking-[-0.025em] text-[var(--ink)] sm:text-[30px] sm:leading-[36px]">
                Questions{' '}
                <sup className="font-mono text-xs font-normal text-[var(--muted)]">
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
              or check{' '}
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

          {/* ================= 9. BOTTOM CTA BAND ("Ready for a better notch?") ================= */}
          <Reveal className="rule-b px-5 py-14 text-center sm:px-8">
            <h2 className="text-[28px] leading-[34px] font-medium tracking-[-0.025em] text-[var(--ink)] sm:text-[30px] sm:leading-[36px]">
              Ready for a better notch?
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-[var(--muted)]">
              Free, open source, pure Swift at 120 fps. Drop KramaIsland in Applications and keep
              everything on-device.
            </p>
            <div className="mt-6 flex flex-col items-stretch justify-center gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={release.dmgUrl}
                onClick={() => playTick(soundEnabled, 'confirm')}
                className="krama-btn-primary group w-full sm:w-auto"
              >
                Download KramaIsland {release.tag}
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
              <a
                href={LINKS.repo}
                target="_blank"
                rel="noreferrer"
                onClick={() => playTick(soundEnabled)}
                className="krama-btn-secondary w-full sm:w-auto"
              >
                Read the README
                <ExternalLink className="h-3.5 w-3.5 text-[var(--muted)]" />
              </a>
            </div>
          </Reveal>

          <div className="hatch-band" />
        </div>
      </main>

      {/* ================= 10. PIXEL-FONT ARCHITECTURAL FOOTER ================= */}
      <footer className="footer-type sheet-dots overflow-x-clip px-0 sm:px-2">
        <div className="sheet-frame">
          {/* Brand Header Bar */}
          <div className="rule-b flex flex-wrap items-center justify-between gap-2 px-5 py-5 text-sm sm:px-8">
            <span className="font-semibold text-[var(--ink)]">kramaisland</span>
            <ShimmeringText
              text="Native 120 fps Dynamic Island for macOS."
              duration={2.6}
              className="text-sm"
            />
          </div>

          {/* Row 1: 4-Column Hairline Grid */}
          <div className="rule-b grid grid-cols-2 md:grid-cols-4">
            <div className="border-r border-b border-[var(--rule)] p-5 sm:p-6 md:border-b-0">
              <div className="text-[11px] tracking-wider text-[var(--muted)] uppercase">
                PRODUCT
              </div>
              <ul className="mt-3 space-y-2 text-sm text-[var(--ink-soft)]">
                <li>
                  <a href="#how-it-works" className="editorial-link hover:text-[var(--ink)]">
                    How it works
                  </a>
                </li>
                <li>
                  <a href="#features" className="editorial-link hover:text-[var(--ink)]">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#privacy" className="editorial-link hover:text-[var(--ink)]">
                    Privacy &amp; Grid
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
              <div className="text-[11px] tracking-wider text-[var(--muted)] uppercase">
                PROJECT
              </div>
              <ul className="mt-3 space-y-2 text-sm text-[var(--ink-soft)]">
                <li>
                  <a
                    href={LINKS.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="editorial-link hover:text-[var(--ink)]"
                  >
                    GitHub Repo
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
                    href={LINKS.changelog}
                    target="_blank"
                    rel="noreferrer"
                    className="editorial-link hover:text-[var(--ink)]"
                  >
                    Changelog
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
              <div className="text-[11px] tracking-wider text-[var(--muted)] uppercase">STACK</div>
              <div className="mt-3 space-y-1.5 text-sm text-[var(--ink-soft)]">
                <div>Swift 5.9+ · SwiftUI</div>
                <div>AppKit · CoreAudio</div>
                <div>MediaRemoteAdapter</div>
              </div>
            </div>

            <div className="p-5 sm:p-6">
              <div className="text-[11px] tracking-wider text-[var(--muted)] uppercase">
                PLATFORM
              </div>
              <div className="mt-3 space-y-1.5 text-sm text-[var(--ink-soft)]">
                <div>macOS 13.0+</div>
                <div>Apple Silicon</div>
              </div>
            </div>
          </div>

          {/* Row 2: 3-Column Hairline Grid */}
          <div className="rule-b grid grid-cols-1 sm:grid-cols-3">
            <div className="border-b border-[var(--rule)] p-5 sm:border-r sm:border-b-0 sm:p-6">
              <div className="text-[11px] tracking-wider text-[var(--muted)] uppercase">
                DATA STORAGE
              </div>
              <div className="mt-2.5 text-sm text-[var(--ink-soft)]">
                100% On-device · Zero cloud
              </div>
            </div>
            <div className="border-b border-[var(--rule)] p-5 sm:border-r sm:border-b-0 sm:p-6">
              <div className="text-[11px] tracking-wider text-[var(--muted)] uppercase">
                VERSION
              </div>
              <div className="mt-2.5 text-sm text-[var(--ink-soft)]">
                {release.tag} · {release.publishedDate}
              </div>
            </div>
            <div className="p-5 sm:p-6">
              <div className="text-[11px] tracking-wider text-[var(--muted)] uppercase">AUTHOR</div>
              <div className="mt-2.5 text-sm text-[var(--ink-soft)]">
                <a
                  href={LINKS.author}
                  target="_blank"
                  rel="noreferrer"
                  className="editorial-link hover:text-[var(--ink)]"
                >
                  {APP_META.authorName} ({APP_META.authorHandle})
                </a>
              </div>
            </div>
          </div>

          {/* Official Repository Notice Bar */}
          <div className="rule-b px-5 py-5 sm:px-8">
            <div className="text-[11px] tracking-wider text-[var(--muted)] uppercase">
              OFFICIAL REPOSITORY
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-[var(--ink-soft)]">
              <a
                href={LINKS.repo}
                target="_blank"
                rel="noreferrer"
                className="editorial-link break-all hover:text-[var(--ink)]"
              >
                github.com/Seavik2142/KramaIsland
              </a>
              <a href={release.dmgUrl} className="editorial-link hover:text-[var(--ink)]">
                KramaIsland.dmg ({release.tag})
              </a>
              <a
                href={LINKS.issues}
                target="_blank"
                rel="noreferrer"
                className="editorial-link hover:text-[var(--ink)]"
              >
                Issues
              </a>
            </div>
            <p className="mt-2 text-xs text-[var(--muted)]">
              Signed with KramaIsland’s local certificate. Always verify releases from
              Seavik2142/KramaIsland.
            </p>
          </div>

          {/* Interactive Controls Row (THEME [D] / SOUND / NOTCH STATE) */}
          <div className="rule-b grid grid-cols-1 sm:grid-cols-3">
            <div className="border-b border-[var(--rule)] p-5 sm:border-r sm:border-b-0 sm:p-6">
              <div className="text-[11px] tracking-wider text-[var(--muted)] uppercase">
                THEME (PRESS D)
              </div>
              <button
                type="button"
                onClick={(e) => toggleTheme(e)}
                className="mt-2.5 inline-flex h-8 items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-2.5 text-xs text-[var(--ink)] transition hover:bg-[var(--fill)]"
              >
                <DarkSideIcon className="h-3.5 w-3.5" />
                {darkMode ? 'Dark' : 'Light'}
              </button>
            </div>

            <div className="border-b border-[var(--rule)] p-5 sm:border-r sm:border-b-0 sm:p-6">
              <div className="text-[11px] tracking-wider text-[var(--muted)] uppercase">SOUND</div>
              <button
                type="button"
                onClick={toggleSound}
                className="mt-2.5 inline-flex h-8 items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-2.5 text-xs text-[var(--ink)] transition hover:bg-[var(--fill)]"
              >
                <AnimatedVolumeIcon muted={!soundEnabled} className="h-3.5 w-3.5" />
                {soundEnabled ? 'On' : 'Off'}
              </button>
            </div>

            <div className="p-5 sm:p-6">
              <div className="text-[11px] tracking-wider text-[var(--muted)] uppercase">
                NOTCH PREVIEW
              </div>
              <button
                type="button"
                onClick={cycleHeroState}
                className="mt-2.5 inline-flex h-8 items-center gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-2.5 text-xs text-[var(--ink)] transition hover:bg-[var(--fill)]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#006ee8]" />
                {SHOWCASE_STATES.find((s) => s.id === heroStateId)?.label} (next)
              </button>
            </div>
          </div>

          {/* Legal Bar */}
          <div className="rule-b flex items-center justify-between px-5 py-4 text-xs text-[var(--muted)] sm:px-8">
            <span>© 2026 KramaIsland · MIT License</span>
            <div className="flex items-center gap-3">
              <a
                href={LINKS.repo}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="hover:text-[var(--ink)]"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a href={release.dmgUrl} aria-label="Download DMG" className="hover:text-[var(--ink)]">
                <Download className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Interactive Cursor-Spotlight + Hatch-Reveal Giant Pixel Wordmark */}
          <AnimatedWordmark soundEnabled={soundEnabled} />
        </div>
      </footer>

      {/* chanhdai.com Scroll-Direction Aware Floating Scroll-to-Top Button */}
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

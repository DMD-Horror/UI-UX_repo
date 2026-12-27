export const LINKS = {
  repo: 'https://github.com/Seavik168/KramaIsland',
  dmg: 'https://github.com/Seavik168/KramaIsland/releases/latest/download/KramaIsland.dmg',
  releases: 'https://github.com/Seavik168/KramaIsland/releases',
  issues: 'https://github.com/Seavik168/KramaIsland/issues',
  license: 'https://github.com/Seavik168/KramaIsland/blob/main/LICENSE',
  changelog: 'https://github.com/Seavik168/KramaIsland/releases',
  author: 'https://github.com/Seavik168',
} as const

export const APP_META = {
  version: '1.6.34',
  releaseDate: '2026-12-27',
  dmgSize: '10.6 MB',
  minMacOs: 'macOS 13.0+',
  arch: 'Apple Silicon',
  swift: 'Swift 6.2+',
  license: 'MIT License',
  authorName: 'Mao Seavik',
  authorHandle: '@Seavik168',
} as const

export const MARQUEE_ROW_ONE = [
  'Apple Music',
  'Spotify',
  'YouTube',
  'YouTube Music',
  'VLC',
  'IINA',
  'Apple TV',
  'Podcasts',
  'QuickTime',
  'SoundCloud',
  'Twitch',
  'Netflix',
] as const

export const MARQUEE_ROW_TWO = [
  'Smart Tiling',
  'AirDrop',
  'Multi-Display',
  'Display Brightness',
  'CoreAudio',
  'IOBluetooth',
  'Apple Vision',
  'Safari',
  'Google Chrome',
  'Arc Browser',
  'AirPods Pro',
  'Zoom · Meet',
] as const

export interface ShowcaseState {
  id: 'home' | 'motion' | 'widgets' | 'shade' | 'tiling' | 'calendar' | 'hover' | 'launcher' | 'banner'
  label: string
  badge: string
  image: string
  headline: string
  caption: string
  shortcut?: string
  interactive?: boolean
}

export const SHOWCASE_STATES: ShowcaseState[] = [
  {
    id: 'home',
    label: 'Home Strip',
    badge: 'New in v1.6.34 · Home',
    image: '/assets/home-strip.png',
    headline: 'Hover for a glance. Click to stay.',
    caption:
      'Preview your widgets from the notch, then open Home without shifting the layout. The dock follows the island as you switch workspaces.',
  },
  {
    id: 'motion',
    label: 'Watch demo',
    badge: 'macOS app preview · 7 seconds',
    image: '/assets/home-strip.png',
    headline: 'From Home to Music and back',
    caption:
      'The island expands on hover, switches to Music and Shelf, then returns to Home. After it closes, a notification appears and fades away.',
    interactive: true,
  },
  {
    id: 'widgets',
    label: 'Widgets',
    badge: '… ▸ Edit Widgets · Drag to Reorder',
    image: '/assets/widget-editor.png',
    headline: 'Drag-and-Drop Home Widget Editor (13 Widgets)',
    caption:
      'Add, remove, or reorder up to 13 native widgets — Now Playing, Focus Timer, System Monitor, Quick Notes, Calendar, Tasks, Weather, File Shelf, Sound, Shortcuts, Clipboard, Messages, and Camera Mirror — synced across all displays.',
  },
  {
    id: 'shade',
    label: 'Controls',
    badge: 'Interactive Demo · Liquid Glass · ⌘1–⌘3',
    image: '/assets/controls-1.6.10.png',
    headline: 'Smoked Liquid Glass Control Center, Shelf & Inbox',
    caption:
      'Apple-native smoked obsidian glass with specular rims across Controls, Shelf, and Inbox tabs, Display & Keyboard brightness, CoreAudio device switcher & mic mute, Bluetooth devices, Battery Health, Security Shield, Quick Files & Clipboard.',
    interactive: true,
  },
  {
    id: 'tiling',
    label: 'Tiling',
    badge: 'Interactive Demo · Drag Window to Notch',
    image: '/assets/shade.png',
    headline: 'Drag Any App Window onto the Dynamic Island to Tile',
    caption:
      'Grab any window by its title bar and drag up to the notch to pick from 7 monochrome layouts — Fill, Left/Right Half, Centered, 3 Columns, 2×2 Grid, and Focus + 2 — with persistent multi-window slot sessions, Esc cancel & Undo.',
    interactive: true,
  },
  {
    id: 'calendar',
    label: 'Calendar',
    badge: 'macOS Native · EventKit Agenda',
    image: '/assets/calendar-1.6.10.png',
    headline: 'Week, Month & Daily Agenda Right Under the Notch',
    caption:
      'Browse your schedule by day or switch to the full month alongside one-click Zoom, Google Meet, and Teams Join buttons — plus local Markdown Quick Notes (⌃⌥N) and local weather.',
  },
  {
    id: 'hover',
    label: 'Hover',
    badge: 'Interactive Demo · 120 fps Dark Glass',
    image: '/assets/hover.png',
    headline: 'Clean Monochrome Hover Surface & Instant Audio Mute',
    caption:
      'Compact frosted dark glass hover readout with time, date, battery, Search, Inbox, Control Center, and one-click speaker mute — or drag any file near the notch to reveal AirDrop | File Shelf | Scan File.',
    interactive: true,
  },
  {
    id: 'launcher',
    label: 'Launcher',
    badge: '⌥ Space · Command Bar',
    image: '/assets/launcher.png',
    headline: 'Raycast-Style Command Bar Inside the Notch',
    caption:
      'Fuzzy app search ranked by frequency, Spotlight files, safe calculator, unit conversions (5 km to mi, 100 f in c), clipboard lookup, Security Guard scans, and instant system actions.',
    shortcut: '⌥ Space',
  },
  {
    id: 'banner',
    label: 'Alerts',
    badge: '332 pt Capsule · Banner Takeover',
    image: '/assets/banner.png',
    headline: 'Compact Real Notifications, Persistent Clear & 2FA Copy',
    caption:
      'Dual-engine Notification Center sync auto-dismisses macOS’s original top-right banners, detects 2FA/OTP codes for one-click copy, persists cleared alerts cleanly, and extracts meeting Join links.',
  },
]

export type CodeTabId = 'dmg' | 'source' | 'build-dmg' | 'shortcuts' | 'preview' | 'arch'

export function buildCodeTabs(version: string, dmgUrl: string): {
  id: CodeTabId
  label: string
  commandHint: string
  code: string
}[] {
  return [
    {
      id: 'dmg',
      label: 'Install DMG',
      commandHint: `Download v${version} DMG for Apple Silicon`,
      code: `# 1. Download KramaIsland v${version} and drag KramaIsland.app to /Applications
curl -fL "${dmgUrl}" \\
  -o ~/Downloads/KramaIsland.dmg
open ~/Downloads/KramaIsland.dmg

# 2. After copying the app to Applications, open it.
# The app uses a local signing certificate and is not Apple notarized.
open /Applications/KramaIsland.app`,
    },
    {
      id: 'source',
      label: 'Build from Source',
      commandHint: 'Requires macOS 13+ and Xcode 26+ / Swift 6.2+ (Apple Silicon)',
      code: `git clone https://github.com/Seavik168/KramaIsland.git
cd KramaIsland
swift run`,
    },
    {
      id: 'build-dmg',
      label: 'Signed .app & Release',
      commandHint: 'Build signed app bundle, DMG, or publish a GitHub Release with 1 command',
      code: `# One-time setup: creates stable "KramaIsland Developer" local cert
scripts/signing-identity.sh

# Build dist/KramaIsland.app and dist/KramaIsland.dmg (or pass --app-only for a local bundle)
scripts/make-dmg.sh ${version}

# Publish a new GitHub Release (alerts all existing users automatically)
scripts/release.sh ${version}`,
    },
    {
      id: 'shortcuts',
      label: 'Shortcuts Activity',
      commandHint: 'Push any custom Live Activity from Apple Shortcuts or shell',
      code: `# Write a JSON payload to trigger a custom Live Activity in your notch
echo '{
  "title": "Build Complete",
  "subtitle": "main · 12s",
  "symbol": "hammer.fill",
  "progress": 1,
  "seconds": 5
}' > ~/Library/Application\\ Support/KramaIsland/activity.json`,
    },
    {
      id: 'preview',
      label: 'Dev Preview Flags',
      commandHint: 'Launch straight into any island state or Settings tab',
      code: `# Preview a specific island state with seeded clean demo data
KRAMAISLAND_DEMO=1 KRAMAISLAND_PREVIEW=shade swift run

# Available KRAMAISLAND_PREVIEW states:
#   hello | volume | shade | expanded | launcher | banner | activity | settings

# Open a specific Settings tab directly:
KRAMAISLAND_PREVIEW=settings KRAMAISLAND_SETTINGS_TAB=updates swift run

# Force Quiet Mode or inspect media stream discovery logs:
KRAMAISLAND_QUIET=1 swift run
KRAMAISLAND_MEDIA_LOG=1 swift run`,
    },
    {
      id: 'arch',
      label: 'Architecture',
      commandHint: 'Pure Swift, SwiftUI, AppKit, CoreAudio & Objective-C MediaRemoteAdapter',
      code: `Sources/
├── KramaIsland/
│   ├── AppDelegate.swift          # App lifecycle, diffed settings sync, AirDrop warmup
│   ├── NotchPanel.swift           # Multi-display click-through NSPanel manager (120 fps)
│   ├── NotchGeometry.swift        # Physical notch, multi-touch below-bar & display metrics
│   ├── TimerActivityAttributes.swift # Shared Timer/Download Live Activity & LiveActivityIntent bus
│   ├── TimerLiveActivity.swift    # ActivityKit lifecycle sync for macOS 27.3+ timers
│   ├── DownloadLiveActivity.swift # ActivityKit lifecycle sync for ~/Downloads progress
│   ├── KramaAppIntents.swift      # 9 @AppIntent(.tool) actions & AppShortcutsProvider (27.3+)
│   ├── Shelf.swift                # Zero-lag AirDropManager, dual drop zones & File Shelf
│   ├── IslandLayout.swift         # Layout state machine (11 island states incl. Smart Tiling)
│   ├── SmartWindowTilingEngine.swift # Window drag detection, multi-display frames & sessions
│   ├── SmartWindowTilingView.swift   # Monochrome 7-layout drag picker & multi-window slots
│   ├── SystemControlCenter.swift  # Native Brightness, Keyboard Light, Bluetooth, Net/VPN, Files
│   ├── WorkspaceNavigation.swift  # Dock order, workspace shortcuts and transitions
│   ├── AgentTelemetry.swift       # Local AI model, token usage & quota reset scanner (Codex/Claude/Gemini)
│   ├── AgentWorkspace.swift       # Live Agents workspace, auto-hook merger & quota bars
│   ├── AgentActivity.swift        # 7-day Tokens/Tools chart & Input/Output/Cached/Reasoning strip
│   ├── AgentsSettingsView.swift   # Settings ▸ Agents hub with live models, tokens & reset timers
│   ├── WeatherCard.swift          # Shared forecast card across Home, Preview & Controls
│   ├── MusicWorkspace.swift       # Playback, output and subtitles
│   ├── SecurityShieldEngine.swift # Very High Security Guard: malware, BTM, CDP 9222 & RAT defense
│   ├── SecurityShieldView.swift   # Dynamic Island threat alerts with Stop Process & Move to Trash
│   ├── SecuritySettingsView.swift # Security Level selector, drag-to-scan & 10-point Mac posture
│   ├── HelloGreetingView.swift    # 120 Hz Canvas cursive "hello" calligraphy & shimmer
│   ├── MouseSoundController.swift # 48 kHz polyphonic studio left/right click DSP engine
│   ├── MouseSoundSettingsView.swift # Interactive Mouse Sound Studio & mixer in Settings
│   ├── BatteryAlertSound.swift    # 48 kHz harmonic chimes for Full, Low & Charger alerts
│   ├── NotchView.swift            # Concave liquid glass surface, detached dock & ears
│   ├── HomeLayout.swift           # Adaptive Strip (920 pt) & Compact (532 pt) Home canvas
│   ├── HomeWidgets.swift          # Modular Now Playing, Focus Ruler Timer & Home cards
│   ├── WidgetEditor.swift         # Drag-and-drop & arrow Home widget arrangement editor
│   ├── SystemWidget.swift         # Live in-memory Mach CPU & memory sparkline monitor
│   ├── HomeNotes.swift            # Inline Markdown Quick Notes editor & formatting toolbar
│   ├── NotePrompter.swift         # Camera-line Teleprompter (0.5×–2× scroll, zero mic/cam)
│   ├── IslandTasks.swift          # Atomic tasks.json checklist widget & full Tasks tab
│   ├── ShadeView.swift            # Horizontal monochrome Control Center, Shelf & Inbox
│   ├── VolumeController.swift     # CoreAudio Output/Input switcher, Mic Mute & HUD
│   ├── WindowManager.swift        # Accessibility snap & R×C project grid tiling
│   ├── Monitors.swift             # Off-main-thread fullscreen video hide, downloads & clipboard
│   ├── NotificationWatcher.swift  # On-device WAL + Live AX banner takeover
│   ├── Updater.swift              # ETag GitHub Releases checker & signature-verified swap
│   └── UpdatesSettings.swift      # Native floating Update Alert window & live progress
├── KramaTimerWidget/              # Sandboxed WidgetKit bundle: interactive Timer & Downloads (27.3+)
├── MediaRemoteAdapter/            # Lightweight Objective-C dylib
└── ../Resources/KramaIsland.skillsbundle/ # Compiled Siri AI App Skills (Skills.skillsc)`,
    },
  ]
}

export const KEYBOARD_SHORTCUTS: { keys: string[]; action: string; category: string }[] = [
  { keys: ['⌥', 'Space'], action: 'Open / close KramaIsland Launcher (configurable)', category: 'Launcher' },
  { keys: ['⌘', '0 / 1 / 2'], action: 'Open Home, Controls or Shelf', category: 'Workspaces' },
  { keys: ['⌘', '3 / 4 / 5'], action: 'Open Notes, Inbox or Calendar', category: 'Workspaces' },
  { keys: ['⌘', '6 / 7 / 8 / 9'], action: 'Open Tasks, Music, Agents or Terminal', category: 'Workspaces' },
  { keys: ['Drag', '→ Notch'], action: 'Activate Smart Window Tiling (7 layouts + multi-window slots)', category: 'Tiling' },
  { keys: ['Esc'], action: 'Cancel Smart Window Tiling drag & restore original frame', category: 'Tiling' },
  { keys: ['Vol ↑ / ↓'], action: 'CoreAudio Volume HUD (⌥⇧ for fine 1/64-step precision)', category: 'Volume' },
  { keys: ['⌃', '⌥', '← / →'], action: 'Snap active window to Left / Right half (↩ Fill · C Center · ⌫ Restore)', category: 'Windows' },
  { keys: ['⌃', '⌥', '2 / 3 / 4'], action: 'Tile 2 apps (50/50), 3 columns, or 4 apps (2×2 grid)', category: 'Tiling' },
  { keys: ['⌃', '⌥', 'G'], action: 'Tile open project windows into custom Rows × Columns grid', category: 'Tiling' },
]

export const PERMISSIONS_MATRIX: {
  name: string
  requiredFor: string
  privacyNote: string
}[] = [
  {
    name: 'System & App Protection Override',
    requiredFor: 'Window tiling, live notification banners, global shortcuts, volume & browser media keys (Accessibility on earlier macOS)',
    privacyNote: 'On macOS 27.3, per-app selection enables targeted tiling; macOS volume OSD stays available if key capture is off',
  },
  {
    name: 'Full Disk Access',
    requiredFor: 'Optional Notification Center history & OTP detection',
    privacyNote: 'Reads usernoted strictly read-only (choose folder via Settings ▸ Privacy ▸ Folder on 27.3); live banners work independently',
  },
  {
    name: 'Calendar',
    requiredFor: 'Next upcoming meeting readout & one-click Zoom/Meet/Teams Join',
    privacyNote: 'Requested only when the Calendar module is enabled',
  },
  {
    name: 'Camera',
    requiredFor: 'On-demand Camera Mirror check inside the Dynamic Island',
    privacyNote: 'Starts only when you click Camera Mirror; zero photos or video saved',
  },
  {
    name: 'Microphone & Speech',
    requiredFor: 'Quick Note dictation and Voice-Following Teleprompter tracking',
    privacyNote: '100% on-device macOS Speech recognition; requested only when started',
  },
  {
    name: 'Bluetooth',
    requiredFor: 'AirPods & Bluetooth device connect HUD with L/R/Case battery',
    privacyNote: 'Deferred after launch; read locally via IOBluetooth',
  },
  {
    name: 'Automation',
    requiredFor: 'Per-tab browser media control, Music/Spotify/VLC & Dark Mode toggle',
    privacyNote: 'Requested per app by macOS on first interaction',
  },
]

export const CHANGELOG_ENTRIES: {
  version: string
  date: string
  tag: string
  highlights: string[]
}[] = [
  {
    version: APP_META.version,
    date: APP_META.releaseDate,
    tag: 'Latest',
    highlights: [
      'Active AI Models, Token Usage & Quota Reset Countdowns — Automatically detects active models for Codex, Claude Code, and Gemini CLI, tracks session/today/7-day token counts with Input, Output, Cached & Reasoning breakdowns and context window fill %, and shows live quota bars and reset countdowns 100% locally without reading credentials or prompts.',
      'Native Dynamic Island Spring Physics & Morphing — Unified directional interruptible springs, tangent-continuous cubic Bézier corners and shoulders, a smoothly tethered detached dock, and flicker-free Liquid Glass & Normal morphing at 120 fps.',
      'Upgraded Local Weather Card & Optional Auto-Updates — Shared WeatherCard across Home, Hover Preview, and Controls with upcoming hourly forecasts, freshness badges, 6-hour forecast reuse, and an opt-in 30-minute auto-update toggle in Settings.',
      'Responsive Narrow Layouts & Verified Build — Zero-truncation layouts from 360 pt narrow islands to full strips and Settings ▸ Agents, backed by 83 passing automated tests.',
    ],
  },
  {
    version: '1.6.33',
    date: '2026-12-27',
    tag: 'Motion & Displays',
    highlights: [
      'Smoother opening and closing — Hover to preview Home, then click to keep it open. Widgets stay in place and the dock follows the lower edge of the island.',
      'Faster switching — Switch between Home, Music and Shelf without waiting for the last transition to finish. Closing the island immediately returns clicks to the window below.',
      'Drag and drop across displays — Drag files between displays and the drop targets follow you, even when you cross screens quickly.',
      'Reduce Motion — The island respects your macOS preference when opening, switching workspaces and showing alerts.',
    ],
  },
  {
    version: '1.6.32',
    date: '2026-12-27',
    tag: 'Notifications & Inbox',
    highlights: [
      'Redesigned Drop-Down Notification Banner — Balanced 376 pt width matching your active Liquid Glass or Normal theme seamlessly, featuring a crisp 36×36 pt app icon with contextual micro-badges (iPhone, OTP, Meeting, Lock), refined two-tier typography (13 pt headline, 11.5 pt body, quiet Source · time metadata), high-contrast Copy OTP and Join Meeting pills, hover Mute / Copy / Open / Dismiss controls, and a subtle monochrome countdown hairline.',
      'Executive Single-Column Inbox Workspace — Removed the redundant double header and always-on message box in favor of one unified Inbox header (unread badge, on-demand Quick Compose toggle, Refresh, Settings, and Clear All), a recessed segmented category filter rail, and breathable single-column app cards with crisp 18×18 pt icons, hover copy/dismiss buttons, and inline iPhone badges.',
      'Serene Empty State & Visual Polish — Replaced the cramped empty status bar with a centered All Caught Up / Enable Notification Sync state featuring one clear next action (Enable in Settings or Restore Recent), verified across both Liquid Glass and Normal themes with 67 / 67 passing tests.',
    ],
  },
  {
    version: '1.6.31',
    date: '2026-12-27',
    tag: 'Themes & Subtitles',
    highlights: [
      'Liquid Glass & Normal Theme Switcher — Switch live between native refractive Liquid Glass (unmasked macOS 26+ NSGlassEffectView(.clear) with a seamless jet-black notch top dissolving into clear curved glass refraction and outer-only drop shadows) and Normal (true-black matte hardware bezel with clean flat graphite cards). Visual side-by-side preview cards in Settings ▸ General ▸ Appearance & Theme, plus quick switchers in the Island ••• menu, right-click menu, Menu Bar, and ⌥ Space Launcher.',
      'One-Click Synced Lyrics & Live Video Subtitles (L) — Click the new L badge beside any song or video title in Music, Home, Hover, or Controls to smoothly widen the Dynamic Island into a balanced two-column split player + live subtitle stage with dimmed previous/next lines, bold active line, click-to-seek timestamps, and full-sheet expand (⤢).',
      'Automatic LRCLIB Lyrics & On-Device System-Audio Captions — Cleans music and YouTube titles to fetch time-synced LRCLIB lyrics with in-memory caching, and seamlessly activates real-time on-device CoreAudio + SFSpeechRecognizer subtitles for videos (YouTube, VLC, Netflix, QuickTime, podcasts, even over AirPods) with 50s rollover, language picker, and local .lrc import.',
      'Verified Quality & Stable Signing — 67 / 67 automated unit and visual render-review tests passing with zero compiler warnings, signed with the stable KramaIsland Developer identity so macOS permission grants survive updates.',
    ],
  },
  {
    version: '1.6.30',
    date: '2026-12-26',
    tag: 'Settings & Inbox',
    highlights: [
      'Categorized, Searchable Settings & Dedicated Notifications Hub — Reorganized KramaIsland Settings into Island · Protection · Audio & System with instant keyword search, a dedicated Notifications pane (live engine status, native banner takeover, 7-day history sync, iPhone Mirroring alerts toggle, Smart OTP copy, Inbox Clear/Restore, and proactive per-app muting), and a dedicated Agents pane for Codex, Claude Code, and Gemini CLI.',
      'Always-Visible Inbox Bell on the Floating Dock — Pinned Inbox (🔔) with its live unread count badge directly to the primary floating dock alongside Home, Music, Calendar, Shelf, and Agents, increased default Inbox height so notification cards never clip, and added a one-click Restore button when earlier alerts were cleared.',
      'Complete Workspace & Privacy Controls — Split General into focused sections, unified Drag-to-notch Smart Tiling inside Window Tiling & Grid, added Focus/Break default durations, Open Pocket, and Embedded Terminal (⌘9) controls in Modules, plus real Microphone, Speech Recognition, and System Audio Recording controls in Privacy.',
      'Streamlined App (Face Scan Removed) — Removed the Face Scan & Privacy Shield subsystem cleanly across the app, Settings, Menu Bar, and App Intents, routing ⌃⌥L and Lock Screen actions directly to native macOS Lock Screen with zero compiler warnings and 63 / 63 passing tests.',
    ],
  },
  {
    version: '1.6.29',
    date: '2026-12-26',
    tag: 'Agents & Terminal',
    highlights: [
      'Automatic Local Agent Discovery & Smoked Liquid Glass Agents Workspace — Automatically discovers and connects installed Codex (~/.codex/hooks.json), Claude Code (~/.claude/settings.json), and Gemini CLI (~/.gemini/settings.json) while preserving all user settings and third-party hooks with one-time .kramaisland.bak backups, path self-healing, live process badges, sanitized tool & project chips, frosted Live · Activity · Connect tabs, 7-day usage charts, and Touch ID–gated permission review.',
      'Embedded Local Terminal (⌘9) & Expanded 13-Widget Home Strip — Launch a persistent interactive zsh terminal powered by SwiftTerm inside the Dynamic Island, add Shortcuts, Clipboard, Messages, and Camera Mirror widgets, enable global ⌃⌘0–9 workspace shortcuts, and pick Icons, Names, or Hidden dock styles.',
      'Shelf Pocket, Local File Converter & Pinned Shortcuts — Drop files onto Pocket for safe copies in ~/Downloads/KramaIsland Pocket, convert images (PNG/JPEG/HEIC/PDF), audio (M4A), movies (MP4), ZIPs, and RTF/PDF text locally, or right-click any Shelf item for Quick Look or to run a pinned Shortcut.',
      'Real-Time Music Spectrum, Audio Mixer, Lyrics & Voice Teleprompter — Added optional macOS 14.2+ Core Audio tap spectrum visualization, audio output & Music/Spotify/VLC mixer, Apple Music Up Next queue, local .lrc timed lyrics with click-to-seek, on-device note dictation, voice-following teleprompter, and 92 / 92 automated tests passing.',
    ],
  },
  {
    version: '1.6.28',
    date: '2026-12-26',
    tag: '5-Tab Dock',
    highlights: [
      '5-Tab Liquid Glass Workspace Dock & Adaptive Panels — Streamlined floating glass dock for Home · Music · Calendar · Shelf · Agents (1024 pt Home strip with per-workspace adaptive widths, 36 pt corners, and WorkspaceReveal transitions), with Controls, Notes, Tasks, Inbox, and Widget Editor under … or right-click, plus full-dock and click-only hover toggles in Settings.',
      'Dedicated Music Workspace, Closed-Player Hover & Trackpad Swipes — Hover the closed notch artwork to scroll track titles and open Music, hover the level meter for instant Play/Pause, or swipe sideways with two fingers to switch tabs, skip tracks, or dismiss banners.',
      'Agents Activity Workspace (Codex & Claude Code) — Monitor live local coding-agent turn status and tool counts inside a Face Scan / Touch ID–protected Agents tab using copyable hook JSON (--agent-status over local distributed notifications) with optional turn-finished Live Activity banners.',
      'Stopwatch, Pinned File Shelf & Side-by-Side Calendar — Added an in-widget Stopwatch with laps, persistent pinned File Shelf references with missing-file relink, a side-by-side month/agenda Calendar view with inline truncated room/location labels, and 75 automated tests (WorkspaceTests + expanded RenderReviewTests).',
    ],
  },
  {
    version: '1.6.27',
    date: '2026-12-26',
    tag: 'Liquid Glass',
    highlights: [
      'Smoked Obsidian Liquid Glass UI — Upgraded every Dynamic Island surface — Home strip, Control Center, detached floating navigation dock, Calendar, Notes, Tasks, Shelf, Launcher, Smart Tiling, Notification banners, Volume HUD, and Privacy Shield — with unified behind-window frosted obsidian glass, recessed dark input wells, and top-lit specular hairline rims that respect Reduce Transparency.',
      'Redesigned Security Guard & Face Scan Presentation — Rebuilt the Dynamic Island Security Alert card with a frosted semantic icon well, clean status pills, indicator chips, and unified specular glass actions, alongside a clearer guided Face Scan setup flow and Privacy Shield card.',
      'Configurable Face Scan Privacy Re-lock — Fixed repeated Face Scan prompts on every Shade open with a configurable Settings ▸ Face Scan ▸ Re-lock private items timeout (15 min default, 5 min, Every close, or Until Mac locks), plus seamless direct Touch ID / Mac password return to open Shade tabs.',
      'Verified Visual & Automated Test Suite — Expanded offscreen rendering checks and unit coverage to 69 automated tests (FaceScanPresentationTests, FacePrivacyAccessTests, and RenderReviewTests including Security Alert snapshots).',
    ],
  },
  {
    version: '1.6.26',
    date: '2026-12-26',
    tag: 'Home Strip',
    highlights: [
      'Customizable Home Strip & Widget Editor — Hover to preview Home or click to keep it open with a detached floating dock (Home · Controls · Calendar · Shelf · Notes · Tasks · Inbox · …). Open … ▸ Edit Widgets (or right-click) to drag-reorder, add, or remove widgets across 9 native modules in 920 pt Strip or 532 pt Compact layouts.',
      'Focus & Break Ruler Timer + Live System Monitor — Upgraded Focus Timer remembers separate Focus and Break durations (1–60 min) with a draggable tick ruler, stopwatch menu, and chime toggle, paired with a live in-memory Mach CPU & memory sparkline System Monitor.',
      'Inline Quick Notes, Tasks & Camera-Line Teleprompter — Type Markdown notes directly on Home with 3-note switching and formatting buttons, manage persistent atomic tasks.json checklists, or tap Prompt on any Quick Note to scroll a script right beneath your MacBook camera at 0.5×–2× speed with zero mic or camera access.',
      'Layout Polish & 62 Automated Tests — Hardened detached-dock click-through geometry, pre-render Home hover sizing, Face Scan private-note lock routing, midnight hourly weather indexing, and opening-view preferences (Home, Controls, or Calendar), backed by HomeTests and RenderReviewTests (62 automated tests).',
    ],
  },
  {
    version: '1.6.25',
    date: '2026-12-26',
    tag: 'macOS 27.3+',
    highlights: [
      'Interactive Timer & Downloads Live Activities (macOS 27.3+ / 27.3.1) — Upgraded the WidgetKit extension into KramaLiveActivitiesBundle with interactive Pause/Resume and Stop controls (LiveActivityIntent) right inside the system Dynamic Island and menu bar, plus a native ~/Downloads progress Live Activity with its own Settings toggle.',
      'Native App Intents & Siri AI App Skills (Skills.skillsc) — Added 9 @AppIntent(.tool) actions and KramaShortcutsProvider paired with 3 compiled Siri AI SKILL.md workflows (focus-session, privacy-and-security, workspace-control) built via Xcode 27.3’s appintentsmetadataprocessor and appintentsskillsprocessor.',
      'iPhone Mirroring & iOS 27.3+ Continuity Alerts — Detects mirrored iPhone notifications across usernoted and Live AX capture, adds an iPhone source tag and corner badge in Dynamic Island banners and Inbox rows, and launches iPhone Mirroring in one click.',
      'Verified on macOS 27.3.1 & Expanded Tests — Validated end-to-end on macOS 27.3.1 (Build 26C91) with 7 new unit tests across DownloadActivityTests, ContinuityNotificationTests, and KramaIntentsAndSkillsTests (48 / 48 automated tests passing).',
    ],
  },
  {
    version: '1.6.24',
    date: '2026-12-16',
    tag: 'macOS 27.3',
    highlights: [
      'Native Timer Live Activity (macOS 27.3+) — Start a timer from the Shade or Command Launcher to mirror the live countdown in the system Dynamic Island on supported Macs or the menu bar via the bundled KramaTimerWidget.appex extension, with pause/resume/stop sync, Quiet Mode auto-hide, and an opt-out toggle in Settings ▸ Modules ▸ Shade Widgets.',
      'Adaptive Island Positioning — Snapshots display metrics reliably across wake and Space transitions; under Settings ▸ Visibility, Automatic places the island below the menu bar on built-in multi-touch displays and at the top edge elsewhere, with manual Below menu bar and Top edge overrides that keep the menu bar clickable during drags.',
      'macOS 27.3 Scoped & Per-App Permissions — Supports targeted per-app window tiling via System & App Protection Override, independent live banner and Notification Center folder checks (Settings ▸ Privacy ▸ Folder), and graceful fallback to the standard macOS volume popup when global key interception is not granted.',
      'Packaging & Compatibility Coverage — Added --app-only local signed bundle builds and conditional KramaTimerWidget.appex compilation/signing in scripts/make-dmg.sh, plus MacCompatibilityTests and TimerActivityTests (41 / 41 automated tests passing).',
    ],
  },
  {
    version: '1.6.23',
    date: '2026-12-14',
    tag: 'Privacy Shield',
    highlights: [
      'Refined Sleep & Lid-Close Privacy Shield — Redesigned the full-screen Privacy Shield with native .fullScreenUI frosted obsidian depth, a live top status pill, crisp 84 pt lock-screen clock typography, and a unified 344 pt frosted verification card with tactile hover/press controls.',
      'Zero-Flicker Wake Reuse & Return Key Support — Reuses existing shield windows across sleep and lid-open wake events without flashing, prioritizes the built-in MacBook display for controls, supports pressing Return directly on the borderless shield, and shows a calm minimal emblem on secondary monitors.',
      'Sharper Dynamic Island Face Scan Capsule — Refined the notch Face Scan capsule to 22 pt corners and 268 pt width with a framed 28 × 28 glyph badge, semantic phase tinting, full-width 2 pt scanning progress hairline, and a circular lock badge.',
    ],
  },
  {
    version: '1.6.22',
    date: '2026-12-13',
    tag: 'Guided Setup',
    highlights: [
      'Guided Face Scan Setup — Replaced free-form enrollment with a continuous 8-sample guided sequence (look ahead, turn slightly to either side, look back) pairing geometry and Vision feature prints from the same frame, verified by macOS before starting and before saving to Keychain.',
      'Optional Mouth Gesture Liveness — Added an opt-in Require a mouth gesture movement check during scans (pixel-normalized lip openness across continuous frames) while keeping Touch ID and your Mac password as alternatives.',
      'Surface-Scoped Privacy Access — Scoped camera and macOS approvals strictly to the requesting Privacy Shield or Control Center Shade visit, ending Shade access on close and blocking stale callbacks from affecting newer lock or Settings requests.',
      'Expanded Security Test Suite — Added dedicated unit tests for FaceCapturePolicy, FaceGestureChallenge, FacePrivacyAccess, FaceSettingsAuthorization, and FaceProfileArchive (30 passing tests).',
    ],
  },
  {
    version: '1.6.21',
    date: '2026-12-11',
    tag: 'Keychain',
    highlights: [
      'Keychain-Backed Enrollment — Face Scan now requires a successful macOS Keychain write before enrollment completes.',
      'Verified Unlocks Only — Live face detection cannot unlock a device when no owner profile is enrolled.',
      'Safer Profile Reset — Stale enrollment and scan work is canceled during reset, with explicit legacy-profile cleanup.',
      'Isolated Keychain Coverage — Save, replace, delete, concurrent insert and denied-access behavior are covered by focused tests.',
    ],
  },
  {
    version: '1.6.12',
    date: '2026-12-10',
    tag: 'Christmas Theme',
    highlights: [
      'Christmas Theme — Enable a snowy evergreen island with gold trim, snowfall, holiday letterpress details and a warm seasonal accent.',
      'Flying Santa Sleigh — A custom animated Santa and reindeer scene travels beside the notch on supported expanded island surfaces.',
      'Seasonal Controls — The Christmas theme is configurable from Appearance & Feel and respects Reduce Motion preferences.',
      'Architecture Guide — The in-repo architecture documentation maps package targets, runtime flow and feature source ownership.',
    ],
  },
  {
    version: '1.6.11',
    date: '2026-12-10',
    tag: 'Battery & Face Scan',
    highlights: [
      'Refined Battery Status — Live battery alerts now use an animated gauge with clear Charging, Hold, Full, Low Power and On Battery states.',
      'Cleaner Live Activities — Battery alerts stay compact and readable, including on external or notchless displays.',
      'Refined Face Scan — The viewfinder uses a smoother scan band and more detailed, stable face detection artwork.',
      'More Accurate Controls — Stale battery charge flags no longer override a disconnected Mac, and low-power details stay consistent.',
    ],
  },
  {
    version: '1.6.10',
    date: '2026-12-09',
    tag: 'Calendar & Weather',
    highlights: [
      'Compact Controls — The expanded island opens at 532 points wide. Four primary toggles stay visible, with Mirror and Focus under More Controls.',
      'Calendar and Quick Notes — Browse a week or month alongside your macOS Calendar agenda. Create local notes and preview Markdown inside the island.',
      'Face Scan — A single viewfinder sweeps during scanning and draws a checkmark after verification. Reduce Motion shows a still icon for each state.',
      'Local weather — Expand Widgets to see weather for your location after granting permission.',
    ],
  },
  {
    version: '1.6.6',
    date: '2026-12-09',
    tag: 'Notifications',
    highlights: [
      'Persistent Notification Clear & Dismiss — Saved dismissed notification IDs and a Clear timestamp cutoff in UserDefaults so cleared alerts stay permanently gone across both Refresh and app restarts while keeping macOS usernoted strictly read-only.',
      'Smart Refresh (New Alerts Only) — Updated the Inbox Refresh (↻) button to check macOS Notification Center strictly for newly arrived alerts instead of restoring previously cleared notifications.',
      'Clean 7-Day Real History Window — Scoped usernoted history sync to the past 7 days so recent real macOS notifications load accurately while months-old uncollected macOS ghost rows stay hidden.',
    ],
  },
  {
    version: '1.6.5',
    date: '2026-12-09',
    tag: 'Compact Alerts',
    highlights: [
      'Compact Dynamic Island Notifications & Inbox — Slimmed drop-in notification banners from 396–456 pt down to a sleek 332 pt capsule (28 × 28 icon, 11.5 pt headline, 2-line 10 pt body, 16–18 pt buttons & OTP/link pills, 1.5 pt countdown bar) and compacted Inbox app cards & hover rows.',
      'Real macOS Notification Center Sync — Removed the 24-hour cutoff in NotificationWatcher so all active real alerts in usernoted load into Inbox, fixed macOS 26/27 thre thread-ID and bundle-name resolution, tracked lastRecID in WAL polling, added automatic Inbox tab sync + manual Sync (↻), and kept Settings Preview from polluting Inbox.',
      'Zero-Truncation Control Center Polish — Fixed clipped and wrapped labels across More Controls (Mic, Capture | Record | AirDrop | Screen, single-line Scan File & Audit capsules, Bluetooth inline spacing), Battery (Settings), Shelf (4 readable Quick Launch tiles, File Shelf, Docs scope), and narrow-column Privacy Lock.',
    ],
  },
  {
    version: '1.6.4',
    date: '2026-12-09',
    tag: 'Compact Pro',
    highlights: [
      'Compact Pro Control Center (548 × 296 pt) — Cut the default Dynamic Island Control Center footprint by ~50% (down from 720 × 450 pt) with sharper 22 pt corners, updated Mini / Compact / Balanced / Wide presets in Settings ▸ General, and automatic migration for existing default display profiles.',
      'Zero-Void Symmetrical Two-Column Layout — Balanced the left column (Quick Controls + Battery) and right column (Display & Keyboard, Speakers / Now Playing, inline Timer strip, and Calendar) so both columns align cleanly with no empty bottom gap.',
      'Sharper Apple-Native Typography & Single-Line Tiles — Slimmed Quick Control tiles to sleek 30 pt single-line monochrome pills (removing repetitive On/Off subtitles while keeping active Focus/Muted details), tightened the header (13 pt tabular clock, 19 pt segmented tabs, 22 pt circular icons), and refined sliders, Calendar badges, and Media artwork.',
    ],
  },
  {
    version: '1.6.3',
    date: '2026-12-09',
    tag: 'Hidden Scan',
    highlights: [
      'Deep Hidden Files & chflags UF_HIDDEN Scanner — Added a dedicated one-click Hidden Files Scan (in Settings ▸ Security, Menu Bar ▸ Security Guard, ⌥ Space Launcher, and automatically inside Deep Mac Checks) that sweeps hidden dotfiles, macOS UF_HIDDEN stealth executables, /Users/Shared, /tmp, ~/Library/Caches, ~/Library/Scripts, and hidden setuid-root binaries with zero TCC popups.',
      'Cracked, Self-Signed & Dylib-Injected App Detector — Audits /Applications and ~/Applications to catch re-signed apps with no Apple Developer Team ID, tampered signatures, invisible UF_HIDDEN non-Apple apps, injected crack/patch libraries (such as CoreInject.dylib), and app-patcher leftovers (CorePatch).',
      'Root Helpers & Browser Native Hosts Audit — Verifies code signatures across /Library/PrivilegedHelperTools, flags deprecated /Library/StartupItems, and inspects Chrome/Firefox NativeMessagingHosts bridges alongside all v1.6.2 Very High Security Guard protections.',
    ],
  },
  {
    version: '1.6.2',
    date: '2026-12-09',
    tag: 'Security Guard',
    highlights: [
      'On-Device Very High Security Guard — Added selectable Standard, High, and Very High protection levels with live Dynamic Island alerts, drag-to-notch Scan File, one-click Stop Process & Move to Trash, and an interactive Settings ▸ Security dashboard (100% local, zero cloud uploads).',
      'Real-Time Malware, Infostealer & Fake Apple App Hunter — Event-driven kernel watchers on ~/Downloads, ~/Library/Caches, and LaunchAgents/LaunchDaemons catch fake Apple system apps (such as unsigned Finder.app in Caches), stealth background apps, Unicode RLO / double-extension spoofing, tampered signatures, Mach-O infostealer strings, and hidden BTM login items (sfltool dumpbtm).',
      'Intrusion, Session-Hijack & 10-Point Mac Posture Audit — Detects active SSH/VNC/ARD sessions, remote-control/RAT software (AnyDesk, TeamViewer, RustDesk, etc.), open browser remote-debugging ports (:9222 cookie-theft risk), setuid-root privilege escalation in user-writable folders, SMB guest sharing, shell/crontab injections, active proxies, and optional camera & microphone activation alerts.',
    ],
  },
  {
    version: '1.6.1',
    date: '2026-12-09',
    tag: '⌃⌥L Lock',
    highlights: [
      'Instant ⌃⌥L Lock with Dynamic Island (Privacy Shield) — Added a dedicated global ⌃⌥L hotkey (via CGEventTap + fallback monitors) to lock all displays immediately with KramaIsland’s full-screen Privacy Shield and live Dynamic Island Face Scan (plus Touch ID & MacBook password fallback), bypassing Apple’s isolated native Lock Screen.',
      'One-Click Lock Everywhere — Promoted Lock with Dynamic Island (⌃⌥L) to the top of the Control Center Power menu (always visible), updated the Menu Bar shortcut, added it to the ⌥ Space Command Launcher, and documented ⌃⌥L inside Settings ▸ Face Scan.',
      'Includes All v1.6.0 Upgrades — Apple Native Monochrome Horizontal Control Center (Controls · Shelf · Inbox), drag-to-notch Dynamic Island Smart Window Tiling across 7 native layouts, refined monochrome Hover Island, and 18 native macOS system controls.',
    ],
  },
  {
    version: '1.6.0',
    date: '2026-12-09',
    tag: 'Control Center',
    highlights: [
      'Apple Native Monochrome Horizontal Control Center — Redesigned the Dynamic Island Shade into a compact, space-efficient horizontal Control Center on frosted dark glass with unified monochrome surfaces, segmented navigation (Controls · Shelf · Inbox with ⌘1–⌘3), shared Quick Controls + expandable More Controls, and an upgraded monochrome Hover Island.',
      'Dynamic Island Smart Window Tiling — Drag any application window by its title bar up to the Dynamic Island (MacBook notch or external display) to arrange 7 native layouts (Fill Screen, Left/Right Half, Centered, Three Columns, Four Grid 2×2, Focus + Two Side) with persistent multi-window slot sessions, manual & previewed Auto-Fill, Escape cancel restore, and Undo.',
      '18 Native macOS System Controls & Productivity Tools — Added Display Brightness (DisplayServices), Apple Silicon Keyboard Backlight (CoreBrightness), Bluetooth power & paired devices (IOBluetooth), CoreAudio Output/Input switching & hardware Mic Mute, Battery Health & Power menu (Lock Screen, Sleep Mac), Screenshot/Record triggers, live Network Speed & VPN monitor, Quick Launch, and Quick Files.',
    ],
  },
  {
    version: '1.5.11',
    date: '2026-12-09',
    tag: 'Privacy Shield',
    highlights: [
      'Instant Sleep & Lid-Open Privacy Shield Handoff — Keeps KramaIsland’s Privacy Shield armed across macOS’s brief display-sleep wake curtain so waking from sleep or lifting your MacBook lid immediately shows the full-screen Privacy Shield + Dynamic Island Face Scan for hands-free unlock.',
      'Zero-Flash Lid-Close Pre-Shielding — Pre-raises the Privacy Shield on single-display lid close (with the camera completely off while asleep) while leaving external monitors uninterrupted in clamshell desk mode.',
      'Clear macOS Lock Screen Guidance — Explains Apple’s native Lock Screen isolation inside Settings ▸ Face Scan with one-click Lock Screen… setup for hands-free Face ID unlock on every wake.',
    ],
  },
  {
    version: '1.5.10',
    date: '2026-12-05',
    tag: 'Lid + Auth',
    highlights: [
      'Reliable Sleep & Lid-Open Face Scan — Added real-time IOKit AppleClamshellState lid monitoring, live WindowServer lock-state checks, DarkWake filtering, and 4× automatic camera-wake retries so lifting your MacBook lid or waking from idle sleep reliably launches Face Scan.',
      'MacBook Password Gate Before Face Scan Setup — Enrolling, updating, resetting, or disabling Face Scan now requires native MacBook login password verification first via Apple LocalAuthentication (SecAccessControl .devicePasscode), and Touch ID fallback switches cleanly to password entry.',
      'Refined Visibility Settings UI — Fixed cramped and clipped rows in Settings ▸ Visibility with multi-line display summaries, two-row Quiet Mode breakthrough pills, full-width Hidden Apps input, properly sized segmented controls, and non-truncating row titles.',
    ],
  },
  {
    version: '1.5.9',
    date: '2026-12-04',
    tag: 'Persistence',
    highlights: [
      'Fixed Dynamic Island Disappearing Over Long Sessions — Full-screen detection now ignores persistent macOS system overlays (such as Screenshot / screencaptureui’s lingering layer-24 window), invisible zero-alpha helpers, and non-regular agents so the Dynamic Island never falsely hides on your display.',
      'Automatic Sleep/Wake, Unlock & Space Recovery — Dynamic Island panels now self-heal across MacBook sleep/wake, display wake, screen unlock, Space switches, lid close/open transitions, and Privacy Shield dismissal, backed by an 8 s WindowServer watchdog and App Nap exemption (while still allowing normal Mac sleep).',
      'Resilient Accessibility & Async Startup — Added a 250 ms AX IPC timeout so unresponsive apps can never stall visibility checks, moved Face Scan Keychain loading off the main thread so startup never blocks panel creation, and added Refresh Dynamic Island to the Menu Bar.',
    ],
  },
  {
    version: '1.5.8',
    date: '2026-12-02',
    tag: 'Face Scan 3×',
    highlights: [
      'Automatic 3-Attempt Face Scan Retry — Face Scan now automatically performs up to 3 full biometric scan attempts (1/3 → 2/3 → 3/3) on mismatch or face-not-found before falling back to macOS Touch ID / Password or triggering Intruder Auto-Lock.',
      'Smarter Camera Exposure Warm-Up — Ignores dark cold-start frames for the first 0.45 s after opening the MacBook camera and raises per-attempt mismatch tolerance so valid owner unlocks succeed smoothly on the first pass.',
      'Live Attempt Progress Across HUD & Lock Screen — Clear retry indicators (Try Again 1/3, Retrying 2/3, Final Scan 3/3) in both the Dynamic Island HUD and Full-Screen Privacy Shield.',
    ],
  },
  {
    version: '1.5.7',
    date: '2026-12-02',
    tag: 'Battery + UI',
    highlights: [
      'Full Native macOS Battery System Sync — Reads directly from AppleSmartBattery IOKit telemetry and macOS Battery Health to report exact Maximum Capacity %, Cycle Count, Condition, adapter wattage, and remaining time, plus real-time Low Power Mode and Optimized Battery Charging ("Charging On Hold") detection.',
      'Live MacBook Battery Card in Shade, Hover & Settings — Sleek battery health card inside the Shade with live progress bar and 1-click macOS Battery Settings shortcut, native Low Power yellow & Optimized Charging indicators in the hover badge, and a live Battery status row inside Settings ▸ Modules.',
      'Clean Native macOS Settings Redesign — Unified Dynamic Island Size studio with 2×2 precision sliders and dark-glass preview, visual Project Grid inspector, focused Modules cards, Display Placement studio with compact Quiet Mode breakthrough pills, and calm status-dot Privacy & Permissions cards.',
    ],
  },
  {
    version: '1.5.6',
    date: '2026-12-02',
    tag: 'Face ID 360°',
    highlights: [
      '30 fps Apple Face ID 360° Head-Pose Setup — Instant VNDetectFaceRectanglesRequestRevision3 (~6–10 ms/frame) live face tracking reticle and 64-tick spatial directional ring that tracks real 3D head yaw & pitch across 8 directions + center while encoding Keychain biometrics off-thread.',
      'Hands-Free Sleep, Wake & Away Face Unlock — Automatically shields all displays on sleep/display sleep or when stepping away, unlocking hands-free via Face Scan the moment you wake your Mac or return in front of the camera (with exact 15s / 30s / 1m / 2m / 5m timing and native SACLockScreenImmediate option).',
      'Clean Native macOS Face Scan UI Redesign — Streamlined 3-section Face Scan settings studio, minimalist Dynamic Island biometric HUD without header clutter, and an authentic macOS Lock Screen Privacy Shield with unified frosted controls.',
      'Camera & Vision Reliability Fixes — Fixed the capture-mode reset ordering bug, async stop/start session race condition, read-only Vision KVC issue, and AVCaptureVideoPreviewLayer circular layout/mirroring lifecycle.',
    ],
  },
  {
    version: '1.5.5',
    date: '2026-12-01',
    tag: 'Face Scan',
    highlights: [
      'MacBook Face Scan Security (100% On-Device) — Pro 120 Hz Dynamic Island Biometric Scanner with a 60-tick radial Apple Face ID calibration dial, live face-tracking landmark lock dots, emerald checkmark morph with match %, and automatic verification on MacBook wake and unlock.',
      'Keychain-Encrypted Dual Biometrics & Anti-Spoof Liveness — Enrolls 7 multi-angle Apple Vision neural feature prints plus scale-invariant craniofacial geometry encrypted inside macOS Keychain (zero photos saved), with live micro-motion & eye-aspect liveness verification.',
      'Privacy Shield, Intruder Auto-Lock & Touch ID Fallback — Full-screen multi-display frosted MacBook Privacy Shield unlocked by Face Scan or native Touch ID / Password, optional Auto-Lock on unauthorized face, multi-face Shoulder-Surfer warnings, Face-locked Shade privacy, Away Auto-Lock, and a Security Activity Log.',
      'Includes all v1.5.4 highlights — Full & Low Battery alerts with 48 kHz studio chimes, Studio Mouse Click Sounds (8 zero-fatigue profiles), 120 Hz cursive "hello" greeting, per-display sizing, zero-lag AirDrop, and signed automatic updates.',
    ],
  },
  {
    version: '1.5.4',
    date: '2026-12-01',
    tag: 'Battery Chimes',
    highlights: [
      'Full & Low Battery Alerts with 48 kHz Studio Chimes — Automatically alerts in the Dynamic Island with bespoke harmonic chimes when your MacBook finishes charging (100% Full or 80% / 90% / 95% battery-health target), drops to Low / Critical Battery (30%–15% + 10% & 5% critical), or connects to power.',
      'Native Original MacBook Battery Support — Reads strictly read-only from Apple’s official IOKit InternalBattery source (safe alongside Optimized Battery Charging) with estimated time-to-full / time-remaining and a live percentage badge in the island.',
      'Battery Controls & Live Test Buttons in Settings — Customize Full & Low thresholds, toggle Charger chime, adjust chime volume, and audition every alert live in Settings ▸ Modules ▸ Battery & Charger or via Command Launcher (⌥ Space).',
    ],
  },
  {
    version: '1.5.3',
    date: '2026-11-30',
    tag: 'Mouse Sound Studio',
    highlights: [
      'Studio Mouse Click Sounds (8 Profiles · 16 Tones) — Zero-latency 48 kHz polyphonic acoustic engine with distinct Left and Right click sounds across macOS, 2-pole Butterworth analog warmth filtering, and automatic 10-second idle sleep (0% background CPU).',
      '4 Ultra-Smooth Zero-Fatigue Profiles + 4 Signature Packs — Silk Pebble (Smooth), Creamy Thock (ASMR), Raindrop (Clean Minnaert droplets), and Velvet Pulse (Focus), alongside Apple Tactile, Studio Mechanical, Vision Glass, and Opal Wood.',
      'Dedicated Mouse Sound Studio in Settings — Interactive animated Left/Right mouse pad, Left → Right profile auditioning, independent Left & Right button toggles and tone pickers, Volume slider, Warm ↔ Crisp pitch tuning, optional release micro-tick, natural variation, and Quiet Mode auto-mute.',
    ],
  },
  {
    version: '1.5.2',
    date: '2026-11-30',
    tag: 'Hello & Restart',
    highlights: [
      '120 Hz Apple-Style Cursive "hello" Greeting — Smoothly draws the iconic cursive hello inside the Dynamic Island on start and restart with a luminous pen nib, diagonal platinum specular sheen, live time-of-day caption, and Apple’s signature un-draw exit.',
      'Synchronized Across All Connected Displays — Plays in millisecond lockstep across both your MacBook display and external monitors, with Every start & restart or Mac reboot only modes plus an instant Preview button in Settings ▸ General.',
      'One-Click Restart Controls — Dedicated Restart button right alongside Quit in the Settings sidebar footer, Restart KramaIsland in the Menu Bar, and a quick action in the Command Launcher (⌥ Space).',
    ],
  },
  {
    version: '1.5.1',
    date: '2026-11-28',
    tag: 'Per-Display Sizing',
    highlights: [
      'Per-Display Dynamic Island Sizing — Configure independent Horizontal width, Vertical height, and Compact bar dimensions for All Displays (Default), Main Display, and each External Monitor right inside Settings ▸ General.',
      'Per-Screen Live Preview & Corner Resize — Live Preview jumps directly onto the selected display, and dragging the Shade corner grip resizes that display independently.',
      'Automatic Update Alerts & 1-Click In-Place Updates — ETag checks on launch, wake, and every 2 hours trigger an interactive Dynamic Island HUD, a native Update Alert window with What’s New notes, and a Menu Bar badge while keeping all macOS permissions.',
      'Zero-Lag AirDrop & File Shelf — Drag any file, folder, or browser image toward any display’s notch to open side-by-side AirDrop | File Shelf drop zones with pre-warmed native AirDrop and O(1) drag-out.',
      'Multi-Display Support & Per-Display Full-Screen Video Auto-Hide — Runs simultaneously across all connected displays and hides automatically on displays playing full-screen videos.',
    ],
  },
  {
    version: '1.4.0',
    date: '2026-11-25',
    tag: 'Notifications & Volume',
    highlights: [
      'Native CoreAudio Volume HUD with CGEventTap key interception replacing macOS’s default volume overlay.',
      'Dual-engine Notification Center capture with automatic native banner takeover, 1-click 2FA/OTP copy, and meeting link extraction.',
      'Quiet Mode with Focus sync, 1-hour timer, and six Control Center quick-toggle tiles.',
    ],
  },
  {
    version: '1.3.0 – 1.3.2',
    date: '2026-10-31',
    tag: 'Media Engine',
    highlights: [
      'Universal Now Playing via bundled MediaRemoteAdapter dylib for macOS 15.4+ (Apple TV, Podcasts, QuickTime, IINA & browsers without JS Apple Events).',
      'Multi-stream source chips keep every active player switchable with automatic feed watchdog recovery.',
    ],
  },
]

export const FAQS: { q: string; a: string }[] = [
  {
    q: 'How does Dynamic Island Smart Window Tiling work?',
    a: 'Grab any application window by its title bar and drag it up toward the Dynamic Island on your MacBook screen or an external monitor. The island expands automatically into a 7-layout monochrome picker (Fill Screen, Left/Right Half, Centered, Three Columns, Four Grid 2×2, and Focus + Two Side) with a live target-frame preview on your desktop. Multi-window layouts keep an interactive slot session open so you can drag additional windows into empty slots, pick open windows manually, or preview Auto-Fill — and pressing `Esc` or clicking Undo restores your original window size.',
  },
  {
    q: 'Can I use KramaIsland with Reduce Motion?',
    a: 'Yes. Turn on Reduce Motion in macOS System Settings under Accessibility → Display. KramaIsland follows that preference when it opens, changes workspaces and displays alerts.',
  },
  {
    q: 'Are the 18 Control Center controls real native macOS APIs?',
    a: 'Yes — zero simulated or fake buttons. Display Brightness uses native `DisplayServices`, Keyboard Backlight uses Apple Silicon `CoreBrightness`, Bluetooth uses `IOBluetooth`, Audio Output/Input switching & hardware Microphone Mute use `CoreAudio`, Battery Health uses `IOKit AppleSmartBattery`, and Network Speed & VPN use POSIX `getifaddrs` + `SystemConfiguration` (polling only while `More Controls` is expanded for 0% idle CPU). Unsupported controls on specific hardware hide or disable gracefully.',
  },
  {
    q: 'How do automatic update alerts work without breaking macOS permissions?',
    a: 'KramaIsland checks GitHub Releases on launch, after waking from sleep, and every 2 hours using lightweight HTTP ETag requests (`304 Not Modified` uses zero rate-limit quota and sends zero telemetry). When a new version ships, KramaIsland alerts you in the Dynamic Island and with a clean Update Alert window. Clicking Update & Relaunch downloads the DMG, verifies the signing certificate matches your running copy, swaps it in place, and relaunches — preserving all TCC permissions with no repeat Gatekeeper prompt.',
  },
  {
    q: 'How does instant drag-to-AirDrop work without lagging Finder?',
    a: 'KramaIsland pre-warms macOS’s native `NSSharingService` after launch and detects shareable file or image drags with zero pasteboard IPC during normal mouse movement. As soon as you drag a file near the top-center of any display, dual AirDrop | File Shelf tiles open magnetically; dropping returns immediately to Finder, resolves files off the main thread, and launches AirDrop cleanly.',
  },
  {
    q: 'Does KramaIsland work across multiple displays and hide during full-screen videos?',
    a: 'Yes! By default KramaIsland runs across All Connected Displays (built-in MacBook notch + external monitors), or you can pick Follow Cursor or a specific display in Settings ▸ Visibility. Whenever you play a full-screen video in YouTube, Safari, Chrome, VLC, IINA, or QuickTime, KramaIsland hides automatically on that screen while keeping your other displays active.',
  },
  {
    q: 'Why does macOS Gatekeeper ask for confirmation on first launch?',
    a: 'KramaIsland uses a local signing certificate and is not notarized by Apple. Download the DMG from the official GitHub release and check the source before deciding whether to allow it in System Settings → Privacy & Security.',
  },
  {
    q: 'Does KramaIsland collect analytics or send data to the cloud?',
    a: 'The app requires no account and has no analytics service. Network features such as weather and GitHub release checks contact their respective providers.',
  },
  {
    q: 'How does the boot-session Clipboard protect sensitive passwords?',
    a: 'KramaIsland automatically ignores concealed and transient pasteboard items from password managers (like 1Password or Bitwarden). History persists across app restarts only within the current boot (`kern.boottime`) and automatically wipes on macOS shutdown or restart.',
  },
  {
    q: 'Can I customize the island size and window tiling spacing?',
    a: 'Yes! Adjust open island width (`360–920 pt`) and height (`280–860 pt`) per display with live preview sliders in Settings ▸ General or drag the Control Center’s bottom-right corner grip directly. Smart Window Tiling and `⌃⌥G` project grids both respect your configurable `0`, `6`, or `12 pt` window gap.',
  },
]

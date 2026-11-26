export const LINKS = {
  repo: 'https://github.com/Seavik2142/KramaIsland',
  dmg: 'https://github.com/Seavik2142/KramaIsland/raw/main/dist/KramaIsland.dmg',
  releases: 'https://github.com/Seavik2142/KramaIsland/releases',
  issues: 'https://github.com/Seavik2142/KramaIsland/issues',
  license: 'https://github.com/Seavik2142/KramaIsland/blob/main/LICENSE',
  changelog: 'https://github.com/Seavik2142/KramaIsland/blob/main/CHANGELOG.md',
  author: 'https://github.com/Seavik2142',
} as const

export const APP_META = {
  version: '1.4.0',
  minMacOs: 'macOS 13.0+',
  arch: 'Apple Silicon',
  swift: 'Swift 5.9+',
  license: 'MIT License',
  authorName: 'Mao Seavik',
  authorHandle: '@Seavik2142',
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
  'Safari',
  'Google Chrome',
  'Arc Browser',
  'Brave',
  'Microsoft Edge',
  'Vivaldi',
  'AirPods Pro',
  'Zoom',
  'Google Meet',
  'Microsoft Teams',
  'Apple Shortcuts',
  'Messages',
] as const

export interface ShowcaseState {
  id: 'shade' | 'hover' | 'launcher' | 'banner' | 'activity' | 'compact'
  label: string
  badge: string
  image: string
  headline: string
  caption: string
  shortcut?: string
}

export const SHOWCASE_STATES: ShowcaseState[] = [
  {
    id: 'shade',
    label: 'Shade',
    badge: 'Click Notch',
    image: '/assets/shade.png',
    headline: 'Control Center, Timer, Calendar, Media, Shelf & Clipboard',
    caption:
      'Six quick toggles (Dark Mode, Keep Awake, Wi-Fi, Mirror, Quiet, Focus), Pomodoro countdown, one-click meeting Join, Now Playing, AirDrop File Shelf, and boot-session clipboard.',
  },
  {
    id: 'hover',
    label: 'Hover Readout',
    badge: '120 fps',
    image: '/assets/hover.png',
    headline: 'Zero-Lag Instant Hover Surface',
    caption:
      'Glide over your MacBook notch for an instant clock, Focus/Quiet chips, battery level, active timer, upcoming calendar meeting, Now Playing controls, and unread alerts.',
  },
  {
    id: 'launcher',
    label: 'Launcher',
    badge: '⌥ Space',
    image: '/assets/launcher.png',
    headline: 'Raycast-Style Command Bar',
    caption:
      'Fuzzy app search with frequency ranking, Spotlight files, safe calculator, unit conversions (5 km to mi, 100 f in c), clipboard search, and quick actions.',
    shortcut: '⌥ Space',
  },
  {
    id: 'banner',
    label: 'Notifications',
    badge: 'Banner Takeover',
    image: '/assets/banner.png',
    headline: 'Universal Notification Mirroring & 2FA Copy',
    caption:
      'Dual-engine capture mirrors alerts from all apps and browsers, auto-dismisses macOS’s original top-right banners, detects 2FA/OTP codes for one-click copy, and groups bursts.',
  },
  {
    id: 'activity',
    label: 'Live Activity',
    badge: 'Bluetooth & Power',
    image: '/assets/activity.png',
    headline: 'AirPods Battery, Charger & Downloads HUD',
    caption:
      'Shows L/R/Case battery when AirPods connect, charger plug/unplug alerts, low-battery warnings (20/10/5%), ~/Downloads progress rings, and custom Shortcuts JSON activities.',
  },
  {
    id: 'compact',
    label: 'Compact Ears',
    badge: 'Idle / Playing',
    image: '/assets/compact.png',
    headline: 'Bezel-Matched Concave Notch Ears',
    caption:
      'Measures your physical NSScreen notch with smooth concave shoulders, balanced 34 pt live ears on notched MacBooks, and a clean unified pill on external displays.',
  },
]

export type CodeTabId = 'dmg' | 'source' | 'build-dmg' | 'shortcuts' | 'preview' | 'arch'

export const CODE_TABS: {
  id: CodeTabId
  label: string
  commandHint: string
  code: string
}[] = [
  {
    id: 'dmg',
    label: 'Install DMG',
    commandHint: 'Download DMG & optional Gatekeeper Terminal unlock',
    code: `# 1. Download KramaIsland.dmg and drag KramaIsland.app to /Applications
curl -fL "https://github.com/Seavik2142/KramaIsland/raw/main/dist/KramaIsland.dmg" \\
  -o ~/Downloads/KramaIsland.dmg
open ~/Downloads/KramaIsland.dmg

# 2. Optional Terminal alternative to System Settings ▸ Open Anyway
xattr -dr com.apple.quarantine /Applications/KramaIsland.app

# 3. Launch KramaIsland
open /Applications/KramaIsland.app`,
  },
  {
    id: 'source',
    label: 'Build from Source',
    commandHint: 'Requires macOS 13+ and Xcode 15+ / Swift 5.9+ (Apple Silicon)',
    code: `git clone https://github.com/Seavik2142/KramaIsland.git
cd KramaIsland
swift run`,
  },
  {
    id: 'build-dmg',
    label: 'Signed .app & .dmg',
    commandHint: 'Build locally signed app bundle & distributable DMG',
    code: `# One-time setup: creates stable "KramaIsland Developer" local cert
scripts/signing-identity.sh

# Build dist/KramaIsland.app and dist/KramaIsland.dmg
scripts/make-dmg.sh 1.4.0

# Regenerate AppIcon.icns from Resources/AppIcon-artwork.jpg
swift scripts/icon.swift dist/AppIcon.iconset && \\
  iconutil -c icns dist/AppIcon.iconset -o Resources/AppIcon.icns`,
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
#   volume | shade | expanded | launcher | banner | activity | settings

# Open a specific Settings tab directly:
KRAMAISLAND_PREVIEW=settings KRAMAISLAND_SETTINGS_TAB=permissions swift run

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
│   ├── AppDelegate.swift          # App lifecycle, hotkey/volume tap sync
│   ├── NotchPanel.swift           # Fixed-size click-through NSPanel (120 fps)
│   ├── NotchGeometry.swift        # Physical notch & multi-display geometry
│   ├── IslandLayout.swift         # Layout state machine (8 island states)
│   ├── NotchView.swift            # Concave liquid surface & compact ears
│   ├── ShadeView.swift            # Toggles, window snap, media, shelf, clipboard
│   ├── VolumeController.swift     # CoreAudio + CGEventTap OSD replacement
│   ├── WindowManager.swift        # Accessibility snap & R×C project grid tiling
│   ├── MediaRemoteBridge.swift    # macOS 15.4+ system Now Playing bridge
│   ├── NotificationWatcher.swift  # On-device WAL + Live AX banner observer
│   ├── LauncherEngine.swift       # Fuzzy search, Spotlight, calculator, units
│   ├── Permissions.swift          # TCC health checks & repair helpers
│   └── Updater.swift              # Signature-verified GitHub Releases updater
└── MediaRemoteAdapter/            # Lightweight Objective-C dylib`,
  },
]

export const KEYBOARD_SHORTCUTS: { keys: string[]; action: string; category: string }[] = [
  { keys: ['⌥', 'Space'], action: 'Open / close KramaIsland Launcher (configurable)', category: 'Launcher' },
  { keys: ['Vol ↑', 'Vol ↓', 'Mute'], action: 'CoreAudio Volume HUD (replaces macOS OSD)', category: 'Volume' },
  { keys: ['⌥', '⇧', 'Vol ↑/↓'], action: 'Fine 1/64-step CoreAudio volume precision', category: 'Volume' },
  { keys: ['⌃', '⌥', '← / → / ↑ / ↓'], action: 'Snap active window to Left / Right / Top / Bottom half', category: 'Windows' },
  { keys: ['⌃', '⌥', '↩'], action: 'Maximize / fill active display', category: 'Windows' },
  { keys: ['⌃', '⌥', 'C'], action: 'Center active window', category: 'Windows' },
  { keys: ['⌃', '⌥', '⌫'], action: 'Restore window to previous size & position', category: 'Windows' },
  { keys: ['⌃', '⌥', '2 / 3 / 4'], action: 'Tile 2 apps (50/50), 3 columns, or 4 apps (2×2 grid)', category: 'Tiling' },
  { keys: ['⌃', '⌥', 'G'], action: 'Tile open project windows into custom Rows × Columns grid', category: 'Tiling' },
]

export const PERMISSIONS_MATRIX: {
  name: string
  requiredFor: string
  privacyNote: string
}[] = [
  {
    name: 'Accessibility',
    requiredFor: 'Global ⌥ Space hotkey, native Volume HUD replacement, window snapping & tiling',
    privacyNote: 'Prompted cleanly via Settings ▸ Privacy only when enabled',
  },
  {
    name: 'Full Disk Access',
    requiredFor: 'Mirroring macOS Notification Center alerts & OTP detection',
    privacyNote: 'Reads usernoted SQLite/WAL strictly read-only on device',
  },
  {
    name: 'Calendar',
    requiredFor: 'Next upcoming meeting readout & one-click Zoom/Meet/Teams Join',
    privacyNote: 'Requested only when the Calendar module is enabled',
  },
  {
    name: 'Camera',
    requiredFor: 'On-demand Camera Mirror check inside the Shade before calls',
    privacyNote: 'Activated only when you open Mirror — never runs in background',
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
    version: '1.4.0',
    date: '2026-11-12',
    tag: 'Latest',
    highlights: [
      'Quiet Mode — one switch silences popups, banners, volume HUD, and optional ears while notifications still collect in the Shade.',
      'Sync Quiet Mode automatically with macOS Focus, set a 1-hour timer, or type `quiet` in the Launcher.',
      'Six refined Shade quick-toggle tiles: Dark Mode, Keep Awake, Wi-Fi, Mirror, Quiet, and Focus.',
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
  {
    version: '1.2.0',
    date: '2026-10-31',
    tag: 'Auto-Updates',
    highlights: [
      'Signature-verified in-place updater via GitHub Releases — preserves all macOS TCC permission grants and avoids repeat Gatekeeper prompts.',
      'Refined downward window drop shadow & Strict Offline Mode toggle.',
    ],
  },
]

export const FAQS: { q: string; a: string }[] = [
  {
    q: 'Why does macOS Gatekeeper ask for confirmation on first launch?',
    a: 'KramaIsland is 100% free and MIT open source, signed with the project’s stable local certificate rather than a paid notarized Apple Developer ID. On macOS 15+, click Done → System Settings ▸ Privacy & Security → Open Anyway once (or run `xattr -dr com.apple.quarantine /Applications/KramaIsland.app`). Future in-app updates preserve your permissions without repeating Gatekeeper.',
  },
  {
    q: 'Does KramaIsland work on external monitors or non-notch Macs?',
    a: 'Yes! On notched MacBooks it measures the exact physical NSScreen notch with concave top shoulders and 34 pt live ears. On non-notch Macs and external displays it renders a sleek unified compact Dynamic Island pill, and you can pin it to Auto, Main, or any specific monitor.',
  },
  {
    q: 'Does KramaIsland collect analytics or send data to the cloud?',
    a: 'Never. There are no user accounts, no telemetry, no analytics, and no backend servers. The only optional network request is a once-daily check to GitHub Releases for app updates, which you can disable completely using Strict Offline Mode in Settings.',
  },
  {
    q: 'How does the boot-session Clipboard protect sensitive passwords?',
    a: 'KramaIsland automatically ignores concealed and transient pasteboard items from password managers (like 1Password or Bitwarden). History persists across app restarts only within the current boot (`kern.boottime`) and automatically wipes on macOS shutdown or restart.',
  },
  {
    q: 'How do I enable full per-tab browser media controls?',
    a: 'In Chromium browsers (Chrome, Brave, Edge, Arc, Vivaldi, Opera, Dia, Comet), enable View ▸ Developer ▸ Allow JavaScript from Apple Events. In Safari, enable Develop ▸ Allow JavaScript from Apple Events. Even without that toggle, browsers still appear through the system MediaRemote Now Playing feed.',
  },
  {
    q: 'Can I customize the island size and window tiling grid?',
    a: 'Yes! Adjust open island width (360–760 pt) and height (320–860 pt) with live preview sliders in Settings ▸ General or drag the Shade’s bottom-right grip. For window tiling, configure any 1–4 Rows × 1–4 Columns project grid with 0, 6, or 12 pt gaps and tile instantly via ⌃⌥G.',
  },
  {
    q: 'How do automatic updates work without breaking macOS permissions?',
    a: 'Settings ▸ Updates checks GitHub Releases once daily (or on demand with Check Now). When you click Update Now, KramaIsland downloads the DMG, verifies that the new app is signed with the same certificate as your running copy, swaps it in place, and relaunches — preserving all TCC permission grants without re-triggering Gatekeeper.',
  },
]

import { useEffect, useState } from 'react'
import { APP_META, CHANGELOG_ENTRIES, LINKS } from '../data/kramaData'

export interface LiveRelease {
  version: string
  tag: string
  title: string
  publishedDate: string
  dmgUrl: string
  dmgSizeLabel: string
  releaseUrl: string
  highlights: string[]
  isLive: boolean
}

const FALLBACK_RELEASE: LiveRelease = {
  version: APP_META.version,
  tag: `v${APP_META.version}`,
  title: `KramaIsland v${APP_META.version}`,
  publishedDate: APP_META.releaseDate,
  dmgUrl: LINKS.dmg,
  dmgSizeLabel: APP_META.dmgSize,
  releaseUrl: `${LINKS.releases}/tag/v${APP_META.version}`,
  highlights: CHANGELOG_ENTRIES[0]?.highlights ?? [],
  isLive: false,
}

const RELEASES_API = 'https://api.github.com/repos/Seavik168/KramaIsland/releases/latest'

function formatSizeMB(bytes?: number): string {
  if (!bytes || bytes <= 0) return APP_META.dmgSize
  return `${(bytes / 1_000_000).toFixed(1)} MB`
}

function parseBullets(markdown?: string): string[] {
  if (!markdown) return []
  return markdown
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.startsWith('- ') || line.startsWith('* '))
    .map((line) =>
      line
        .slice(2)
        .replace(/\*\*(.+?)\*\*/g, '$1')
        .trim(),
    )
    .filter(Boolean)
}

/**
 * Fetches the latest published GitHub Release from Seavik168/KramaIsland so version badges,
 * DMG download URLs, file size, and What's New notes stay automatically in sync across future
 * releases — with the bundled release as a fallback.
 */
export function useLatestRelease(): LiveRelease {
  const [release, setRelease] = useState<LiveRelease>(FALLBACK_RELEASE)

  useEffect(() => {
    const controller = new AbortController()
    fetch(RELEASES_API, {
      headers: { Accept: 'application/vnd.github+json' },
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (
          data: {
            tag_name?: string
            name?: string
            body?: string
            html_url?: string
            published_at?: string
            assets?: { name?: string; size?: number; browser_download_url?: string }[]
          } | null,
        ) => {
          if (!data || !data.tag_name) return
          const match =
            data.tag_name.match(/\d+(?:\.\d+)+/) ?? data.name?.match(/\d+(?:\.\d+)+/) ?? null
          const version = match ? match[0] : data.tag_name.replace(/^v/i, '')
          const dmgAsset = (data.assets ?? []).find((a) => /\.dmg$/i.test(a.name ?? ''))
          const parsedBullets = parseBullets(data.body)
          const publishedDate = data.published_at
            ? new Date(data.published_at).toLocaleDateString('sv-SE', { timeZone: 'Asia/Phnom_Penh' })
            : APP_META.releaseDate

          setRelease({
            version,
            tag: `v${version}`,
            title: data.name?.trim() || `KramaIsland v${version}`,
            publishedDate,
            dmgUrl: dmgAsset?.browser_download_url || LINKS.dmg,
            dmgSizeLabel: formatSizeMB(dmgAsset?.size),
            releaseUrl: data.html_url || `${LINKS.releases}/tag/v${version}`,
            highlights: parsedBullets.length > 0 ? parsedBullets : FALLBACK_RELEASE.highlights,
            isLive: true,
          })
        },
      )
      .catch(() => {
        /* keep static fallback cleanly */
      })

    return () => controller.abort()
  }, [])

  return release
}

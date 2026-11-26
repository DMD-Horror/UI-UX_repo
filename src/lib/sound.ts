/**
 * Multi-layered Web Audio tactile sound engine modeled on chanhdai.com's soundcn
 * (click-soft, metal-click, confirm chime, and subtle detent tick).
 */
let sharedCtx: AudioContext | null = null

export type SoundVariant = 'soft' | 'metal' | 'confirm' | 'tick'

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!AudioCtx) return null
  if (!sharedCtx) {
    sharedCtx = new AudioCtx()
  }
  if (sharedCtx.state === 'suspended') {
    void sharedCtx.resume()
  }
  return sharedCtx
}

function createNoiseBurst(ctx: AudioContext, durationSec: number): AudioBufferSourceNode {
  const sampleCount = Math.max(1, Math.floor(ctx.sampleRate * durationSec))
  const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < sampleCount; i++) {
    const env = Math.pow(1 - i / sampleCount, 2.2)
    data[i] = (Math.random() * 2 - 1) * env
  }
  const source = ctx.createBufferSource()
  source.buffer = buffer
  return source
}

export function playTick(enabled: boolean, variant: SoundVariant = 'soft'): void {
  if (!enabled) return
  const ctx = getAudioContext()
  if (!ctx) return

  const now = ctx.currentTime

  try {
    if (variant === 'soft') {
      // Crisp 10ms tactile trackpad / Kenney click-soft transient
      const noise = createNoiseBurst(ctx, 0.014)
      const filter = ctx.createBiquadFilter()
      filter.type = 'bandpass'
      filter.frequency.setValueAtTime(1900, now)
      filter.Q.setValueAtTime(1.4, now)

      const noiseGain = ctx.createGain()
      noiseGain.gain.setValueAtTime(0.08, now)
      noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.014)

      noise.connect(filter)
      filter.connect(noiseGain)
      noiseGain.connect(ctx.destination)
      noise.start(now)

      // Subtle low body thump
      const osc = ctx.createOscillator()
      const oscGain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(320, now)
      osc.frequency.exponentialRampToValueAtTime(110, now + 0.022)
      oscGain.gain.setValueAtTime(0.04, now)
      oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.024)
      osc.connect(oscGain)
      oscGain.connect(ctx.destination)
      osc.start(now)
      osc.stop(now + 0.026)
      return
    }

    if (variant === 'metal') {
      // Mechanical detent click (modeled on chanhdai.com metal-click)
      const noise = createNoiseBurst(ctx, 0.018)
      const hp = ctx.createBiquadFilter()
      hp.type = 'highpass'
      hp.frequency.setValueAtTime(2800, now)
      const nGain = ctx.createGain()
      nGain.gain.setValueAtTime(0.09, now)
      nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.018)
      noise.connect(hp)
      hp.connect(nGain)
      nGain.connect(ctx.destination)
      noise.start(now)

      const freqs = [2450, 4120]
      for (const f of freqs) {
        const osc = ctx.createOscillator()
        const g = ctx.createGain()
        osc.type = 'triangle'
        osc.frequency.setValueAtTime(f, now)
        osc.frequency.exponentialRampToValueAtTime(f * 0.72, now + 0.036)
        g.gain.setValueAtTime(0.022, now)
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.038)
        osc.connect(g)
        g.connect(ctx.destination)
        osc.start(now)
        osc.stop(now + 0.042)
      }
      return
    }

    if (variant === 'confirm') {
      // Clean two-note crystalline confirmation chime
      const notes = [
        { freq: 880, offset: 0, dur: 0.075 },
        { freq: 1318.5, offset: 0.048, dur: 0.11 },
      ]
      for (const n of notes) {
        const osc = ctx.createOscillator()
        const g = ctx.createGain()
        osc.type = 'sine'
        osc.frequency.setValueAtTime(n.freq, now + n.offset)
        g.gain.setValueAtTime(0.0001, now + n.offset)
        g.gain.linearRampToValueAtTime(0.035, now + n.offset + 0.008)
        g.gain.exponentialRampToValueAtTime(0.0001, now + n.offset + n.dur)
        osc.connect(g)
        g.connect(ctx.destination)
        osc.start(now + n.offset)
        osc.stop(now + n.offset + n.dur + 0.01)
      }
      return
    }

    // Subtle mechanical scroll/hover tick
    const osc = ctx.createOscillator()
    const g = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(680, now)
    osc.frequency.exponentialRampToValueAtTime(340, now + 0.014)
    g.gain.setValueAtTime(0.018, now)
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.016)
    osc.connect(g)
    g.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.018)
  } catch {
    // Ignore Web Audio errors when autoplay policies block sound
  }
}

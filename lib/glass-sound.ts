export type GlassSound =
  "tap" | "on" | "off" | "tick" | "grab" | "release" | "confirm"

const preferenceKey = "shipbits.glass.sound"
const preferenceEvent = "shipbits-glass-sound-change"
let enabled = true
let memoryOnly = false
let context: AudioContext | undefined
let lastTick = -Infinity
let pendingCue = 0

export function glassSoundEnabled(): boolean {
  if (typeof window === "undefined") return true
  if (memoryOnly) return enabled
  try {
    enabled = window.localStorage.getItem(preferenceKey) !== "off"
  } catch {
    // The switch still works for the current visit when storage is blocked.
  }
  return enabled
}

export function setGlassSoundEnabled(value: boolean): void {
  enabled = value
  pendingCue++
  try {
    window.localStorage.setItem(preferenceKey, value ? "on" : "off")
    memoryOnly = false
  } catch {
    memoryOnly = true
  }
  window.dispatchEvent(new Event(preferenceEvent))
}

export function subscribeGlassSound(listener: () => void): () => void {
  function onStorage(event: StorageEvent): void {
    if (!event.key || event.key === preferenceKey) listener()
  }
  window.addEventListener("storage", onStorage)
  window.addEventListener(preferenceEvent, listener)
  return () => {
    window.removeEventListener("storage", onStorage)
    window.removeEventListener(preferenceEvent, listener)
  }
}

// Frequency glides give each gesture a direction. The short gain envelope
// keeps detents quiet and avoids clicks at either end of the waveform.
type Tone = {
  from: number
  to: number
  duration: number
  level: number
  delay?: number
}
const tones: Record<GlassSound, readonly Tone[]> = {
  tap: [{ from: 640, to: 440, duration: 0.055, level: 0.036 }],
  on: [{ from: 430, to: 710, duration: 0.085, level: 0.042 }],
  off: [{ from: 540, to: 310, duration: 0.08, level: 0.04 }],
  tick: [{ from: 800, to: 600, duration: 0.025, level: 0.017 }],
  grab: [{ from: 330, to: 170, duration: 0.085, level: 0.058 }],
  release: [{ from: 230, to: 410, duration: 0.11, level: 0.045 }],
  confirm: [
    { from: 490, to: 550, duration: 0.085, level: 0.044 },
    { from: 730, to: 810, duration: 0.13, level: 0.038, delay: 0.055 },
  ],
}

function ring(audio: AudioContext, tone: Tone, volume: number): void {
  const oscillator = audio.createOscillator()
  const envelope = audio.createGain()
  const start = audio.currentTime + (tone.delay ?? 0)
  const end = start + tone.duration
  oscillator.frequency.setValueAtTime(tone.from, start)
  oscillator.frequency.exponentialRampToValueAtTime(tone.to, end)
  envelope.gain.setValueAtTime(0.0001, start)
  envelope.gain.exponentialRampToValueAtTime(tone.level * volume, start + 0.006)
  envelope.gain.exponentialRampToValueAtTime(0.0001, end)
  oscillator.connect(envelope).connect(audio.destination)
  oscillator.onended = () => {
    oscillator.disconnect()
    envelope.disconnect()
  }
  oscillator.start(start)
  oscillator.stop(end)
}

export function playGlassSound(cue: GlassSound, volume = 1): void {
  if (
    typeof window === "undefined" ||
    !window.AudioContext ||
    !(volume > 0) ||
    !glassSoundEnabled()
  )
    return
  const now = performance.now()
  if (cue === "tick") {
    if (now - lastTick < 80) return
    lastTick = now
  }
  try {
    if (!context || context.state === "closed") context = new AudioContext()
    const audio = context
    const request = ++pendingCue
    function play(): void {
      if (request === pendingCue && audio.state === "running" && enabled) {
        for (const tone of tones[cue]) ring(audio, tone, Math.min(volume, 1))
      }
    }
    if (audio.state === "running") play()
    else
      void audio
        .resume()
        .then(play)
        .catch(() => {})
  } catch {
    // Audio is optional when the browser or output device is unavailable.
  }
}

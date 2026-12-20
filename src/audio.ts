let ctx: AudioContext | null = null
let enabled = false

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null
  if (!ctx) {
    const Ctor = window.AudioContext || window.webkitAudioContext
    if (!Ctor) return null
    ctx = new Ctor()
  }
  return ctx
}

export function setSoundEnabled(value: boolean): void {
  enabled = value
  if (value) unlockAudio()
}

export function isSoundEnabled(): boolean {
  return enabled
}

export function unlockAudio(): void {
  const audio = getCtx()
  if (audio && audio.state === 'suspended') {
    void audio.resume()
  }
}

function tone(
  frequency: number,
  duration: number,
  type: OscillatorType,
  gainValue: number,
  delay = 0,
): void {
  if (!enabled) return
  const audio = getCtx()
  if (!audio) return
  const start = audio.currentTime + delay
  const osc = audio.createOscillator()
  const gain = audio.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(frequency, start)
  gain.gain.setValueAtTime(0.0001, start)
  gain.gain.exponentialRampToValueAtTime(gainValue, start + 0.012)
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration)
  osc.connect(gain)
  gain.connect(audio.destination)
  osc.start(start)
  osc.stop(start + duration + 0.02)
}

export function playPop(): void {
  tone(620, 0.09, 'triangle', 0.05)
  tone(920, 0.07, 'sine', 0.03, 0.03)
}

export function playChime(): void {
  tone(523, 0.12, 'sine', 0.045)
  tone(659, 0.14, 'sine', 0.04, 0.07)
  tone(784, 0.18, 'triangle', 0.035, 0.14)
}

export function playNope(): void {
  tone(220, 0.12, 'square', 0.025)
  tone(180, 0.14, 'square', 0.02, 0.08)
}

declare global {
  interface Window {
    webkitAudioContext?: typeof AudioContext
  }
}

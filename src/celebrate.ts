import confetti from 'canvas-confetti'

let fire: confetti.CreateTypes | null = null

export function bindConfetti(canvas: HTMLCanvasElement): void {
  fire = confetti.create(canvas, { resize: true, useWorker: true })
}

export function resetConfetti(): void {
  fire?.reset()
}

export function burst(colors: string[]): void {
  if (!fire) return
  fire({
    particleCount: 70,
    spread: 68,
    startVelocity: 34,
    origin: { y: 0.72 },
    colors,
    disableForReducedMotion: true,
  })
  fire({
    particleCount: 28,
    angle: 60,
    spread: 46,
    origin: { x: 0, y: 0.74 },
    colors,
    disableForReducedMotion: true,
  })
  fire({
    particleCount: 28,
    angle: 120,
    spread: 46,
    origin: { x: 1, y: 0.74 },
    colors,
    disableForReducedMotion: true,
  })
}

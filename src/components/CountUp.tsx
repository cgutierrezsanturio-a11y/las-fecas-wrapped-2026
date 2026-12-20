import { useEffect, useState } from 'react'
import { formatInt } from '../data'

type CountUpProps = {
  value: number
  duration?: number
  decimals?: number
  suffix?: string
  className?: string
}

export function CountUp({
  value,
  duration = 1100,
  decimals = 0,
  suffix = '',
  className,
}: CountUpProps) {
  const [shown, setShown] = useState(0)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0

    if (reduce) {
      frame = requestAnimationFrame(() => setShown(value))
      return () => cancelAnimationFrame(frame)
    }

    const start = performance.now()

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - (1 - t) ** 3
      setShown(value * eased)
      if (t < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [value, duration])

  const text =
    decimals > 0
      ? shown.toLocaleString('es-AR', {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        })
      : formatInt(shown)

  return (
    <span className={className}>
      {text}
      {suffix}
    </span>
  )
}

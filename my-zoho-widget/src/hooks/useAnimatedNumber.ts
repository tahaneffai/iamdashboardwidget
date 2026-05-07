/* Animates a numeric value change for KPI display. */
import { useEffect, useState } from 'react'

export default function useAnimatedNumber(value: number, duration = 600) {
  const [animatedValue, setAnimatedValue] = useState(value)

  useEffect(() => {
    let frame = 0
    const start = performance.now()
    const initial = animatedValue
    const step = (time: number) => {
      const progress = Math.min((time - start) / duration, 1)
      const nextValue = initial + (value - initial) * progress
      setAnimatedValue(nextValue)
      if (progress < 1) frame = window.requestAnimationFrame(step)
    }

    frame = window.requestAnimationFrame(step)
    return () => window.cancelAnimationFrame(frame)
  }, [duration, value])

  return animatedValue
}

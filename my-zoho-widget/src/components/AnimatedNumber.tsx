/* Animated number label for KPI cards. */
import useAnimatedNumber from '../hooks/useAnimatedNumber'

interface AnimatedNumberProps {
  value: number
  suffix?: string
  decimals?: number
}

export default function AnimatedNumber({ value, suffix = '', decimals = 0 }: AnimatedNumberProps) {
  const animated = useAnimatedNumber(value)
  const rounded = decimals > 0 ? animated.toFixed(decimals) : Math.round(animated).toString()
  return <span>{rounded}{suffix}</span>
}

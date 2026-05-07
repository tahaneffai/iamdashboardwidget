/* Mini circular progress ring used by the conversion KPI card. */
import type { LucideIcon } from 'lucide-react'

interface CircularProgressProps {
  value: number
  color: string
  icon: LucideIcon
}

export default function CircularProgress({ value, color, icon: Icon }: CircularProgressProps) {
  const radius = 24
  const circumference = 2 * Math.PI * radius
  const progress = Math.max(0, Math.min(value, 100))
  const offset = circumference - (progress / 100) * circumference

  return (
    <div className="circular-progress">
      <svg viewBox="0 0 56 56" aria-hidden="true">
        <circle className="circular-progress__track" cx="28" cy="28" r={radius} fill="none" strokeWidth="3.5" />
        <circle
          className="circular-progress__bar"
          cx="28"
          cy="28"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="circular-progress__icon" style={{ color }}>
        <Icon size={18} />
      </div>
    </div>
  )
}

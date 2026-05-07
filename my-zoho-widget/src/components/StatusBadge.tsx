/* Reusable status pill using the canonical status label and style helpers. */
import { getStatusLabel, getStatusStyle, type StatusKind } from '../utils/constants'

interface StatusBadgeProps {
  status: string
  kind?: StatusKind
}

export default function StatusBadge({ status, kind }: StatusBadgeProps) {
  const label = getStatusLabel(status, kind)
  const colors = getStatusStyle(status, kind)

  return (
    <span className="status-badge" style={{ color: colors.color, background: colors.bg }}>
      <span className="status-badge__dot" style={{ background: colors.dot }} />
      {label}
    </span>
  )
}

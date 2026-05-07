/* Horizontal micro-bar used in KPI cards to visualize status distribution. */
import { getStatusLabel, getStatusStyle, type StatusKind } from '../utils/constants'

interface StatusMicroBarProps {
  byStatus: Record<string, number>
  kind: StatusKind
}

export default function StatusMicroBar({ byStatus, kind }: StatusMicroBarProps) {
  const entries = Object.entries(byStatus)
    .filter(([, count]) => count > 0)
    .sort((left, right) => right[1] - left[1])
  const total = entries.reduce((sum, [, count]) => sum + count, 0)

  return (
    <div className="status-microbar">
      <div className="status-microbar__track">
        {entries.map(([status, count]) => {
          const colors = getStatusStyle(status, kind)
          return (
            <span
              key={status}
              className="status-microbar__segment"
              style={{ width: `${(count / Math.max(total, 1)) * 100}%`, background: colors?.color ?? 'var(--text-tertiary)' }}
            />
          )
        })}
      </div>
      <div className="status-microbar__legend">
        {entries.map(([status, count]) => (
          <span key={status} className="status-microbar__item">
            <span className="status-microbar__dot" style={{ background: getStatusStyle(status, kind).dot }} />
            {count} {getStatusLabel(status, kind)}
          </span>
        ))}
      </div>
    </div>
  )
}

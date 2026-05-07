/* Empty state block used when filters return no visible records. */
import type { LucideIcon } from 'lucide-react'

interface EmptyStateProps {
  icon: LucideIcon
  title: string
  description: string
}

export default function EmptyState({ icon: Icon, title, description }: EmptyStateProps) {
  return (
    <div className="empty-state">
      <div className="empty-state__icon">
        <Icon size={22} />
      </div>
      <div className="table-primary">{title}</div>
      <div className="table-secondary">{description}</div>
    </div>
  )
}

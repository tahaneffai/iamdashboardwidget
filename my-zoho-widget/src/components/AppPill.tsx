/* Reusable Zoho application pill styled from centralized app definitions. */
import { ZOHO_APPS } from '../config/zohoConfig'

interface AppPillProps {
  label: string
}

export default function AppPill({ label }: AppPillProps) {
  const match = ZOHO_APPS.find((app) => app.label === label)
  return (
    <span
      className="app-pill"
      style={{ color: match?.color ?? 'var(--text-secondary)', background: match?.bgColor ?? 'var(--bg-secondary)' }}
    >
      {label}
    </span>
  )
}

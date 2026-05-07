/* Dashboard top bar containing title, date range quick filters, and refresh action. */
import { RotateCw } from 'lucide-react'
import { DATE_RANGES } from '../config/zohoConfig'
import type { DateRange } from '../types/dashboard'

interface TopBarProps {
  dateRange: DateRange
  onChangeDateRange: (value: DateRange) => void
  onRefresh: () => Promise<void>
  refreshing: boolean
}

export default function TopBar({
  dateRange,
  onChangeDateRange,
  onRefresh,
  refreshing,
}: TopBarProps) {
  return (
    <section className="dashboard-panel topbar dashboard-animate">
      <div className="topbar__title-wrap">
        <span className="topbar__eyebrow">BSP Corp · Internal Account Management</span>
        <h1 className="topbar__title">Tableau de bord IAM</h1>
        <div className="topbar__subtitle">
          Vue consolidée des pré-commandes et commandes Zoho pour l&apos;équipe IAM.
        </div>
      </div>

      <div className="topbar__actions">
        <div className="toggle-group">
          {DATE_RANGES.map((option) => (
            <button
              key={String(option.days)}
              className={`toggle-button ${dateRange === option.days ? 'is-active' : ''}`}
              onClick={() => onChangeDateRange(option.days)}
            >
              {option.label}
            </button>
          ))}
        </div>
        <button className={`action-button ${refreshing ? 'is-refreshing' : ''}`} onClick={() => void onRefresh()}>
          <RotateCw size={16} />
          Actualiser
        </button>
      </div>
    </section>
  )
}

/* Underline tab container coordinating the two interactive data tables. */
import type { Commande } from '../types/commande'
import type { DateRange } from '../types/dashboard'
import type { Precommande } from '../types/precommande'
import CommandeTable from './CommandeTable'
import type { RecordSelection } from './RecordDetail'
import PrecommandeTable from './PrecommandeTable'

interface DataTabsProps {
  activeTab: 'precommandes' | 'commandes'
  onTabChange: (tab: 'precommandes' | 'commandes') => void
  precommandes: Precommande[]
  commandes: Commande[]
  precommandesLoading: boolean
  commandesLoading: boolean
  dateRange: DateRange
  onSelect: (selection: RecordSelection) => void
}

export default function DataTabs({
  activeTab,
  onTabChange,
  precommandes,
  commandes,
  precommandesLoading,
  commandesLoading,
  dateRange,
  onSelect,
}: DataTabsProps) {
  return (
    <section className="dashboard-panel tabs-card dashboard-animate" style={{ animationDelay: '180ms' }}>
      <div className="tabs-header">
        <button
          className={`tab-button ${activeTab === 'precommandes' ? 'is-active' : ''}`}
          onClick={() => onTabChange('precommandes')}
        >
          Pré-commandes
        </button>
        <button
          className={`tab-button ${activeTab === 'commandes' ? 'is-active' : ''}`}
          onClick={() => onTabChange('commandes')}
        >
          Commandes
        </button>
      </div>

      {activeTab === 'precommandes' ? (
        <PrecommandeTable
          records={precommandes}
          loading={precommandesLoading}
          dateRange={dateRange}
          onSelect={(record) => onSelect({ mode: 'precommande', record })}
        />
      ) : (
        <CommandeTable
          records={commandes}
          loading={commandesLoading}
          dateRange={dateRange}
          onSelect={(record) => onSelect({ mode: 'commande', record })}
        />
      )}
    </section>
  )
}

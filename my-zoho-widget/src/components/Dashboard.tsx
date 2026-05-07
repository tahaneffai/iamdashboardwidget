/* Main dashboard composition holding shared date range state and all dashboard sections. */
import { useEffect, useMemo, useState } from 'react'
import { AlertCircle, RefreshCw, TriangleAlert } from 'lucide-react'
import { FORMS, REPORTS } from '../config/zohoConfig'
import useDashboardData from '../hooks/useDashboardData'
import { initZohoSDK } from '../services/zohoService'
import type { DateRange } from '../types/dashboard'
import AppDonutChart from './charts/AppDonutChart'
import CategoryBarChart from './charts/CategoryBarChart'
import StatusPipeline from './charts/StatusPipeline'
import TrendChart from './charts/TrendChart'
import DataTabs from './DataTabs'
import KPICards from './KPICards'
import RecordDetail, { type RecordSelection } from './RecordDetail'
import TopBar from './TopBar'

export default function Dashboard() {
  const [dateRange, setDateRange] = useState<DateRange>(30)
  const [refreshing, setRefreshing] = useState(false)
  const [selection, setSelection] = useState<RecordSelection | null>(null)
  const [initError, setInitError] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<'precommandes' | 'commandes'>('precommandes')

  const { stats, filteredPre, filteredCmd, loading, error, refresh } = useDashboardData(dateRange)

  const placeholderToken = 'REPLACE_WITH_REAL'

  useEffect(() => {
    const initialize = async () => {
      try {
        await initZohoSDK()
      } catch (error) {
        console.warn('Dashboard init failed:', error)
        setInitError('Impossible de charger le SDK Zoho. Les données locales simulées restent disponibles.')
      }
    }

    void initialize()
  }, [])

  const bannerMessages = useMemo(() => {
    return [initError, error].filter((value): value is string => Boolean(value))
  }, [error, initError])

  const hasPlaceholderConfig = useMemo(
    () =>
      Object.values(REPORTS).some((value) => value.includes(placeholderToken)) ||
      Object.values(FORMS).some((value) => value.includes(placeholderToken)),
    [placeholderToken]
  )

  const handleRefresh = async () => {
    setRefreshing(true)
    try {
      await refresh()
    } finally {
      setRefreshing(false)
    }
  }

  useEffect(() => {
    if (hasPlaceholderConfig) {
      console.warn('REPLACE_WITH_REAL... warning: update src/config/zohoConfig.ts with your real Zoho Creator names.')
    }
  }, [hasPlaceholderConfig])

  return (
    <main className="dashboard-shell">
      <div className="dashboard-stack">
        <TopBar
          dateRange={dateRange}
          onChangeDateRange={setDateRange}
          onRefresh={handleRefresh}
          refreshing={refreshing}
        />

        {bannerMessages.length > 0 ? (
          <div className="inline-error">
            <div className="inline-error__content">
              <AlertCircle size={18} />
              <span>{bannerMessages.join(' ')}</span>
            </div>
            <button className="ghost-button" onClick={() => void handleRefresh()}>
              <RefreshCw size={16} />
              Réessayer
            </button>
          </div>
        ) : null}

        {hasPlaceholderConfig ? (
          <div className="inline-warning">
            <TriangleAlert size={18} />
            <span>Le fichier de configuration contient encore des valeurs REPLACE_WITH_REAL.... Remplacez-les dans src/config/zohoConfig.ts avant la mise en production.</span>
          </div>
        ) : null}

        <KPICards stats={stats} loading={loading} />

        <div className="dashboard-row dashboard-row--trend">
          <TrendChart data={stats.monthlyTrend} />
          <AppDonutChart activeTab={activeTab} precommandes={filteredPre} commandes={filteredCmd} />
        </div>

        <div className="dashboard-row">
          <CategoryBarChart data={stats.categoryBreakdown} activeTab={activeTab} />
          <StatusPipeline title="Pipeline des statuts" preStatus={stats.precommandes.byStatus} cmdStatus={stats.commandes.byStatus} />
        </div>

        <DataTabs
          activeTab={activeTab}
          onTabChange={setActiveTab}
          precommandes={filteredPre}
          commandes={filteredCmd}
          precommandesLoading={loading}
          commandesLoading={loading}
          dateRange={dateRange}
          onSelect={setSelection}
        />
      </div>

      <RecordDetail selection={selection} onClose={() => setSelection(null)} />
    </main>
  )
}

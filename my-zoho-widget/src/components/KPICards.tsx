/* KPI card row summarizing the most important dashboard metrics. */
import { FileText, KeyRound, ShoppingCart, TrendingUp } from 'lucide-react'
import type { DashboardStats } from '../types/dashboard'
import AnimatedNumber from './AnimatedNumber'
import CircularProgress from './CircularProgress'
import Skeleton from './Skeleton'
import StatusMicroBar from './StatusMicroBar'

interface KPICardsProps {
  stats: DashboardStats
  loading: boolean
}

export default function KPICards({ stats, loading }: KPICardsProps) {
  const topLicenses = Object.entries(stats.licensesByApp)
    .sort((left, right) => right[1] - left[1])
    .slice(0, 3)

  return (
    <div className="kpi-grid">
      <section className="dashboard-panel kpi-card dashboard-animate">
        <div className="kpi-card-header">
          <div>
            <div className="kpi-label">Pré-commandes</div>
            <div className="kpi-value">{loading ? <Skeleton height="32px" width="92px" /> : <AnimatedNumber value={stats.precommandes.total} />}</div>
          </div>
          <span className="kpi-icon" style={{ background: 'var(--accent-teal-light)', color: 'var(--accent-teal)' }}>
            <FileText size={18} />
          </span>
        </div>
        {loading ? <Skeleton height="24px" /> : <StatusMicroBar byStatus={stats.precommandes.byStatus} kind="precommande" />}
      </section>

      <section className="dashboard-panel kpi-card dashboard-animate" style={{ animationDelay: '80ms' }}>
        <div className="kpi-card-header">
          <div>
            <div className="kpi-label">Commandes</div>
            <div className="kpi-value">{loading ? <Skeleton height="32px" width="92px" /> : <AnimatedNumber value={stats.commandes.total} />}</div>
          </div>
          <span className="kpi-icon" style={{ background: 'var(--accent-purple-light)', color: 'var(--accent-purple)' }}>
            <ShoppingCart size={18} />
          </span>
        </div>
        {loading ? <Skeleton height="24px" /> : <StatusMicroBar byStatus={stats.commandes.byStatus} kind="commande" />}
      </section>

      <section className="dashboard-panel kpi-card dashboard-animate" style={{ animationDelay: '160ms' }}>
        <div className="kpi-card-header">
          <div className="kpi-progress-wrap">
            <CircularProgress value={stats.conversionRate} color="var(--accent-amber)" icon={TrendingUp} />
            <div>
              <div className="kpi-label">Taux de conversion</div>
              <div className="kpi-value">{loading ? <Skeleton height="32px" width="96px" /> : <AnimatedNumber value={stats.conversionRate} suffix="%" decimals={1} />}</div>
            </div>
          </div>
        </div>
        <div className="kpi-footnote">
          {stats.commandes.total} commande(s) sur {stats.precommandes.total} pré-commandes
        </div>
      </section>

      <section className="dashboard-panel kpi-card dashboard-animate" style={{ animationDelay: '240ms' }}>
        <div className="kpi-card-header">
          <div>
            <div className="kpi-label">Licences totales</div>
            <div className="kpi-value">{loading ? <Skeleton height="32px" width="92px" /> : <AnimatedNumber value={stats.totalLicenses} />}</div>
          </div>
          <span className="kpi-icon" style={{ background: 'var(--accent-blue-light)', color: 'var(--accent-blue)' }}>
            <KeyRound size={18} />
          </span>
        </div>
        <div className="kpi-footnote">sur {stats.commandes.total} commande(s)</div>
        <div className="kpi-footnote">{topLicenses.map(([key, value]) => `${key}: ${value}`).join('  |  ') || 'Aucune licence'}</div>
      </section>
    </div>
  )
}

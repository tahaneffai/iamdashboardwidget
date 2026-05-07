/* Pure CSS application distribution chart combining lead and order demand. */
import type { ApplicationDistributionItem } from '../hooks/useDashboardStats'
import { APP_CONFIG } from '../utils/constants'
import Skeleton from './Skeleton'

interface AppDistributionProps {
  distribution: ApplicationDistributionItem[]
  loading: boolean
}

export default function AppDistribution({ distribution, loading }: AppDistributionProps) {
  const sortedDistribution = [...distribution].sort((left, right) => right.count - left.count)

  return (
    <section className="dashboard-panel distribution-card dashboard-animate" style={{ animationDelay: '120ms' }}>
      <div className="section-header">
        <div>
          <h2 className="section-title">Répartition des applications</h2>
          <div className="section-subtitle">Demandes combinées issues des pré-commandes et des commandes.</div>
        </div>
      </div>

      <div className="distribution-list">
        {loading
          ? Array.from({ length: 5 }).map((_, index) => (
              <div className="distribution-row" key={index}>
                <Skeleton height="16px" width="140px" />
                <Skeleton height="12px" width="100%" borderRadius="999px" />
                <Skeleton height="14px" width="72px" />
              </div>
            ))
          : sortedDistribution.map((item) => (
              <div className="distribution-row" key={item.app}>
                <div className="distribution-label">
                  <span className="distribution-dot" style={{ background: APP_CONFIG[item.app].color }} />
                  <span>{item.app}</span>
                </div>
                <div className="distribution-track">
                  <div
                    className="distribution-fill"
                    style={{
                      width: `${Math.max(item.percentage, item.count > 0 ? 6 : 0)}%`,
                      background: APP_CONFIG[item.app].color,
                    }}
                  />
                </div>
                <div className="distribution-value">
                  {item.count} · {item.percentage.toFixed(1)}%
                </div>
              </div>
            ))}
      </div>
    </section>
  )
}

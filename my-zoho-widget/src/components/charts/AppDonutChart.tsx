/* Donut chart showing application distribution for the active tab dataset. */
import { useEffect, useMemo, useState } from 'react'
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import type { Commande } from '../../types/commande'
import type { Precommande } from '../../types/precommande'
import { APP_CONFIG, APP_SEQUENCE } from '../../utils/constants'
import { CMD_FIELDS, getField, PRE_FIELDS, safeStr } from '../../utils/fieldHelpers'
import { normalizeApplications } from '../../utils/filters'
import ChartTooltip from './ChartTooltip'

interface AppDonutChartProps {
  activeTab: 'precommandes' | 'commandes'
  precommandes: Precommande[]
  commandes: Commande[]
}

export default function AppDonutChart({ activeTab, precommandes, commandes }: AppDonutChartProps) {
  const [isTransitioning, setIsTransitioning] = useState(false)

  useEffect(() => {
    setIsTransitioning(true)
    const timer = window.setTimeout(() => setIsTransitioning(false), 250)
    return () => window.clearTimeout(timer)
  }, [activeTab])

  const data = useMemo(() => {
    const counts: Record<string, number> = {}

    if (activeTab === 'precommandes') {
      precommandes.forEach((record) => {
        const raw = safeStr(getField(record, ...PRE_FIELDS.application), '')
        if (!raw) return
        raw.split(',').map((a) => a.trim()).filter(Boolean).forEach((app) => {
          const name = app.startsWith('Zoho') ? app : `Zoho ${app}`
          counts[name] = (counts[name] ?? 0) + 1
        })
      })
    } else {
      commandes.forEach((record) => {
        const raw = getField(record, ...CMD_FIELDS.application) as Commande['Application_souhaitee'] | undefined
        normalizeApplications(raw ?? '').forEach((app) => {
          const name = app.startsWith('Zoho') ? app : `Zoho ${app}`
          counts[name] = (counts[name] ?? 0) + 1
        })
      })
    }

    // Known apps in canonical order first
    const result: Array<{ app: string; count: number; color: string }> = APP_SEQUENCE
      .filter((app) => counts[app])
      .map((app) => ({ app, count: counts[app], color: APP_CONFIG[app].color }))

    // Any remaining unknown app names
    Object.entries(counts)
      .filter(([name]) => !(APP_SEQUENCE as readonly string[]).includes(name))
      .forEach(([name, count]) => result.push({ app: name, count, color: 'var(--text-tertiary)' }))

    return result
  }, [activeTab, precommandes, commandes])

  const total = data.reduce((sum, item) => sum + item.count, 0)
  const subtitle = activeTab === 'precommandes'
    ? "Demandes d'applications (pré-commandes)"
    : 'Applications commandées'

  return (
    <section className="dashboard-panel chart-card chart-card--compact dashboard-animate" style={{ animationDelay: '260ms' }}>
      <div className="section-header">
        <div>
          <h2 className="section-title">Répartition par application</h2>
          <div className="section-subtitle">{subtitle}</div>
        </div>
      </div>

      <div style={{ opacity: isTransitioning ? 0.3 : 1, transition: 'opacity 0.25s ease' }}>
        {total === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--text-tertiary)', fontSize: '13px' }}>
            <div style={{ fontSize: '32px', marginBottom: '8px' }}>📊</div>
            {activeTab === 'precommandes'
              ? 'Aucune application renseignée dans les pré-commandes'
              : 'Aucune application renseignée dans les commandes'}
          </div>
        ) : (
          <>
            <div className="chart-shell" style={{ height: 240 }}>
              <ResponsiveContainer width="100%" height={240}>
                <PieChart>
                  <Tooltip content={<ChartTooltip />} />
                  <Pie data={data} dataKey="count" nameKey="app" innerRadius={64} outerRadius={92} paddingAngle={2} isAnimationActive>
                    {data.map((entry) => (
                      <Cell key={entry.app} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="donut-center" style={{ marginTop: -162, marginBottom: 110 }}>
              <div className="donut-center__value">{total}</div>
              <div className="donut-center__label">applications</div>
            </div>
            <div className="donut-legend">
              {data.map((entry) => {
                const percentage = total === 0 ? 0 : Math.round((entry.count / total) * 100)
                return (
                  <div className="donut-legend__item" key={entry.app}>
                    <span className="chart-legend__item">
                      <span className="status-microbar__dot" style={{ background: entry.color }} />
                      {entry.app}
                    </span>
                    <strong>{entry.count}</strong>
                    <span className="table-secondary">{percentage}%</span>
                  </div>
                )
              })}
            </div>
          </>
        )}
      </div>
    </section>
  )
}

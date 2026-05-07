/* Horizontal bar chart comparing GC vs PME split for the active tab dataset. */
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { DashboardStats } from '../../types/dashboard'
import ChartTooltip from './ChartTooltip'

interface CategoryBarChartProps {
  data: DashboardStats['categoryBreakdown']
  activeTab: 'precommandes' | 'commandes'
}

export default function CategoryBarChart({ data, activeTab }: CategoryBarChartProps) {
  const chartData = activeTab === 'precommandes'
    ? [{ label: 'Pré-commandes', 'Grand compte': data.precommandes.gc, PME: data.precommandes.pme }]
    : [{ label: 'Commandes', 'Grand compte': data.commandes.gc, PME: data.commandes.pme }]

  const subtitle = activeTab === 'precommandes'
    ? 'Grand compte vs PME — Pré-commandes'
    : 'Grand compte vs PME/PMI — Commandes'

  return (
    <section className="dashboard-panel chart-card dashboard-animate" style={{ animationDelay: '300ms' }}>
      <div className="section-header">
        <div>
          <h2 className="section-title">Répartition par catégorie</h2>
          <div className="section-subtitle">{subtitle}</div>
        </div>
      </div>
      <div className="chart-shell">
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={chartData} layout="vertical" margin={{ top: 8, right: 8, left: 8, bottom: 8 }}>
            <CartesianGrid stroke="var(--border-light)" horizontal={false} />
            <XAxis type="number" allowDecimals={false} tickLine={false} axisLine={false} />
            <YAxis dataKey="label" type="category" tickLine={false} axisLine={false} width={104} />
            <Tooltip content={<ChartTooltip />} />
            <Bar dataKey="Grand compte" fill="#0F6E56" radius={[0, 8, 8, 0]} isAnimationActive />
            <Bar dataKey="PME" fill="#BA7517" radius={[0, 8, 8, 0]} isAnimationActive />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}

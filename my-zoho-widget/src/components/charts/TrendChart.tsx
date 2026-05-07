/* Monthly trend line chart for pre-orders and confirmed orders. */
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { DashboardStats } from '../../types/dashboard'
import ChartTooltip from './ChartTooltip'

interface TrendChartProps {
  data: DashboardStats['monthlyTrend']
}

export default function TrendChart({ data }: TrendChartProps) {
  return (
    <section className="dashboard-panel chart-card dashboard-animate" style={{ animationDelay: '220ms' }}>
      <div className="section-header">
        <div>
          <h2 className="section-title">Tendance mensuelle</h2>
          <div className="section-subtitle">Évolution des pré-commandes et commandes sur les 6 derniers mois.</div>
        </div>
      </div>
      <div className="chart-shell">
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={data} margin={{ top: 12, right: 8, left: -16, bottom: 8 }}>
            <CartesianGrid stroke="var(--border-light)" vertical={false} />
            <XAxis dataKey="label" tickLine={false} axisLine={false} />
            <YAxis allowDecimals={false} tickLine={false} axisLine={false} width={28} />
            <Tooltip content={<ChartTooltip />} />
            <Area type="monotone" dataKey="precommandes" stroke="none" fill="#0F6E56" fillOpacity={0.10} isAnimationActive legendType="none" />
            <Area type="monotone" dataKey="commandes" stroke="none" fill="#534AB7" fillOpacity={0.10} isAnimationActive legendType="none" />
            <Line
              type="monotone"
              dataKey="precommandes"
              name="Pré-commandes"
              stroke="#0F6E56"
              strokeWidth={2.5}
              dot={{ r: 3, fill: '#0F6E56' }}
              activeDot={{ r: 5 }}
              isAnimationActive
            />
            <Line
              type="monotone"
              dataKey="commandes"
              name="Commandes"
              stroke="#534AB7"
              strokeWidth={2.5}
              dot={{ r: 3, fill: '#534AB7' }}
              activeDot={{ r: 5 }}
              isAnimationActive
            />
            <Legend />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}

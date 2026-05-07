/* Pure CSS status pipeline bars for pre-orders and confirmed orders. */
import { STATUS_OPTIONS, getStatusLabel, getStatusStyle } from '../../utils/constants'

interface StatusPipelineProps {
  title: string
  preStatus: Record<string, number>
  cmdStatus: Record<string, number>
}

const renderBar = (entries: [string, number][]) => {
  const total = entries.reduce((sum, [, count]) => sum + count, 0)

  return (
    <div className="pipeline-bar">
      {entries.map(([status, count]) => (
        <div
          key={status}
          className="pipeline-segment"
          style={{
            width: `${(count / Math.max(total, 1)) * 100}%`,
            background: getStatusStyle(status).color,
          }}
        >
          {count > 0 ? `${getStatusLabel(status)} · ${count}` : ''}
        </div>
      ))}
    </div>
  )
}

export default function StatusPipeline({ title, preStatus, cmdStatus }: StatusPipelineProps) {
  const preEntries = STATUS_OPTIONS.precommande.filter((status) => status !== 'Tous').map((status) => [status, preStatus[status] || 0] as [string, number])
  const cmdEntries = STATUS_OPTIONS.commande.filter((status) => status !== 'Tous').map((status) => [status, cmdStatus[status] || 0] as [string, number])

  return (
    <section className="dashboard-panel chart-card dashboard-animate" style={{ animationDelay: '340ms' }}>
      <div className="section-header">
        <div>
          <h2 className="section-title">{title}</h2>
          <div className="section-subtitle">Visualisation rapide des statuts sur l&apos;ensemble du pipeline.</div>
        </div>
      </div>
      <div className="pipeline-stack">
        <div className="pipeline-group">
          <div className="pipeline-label">Pré-commandes</div>
          {renderBar(preEntries)}
        </div>
        <div className="pipeline-group">
          <div className="pipeline-label">Commandes</div>
          {renderBar(cmdEntries)}
        </div>
      </div>
    </section>
  )
}

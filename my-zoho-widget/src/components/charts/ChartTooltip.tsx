/* Shared custom tooltip for all Recharts visualizations. */
interface ChartTooltipProps {
  active?: boolean
  label?: string
  payload?: Array<{ color?: string; dataKey?: string; value?: number | string; name?: string }>
}

export default function ChartTooltip({ active, label, payload }: ChartTooltipProps) {
  if (!active || !payload || payload.length === 0) return null

  // When Area and Line share the same dataKey, Recharts sends two payload entries per
  // series. Keep only the last occurrence per dataKey — the Line entry, which has the
  // explicit French `name` prop and the correct stroke color.
  const seen = new Set<string>()
  const uniquePayload = payload
    .slice()
    .reverse()
    .filter((item) => {
      const key = String(item.dataKey ?? item.name ?? '')
      if (seen.has(key)) return false
      seen.add(key)
      return true
    })
    .reverse()

  return (
    <div className="chart-tooltip">
      {label ? <div className="chart-tooltip__title">{label}</div> : null}
      {uniquePayload.map((item) => (
        <div className="chart-tooltip__row" key={item.dataKey ?? item.name}>
          <span className="chart-legend__item">
            <span className="status-microbar__dot" style={{ background: item.color ?? 'var(--text-tertiary)' }} />
            {item.name}
          </span>
          <strong>{item.value}</strong>
        </div>
      ))}
    </div>
  )
}
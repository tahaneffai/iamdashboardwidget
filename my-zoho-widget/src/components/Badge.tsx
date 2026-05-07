/* Lightweight category badge for GC and PME distinctions. */
interface BadgeProps {
  label: string
}

export default function Badge({ label }: BadgeProps) {
  const className = label === 'Grand compte' || label === 'GC' ? 'badge badge--gc' : 'badge badge--pme'
  return <span className={className}>{label || 'Non renseigné'}</span>
}

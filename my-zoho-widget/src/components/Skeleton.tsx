/* Reusable shimmer block used for loading states across the dashboard. */
import type { CSSProperties } from 'react'

interface SkeletonProps {
  width?: string
  height?: string
  borderRadius?: string
  className?: string
}

export default function Skeleton({ width = '100%', height = '16px', borderRadius = '8px', className }: SkeletonProps) {
  const style: CSSProperties = { width, height, borderRadius }
  return <div className={`skeleton ${className ?? ''}`.trim()} aria-hidden="true" style={style} />
}

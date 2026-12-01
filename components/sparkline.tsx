import type { HourPoint } from '@/lib/aqi'
import { getCategory } from '@/lib/aqi'

export function Sparkline({
  points,
  label,
  width = 120,
  height = 32,
}: {
  points: HourPoint[]
  label: string
  width?: number
  height?: number
}) {
  const values = points.map((p) => p.aqi).filter((v): v is number => v != null)
  if (values.length < 2) return <span className="text-muted-foreground">–</span>
  const min = Math.min(...values)
  const max = Math.max(...values)
  const range = Math.max(max - min, 1)
  const step = width / (values.length - 1)
  const coords = values.map((v, i) => [i * step, height - 3 - ((v - min) / range) * (height - 6)])
  const d = coords.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
  const last = coords[coords.length - 1]
  const color = getCategory(values[values.length - 1]).color

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={`${label}: ${min}–${max}`}
      className="overflow-visible"
    >
      <path d={d} fill="none" stroke="currentColor" strokeWidth={1.5} className="text-muted-foreground/60" />
      <circle cx={last[0]} cy={last[1]} r={3} fill={color} />
    </svg>
  )
}

'use client'

import { CircleAlert, CircleCheck, CircleMinus, OctagonAlert, Skull, TriangleAlert } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { getCategory, type CategoryKey } from '@/lib/aqi'
import { CATEGORY_LABEL } from '@/lib/i18n'
import { cn } from '@/lib/utils'
import { useLang } from './language-provider'

export const CATEGORY_ICON: Record<CategoryKey, LucideIcon> = {
  good: CircleCheck,
  moderate: CircleMinus,
  usg: TriangleAlert,
  unhealthy: CircleAlert,
  veryUnhealthy: OctagonAlert,
  hazardous: Skull,
}

export function CategoryBadge({
  aqi,
  className,
  size = 'sm',
}: {
  aqi: number | null
  className?: string
  size?: 'sm' | 'md'
}) {
  const { t } = useLang()
  const cat = getCategory(aqi)
  const Icon = CATEGORY_ICON[cat.key]
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full font-medium',
        size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm',
        className,
      )}
      style={{ backgroundColor: cat.soft, color: cat.ink }}
    >
      <Icon className={size === 'sm' ? 'size-3.5' : 'size-4'} aria-hidden="true" />
      {t(CATEGORY_LABEL[cat.key])}
    </span>
  )
}

export function AqiChip({ aqi }: { aqi: number | null }) {
  const cat = getCategory(aqi)
  return (
    <span
      className="inline-flex min-w-11 items-center justify-center rounded-md px-2 py-1 text-sm font-bold tabular-nums"
      style={{ backgroundColor: cat.color, color: cat.onColor }}
    >
      {aqi ?? '–'}
    </span>
  )
}

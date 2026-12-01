'use client'

import { Baby, Bike, HardHat, Users } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { getCategory } from '@/lib/aqi'
import { ADVICE, GROUPS, UI, type GroupKey } from '@/lib/i18n'
import { CategoryBadge } from '../aqi-badge'
import { useLang } from '../language-provider'

const GROUP_ICON: Record<GroupKey, LucideIcon> = {
  general: Users,
  sensitive: Baby,
  outdoorWorkers: HardHat,
  exercise: Bike,
}

export function HealthGuidance({ aqi }: { aqi: number | null }) {
  const { t } = useLang()
  const cat = getCategory(aqi)
  return (
    <section aria-labelledby="health-title" className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 id="health-title" className="text-xl font-semibold tracking-tight">
            {t(UI.healthTitle)}
          </h2>
          <p className="text-sm text-muted-foreground">{t(UI.healthHint)}</p>
        </div>
        <CategoryBadge aqi={aqi} size="md" />
      </div>
      <ul className="grid gap-3 sm:grid-cols-2">
        {GROUPS.map((g) => {
          const Icon = GROUP_ICON[g.key]
          return (
            <li key={g.key} className="flex gap-3 rounded-xl border bg-card p-4">
              <span
                className="flex size-10 shrink-0 items-center justify-center rounded-lg"
                style={{ backgroundColor: cat.soft, color: cat.ink }}
              >
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="font-semibold leading-tight">{t(g.label)}</h3>
                <p className="text-xs text-muted-foreground">{t(g.who)}</p>
                <p className="mt-1 text-pretty text-sm leading-relaxed">{t(ADVICE[cat.key][g.key])}</p>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

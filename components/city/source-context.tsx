'use client'

import { Anchor, Car, Factory, Flame, HardHat, Mountain, Shirt, Zap, Info } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { City, SourceKey } from '@/lib/cities'
import { SOURCES, UI } from '@/lib/i18n'
import { useLang } from '../language-provider'

const SOURCE_ICON: Record<SourceKey, LucideIcon> = {
  traffic: Car,
  industry: Factory,
  port: Anchor,
  power: Zap,
  construction: HardHat,
  textile: Shirt,
  biomass: Flame,
  quarry: Mountain,
}

export function SourceContext({ city }: { city: City }) {
  const { t } = useLang()
  return (
    <section aria-labelledby="context-title" className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <h2 id="context-title" className="text-xl font-semibold tracking-tight">
            {t(UI.contextTitle)}
          </h2>
          <span className="inline-flex items-center gap-1 rounded-full border bg-muted px-2.5 py-0.5 text-xs text-muted-foreground">
            <Info className="size-3.5" aria-hidden="true" />
            {t(UI.contextBadge)}
          </span>
        </div>
        <p className="text-pretty text-sm text-muted-foreground">{t(city.note)}</p>
      </div>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {city.sources.map((key) => {
          const Icon = SOURCE_ICON[key]
          return (
            <li key={key} className="flex flex-col gap-2 rounded-xl border border-dashed bg-card p-4">
              <span className="flex items-center gap-2 font-medium">
                <Icon className="size-4 text-primary" aria-hidden="true" />
                {t(SOURCES[key].label)}
              </span>
              <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{t(SOURCES[key].body)}</p>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

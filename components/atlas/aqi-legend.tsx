'use client'

import { CATEGORIES } from '@/lib/aqi'
import { CATEGORY_LABEL, UI } from '@/lib/i18n'
import { CATEGORY_ICON } from '../aqi-badge'
import { useLang } from '../language-provider'

export function AqiLegend() {
  const { t } = useLang()
  return (
    <div>
      <h3 className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">{t(UI.legend)}</h3>
      <ul className="flex flex-wrap gap-2">
        {CATEGORIES.map((c) => {
          const Icon = CATEGORY_ICON[c.key]
          return (
            <li
              key={c.key}
              className="flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium"
              style={{ backgroundColor: c.soft, color: c.ink }}
            >
              <Icon className="size-3.5" aria-hidden="true" />
              <span className="tabular-nums">
                {c.min}–{c.max}
              </span>
              <span>{t(CATEGORY_LABEL[c.key])}</span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

'use client'

import { POLLUTANTS, type CityAir } from '@/lib/aqi'
import { UI } from '@/lib/i18n'
import { useLang } from '../language-provider'

const SCALE_MAX = 3

export function PollutantBars({ air }: { air: CityAir }) {
  const { t } = useLang()
  return (
    <section aria-labelledby="pollutants-title" className="flex flex-col gap-4 rounded-xl border bg-card p-5">
      <div>
        <h2 id="pollutants-title" className="font-semibold">
          {t(UI.pollutantsTitle)}
        </h2>
        <p className="mt-1 text-xs text-muted-foreground">{t(UI.pollutantsHint)}</p>
      </div>
      <ul className="flex flex-col gap-4">
        {POLLUTANTS.map((p) => {
          const value = air.concentrations[p.key]
          const ratio = value == null ? 0 : value / p.who
          const width = Math.min(ratio / SCALE_MAX, 1) * 100
          const over = ratio > 1
          const isDominant = air.dominant === p.key
          return (
            <li key={p.key} className="flex flex-col gap-1.5">
              <div className="flex items-baseline justify-between gap-2 text-sm">
                <span className="font-medium">
                  {p.label}
                  {isDominant && (
                    <span className="ml-2 rounded bg-secondary px-1.5 py-0.5 text-xs text-secondary-foreground">
                      {t(UI.dominantIs)}
                    </span>
                  )}
                </span>
                <span className="tabular-nums text-muted-foreground">
                  <span className="font-medium text-foreground">{value?.toFixed(1) ?? '–'}</span> µg/m³ ·{' '}
                  {t(UI.guideline)} {p.who}
                </span>
              </div>
              <div
                className="relative h-2.5 rounded-full bg-muted"
                role="meter"
                aria-label={`${p.label}: ${ratio.toFixed(1)}${t(UI.timesGuideline)}`}
                aria-valuemin={0}
                aria-valuemax={SCALE_MAX}
                aria-valuenow={Number(ratio.toFixed(2))}
              >
                <div
                  className="h-full rounded-full"
                  style={{ width: `${width}%`, backgroundColor: over ? '#d9342b' : 'var(--primary)' }}
                />
                <div
                  className="absolute -top-1 h-4.5 w-0.5 rounded bg-foreground"
                  style={{ left: `${(1 / SCALE_MAX) * 100}%` }}
                  aria-hidden="true"
                />
              </div>
              <span className={`text-xs ${over ? 'font-medium text-[#9b1c1c]' : 'text-muted-foreground'}`}>
                {ratio.toFixed(1)}
                {t(UI.timesGuideline)} · {over ? t(UI.aboveGuideline) : t(UI.withinGuideline)}
              </span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

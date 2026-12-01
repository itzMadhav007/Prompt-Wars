'use client'

import Link from 'next/link'
import { ArrowLeft, Sun } from 'lucide-react'
import { bestTimeOutside, getCategory, POLLUTANT_LABEL, type CityAir } from '@/lib/aqi'
import type { City } from '@/lib/cities'
import { CATEGORY_LABEL, CATEGORY_SUMMARY, formatHour, formatUpdated, UI } from '@/lib/i18n'
import { CategoryBadge, CATEGORY_ICON } from '../aqi-badge'
import { useLang } from '../language-provider'
import { AqiBarChart } from './aqi-bar-chart'
import { HealthGuidance } from './health-guidance'
import { PollutantBars } from './pollutant-bars'
import { SourceContext } from './source-context'

export function CityView({ city, air }: { city: City; air: CityAir }) {
  const { lang, t } = useLang()
  const cat = getCategory(air.aqi)
  const Icon = CATEGORY_ICON[cat.key]
  const best = bestTimeOutside(air)
  const name = lang === 'ta' ? city.ta : city.name

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-8 md:py-12">
      <Link
        href="/"
        className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        {t(UI.backToAtlas)}
      </Link>

      <section aria-labelledby="city-title" className="grid gap-4 lg:grid-cols-5">
        <div
          className="flex flex-col justify-between gap-6 rounded-2xl p-6 lg:col-span-3"
          style={{ backgroundColor: cat.soft, color: cat.ink }}
        >
          <div className="flex flex-col gap-1">
            <h1 id="city-title" className="text-3xl font-semibold tracking-tight md:text-4xl">
              {name}
            </h1>
            <p className="text-sm opacity-80">
              {t(UI.updated)}: <time dateTime={air.time}>{formatUpdated(air.time, lang)}</time>
            </p>
          </div>
          <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
            <div className="flex flex-col">
              <span className="text-sm font-medium">{t(UI.currentAqi)}</span>
              <span className="text-8xl font-bold leading-none tracking-tighter tabular-nums">{air.aqi ?? '–'}</span>
            </div>
            <div className="flex flex-col gap-1 pb-2">
              <span className="flex items-center gap-2 text-xl font-semibold">
                <Icon className="size-6" aria-hidden="true" />
                {t(CATEGORY_LABEL[cat.key])}
              </span>
              <span className="text-sm">
                {t(UI.dominantIs)}: <strong>{POLLUTANT_LABEL[air.dominant]}</strong>
              </span>
            </div>
          </div>
          <p className="text-pretty font-medium">{t(CATEGORY_SUMMARY[cat.key])}</p>
        </div>

        <div className="flex flex-col gap-3 rounded-2xl border bg-card p-6 lg:col-span-2">
          <span className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <Sun className="size-4 text-primary" aria-hidden="true" />
            {t(UI.bestTimeTitle)}
          </span>
          {best ? (
            <>
              <p className="text-3xl font-semibold tracking-tight">
                {formatHour(best.time, lang)}{' '}
                <span className="text-lg font-normal text-muted-foreground">
                  {best.tomorrow ? t(UI.bestTimeTomorrow) : t(UI.bestTimeToday)}
                </span>
              </p>
              <div className="flex items-center gap-2 text-sm">
                {t(UI.forecastAqi)}: <strong className="tabular-nums">{best.aqi}</strong>
                <CategoryBadge aqi={best.aqi} />
              </div>
            </>
          ) : (
            <p className="text-muted-foreground">–</p>
          )}
          <p className="mt-auto text-xs text-muted-foreground">{t(UI.bestTimeBody)}</p>
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <PollutantBars air={air} />
        </div>
        <div className="flex flex-col gap-4 lg:col-span-3">
          <AqiBarChart title={UI.chart24Title} summary={UI.chartSummary24} points={air.past24} />
          <AqiBarChart title={UI.chart3dTitle} summary={UI.chartSummary3d} points={air.forecast} showDay />
        </div>
      </div>

      <HealthGuidance aqi={air.aqi} />
      <SourceContext city={city} />
    </div>
  )
}

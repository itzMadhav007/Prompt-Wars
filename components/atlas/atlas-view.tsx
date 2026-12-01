'use client'

import type { CityAir } from '@/lib/aqi'
import { UI } from '@/lib/i18n'
import { useLang } from '../language-provider'
import { AqiLegend } from './aqi-legend'
import { AqiMapLoader } from './aqi-map-loader'
import { CityTable } from './city-table'
import { StateSummary } from './state-summary'

export function AtlasView({ data }: { data: CityAir[] }) {
  const { t } = useLang()

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-8 md:py-12">
      <section aria-labelledby="hero-title" className="flex flex-col gap-6">
        <div className="max-w-2xl">
          <h1 id="hero-title" className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            {t(UI.heroTitle)}
          </h1>
          <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">{t(UI.heroBody)}</p>
        </div>
        {data.length === 0 ? (
          <p role="alert" className="rounded-xl border bg-card p-4">
            {t(UI.dataError)}
          </p>
        ) : (
          <StateSummary data={data} />
        )}
      </section>

      {data.length > 0 && (
        <>
          <section aria-labelledby="map-title" className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <h2 id="map-title" className="text-xl font-semibold tracking-tight">
                {t(UI.mapTitle)}
              </h2>
              <p className="text-sm text-muted-foreground">{t(UI.mapHint)}</p>
            </div>
            <AqiMapLoader data={data} />
            <AqiLegend />
          </section>

          <section aria-labelledby="ranking-title" className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <h2 id="ranking-title" className="text-xl font-semibold tracking-tight">
                {t(UI.rankingTitle)}
              </h2>
              <p className="text-sm text-muted-foreground">{t(UI.rankingHint)}</p>
            </div>
            <CityTable data={data} />
          </section>
        </>
      )}
    </div>
  )
}

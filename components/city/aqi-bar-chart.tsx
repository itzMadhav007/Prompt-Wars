'use client'

import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { getCategory, hourOf, type HourPoint } from '@/lib/aqi'
import { CATEGORY_LABEL, formatDay, formatHour, type Bilingual } from '@/lib/i18n'
import { useLang } from '../language-provider'

export function AqiBarChart({
  title,
  summary,
  points,
  showDay = false,
}: {
  title: Bilingual
  summary: Bilingual
  points: HourPoint[]
  showDay?: boolean
}) {
  const { lang, t } = useLang()
  const values = points.map((p) => p.aqi).filter((v): v is number => v != null)
  const min = values.length ? Math.min(...values) : 0
  const max = values.length ? Math.max(...values) : 0

  const tick = (time: string) => {
    if (showDay) return hourOf(time) === 0 ? formatDay(time, lang) : ''
    return hourOf(time) % 6 === 0 ? formatHour(time, lang) : ''
  }

  return (
    <figure className="flex flex-col gap-3 rounded-xl border bg-card p-4">
      <figcaption className="flex flex-col gap-0.5">
        <span className="font-semibold">{t(title)}</span>
        <span className="text-xs text-muted-foreground">
          {t(summary)}: {min}–{max}
        </span>
      </figcaption>
      <div className="h-52" aria-hidden="true">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={points} margin={{ top: 4, right: 4, bottom: 0, left: -24 }}>
            <CartesianGrid vertical={false} stroke="var(--border)" />
            <XAxis
              dataKey="time"
              tickFormatter={tick}
              interval={0}
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }}
            />
            <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }} />
            <Tooltip
              cursor={{ fill: 'var(--muted)' }}
              content={({ active, payload }) => {
                if (!active || !payload?.length) return null
                const p = payload[0].payload as HourPoint
                return (
                  <div className="rounded-md border bg-popover px-3 py-2 text-xs shadow-sm">
                    <div className="font-medium">
                      {formatDay(p.time, lang)}, {formatHour(p.time, lang)}
                    </div>
                    <div>
                      AQI {p.aqi ?? '–'} · {t(CATEGORY_LABEL[getCategory(p.aqi).key])}
                    </div>
                  </div>
                )
              }}
            />
            <Bar dataKey="aqi" radius={[3, 3, 0, 0]}>
              {points.map((p) => (
                <Cell key={p.time} fill={getCategory(p.aqi).color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </figure>
  )
}

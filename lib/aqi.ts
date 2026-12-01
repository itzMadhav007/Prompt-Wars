export type CategoryKey =
  | 'good'
  | 'moderate'
  | 'usg'
  | 'unhealthy'
  | 'veryUnhealthy'
  | 'hazardous'

export type Category = {
  key: CategoryKey
  min: number
  max: number
  color: string
  onColor: string
  soft: string
  ink: string
}

export const CATEGORIES: Category[] = [
  { key: 'good', min: 0, max: 50, color: '#2f9e44', onColor: '#0b1f10', soft: '#dcf5e0', ink: '#1b5e2b' },
  { key: 'moderate', min: 51, max: 100, color: '#e8b400', onColor: '#2b2100', soft: '#fff3c4', ink: '#6e5200' },
  { key: 'usg', min: 101, max: 150, color: '#f08c00', onColor: '#2b1700', soft: '#ffe6cc', ink: '#874600' },
  { key: 'unhealthy', min: 151, max: 200, color: '#d9342b', onColor: '#ffffff', soft: '#fde2e0', ink: '#9b1c1c' },
  { key: 'veryUnhealthy', min: 201, max: 300, color: '#7b2cbf', onColor: '#ffffff', soft: '#efe3fb', ink: '#5a1e91' },
  { key: 'hazardous', min: 301, max: 500, color: '#7f1d1d', onColor: '#ffffff', soft: '#f3dede', ink: '#5c1010' },
]

export function getCategory(aqi: number | null | undefined): Category {
  if (aqi == null || Number.isNaN(aqi)) return CATEGORIES[0]
  return CATEGORIES.find((c) => aqi <= c.max) ?? CATEGORIES[CATEGORIES.length - 1]
}

export type PollutantKey =
  | 'pm2_5'
  | 'pm10'
  | 'nitrogen_dioxide'
  | 'ozone'
  | 'sulphur_dioxide'
  | 'carbon_monoxide'

export const POLLUTANTS: {
  key: PollutantKey
  label: string
  who: number
  whoPeriod: '24h' | '8h'
}[] = [
  { key: 'pm2_5', label: 'PM2.5', who: 15, whoPeriod: '24h' },
  { key: 'pm10', label: 'PM10', who: 45, whoPeriod: '24h' },
  { key: 'nitrogen_dioxide', label: 'NO₂', who: 25, whoPeriod: '24h' },
  { key: 'ozone', label: 'O₃', who: 100, whoPeriod: '8h' },
  { key: 'sulphur_dioxide', label: 'SO₂', who: 40, whoPeriod: '24h' },
  { key: 'carbon_monoxide', label: 'CO', who: 4000, whoPeriod: '24h' },
]

export const POLLUTANT_LABEL = Object.fromEntries(
  POLLUTANTS.map((p) => [p.key, p.label]),
) as Record<PollutantKey, string>

export type HourPoint = {
  time: string
  aqi: number | null
  pm2_5: number | null
  pm10: number | null
}

export type CityAir = {
  slug: string
  time: string
  aqi: number | null
  dominant: PollutantKey
  concentrations: Record<PollutantKey, number | null>
  subAqi: Record<PollutantKey, number | null>
  past24: HourPoint[]
  forecast: HourPoint[]
}

export function hourOf(time: string) {
  return Number.parseInt(time.slice(11, 13), 10)
}

export function bestTimeOutside(air: CityAir) {
  const today = air.time.slice(0, 10)
  const daytime = (p: HourPoint) => {
    const h = hourOf(p.time)
    return h >= 6 && h <= 20 && p.aqi != null
  }
  let candidates = air.forecast.filter((p) => p.time.startsWith(today) && daytime(p))
  let tomorrow = false
  if (candidates.length === 0) {
    const next = air.forecast.find((p) => !p.time.startsWith(today))?.time.slice(0, 10)
    candidates = air.forecast.filter((p) => next && p.time.startsWith(next) && daytime(p))
    tomorrow = true
  }
  if (candidates.length === 0) return null
  const best = candidates.reduce((a, b) => ((b.aqi ?? 999) < (a.aqi ?? 999) ? b : a))
  return { time: best.time, aqi: best.aqi as number, tomorrow }
}

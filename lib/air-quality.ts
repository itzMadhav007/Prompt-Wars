import { CITIES, type City } from './cities'
import type { CityAir, HourPoint, PollutantKey } from './aqi'

const POLLUTANT_KEYS: PollutantKey[] = [
  'pm2_5',
  'pm10',
  'nitrogen_dioxide',
  'ozone',
  'sulphur_dioxide',
  'carbon_monoxide',
]

const CURRENT_FIELDS = [
  'us_aqi',
  ...POLLUTANT_KEYS,
  ...POLLUTANT_KEYS.map((k) => `us_aqi_${k}`),
].join(',')

type ApiResponse = {
  current: Record<string, number | string | null>
  hourly: {
    time: string[]
    us_aqi: (number | null)[]
    pm2_5: (number | null)[]
    pm10: (number | null)[]
  }
}

async function fetchCity(city: City): Promise<CityAir> {
  const params = new URLSearchParams({
    latitude: String(city.lat),
    longitude: String(city.lon),
    current: CURRENT_FIELDS,
    hourly: 'us_aqi,pm2_5,pm10',
    past_days: '1',
    forecast_days: '4',
    timezone: 'Asia/Kolkata',
  })
  const res = await fetch(`https://air-quality-api.open-meteo.com/v1/air-quality?${params}`, {
    next: { revalidate: 600 },
  })
  if (!res.ok) throw new Error(`Open-Meteo ${res.status} for ${city.slug}`)
  const data = (await res.json()) as ApiResponse

  const time = String(data.current.time)
  const currentHour = time.slice(0, 13)
  const points: HourPoint[] = data.hourly.time.map((t, i) => ({
    time: t,
    aqi: data.hourly.us_aqi[i],
    pm2_5: data.hourly.pm2_5[i],
    pm10: data.hourly.pm10[i],
  }))

  const concentrations = {} as Record<PollutantKey, number | null>
  const subAqi = {} as Record<PollutantKey, number | null>
  for (const key of POLLUTANT_KEYS) {
    concentrations[key] = (data.current[key] as number | null) ?? null
    subAqi[key] = (data.current[`us_aqi_${key}`] as number | null) ?? null
  }
  const dominant = POLLUTANT_KEYS.reduce((a, b) => ((subAqi[b] ?? -1) > (subAqi[a] ?? -1) ? b : a))

  return {
    slug: city.slug,
    time,
    aqi: (data.current.us_aqi as number | null) ?? null,
    dominant,
    concentrations,
    subAqi,
    past24: points.filter((p) => p.time.slice(0, 13) <= currentHour).slice(-24),
    forecast: points.filter((p) => p.time.slice(0, 13) > currentHour).slice(0, 72),
  }
}

export async function getAllCityAir(): Promise<CityAir[]> {
  const results = await Promise.allSettled(CITIES.map(fetchCity))
  return results.flatMap((r) => (r.status === 'fulfilled' ? [r.value] : []))
}

export async function getCityAir(slug: string): Promise<CityAir | null> {
  const city = CITIES.find((c) => c.slug === slug)
  if (!city) return null
  try {
    return await fetchCity(city)
  } catch {
    return null
  }
}

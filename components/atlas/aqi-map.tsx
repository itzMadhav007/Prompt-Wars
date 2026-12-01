'use client'

import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import { useRouter } from 'next/navigation'
import { MapContainer, Marker, TileLayer, Tooltip } from 'react-leaflet'
import { CITY_BY_SLUG } from '@/lib/cities'
import { getCategory, type CityAir } from '@/lib/aqi'
import { CATEGORY_LABEL, UI } from '@/lib/i18n'
import { useLang } from '../language-provider'

function pinIcon(aqi: number | null) {
  const cat = getCategory(aqi)
  return L.divIcon({
    className: '',
    html: `<div class="aqi-pin" style="background:${cat.color};color:${cat.onColor}">${aqi ?? '–'}</div>`,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
  })
}

export default function AqiMap({ data }: { data: CityAir[] }) {
  const router = useRouter()
  const { lang, t } = useLang()

  return (
    <div role="region" aria-label={t(UI.mapLabel)} className="h-[420px] overflow-hidden rounded-xl border md:h-[540px]">
      <MapContainer
        center={[10.9, 78.4]}
        zoom={7}
        minZoom={6}
        scrollWheelZoom={false}
        className="size-full"
      >
        <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {data.map((d) => {
          const city = CITY_BY_SLUG[d.slug]
          const name = lang === 'ta' ? city.ta : city.name
          const label = `${name}: AQI ${d.aqi ?? '–'}, ${t(CATEGORY_LABEL[getCategory(d.aqi).key])}`
          return (
            <Marker
              key={d.slug}
              position={[city.lat, city.lon]}
              icon={pinIcon(d.aqi)}
              title={label}
              alt={label}
              keyboard
              eventHandlers={{
                click: () => router.push(`/city/${d.slug}`),
                keypress: (e) => {
                  const key = (e.originalEvent as KeyboardEvent).key
                  if (key === 'Enter' || key === ' ') router.push(`/city/${d.slug}`)
                },
              }}
            >
              <Tooltip direction="top" offset={[0, -18]}>
                <span className="font-medium">{name}</span> · {t(CATEGORY_LABEL[getCategory(d.aqi).key])}
              </Tooltip>
            </Marker>
          )
        })}
      </MapContainer>
    </div>
  )
}

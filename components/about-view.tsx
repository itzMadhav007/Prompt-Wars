'use client'

import { BrainCircuit, Camera, Database, Satellite, TriangleAlert } from 'lucide-react'
import type { Bilingual } from '@/lib/i18n'
import { useLang } from './language-provider'

const DATA_POINTS: Bilingual[] = [
  {
    en: 'Source: Open-Meteo Air Quality API (free, no key), built on the Copernicus Atmosphere Monitoring Service (CAMS) model.',
    ta: 'மூலம்: Open-Meteo காற்றுத் தர API (இலவசம், விசை தேவையில்லை), கோப்பர்நிக்கஸ் வளிமண்டல கண்காணிப்பு சேவை (CAMS) மாதிரியின் அடிப்படையில்.',
  },
  {
    en: '16 cities are fetched in parallel and cached for 10 minutes.',
    ta: '16 நகரங்களின் தரவு ஒரே நேரத்தில் பெறப்பட்டு 10 நிமிடங்கள் சேமிக்கப்படுகிறது.',
  },
  {
    en: 'AQI is shown on the US EPA scale (0–500). Pollutant bars compare concentrations with WHO 2021 air quality guidelines.',
    ta: 'AQI அமெரிக்க EPA அளவுகோலில் (0–500) காட்டப்படுகிறது. மாசுபடுத்திகள் WHO 2021 வழிகாட்டு மதிப்புகளுடன் ஒப்பிடப்படுகின்றன.',
  },
  {
    en: 'Health guidance is rule-based: each AQI category maps to advice for four groups of people.',
    ta: 'சுகாதார ஆலோசனை விதி அடிப்படையிலானது: ஒவ்வொரு AQI வகையும் நான்கு மக்கள் குழுக்களுக்கான ஆலோசனையுடன் இணைக்கப்பட்டுள்ளது.',
  },
]

const LIMITATIONS: Bilingual[] = [
  {
    en: 'Values are modelled estimates, not readings from official CPCB or TNPCB monitoring stations, and can differ from the official Indian AQI.',
    ta: 'மதிப்புகள் மாதிரி மதிப்பீடுகள்; அதிகாரப்பூர்வ CPCB அல்லது TNPCB நிலைய அளவீடுகள் அல்ல. இந்திய AQI-இலிருந்து வேறுபடலாம்.',
  },
  { en: 'Forecasts carry uncertainty.', ta: 'முன்னறிவிப்புகளில் நிச்சயமற்ற தன்மை உண்டு.' },
  {
    en: 'Local hotspots near industrial sites may be under-represented by a regional model.',
    ta: 'தொழிற்சாலைகளுக்கு அருகிலுள்ள உள்ளூர் மாசுப் பகுதிகள் பிராந்திய மாதிரியில் குறைவாகக் காட்டப்படலாம்.',
  },
  {
    en: 'Source-context cards are descriptive and are not real-time emission data.',
    ta: 'மூலப் பின்னணி அட்டைகள் விளக்கமானவை; நேரடி உமிழ்வுத் தரவு அல்ல.',
  },
]

const FUTURE = [
  {
    icon: BrainCircuit,
    title: { en: 'AI-based forecasting', ta: 'AI அடிப்படையிலான முன்னறிவிப்பு' },
    body: {
      en: 'Train a local model on historical station data, weather and traffic patterns to predict air quality several days ahead more accurately than a global model.',
      ta: 'வரலாற்று நிலையத் தரவு, வானிலை, போக்குவரத்து முறைகளைக் கொண்டு உள்ளூர் மாதிரியைப் பயிற்றுவித்து, பல நாட்களுக்கு முன்பே துல்லியமாக முன்னறிவித்தல்.',
    },
  },
  {
    icon: Camera,
    title: { en: 'Citizen reporting & sensors', ta: 'குடிமக்கள் புகார் & உணரிகள்' },
    body: {
      en: 'Let people report smoke, burning, dust or odour with a photo and location, and add low-cost community sensors to fill gaps in the official network.',
      ta: 'புகை, எரிப்பு, தூசி அல்லது துர்நாற்றத்தை புகைப்படம், இருப்பிடத்துடன் புகாரளிக்கவும், குறைந்த விலை சமூக உணரிகளைச் சேர்க்கவும் வசதி.',
    },
  },
  {
    icon: Satellite,
    title: { en: 'Satellite & remote sensing', ta: 'செயற்கைக்கோள் & தொலையுணர்வு' },
    body: {
      en: 'Blend satellite observations of aerosols and NO₂ to better capture industrial plumes and fires.',
      ta: 'தொழிற்சாலைப் புகை, தீ ஆகியவற்றை நன்கு கண்டறிய செயற்கைக்கோள் தரவுகளை இணைத்தல்.',
    },
  },
]

export function AboutView() {
  const { t } = useLang()
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-10 px-4 py-8 md:py-12">
      <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">{t({ en: 'About the data', ta: 'தரவு பற்றி' })}</h1>

      <section aria-labelledby="data-title" className="flex flex-col gap-3">
        <h2 id="data-title" className="flex items-center gap-2 text-xl font-semibold">
          <Database className="size-5 text-primary" aria-hidden="true" />
          {t({ en: 'How it works', ta: 'இது எப்படி செயல்படுகிறது' })}
        </h2>
        <ul className="flex list-disc flex-col gap-2 pl-5 leading-relaxed">
          {DATA_POINTS.map((p) => (
            <li key={p.en}>{t(p)}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="limits-title" className="flex flex-col gap-3 rounded-xl border bg-[#fff3c4]/50 p-5">
        <h2 id="limits-title" className="flex items-center gap-2 text-xl font-semibold">
          <TriangleAlert className="size-5 text-[#874600]" aria-hidden="true" />
          {t({ en: 'Limitations', ta: 'வரம்புகள்' })}
        </h2>
        <ul className="flex list-disc flex-col gap-2 pl-5 leading-relaxed">
          {LIMITATIONS.map((p) => (
            <li key={p.en}>{t(p)}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="future-title" className="flex flex-col gap-4">
        <h2 id="future-title" className="text-xl font-semibold">
          {t({ en: 'Future scope', ta: 'எதிர்கால வாய்ப்புகள்' })}
        </h2>
        <ul className="grid gap-3">
          {FUTURE.map((f) => (
            <li key={f.title.en} className="flex gap-4 rounded-xl border bg-card p-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-secondary-foreground">
                <f.icon className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-semibold">{t(f.title)}</h3>
                <p className="mt-1 text-pretty text-sm leading-relaxed text-muted-foreground">{t(f.body)}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

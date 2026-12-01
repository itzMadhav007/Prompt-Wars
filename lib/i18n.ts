import type { CategoryKey } from './aqi'
import type { SourceKey } from './cities'

export type Lang = 'en' | 'ta'
export type Bilingual = { en: string; ta: string }

export const UI = {
  brand: { en: 'Vaayu TN', ta: 'வாயு TN' },
  tagline: { en: 'Tamil Nadu Air Quality Atlas', ta: 'தமிழ்நாடு காற்றுத் தர அட்லஸ்' },
  navAtlas: { en: 'Atlas', ta: 'அட்லஸ்' },
  navCompare: { en: 'Compare', ta: 'ஒப்பிடு' },
  navAbout: { en: 'About the data', ta: 'தரவு பற்றி' },
  switchLang: { en: 'தமிழ்', ta: 'English' },
  switchLangLabel: { en: 'Switch to Tamil', ta: 'ஆங்கிலத்திற்கு மாற்று' },
  heroTitle: {
    en: 'How clean is the air in your city right now?',
    ta: 'உங்கள் நகரின் காற்று இப்போது எவ்வளவு சுத்தமாக உள்ளது?',
  },
  heroBody: {
    en: 'Live air quality for 16 cities across Tamil Nadu, explained in plain language with health advice for you and your family.',
    ta: 'தமிழ்நாட்டின் 16 நகரங்களுக்கான நேரடி காற்றுத் தரம், உங்களுக்கும் உங்கள் குடும்பத்திற்குமான சுகாதார ஆலோசனையுடன் எளிய மொழியில்.',
  },
  stateAverage: { en: 'State average', ta: 'மாநில சராசரி' },
  cleanest: { en: 'Cleanest air', ta: 'சுத்தமான காற்று' },
  mostPolluted: { en: 'Most polluted', ta: 'அதிக மாசு' },
  updated: { en: 'Updated', ta: 'புதுப்பிக்கப்பட்டது' },
  mapTitle: { en: 'Air quality map', ta: 'காற்றுத் தர வரைபடம்' },
  mapHint: {
    en: 'Select a city marker to open its detailed page.',
    ta: 'விரிவான பக்கத்தைத் திறக்க நகரக் குறியைத் தேர்ந்தெடுக்கவும்.',
  },
  mapLabel: {
    en: 'Map of Tamil Nadu with AQI markers for each city',
    ta: 'ஒவ்வொரு நகரத்திற்கும் AQI குறிகளுடன் தமிழ்நாடு வரைபடம்',
  },
  rankingTitle: { en: 'City ranking', ta: 'நகர தரவரிசை' },
  rankingHint: {
    en: 'Select a column header to sort. Lower AQI means cleaner air.',
    ta: 'வரிசைப்படுத்த நெடுவரிசைத் தலைப்பைத் தேர்ந்தெடுக்கவும். குறைந்த AQI என்றால் சுத்தமான காற்று.',
  },
  city: { en: 'City', ta: 'நகரம்' },
  aqi: { en: 'AQI', ta: 'AQI' },
  dominant: { en: 'Main pollutant', ta: 'முதன்மை மாசுபடுத்தி' },
  trend24: { en: 'Last 24 hours', ta: 'கடந்த 24 மணி' },
  rank: { en: '#', ta: '#' },
  legend: { en: 'US AQI scale', ta: 'US AQI அளவுகோல்' },
  backToAtlas: { en: 'Back to atlas', ta: 'அட்லஸுக்குத் திரும்பு' },
  currentAqi: { en: 'Current AQI', ta: 'தற்போதைய AQI' },
  dominantIs: { en: 'Main pollutant', ta: 'முதன்மை மாசுபடுத்தி' },
  pollutantsTitle: { en: 'Pollutants vs WHO guideline', ta: 'மாசுபடுத்திகள் vs WHO வழிகாட்டு மதிப்பு' },
  pollutantsHint: {
    en: 'Bars show current concentration as a share of the WHO 2021 guideline. The marker line is the guideline.',
    ta: 'தற்போதைய செறிவு WHO 2021 வழிகாட்டு மதிப்பின் விகிதமாகக் காட்டப்படுகிறது. கோடு வழிகாட்டு மதிப்பைக் குறிக்கிறது.',
  },
  timesGuideline: { en: '× guideline', ta: '× வழிகாட்டு மதிப்பு' },
  withinGuideline: { en: 'Within guideline', ta: 'வழிகாட்டு மதிப்புக்குள்' },
  aboveGuideline: { en: 'Above guideline', ta: 'வழிகாட்டு மதிப்புக்கு மேல்' },
  guideline: { en: 'WHO', ta: 'WHO' },
  chart24Title: { en: 'Past 24 hours', ta: 'கடந்த 24 மணி நேரம்' },
  chart3dTitle: { en: 'Next 3 days forecast', ta: 'அடுத்த 3 நாள் முன்னறிவிப்பு' },
  chartSummary24: {
    en: 'Hourly AQI over the past 24 hours. Range',
    ta: 'கடந்த 24 மணி நேர AQI. வரம்பு',
  },
  chartSummary3d: {
    en: 'Hourly AQI forecast for the next 72 hours. Range',
    ta: 'அடுத்த 72 மணி நேர AQI முன்னறிவிப்பு. வரம்பு',
  },
  healthTitle: { en: 'Health guidance', ta: 'சுகாதார வழிகாட்டல்' },
  healthHint: {
    en: 'Advice updates automatically with the AQI category.',
    ta: 'AQI வகைக்கு ஏற்ப ஆலோசனை தானாகவே மாறும்.',
  },
  bestTimeTitle: { en: 'Best time to go outside', ta: 'வெளியே செல்ல சிறந்த நேரம்' },
  bestTimeToday: { en: 'today', ta: 'இன்று' },
  bestTimeTomorrow: { en: 'tomorrow', ta: 'நாளை' },
  bestTimeBody: {
    en: 'Based on the hourly forecast between 6 AM and 9 PM.',
    ta: 'காலை 6 முதல் இரவு 9 வரையிலான மணிநேர முன்னறிவிப்பின் அடிப்படையில்.',
  },
  forecastAqi: { en: 'Forecast AQI', ta: 'முன்னறிவிப்பு AQI' },
  contextTitle: { en: 'Known local sources', ta: 'அறியப்பட்ட உள்ளூர் மூலங்கள்' },
  contextBadge: {
    en: 'General context, not live measurements',
    ta: 'பொதுவான பின்னணி, நேரடி அளவீடுகள் அல்ல',
  },
  compareTitle: { en: 'Compare cities', ta: 'நகரங்களை ஒப்பிடு' },
  compareBody: {
    en: 'Choose up to 4 cities to compare their current air and 3-day outlook side by side.',
    ta: 'தற்போதைய காற்று மற்றும் 3 நாள் முன்னறிவிப்பை ஒப்பிட 4 நகரங்கள் வரை தேர்ந்தெடுக்கவும்.',
  },
  selected: { en: 'selected', ta: 'தேர்ந்தெடுக்கப்பட்டவை' },
  maxReached: { en: 'Maximum of 4 cities reached', ta: 'அதிகபட்சம் 4 நகரங்கள்' },
  compareEmpty: {
    en: 'Select at least one city to start comparing.',
    ta: 'ஒப்பிடத் தொடங்க குறைந்தது ஒரு நகரத்தைத் தேர்ந்தெடுக்கவும்.',
  },
  forecastCompare: { en: 'AQI forecast, next 72 hours', ta: 'AQI முன்னறிவிப்பு, அடுத்த 72 மணி' },
  pollutant: { en: 'Pollutant', ta: 'மாசுபடுத்தி' },
  viewCity: { en: 'View city', ta: 'நகரத்தைப் பார்' },
  limitationsShort: {
    en: 'Modelled estimates (Open-Meteo / CAMS) on the US AQI scale. Not official CPCB or TNPCB station readings.',
    ta: 'US AQI அளவுகோலில் மாதிரி மதிப்பீடுகள் (Open-Meteo / CAMS). அதிகாரப்பூர்வ CPCB அல்லது TNPCB நிலைய அளவீடுகள் அல்ல.',
  },
  learnMore: { en: 'Read about the data', ta: 'தரவு பற்றி படிக்கவும்' },
  dataError: {
    en: 'Live data could not be loaded right now. Please try again in a few minutes.',
    ta: 'நேரடித் தரவை இப்போது ஏற்ற முடியவில்லை. சில நிமிடங்களில் மீண்டும் முயற்சிக்கவும்.',
  },
  footer: {
    en: 'Data: Open-Meteo Air Quality API (CAMS). Refreshed every 10 minutes.',
    ta: 'தரவு: Open-Meteo காற்றுத் தர API (CAMS). ஒவ்வொரு 10 நிமிடத்திற்கும் புதுப்பிக்கப்படுகிறது.',
  },
} satisfies Record<string, Bilingual>

export const CATEGORY_LABEL: Record<CategoryKey, Bilingual> = {
  good: { en: 'Good', ta: 'நல்லது' },
  moderate: { en: 'Moderate', ta: 'மிதமானது' },
  usg: { en: 'Unhealthy for sensitive groups', ta: 'உணர்திறன் உள்ளவர்களுக்கு ஆரோக்கியமற்றது' },
  unhealthy: { en: 'Unhealthy', ta: 'ஆரோக்கியமற்றது' },
  veryUnhealthy: { en: 'Very unhealthy', ta: 'மிகவும் ஆரோக்கியமற்றது' },
  hazardous: { en: 'Hazardous', ta: 'அபாயகரமானது' },
}

export const CATEGORY_SUMMARY: Record<CategoryKey, Bilingual> = {
  good: { en: 'Air is clean and poses little or no risk.', ta: 'காற்று சுத்தமாக உள்ளது; ஆபத்து மிகக் குறைவு.' },
  moderate: {
    en: 'Acceptable, though a few very sensitive people may be affected.',
    ta: 'ஏற்கத்தக்கது; மிகக் குறைந்த உணர்திறன் உள்ளவர்கள் பாதிக்கப்படலாம்.',
  },
  usg: {
    en: 'Children, older adults and people with lung or heart conditions may be affected.',
    ta: 'குழந்தைகள், முதியோர், நுரையீரல் அல்லது இதய நோய் உள்ளவர்கள் பாதிக்கப்படலாம்.',
  },
  unhealthy: {
    en: 'Everyone may begin to feel health effects.',
    ta: 'அனைவருக்கும் உடல்நலப் பாதிப்பு ஏற்படத் தொடங்கலாம்.',
  },
  veryUnhealthy: {
    en: 'Health alert: increased risk for everyone.',
    ta: 'சுகாதார எச்சரிக்கை: அனைவருக்கும் அதிக ஆபத்து.',
  },
  hazardous: {
    en: 'Emergency conditions affecting the whole population.',
    ta: 'முழு மக்களையும் பாதிக்கும் அவசர நிலை.',
  },
}

export type GroupKey = 'general' | 'sensitive' | 'outdoorWorkers' | 'exercise'

export const GROUPS: { key: GroupKey; label: Bilingual; who: Bilingual }[] = [
  {
    key: 'general',
    label: { en: 'General public', ta: 'பொதுமக்கள்' },
    who: { en: 'Healthy adults', ta: 'ஆரோக்கியமான பெரியவர்கள்' },
  },
  {
    key: 'sensitive',
    label: { en: 'Sensitive groups', ta: 'உணர்திறன் உள்ளவர்கள்' },
    who: {
      en: 'Children, older adults, asthma or heart conditions',
      ta: 'குழந்தைகள், முதியோர், ஆஸ்துமா அல்லது இதய நோய் உள்ளவர்கள்',
    },
  },
  {
    key: 'outdoorWorkers',
    label: { en: 'Outdoor workers', ta: 'வெளிப்புறத் தொழிலாளர்கள்' },
    who: {
      en: 'Traffic police, vendors, construction and delivery workers',
      ta: 'போக்குவரத்து காவலர்கள், வியாபாரிகள், கட்டுமான மற்றும் விநியோகத் தொழிலாளர்கள்',
    },
  },
  {
    key: 'exercise',
    label: { en: 'Exercise & sport', ta: 'உடற்பயிற்சி & விளையாட்டு' },
    who: { en: 'Runners, cyclists, school sports', ta: 'ஓட்டம், சைக்கிள், பள்ளி விளையாட்டு' },
  },
]

export const ADVICE: Record<CategoryKey, Record<GroupKey, Bilingual>> = {
  good: {
    general: {
      en: 'Air quality is good. Enjoy outdoor activities.',
      ta: 'காற்றின் தரம் நன்றாக உள்ளது. வெளிப்புறச் செயல்பாடுகளை மகிழ்ச்சியுடன் செய்யுங்கள்.',
    },
    sensitive: {
      en: 'No precautions needed. A good time for fresh air.',
      ta: 'எந்த முன்னெச்சரிக்கையும் தேவையில்லை. சுத்தமான காற்றை அனுபவிக்க நல்ல நேரம்.',
    },
    outdoorWorkers: {
      en: 'Normal work schedules are fine. Stay hydrated in the heat.',
      ta: 'வழக்கமான வேலை நேரம் பாதுகாப்பானது. வெப்பத்தில் போதுமான நீர் அருந்துங்கள்.',
    },
    exercise: {
      en: 'Ideal conditions for running, cycling and sports.',
      ta: 'ஓட்டம், சைக்கிள் ஓட்டுதல், விளையாட்டுகளுக்கு ஏற்ற நிலை.',
    },
  },
  moderate: {
    general: {
      en: 'Acceptable for most people. Unusually sensitive people should watch for symptoms.',
      ta: 'பெரும்பாலானோருக்கு ஏற்றது. அதிக உணர்திறன் உள்ளவர்கள் அறிகுறிகளைக் கவனிக்கவும்.',
    },
    sensitive: {
      en: 'Consider shortening long or intense outdoor activity if you cough or feel short of breath.',
      ta: 'இருமல் அல்லது மூச்சுத் திணறல் இருந்தால் நீண்ட வெளிப்புறச் செயல்பாடுகளைக் குறைக்கவும்.',
    },
    outdoorWorkers: {
      en: 'Take regular breaks in shaded areas away from heavy traffic.',
      ta: 'அதிக போக்குவரத்து இல்லாத நிழலான இடங்களில் அடிக்கடி இடைவேளை எடுங்கள்.',
    },
    exercise: {
      en: 'Fine to exercise; prefer parks and beaches over busy roads.',
      ta: 'உடற்பயிற்சி செய்யலாம்; பரபரப்பான சாலைகளை விட பூங்காக்கள், கடற்கரைகளைத் தேர்ந்தெடுக்கவும்.',
    },
  },
  usg: {
    general: {
      en: 'Most people are fine, but reduce prolonged heavy exertion outdoors.',
      ta: 'பெரும்பாலானோருக்கு பாதிப்பு குறைவு, ஆனால் நீண்ட நேரக் கடின உழைப்பைக் குறைக்கவும்.',
    },
    sensitive: {
      en: 'Limit time outdoors and keep inhalers or medicines handy.',
      ta: 'வெளியே இருக்கும் நேரத்தைக் குறைத்து, இன்ஹேலர் அல்லது மருந்துகளைக் கையில் வைத்திருக்கவும்.',
    },
    outdoorWorkers: {
      en: 'Wear a well-fitted N95 mask during heavy work and rotate tasks.',
      ta: 'கடின வேலையின்போது சரியாகப் பொருந்தும் N95 முகக்கவசம் அணிந்து, பணிகளை மாற்றி மாற்றிச் செய்யுங்கள்.',
    },
    exercise: {
      en: 'Move intense workouts indoors or to the cleanest hours of the day.',
      ta: 'கடினமான உடற்பயிற்சியை உள்ளரங்கில் அல்லது காற்று சுத்தமான நேரத்தில் செய்யுங்கள்.',
    },
  },
  unhealthy: {
    general: {
      en: 'Limit time outdoors and keep windows closed during peak hours.',
      ta: 'வெளியே இருக்கும் நேரத்தைக் குறைத்து, உச்ச நேரங்களில் ஜன்னல்களை மூடி வையுங்கள்.',
    },
    sensitive: {
      en: 'Avoid outdoor activity. Stay indoors and follow your medical action plan.',
      ta: 'வெளிப்புறச் செயல்பாடுகளைத் தவிர்க்கவும். வீட்டிற்குள் இருந்து மருத்துவர் ஆலோசனையைப் பின்பற்றவும்.',
    },
    outdoorWorkers: {
      en: 'Wear an N95 mask, take frequent indoor breaks and reduce heavy labour.',
      ta: 'N95 முகக்கவசம் அணிந்து, அடிக்கடி உள்ளே ஓய்வெடுத்து, கடின வேலையைக் குறைக்கவும்.',
    },
    exercise: {
      en: 'Skip outdoor workouts today; exercise indoors instead.',
      ta: 'இன்று வெளிப்புற உடற்பயிற்சியைத் தவிர்த்து உள்ளே செய்யுங்கள்.',
    },
  },
  veryUnhealthy: {
    general: {
      en: 'Avoid prolonged outdoor exposure. Use an air purifier if available.',
      ta: 'நீண்ட நேரம் வெளியே இருப்பதைத் தவிர்க்கவும். காற்றுச் சுத்திகரிப்பான் இருந்தால் பயன்படுத்தவும்.',
    },
    sensitive: {
      en: 'Stay indoors with windows closed. Seek medical help if symptoms worsen.',
      ta: 'ஜன்னல்களை மூடி வீட்டிற்குள் இருங்கள். அறிகுறிகள் மோசமானால் மருத்துவ உதவியை நாடுங்கள்.',
    },
    outdoorWorkers: {
      en: 'Postpone non-essential outdoor work; employers should provide masks and shelter.',
      ta: 'அவசியமற்ற வெளிப்புற வேலைகளை ஒத்திவைக்கவும்; முதலாளிகள் முகக்கவசமும் தங்குமிடமும் வழங்க வேண்டும்.',
    },
    exercise: {
      en: 'Avoid all outdoor exercise.',
      ta: 'அனைத்து வெளிப்புற உடற்பயிற்சிகளையும் தவிர்க்கவும்.',
    },
  },
  hazardous: {
    general: {
      en: 'Emergency conditions: everyone should stay indoors.',
      ta: 'அவசர நிலை: அனைவரும் வீட்டிற்குள் இருக்க வேண்டும்.',
    },
    sensitive: {
      en: 'Remain in a clean indoor room and contact a doctor at the first sign of breathing difficulty.',
      ta: 'சுத்தமான அறையில் இருங்கள்; மூச்சுத் திணறலின் முதல் அறிகுறியிலேயே மருத்துவரை அணுகுங்கள்.',
    },
    outdoorWorkers: { en: 'Stop outdoor work.', ta: 'வெளிப்புற வேலையை நிறுத்தவும்.' },
    exercise: {
      en: 'No physical exertion outdoors.',
      ta: 'வெளியே எந்த உடல் உழைப்பும் வேண்டாம்.',
    },
  },
}

export const SOURCES: Record<SourceKey, { label: Bilingual; body: Bilingual }> = {
  traffic: {
    label: { en: 'Vehicle traffic', ta: 'வாகனப் போக்குவரத்து' },
    body: {
      en: 'Exhaust from cars, buses and two-wheelers raises NO₂ and PM2.5, especially at rush hour.',
      ta: 'கார்கள், பேருந்துகள், இருசக்கர வாகனங்களின் புகை, குறிப்பாக நெரிசல் நேரத்தில், NO₂ மற்றும் PM2.5-ஐ உயர்த்துகிறது.',
    },
  },
  industry: {
    label: { en: 'Industrial emissions', ta: 'தொழிற்சாலை உமிழ்வுகள்' },
    body: {
      en: 'Refineries, chemical and manufacturing units emit SO₂, NO₂ and particulates.',
      ta: 'சுத்திகரிப்பு, இரசாயன மற்றும் உற்பத்தி ஆலைகள் SO₂, NO₂, நுண்துகள்களை வெளியிடுகின்றன.',
    },
  },
  port: {
    label: { en: 'Port & shipping', ta: 'துறைமுகம் & கப்பல் போக்குவரத்து' },
    body: {
      en: 'Ship engines, cargo handling and heavy trucks add sulphur and diesel particulates.',
      ta: 'கப்பல் இயந்திரங்கள், சரக்குக் கையாளுதல், கனரக லாரிகள் கந்தகம் மற்றும் டீசல் நுண்துகள்களைச் சேர்க்கின்றன.',
    },
  },
  power: {
    label: { en: 'Thermal power', ta: 'அனல் மின் நிலையங்கள்' },
    body: {
      en: 'Coal and lignite plants release SO₂, NOx and fly ash.',
      ta: 'நிலக்கரி மற்றும் பழுப்பு நிலக்கரி ஆலைகள் SO₂, NOx மற்றும் சாம்பலை வெளியிடுகின்றன.',
    },
  },
  construction: {
    label: { en: 'Construction & road dust', ta: 'கட்டுமானம் & சாலைத் தூசி' },
    body: {
      en: 'Building work and unpaved roads raise coarse PM10.',
      ta: 'கட்டுமானப் பணிகளும் மண் சாலைகளும் PM10 தூசியை அதிகரிக்கின்றன.',
    },
  },
  textile: {
    label: { en: 'Textile & dyeing units', ta: 'ஜவுளி & சாயத் தொழில்' },
    body: {
      en: 'Boilers burning wood and coal in textile clusters add smoke.',
      ta: 'ஜவுளித் தொழில் மையங்களில் விறகு, நிலக்கரி எரிக்கும் கொதிகலன்கள் புகையைச் சேர்க்கின்றன.',
    },
  },
  biomass: {
    label: { en: 'Biomass & waste burning', ta: 'உயிரி & குப்பை எரிப்பு' },
    body: {
      en: 'Open burning of crop residue and garbage spikes PM2.5 locally.',
      ta: 'பயிர்க் கழிவுகள், குப்பைகளைத் திறந்தவெளியில் எரிப்பது PM2.5-ஐ உயர்த்துகிறது.',
    },
  },
  quarry: {
    label: { en: 'Quarrying & mining', ta: 'கல் குவாரி & சுரங்கம்' },
    body: {
      en: 'Stone crushing and mining release fine mineral dust.',
      ta: 'கல் உடைத்தல், சுரங்கப் பணிகள் நுண்ணிய கனிமத் தூசியை வெளியிடுகின்றன.',
    },
  },
}

export function formatHour(time: string, lang: Lang) {
  const h = Number.parseInt(time.slice(11, 13), 10)
  const h12 = h % 12 || 12
  if (lang === 'ta') {
    const part = h < 12 ? 'காலை' : h < 16 ? 'மதியம்' : h < 19 ? 'மாலை' : 'இரவு'
    return `${part} ${h12} மணி`
  }
  return `${h12} ${h < 12 ? 'AM' : 'PM'}`
}

const MONTHS_TA = ['ஜன', 'பிப்', 'மார்', 'ஏப்', 'மே', 'ஜூன்', 'ஜூலை', 'ஆக', 'செப்', 'அக்', 'நவ', 'டிச']
const MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export function formatDay(time: string, lang: Lang) {
  const month = Number.parseInt(time.slice(5, 7), 10) - 1
  const day = Number.parseInt(time.slice(8, 10), 10)
  return `${day} ${(lang === 'ta' ? MONTHS_TA : MONTHS_EN)[month]}`
}

export function formatUpdated(time: string, lang: Lang) {
  return `${formatDay(time, lang)}, ${time.slice(11, 16)} IST`
}

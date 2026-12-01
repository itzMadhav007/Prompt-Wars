export type SourceKey =
  | 'traffic'
  | 'industry'
  | 'port'
  | 'power'
  | 'construction'
  | 'textile'
  | 'biomass'
  | 'quarry'

export type City = {
  slug: string
  name: string
  ta: string
  lat: number
  lon: number
  sources: SourceKey[]
  note: { en: string; ta: string }
}

export const CITIES: City[] = [
  {
    slug: 'chennai',
    name: 'Chennai',
    ta: 'சென்னை',
    lat: 13.0827,
    lon: 80.2707,
    sources: ['traffic', 'port', 'industry', 'power', 'construction'],
    note: {
      en: 'Dense traffic, the Chennai and Ennore ports, and the Ennore–Manali industrial belt in the north.',
      ta: 'அடர்ந்த போக்குவரத்து, சென்னை மற்றும் எண்ணூர் துறைமுகங்கள், வடக்கில் எண்ணூர்–மணலி தொழில் பகுதி.',
    },
  },
  {
    slug: 'coimbatore',
    name: 'Coimbatore',
    ta: 'கோயம்புத்தூர்',
    lat: 11.0168,
    lon: 76.9558,
    sources: ['traffic', 'industry', 'construction'],
    note: {
      en: 'Engineering, foundry and pump industries alongside growing traffic.',
      ta: 'பொறியியல், வார்ப்பு, பம்ப் தொழில்கள் மற்றும் அதிகரிக்கும் போக்குவரத்து.',
    },
  },
  {
    slug: 'madurai',
    name: 'Madurai',
    ta: 'மதுரை',
    lat: 9.9252,
    lon: 78.1198,
    sources: ['traffic', 'construction', 'biomass'],
    note: {
      en: 'Heavy city-centre traffic and road dust around the temple town.',
      ta: 'கோயில் நகரின் மையப் பகுதியில் அதிக போக்குவரத்து மற்றும் சாலைத் தூசி.',
    },
  },
  {
    slug: 'tiruchirappalli',
    name: 'Tiruchirappalli',
    ta: 'திருச்சிராப்பள்ளி',
    lat: 10.7905,
    lon: 78.7047,
    sources: ['traffic', 'industry', 'construction'],
    note: {
      en: 'The BHEL industrial complex and highway traffic.',
      ta: 'பெல் (BHEL) தொழில் வளாகம் மற்றும் நெடுஞ்சாலைப் போக்குவரத்து.',
    },
  },
  {
    slug: 'salem',
    name: 'Salem',
    ta: 'சேலம்',
    lat: 11.6643,
    lon: 78.146,
    sources: ['industry', 'quarry', 'traffic'],
    note: {
      en: 'Steel plant, magnesite mining and stone quarries.',
      ta: 'எஃகு ஆலை, மேக்னசைட் சுரங்கம் மற்றும் கல் குவாரிகள்.',
    },
  },
  {
    slug: 'tirunelveli',
    name: 'Tirunelveli',
    ta: 'திருநெல்வேலி',
    lat: 8.7139,
    lon: 77.7567,
    sources: ['traffic', 'quarry', 'biomass'],
    note: {
      en: 'Highway traffic, nearby quarries and seasonal burning.',
      ta: 'நெடுஞ்சாலைப் போக்குவரத்து, அருகிலுள்ள குவாரிகள், பருவகால எரிப்பு.',
    },
  },
  {
    slug: 'tiruppur',
    name: 'Tiruppur',
    ta: 'திருப்பூர்',
    lat: 11.1085,
    lon: 77.3411,
    sources: ['textile', 'traffic', 'biomass'],
    note: {
      en: 'Knitwear hub with many textile and dyeing units.',
      ta: 'பின்னலாடை மையம்; ஏராளமான ஜவுளி மற்றும் சாய ஆலைகள்.',
    },
  },
  {
    slug: 'vellore',
    name: 'Vellore',
    ta: 'வேலூர்',
    lat: 12.9165,
    lon: 79.1325,
    sources: ['traffic', 'industry', 'construction'],
    note: {
      en: 'Leather tanneries in the district and highway traffic.',
      ta: 'மாவட்டத்தில் தோல் பதனிடும் ஆலைகள், நெடுஞ்சாலைப் போக்குவரத்து.',
    },
  },
  {
    slug: 'erode',
    name: 'Erode',
    ta: 'ஈரோடு',
    lat: 11.341,
    lon: 77.7172,
    sources: ['textile', 'industry', 'traffic'],
    note: {
      en: 'Textile processing, with sugar and paper mills nearby.',
      ta: 'ஜவுளி பதப்படுத்துதல், அருகிலுள்ள சர்க்கரை மற்றும் காகித ஆலைகள்.',
    },
  },
  {
    slug: 'thoothukudi',
    name: 'Thoothukudi',
    ta: 'தூத்துக்குடி',
    lat: 8.7642,
    lon: 78.1348,
    sources: ['port', 'power', 'industry'],
    note: {
      en: 'V.O. Chidambaranar port, thermal power stations and chemical industries.',
      ta: 'வ.உ.சி. துறைமுகம், அனல் மின் நிலையங்கள், இரசாயனத் தொழிற்சாலைகள்.',
    },
  },
  {
    slug: 'thanjavur',
    name: 'Thanjavur',
    ta: 'தஞ்சாவூர்',
    lat: 10.787,
    lon: 79.1378,
    sources: ['biomass', 'traffic'],
    note: {
      en: 'Delta farmland with seasonal crop-residue burning.',
      ta: 'டெல்டா விவசாய நிலங்களில் பருவகாலப் பயிர்க் கழிவு எரிப்பு.',
    },
  },
  {
    slug: 'dindigul',
    name: 'Dindigul',
    ta: 'திண்டுக்கல்',
    lat: 10.3624,
    lon: 77.9695,
    sources: ['industry', 'traffic', 'quarry'],
    note: {
      en: 'Tanneries, spinning mills and highway traffic.',
      ta: 'தோல் பதனிடும் ஆலைகள், நூற்பாலைகள், நெடுஞ்சாலைப் போக்குவரத்து.',
    },
  },
  {
    slug: 'cuddalore',
    name: 'Cuddalore',
    ta: 'கடலூர்',
    lat: 11.748,
    lon: 79.7714,
    sources: ['industry', 'power', 'port'],
    note: {
      en: 'SIPCOT chemical industrial estate, with Neyveli lignite plants nearby.',
      ta: 'சிப்காட் இரசாயனத் தொழில் பேட்டை, அருகிலுள்ள நெய்வேலி பழுப்பு நிலக்கரி ஆலைகள்.',
    },
  },
  {
    slug: 'kanchipuram',
    name: 'Kanchipuram',
    ta: 'காஞ்சிபுரம்',
    lat: 12.8342,
    lon: 79.7036,
    sources: ['industry', 'construction', 'traffic'],
    note: {
      en: 'Part of the Sriperumbudur–Oragadam automobile and electronics corridor.',
      ta: 'ஸ்ரீபெரும்புதூர்–ஒரகடம் வாகன மற்றும் மின்னணு தொழில் பாதையின் ஒரு பகுதி.',
    },
  },
  {
    slug: 'hosur',
    name: 'Hosur',
    ta: 'ஓசூர்',
    lat: 12.7409,
    lon: 77.8253,
    sources: ['industry', 'traffic', 'construction'],
    note: {
      en: 'Automobile and manufacturing hub near Bengaluru.',
      ta: 'பெங்களூரு அருகிலுள்ள வாகன மற்றும் உற்பத்தி மையம்.',
    },
  },
  {
    slug: 'nagercoil',
    name: 'Nagercoil',
    ta: 'நாகர்கோவில்',
    lat: 8.1833,
    lon: 77.4119,
    sources: ['traffic', 'biomass'],
    note: {
      en: 'Coastal town; mostly local traffic and waste burning.',
      ta: 'கடலோர நகரம்; பெரும்பாலும் உள்ளூர் போக்குவரத்து மற்றும் குப்பை எரிப்பு.',
    },
  },
]

export const CITY_BY_SLUG = Object.fromEntries(CITIES.map((c) => [c.slug, c])) as Record<
  string,
  City
>

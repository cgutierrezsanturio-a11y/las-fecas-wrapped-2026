export const FRIENDS = [
  'Cande',
  'Cata Bocci',
  'Ro',
  'Pili',
  'Magui',
  'Celi',
  'Cata Quian',
  'Romi',
] as const

export type Friend = (typeof FRIENDS)[number]

export const TOTALS = {
  messages: 12503,
  activeDays: 238,
  audios: 409,
  photos: 524,
  stickers: 354,
  polls: 20,
  from: '1 de enero',
  to: '19 de diciembre',
} as const

export const RANKING = [
  { name: 'Cande', messages: 3162, pct: 25.3 },
  { name: 'Pili', messages: 2333, pct: 18.7 },
  { name: 'Ro', messages: 2275, pct: 18.2 },
  { name: 'Cata Bocci', messages: 1727, pct: 13.8 },
  { name: 'Magui', messages: 1247, pct: 10.0 },
  { name: 'Celi', messages: 1063, pct: 8.5 },
  { name: 'Cata Quian', messages: 593, pct: 4.7 },
  { name: 'Romi', messages: 103, pct: 0.8 },
] as const

export const CELI_MENTIONS = 23

export const RECORD_DAY = {
  date: '8 de noviembre',
  messages: 267,
  quote: 'Ya me siento protegida 🙏🏽',
  author: 'Cande',
} as const

export const BURST = {
  date: '2 de agosto',
  time: '20:32',
  messages: 30,
  seconds: 80,
  rate: 22.5,
} as const

export const SCHEDULE = [
  { label: 'Mediodía / tarde', hours: '12–18 h', pct: 40.7 },
  { label: 'Tarde / noche', hours: '18–24 h', pct: 36.0 },
  { label: 'Mañana', hours: '06–12 h', pct: 16.8 },
  { label: 'Madrugada', hours: '00–06 h', pct: 6.6 },
] as const

export const WORK_HOURS_PCT = 38.6
export const FRIDAY_MESSAGES = 2445

export const SILENCE = {
  days: 7,
  hours: 2,
  minutes: 19,
  from: '26/06',
  to: '03/07',
  silentHours: 170,
  bubbles: [
    { author: 'Cande', text: 'Alguna quiere ir mañana al ecopatque' },
    {
      author: 'Cata Bocci',
      text: 'con que fin? jajajajaja creo que nunca me propusierin un programa tan poco tentador',
    },
    { author: 'Celi', text: 'queres comer un acai no mientas' },
  ],
  breaker: {
    author: 'Ro',
    lines: ['Soy yo', 'O', 'Depaul camina'],
  },
} as const

export const AWARDS = [
  {
    emoji: '🎙️',
    title: 'La Podcaster',
    winner: 'Cande',
    detail: '160 de los 409 audios del año (39% del podcast oficial).',
  },
  {
    emoji: '💥',
    title: 'La Metralleta',
    winner: 'Magui',
    detail:
      '2,22 mensajes seguidos por ráfaga. Récord: 31 seguidos con fotos y 17 seguidos de puro texto.',
  },
  {
    emoji: '🦉',
    title: 'La Nocturna',
    winner: 'Pili',
    detail:
      '226 mensajes entre las 00:00 y las 05:00 (casi 10% de todo lo que escribe).',
  },
  {
    emoji: '🌅',
    title: 'La Madrugadora',
    winner: 'Cande',
    detail: '21 mensajes antes de las 8 am y abrió el día 69 veces.',
  },
  {
    emoji: '🎯',
    title: 'La Francotiradora',
    winner: 'Romi',
    detail: 'Solo 103 mensajes en el año (0,8%), pero quirúrgicos.',
  },
  {
    emoji: '🔥',
    title: 'Las Iniciadoras',
    winner: 'Cande & Ro',
    detail:
      'Empate técnico: las que siempre reviven el chat tras horas de silencio.',
  },
] as const

export const DICTIONARY = {
  hero: 'LPM',
  variants: 'lrpm · lpmmm',
  count: 210,
  days: 104,
  candeCount: 73,
  signatures: [
    { name: 'Cande', words: ['lrpm', 'nono chicas'] },
    { name: 'Cata Bocci', words: ['obvio'] },
    { name: 'Ro', words: ['toy', 'marga'] },
    { name: 'Pili', words: ['mal', 'lpm'] },
    { name: 'Magui', words: ['love', 'lit'] },
    { name: 'Celi', words: ['seba'] },
    { name: 'Cata Quian', words: ['amiga'] },
  ],
} as const

export const LAUGHS = {
  record: 'JAJAJAJAJAJAJJAJAJAJAJAJAJAJJAJAJAJAJAJAJ',
  chars: 41,
  author: 'Pili',
  date: '11/09',
  piliTotal: 179,
  celiRate: 16.6,
  piliRate: 7.7,
} as const

export const HANGOUTS = {
  attempts: 27,
  days: 25,
  roAttempts: 11,
  polls: 20,
  pollWinner: 'no puedo las odio',
  pollVotes: 4,
} as const

export const CELEBRATION = {
  date: '13 de julio',
  time: '20:44',
  magui: ['les cuento', 'quede en rappi!!!'],
  replies: [
    'VAMOOOOOO',
    'Naaaaa CRACK… Se festeja',
    'GENIAAAA',
    'hay q festejaaar',
  ],
  jumped: '6 de las 7',
} as const

export const QUIZ = [
  { quote: 'Que gracioso que se llame papamovil', answer: 'Cande' },
  {
    quote:
      'vivi 10 dias con gekos en el cuarto en peru y una lauchita que le pusimos martita',
    answer: 'Cata Bocci',
  },
  {
    quote: 'Porque dormirme con el pelo mojado es 100000 veces peor',
    answer: 'Ro',
  },
  {
    quote: 'Yo me saque turno para hacerme las manos 9 am, soy mi peor enemiga',
    answer: 'Pili',
  },
  {
    quote:
      'chicas yo me quede dormida para ese partido / pero fue mejor porque perdimos, soy suerte!!!!',
    answer: 'Magui',
  },
  {
    quote: 'yo tuve una pesadilla / me salían rulos jajajajjajslp',
    answer: 'Celi',
  },
  {
    quote: 'Prometí que iba a hacer la caminata a lujan / Ahora la tengo que hacer lpm',
    answer: 'Cata Quian',
  },
  {
    quote: 'Bueno me cancelaron ya 4 ubers ya - pidanme lo q seaa',
    answer: 'Romi',
  },
] as const

export const SLIDE_COUNT = 12

export type Palette = {
  bg: string
  fg: string
  accent: string
  accent2: string
  card: string
  muted: string
  shape: string
  shape2: string
}

export const PALETTES: Palette[] = [
  {
    bg: '#070707',
    fg: '#F4FFD0',
    accent: '#C8FF00',
    accent2: '#FFFFFF',
    card: '#141414',
    muted: '#C8FF00',
    shape: '#C8FF00',
    shape2: '#1DB954',
  },
  {
    bg: '#1D0B3B',
    fg: '#FFF4FB',
    accent: '#FF2E88',
    accent2: '#FFD6EA',
    card: '#2A1254',
    muted: '#FF9AC8',
    shape: '#FF2E88',
    shape2: '#C8FF00',
  },
  {
    bg: '#071428',
    fg: '#E8FBFF',
    accent: '#00F0FF',
    accent2: '#FFFFFF',
    card: '#0D2244',
    muted: '#8BEFFF',
    shape: '#00F0FF',
    shape2: '#3D6BFF',
  },
  {
    bg: '#FFF4E8',
    fg: '#2A1208',
    accent: '#FF5C00',
    accent2: '#1A0A04',
    card: '#FFFFFF',
    muted: '#9A3B00',
    shape: '#FF5C00',
    shape2: '#FFB703',
  },
  {
    bg: '#121212',
    fg: '#F3FFF6',
    accent: '#1DB954',
    accent2: '#C8FF00',
    card: '#1C1C1C',
    muted: '#9BE7B4',
    shape: '#1DB954',
    shape2: '#C8FF00',
  },
  {
    bg: '#0B2A8A',
    fg: '#FFF5F7',
    accent: '#FF6B8A',
    accent2: '#FFD0DC',
    card: '#1236A8',
    muted: '#FFC1D0',
    shape: '#FF6B8A',
    shape2: '#7AA2FF',
  },
  {
    bg: '#14081F',
    fg: '#FFF7D6',
    accent: '#FFD84A',
    accent2: '#FF2E88',
    card: '#241433',
    muted: '#F3D98A',
    shape: '#FFD84A',
    shape2: '#FF2E88',
  },
  {
    bg: '#070707',
    fg: '#F4FFD0',
    accent: '#C8FF00',
    accent2: '#FF2E88',
    card: '#161616',
    muted: '#D4FF6A',
    shape: '#C8FF00',
    shape2: '#FF2E88',
  },
  {
    bg: '#071428',
    fg: '#E8FBFF',
    accent: '#00F0FF',
    accent2: '#FF5C00',
    card: '#0D2244',
    muted: '#9BEFFF',
    shape: '#00F0FF',
    shape2: '#FF5C00',
  },
  {
    bg: '#1D0B3B',
    fg: '#FFF4FB',
    accent: '#FF2E88',
    accent2: '#C8FF00',
    card: '#2A1254',
    muted: '#FFB3D4',
    shape: '#FF2E88',
    shape2: '#C8FF00',
  },
  {
    bg: '#FFF4E8',
    fg: '#2A1208',
    accent: '#FF5C00',
    accent2: '#0B2A8A',
    card: '#FFFFFF',
    muted: '#9A3B00',
    shape: '#FF5C00',
    shape2: '#00F0FF',
  },
  {
    bg: '#070707',
    fg: '#FFFFFF',
    accent: '#C8FF00',
    accent2: '#FF2E88',
    card: '#141414',
    muted: '#E8E8E8',
    shape: '#C8FF00',
    shape2: '#FF2E88',
  },
]

export function formatInt(value: number): string {
  return new Intl.NumberFormat('es-AR').format(Math.round(value))
}

export function formatPct(value: number, digits = 1): string {
  return `${value.toLocaleString('es-AR', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })}%`
}

export function quizRank(score: number): string {
  if (score === 8) return 'Feca nivel Dios'
  if (score >= 6) return 'Leés el grupo de verdad'
  if (score >= 4) return 'Vas tibia, seguí stalkeando'
  if (score >= 2) return 'Te falta leer el grupo'
  return 'Modo avión activado'
}

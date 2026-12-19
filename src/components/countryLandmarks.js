const BASE = import.meta.env.BASE_URL;

export const COUNTRY_LANDMARKS = [
  {
    id: 'brazil',
    country: 'Brasil',
    flag: '🇧🇷',
    landmark: 'Cristo Redentor',
    location: 'Rio de Janeiro',
    image: `${BASE}brasil.jpg`,
    skylineTint: 'rgba(34, 197, 94, 0.24)',
    accentTint: 'rgba(56, 189, 248, 0.28)',
    bgGradient:
      'linear-gradient(155deg, #0b2239 0%, #114b5f 38%, #163228 75%, #060b12 100%)',
  },
  {
    id: 'usa',
    country: 'EUA',
    flag: '🇺🇸',
    landmark: 'Estátua da Liberdade',
    location: 'Nova York',
    image: `${BASE}eua.jpg`,
    skylineTint: 'rgba(56, 189, 248, 0.26)',
    accentTint: 'rgba(244, 114, 182, 0.18)',
    bgGradient:
      'linear-gradient(155deg, #0d1b2a 0%, #1b3b5a 42%, #1d263b 78%, #070a12 100%)',
  },
  {
    id: 'france',
    country: 'França',
    flag: '🇫🇷',
    landmark: 'Torre Eiffel',
    location: 'Paris',
    image: `${BASE}franca.jpg`,
    skylineTint: 'rgba(251, 191, 36, 0.25)',
    accentTint: 'rgba(168, 85, 247, 0.22)',
    bgGradient:
      'linear-gradient(155deg, #23192d 0%, #4a2c40 42%, #1e243b 78%, #090b14 100%)',
  },
  {
    id: 'japan',
    country: 'Japão',
    flag: '🇯🇵',
    landmark: 'Monte Fuji',
    location: 'Honshu',
    image: `${BASE}japao.jpg`,
    skylineTint: 'rgba(251, 113, 133, 0.25)',
    accentTint: 'rgba(56, 189, 248, 0.24)',
    bgGradient:
      'linear-gradient(155deg, #1b1834 0%, #4c2a4b 38%, #8f4b56 68%, #111629 100%)',
  },
  {
    id: 'egypt',
    country: 'Egito',
    flag: '🇪🇬',
    landmark: 'Pirâmides de Gizé',
    location: 'Gizé',
    image: `${BASE}egito.jpg`,
    skylineTint: 'rgba(251, 191, 36, 0.32)',
    accentTint: 'rgba(234, 88, 12, 0.22)',
    bgGradient:
      'linear-gradient(155deg, #2d1b12 0%, #63381d 42%, #261a24 78%, #090a10 100%)',
  },
  {
    id: 'england',
    country: 'Inglaterra',
    flag: '🇬🇧',
    landmark: 'Big Ben',
    location: 'Londres',
    image: `${BASE}inglaterra.jpg`,
    skylineTint: 'rgba(148, 163, 184, 0.24)',
    accentTint: 'rgba(250, 204, 21, 0.18)',
    bgGradient:
      'linear-gradient(155deg, #111827 0%, #1e293b 42%, #282338 78%, #06080f 100%)',
  },
];
export interface Sponsor {
  name: string;
  tier: 'institutional' | 'official';
}

export interface ExtremeEdition {
  id: string;
  year: number;
  name: string;
  status: 'upcoming' | 'archived';
  level: string;
  stages: string;
  minRounds: string;
  fee: string;
  poster?: string;
  sponsorsPoster?: string;
  dates: {
    es: string;
    en: string;
    nl: string;
    de: string;
    ru: string;
  };
  warmup?: {
    name: string;
    level: string;
    stages: string;
    minRounds: string;
    fee?: string;
    posterEs?: string;
    posterEn?: string;
    dates: {
      es: string;
      en: string;
      nl: string;
      de: string;
      ru: string;
    };
    registrationUrl?: string;
  };
  registrationUrl?: string;
  albumUrl?: string;
}

export interface CompetitionPoster {
  id: string;
  year: string;
  src: string;
  srcEs?: string;
  titles: {
    es: string;
    en: string;
    nl: string;
    de: string;
    ru: string;
  };
  subtitles: {
    es: string;
    en: string;
    nl: string;
    de: string;
    ru: string;
  };
}

export interface GalleryItem {
  id: string;
  src: string;
  category: 'extreme-v' | 'extreme-iv' | 'extreme-iii' | 'open-ii' | 'club' | 'training' | 'instagram';
  aspect: 'landscape' | 'wide' | 'square';
  year: string;
  source?: 'web' | 'instagram';
  captions: {
    es: string;
    en: string;
    nl: string;
    de: string;
    ru: string;
  };
}

export const CLUB_INFO = {
  brandName: 'Adeje Shooters Club',
  legalName: 'Club Deportivo AMJAL Adeje de Tiro Olímpico',
  motto: 'Diligentia · Vis · Celeritas',
  email: 'adejeshootersclub@gmail.com',
  trainingEmail: 'andresmontiel.ipsc@gmail.com',
  coachName: 'Andrés Montiel',
  instagramUrl: 'https://www.instagram.com/adejeshootersclub/',
  instagramHandle: '@adejeshootersclub',
  facebookUrl: 'https://www.facebook.com/profile.php?id=100078119753871',
  federationUrl: 'https://sites.google.com/view/fitotenerife',
  heroVideoId: 'ccElxkYtax0',
  // Endpoint configurable para formulario sin servidor (ej. Formspree / Web3Forms / Cloudflare Worker).
  // Si se deja vacío, el formulario ofrece envío directo vía mailto con copia lista para enviar.
  formEndpoint: '',
  range: {
    name: 'Federación Insular de Tiro Olímpico de Tenerife (F.I.T.O.)',
    city: 'San Cristóbal de La Laguna, Tenerife',
    lat: 28.495469,
    lng: -16.307689,
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=28.495469,-16.307689',
    embedUrl: 'https://www.openstreetmap.org/export/embed.html?bbox=-16.3160%2C28.4900%2C-16.2990%2C28.5010&layer=mapnik&marker=28.495469%2C-16.307689',
    parkings: ['C/ La Concha', 'C/ La Gallardina'],
  },
  rulesLinks: [
    { name: 'IPSC Official Rule Books', url: 'https://www.ipsc.org/ipsc-rules/rule-books/' },
    { name: 'RFEDETO (Real Federación Española)', url: 'https://www.tirolimpico.org/' },
    { name: 'ISSF Rules & Regulations', url: 'https://www.issf-sports.org/' },
    { name: 'F.I.T.O. Tenerife', url: 'https://sites.google.com/view/fitotenerife' },
  ],
  facebookAlbums: [
    {
      title: 'V Extreme Adeje Shooters',
      year: '2026',
      url: 'https://www.facebook.com/media/set/?set=a.1135960545684593&type=3',
    },
    {
      title: 'IV Extreme Adeje Shooters',
      year: '2025',
      url: 'https://www.facebook.com/share/1HP9g4u5Z7/',
    },
    {
      title: 'III Extreme Adeje Shooters',
      year: '2024',
      url: 'https://www.facebook.com/media/set/?set=a.568651845748802&type=3',
    },
    {
      title: 'II Open Adeje Shooters Club',
      year: '2023',
      url: 'https://www.facebook.com/media/set/?set=a.348518364428819&type=3',
    },
  ],
};

export const SPONSORS: Sponsor[] = [
  { name: 'Ayuntamiento de Adeje', tier: 'institutional' },
  { name: 'Cabildo de Tenerife', tier: 'institutional' },
  { name: 'DXT Tenerife', tier: 'institutional' },
  { name: 'H10 Costa Adeje Palace', tier: 'official' },
  { name: 'Vortex Optics', tier: 'official' },
  { name: 'Magload', tier: 'official' },
  { name: 'BCN Outdoor', tier: 'official' },
  { name: 'Armería Medina', tier: 'official' },
  { name: 'Special Pie', tier: 'official' },
  { name: 'M-Arms', tier: 'official' },
  { name: 'Armería MHB', tier: 'official' },
  { name: 'Armería Alje', tier: 'official' },
  { name: 'Arsenal Bullets', tier: 'official' },
  { name: 'Red Bull', tier: 'official' },
  { name: 'Rieu Aventura', tier: 'official' },
];

export const EXTREME_DIVISIONS = {
  handgun: ['Production', 'Production Optics', 'Optics', 'Standard', 'Open', 'Classic', 'Revolver'],
  pcc: ['PCC Optics', 'PCC Iron'],
  miniRifle: ['Mini Rifle Open', 'Mini Rifle Standard'],
};

export const EXTREME_EDITIONS: ExtremeEdition[] = [
  {
    id: 'vi-extreme-2027',
    year: 2027,
    name: 'VI Extreme Adeje Shooters',
    status: 'upcoming',
    level: 'IPSC Level III',
    stages: '14–17 Stages',
    minRounds: '240+ min.',
    fee: 'TBC (~120 €)',
    dates: {
      es: 'Octubre 2027 · Fechas por confirmar',
      en: 'October 2027 · Dates TBC',
      nl: 'Oktober 2027 · Data n.t.b.',
      de: 'Oktober 2027 · Termine folgen',
      ru: 'Октябрь 2027 · Даты уточняются',
    },
    warmup: {
      name: 'Adeje Shooters Cup 2027',
      level: 'IPSC Level II',
      stages: '6 Stages',
      minRounds: '150+ min.',
      dates: {
        es: 'Fin de semana previo · Octubre 2027',
        en: 'Previous weekend · October 2027',
        nl: 'Voorafgaand weekend · Oktober 2027',
        de: 'Vorheriges Wochenende · Oktober 2027',
        ru: 'Предыдущие выходные · Октябрь 2027',
      },
    },
  },
  {
    id: 'v-extreme-2026',
    year: 2026,
    name: 'V Extreme Adeje Shooters',
    status: 'archived',
    level: 'IPSC Level III',
    stages: '14 Stages',
    minRounds: '238 min.',
    fee: '120 €',
    poster: '/images/posters/v-extreme-2026.jpg',
    sponsorsPoster: '/images/posters/sponsors-v-extreme-2026.jpg',
    dates: {
      es: '9, 10 y 11 de octubre de 2026',
      en: '9–11 October 2026',
      nl: '9, 10 en 11 oktober 2026',
      de: '9.–11. Oktober 2026',
      ru: '9–11 октября 2026',
    },
    warmup: {
      name: 'Adeje Shooters Cup 2026',
      level: 'IPSC Level II',
      stages: '6 Stages',
      minRounds: '164 min.',
      fee: '20 €',
      posterEs: '/images/posters/adeje-shooters-cup-2026-es.jpg',
      posterEn: '/images/posters/adeje-shooters-cup-2026-en.jpg',
      dates: {
        es: '3 de octubre de 2026',
        en: '3 October 2026',
        nl: '3 oktober 2026',
        de: '3. Oktober 2026',
        ru: '3 октября 2026',
      },
      registrationUrl: 'https://www.ipscmatch.de/index.pl?match=2026_V_Adeje_Shooters_Cup',
    },
    registrationUrl: 'https://www.ipscmatch.de/index.pl?match=2026_V_Extreme_Adeje_Shooters',
    albumUrl: 'https://www.facebook.com/media/set/?set=a.1135960545684593&type=3',
  },
  {
    id: 'iv-extreme-2025',
    year: 2025,
    name: 'IV Extreme Adeje Shooters',
    status: 'archived',
    level: 'IPSC Level III',
    stages: '17 Stages',
    minRounds: '274 min.',
    fee: '120 €',
    poster: '/images/posters/iv-extreme-2025.jpg',
    sponsorsPoster: '/images/posters/sponsors-iv-extreme-2025.jpg',
    dates: {
      es: '24, 25 y 26 de octubre de 2025',
      en: '24–26 October 2025',
      nl: '24, 25 en 26 oktober 2025',
      de: '24.–26. Oktober 2025',
      ru: '24–26 октября 2025',
    },
    warmup: {
      name: 'Warm Up IV Extreme 2025',
      level: 'IPSC Level II',
      stages: '6 Stages',
      minRounds: '136 min.',
      dates: {
        es: '18 y 19 de octubre de 2025',
        en: '18–19 October 2025',
        nl: '18 en 19 oktober 2025',
        de: '18.–19. Oktober 2025',
        ru: '18–19 октября 2025',
      },
      registrationUrl: 'https://www.ipscmatch.de/index.pl?match=2025_Warm_Up_IV_Extreme_Adeje_Shooters',
    },
    registrationUrl: 'https://www.ipscmatch.de/index.pl?match=2025_IIII_Extreme_Adeje_Shooters',
    albumUrl: 'https://www.facebook.com/share/1HP9g4u5Z7/',
  },
];

export const EXTREME_POSTERS: CompetitionPoster[] = [
  {
    id: 'poster-v-extreme-2026',
    year: '2026',
    src: '/images/posters/v-extreme-2026.jpg',
    titles: {
      es: 'V Extreme Adeje Shooters',
      en: 'V Extreme Adeje Shooters',
      nl: 'V Extreme Adeje Shooters',
      de: 'V Extreme Adeje Shooters',
      ru: 'V Extreme Adeje Shooters',
    },
    subtitles: {
      es: '9–11 Oct 2026 · Level III · 14 Stages · 238 disparos',
      en: '9–11 Oct 2026 · Level III · 14 Stages · 238 min. rounds',
      nl: '9–11 okt 2026 · Level III · 14 Stages · 238 schoten',
      de: '9.–11. Okt 2026 · Level III · 14 Stages · 238 Schuss',
      ru: '9–11 окт 2026 · Level III · 14 Stages · 238 выстрелов',
    },
  },
  {
    id: 'poster-cup-2026',
    year: '2026',
    src: '/images/posters/adeje-shooters-cup-2026-en.jpg',
    srcEs: '/images/posters/adeje-shooters-cup-2026-es.jpg',
    titles: {
      es: 'Adeje Shooters Cup 2026',
      en: 'Adeje Shooters Cup 2026',
      nl: 'Adeje Shooters Cup 2026',
      de: 'Adeje Shooters Cup 2026',
      ru: 'Adeje Shooters Cup 2026',
    },
    subtitles: {
      es: '3 Oct 2026 · Level II · 6 Stages · 164 disparos',
      en: '3 Oct 2026 · Level II · 6 Stages · 164 min. rounds',
      nl: '3 okt 2026 · Level II · 6 Stages · 164 schoten',
      de: '3. Okt 2026 · Level II · 6 Stages · 164 Schuss',
      ru: '3 окт 2026 · Level II · 6 Stages · 164 выстрела',
    },
  },
  {
    id: 'poster-iv-extreme-2025',
    year: '2025',
    src: '/images/posters/iv-extreme-2025.jpg',
    titles: {
      es: 'IV Extreme Adeje Shooters',
      en: 'IV Extreme Adeje Shooters',
      nl: 'IV Extreme Adeje Shooters',
      de: 'IV Extreme Adeje Shooters',
      ru: 'IV Extreme Adeje Shooters',
    },
    subtitles: {
      es: '24–26 Oct 2025 · Level III · 17 Stages · 274 disparos',
      en: '24–26 Oct 2025 · Level III · 17 Stages · 274 min. rounds',
      nl: '24–26 okt 2025 · Level III · 17 Stages · 274 schoten',
      de: '24.–26. Okt 2025 · Level III · 17 Stages · 274 Schuss',
      ru: '24–26 окт 2025 · Level III · 17 Stages · 274 выстрела',
    },
  },
  {
    id: 'poster-sponsors-2026',
    year: '2026',
    src: '/images/posters/sponsors-v-extreme-2026.jpg',
    titles: {
      es: 'Patrocinadores V Extreme',
      en: 'V Extreme Sponsors',
      nl: 'Sponsors V Extreme',
      de: 'Sponsoren V Extreme',
      ru: 'Спонсоры V Extreme',
    },
    subtitles: {
      es: 'Cartel oficial de patrocinadores 2026',
      en: 'Official 2026 sponsors poster',
      nl: 'Officiële sponsorposter 2026',
      de: 'Offizielles Sponsoren-Plakat 2026',
      ru: 'Официальный постер спонсоров 2026',
    },
  },
  {
    id: 'poster-sponsors-2025',
    year: '2025',
    src: '/images/posters/sponsors-iv-extreme-2025.jpg',
    titles: {
      es: 'Patrocinadores IV Extreme',
      en: 'IV Extreme Sponsors',
      nl: 'Sponsors IV Extreme',
      de: 'Sponsoren IV Extreme',
      ru: 'Спонсоры IV Extreme',
    },
    subtitles: {
      es: 'Cartel oficial de patrocinadores 2025',
      en: 'Official 2025 sponsors poster',
      nl: 'Officiële sponsorposter 2025',
      de: 'Offizielles Sponsoren-Plakat 2025',
      ru: 'Официальный постер спонсоров 2025',
    },
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  // V Extreme Adeje Shooters (2026) — Google Sites
  {
    id: 'real-ev-1',
    src: '/images/real/extreme-v-02.jpg',
    category: 'extreme-v',
    aspect: 'wide',
    year: '2026',
    source: 'web',
    captions: {
      es: 'Acción en stage con pistola frente a la bandera oficial de Adeje Shooters Club — V Extreme',
      en: 'Handgun stage action in front of the official Adeje Shooters Club banner — V Extreme',
      nl: 'Handgun-actie op de stage voor de officiële vlag van Adeje Shooters Club — V Extreme',
      de: 'Handgun-Action auf der Stage vor der offiziellen Fahne des Adeje Shooters Club — V Extreme',
      ru: 'Пистолетное упражнение на фоне флага Adeje Shooters Club — V Extreme',
    },
  },
  {
    id: 'real-ev-2',
    src: '/images/real/extreme-v-01.jpg',
    category: 'extreme-v',
    aspect: 'landscape',
    year: '2026',
    source: 'web',
    captions: {
      es: 'Tirador internacional en acción durante el V Extreme Adeje Shooters en Tenerife',
      en: 'International competitor in action during the V Extreme Adeje Shooters in Tenerife',
      nl: 'Internationale schutter in actie tijdens de V Extreme Adeje Shooters op Tenerife',
      de: 'Internationaler Schütze in Aktion beim V Extreme Adeje Shooters auf Teneriffa',
      ru: 'Международный участник в динамике на V Extreme Adeje Shooters на Тенерифе',
    },
  },
  {
    id: 'real-ev-3',
    src: '/images/real/extreme-v-03.jpg',
    category: 'extreme-v',
    aspect: 'landscape',
    year: '2026',
    source: 'web',
    captions: {
      es: 'Desplazamiento técnico en stage exterior junto a lonas de patrocinadores — V Extreme',
      en: 'Fast technical movement on an outdoor stage alongside event sponsors — V Extreme',
      nl: 'Snelle technische verplaatsing op buitenstage langs sponsorbanners — V Extreme',
      de: 'Schnelle technische Bewegung auf einer Outdoor-Stage — V Extreme',
      ru: 'Скоростное перемещение по открытому упражнению — V Extreme',
    },
  },
  {
    id: 'real-ev-4',
    src: '/images/real/extreme-v-04.jpg',
    category: 'extreme-v',
    aspect: 'landscape',
    year: '2026',
    source: 'web',
    captions: {
      es: 'Compañeros del club en las instalaciones de la Federación Insular de Tiro Olímpico de Tenerife',
      en: 'Club teammates at the Tenerife Insular Shooting Federation facilities',
      nl: 'Clubgenoten op de schietbaan van de Federatie van Tenerife',
      de: 'Vereinskameraden auf der Anlage des Schießsportverbands Teneriffa',
      ru: 'Участники клуба на базе Федерации олимпийской стрельбы Тенерифе',
    },
  },
  // Instagram Real Posts (@adejeshootersclub)
  {
    id: 'real-ig-1',
    src: '/images/real/ig-rain-action.jpg',
    category: 'instagram',
    aspect: 'wide',
    year: '2026',
    source: 'instagram',
    captions: {
      es: 'Tiradora en acción bajo la lluvia delante de la bandera oficial del club (@adejeshootersclub)',
      en: 'Competitor shooting handgun in the rain in front of the club banner (@adejeshootersclub)',
      nl: 'Schutter in actie in de regen voor de clubvlag (@adejeshootersclub)',
      de: 'Schützin bei Regen vor der Vereinsfahne in Aktion (@adejeshootersclub)',
      ru: 'Выполнение упражнения под дождём на фоне флага клуба (@adejeshootersclub)',
    },
  },
  {
    id: 'real-ig-2',
    src: '/images/real/ig-diplomas-oct26.jpg',
    category: 'instagram',
    aspect: 'landscape',
    year: '2026',
    source: 'instagram',
    captions: {
      es: 'Entrega de diplomas y medallas de la temporada 2026 (@adejeshootersclub)',
      en: '2026 season diplomas and medals ceremony (@adejeshootersclub)',
      nl: 'Diploma- en medaille-uitreiking seizoen 2026 (@adejeshootersclub)',
      de: 'Urkunden- und Medaillenverleihung der Saison 2026 (@adejeshootersclub)',
      ru: 'Вручение дипломов и медалей сезона 2026 (@adejeshootersclub)',
    },
  },
  {
    id: 'real-ig-3',
    src: '/images/real/ig-podium-fito.jpg',
    category: 'instagram',
    aspect: 'landscape',
    year: '2026',
    source: 'instagram',
    captions: {
      es: 'Podio oficial en la Federación Insular de Tiro Olímpico de Tenerife (@adejeshootersclub)',
      en: 'Official podium at the Tenerife Insular Shooting Federation (@adejeshootersclub)',
      nl: 'Officieel podium bij de Schietfederatie van Tenerife (@adejeshootersclub)',
      de: 'Offizielles Podium beim Schießsportverband Teneriffa (@adejeshootersclub)',
      ru: 'Официальный подиум в Федерации стрельбы Тенерифе (@adejeshootersclub)',
    },
  },
  {
    id: 'real-ig-4',
    src: '/images/real/ig-stage-start.jpg',
    category: 'instagram',
    aspect: 'landscape',
    year: '2026',
    source: 'instagram',
    captions: {
      es: 'Posición de salida ante blanco clásico de IPSC en entrenamiento oficial (@adejeshootersclub)',
      en: 'Start position facing a classic IPSC paper target during official training (@adejeshootersclub)',
      nl: 'Startpositie voor een klassiek IPSC-doel tijdens de training (@adejeshootersclub)',
      de: 'Startposition vor einer klassischen IPSC-Scheibe im Training (@adejeshootersclub)',
      ru: 'Стартовая позиция перед классической мишенью IPSC (@adejeshootersclub)',
    },
  },
  // IV Extreme Adeje Shooters (2025)
  {
    id: 'real-eiv-1',
    src: '/images/real/extreme-iv-01.jpg',
    category: 'extreme-iv',
    aspect: 'wide',
    year: '2025',
    source: 'web',
    captions: {
      es: 'PCC / Mini Rifle desde barricada de malla roja — IV Extreme Adeje Shooters 2025',
      en: 'PCC / Mini Rifle engagement through red mesh barricade — IV Extreme Adeje Shooters 2025',
      nl: 'PCC / Mini Rifle via rode gaasbarricade — IV Extreme Adeje Shooters 2025',
      de: 'PCC / Mini Rifle durch rote Barrikade — IV Extreme Adeje Shooters 2025',
      ru: 'Стрельба из PCC / Mini Rifle через красную декорацию — IV Extreme 2025',
    },
  },
  {
    id: 'real-eiv-2',
    src: '/images/real/extreme-iv-02.jpg',
    category: 'extreme-iv',
    aspect: 'landscape',
    year: '2025',
    source: 'web',
    captions: {
      es: 'Disparo dinámico de Arma Corta con casquillo en vuelo — IV Extreme 2025',
      en: 'Dynamic Handgun shot with brass casing mid-air — IV Extreme 2025',
      nl: 'Dynamisch Handgun-schot met huls in de lucht — IV Extreme 2025',
      de: 'Dynamischer Kurzwaffen-Schuss mit ausgeworfener Hülse — IV Extreme 2025',
      ru: 'Динамичный выстрел из пистолета в полёте гильзы — IV Extreme 2025',
    },
  },
  {
    id: 'real-eiv-3',
    src: '/images/real/extreme-iv-03.jpg',
    category: 'extreme-iv',
    aspect: 'landscape',
    year: '2025',
    source: 'web',
    captions: {
      es: 'Salida desde mesa (table start) con blancos IPSC y bidón azul — IV Extreme 2025',
      en: 'Table start stage with IPSC targets and blue barrel — IV Extreme 2025',
      nl: 'Table start met IPSC-doelen en blauwe ton — IV Extreme 2025',
      de: 'Table-Start mit IPSC-Scheiben und blauem Fass — IV Extreme 2025',
      ru: 'Старт со стола (table start) на упражнении IV Extreme 2025',
    },
  },
  {
    id: 'real-eiv-4',
    src: '/images/real/extreme-iv-04.jpg',
    category: 'extreme-iv',
    aspect: 'landscape',
    year: '2025',
    source: 'web',
    captions: {
      es: 'Entrega de premios y reconocimientos del IV Extreme Adeje Shooters 2025',
      en: 'Awards and trophies presentation at IV Extreme Adeje Shooters 2025',
      nl: 'Prijsuitreiking tijdens de IV Extreme Adeje Shooters 2025',
      de: 'Siegerehrung beim IV Extreme Adeje Shooters 2025',
      ru: 'Церемония награждения IV Extreme Adeje Shooters 2025',
    },
  },
  // Club Podiums & National / International Team
  {
    id: 'real-club-1',
    src: '/images/real/club-podium-spain.jpg',
    category: 'club',
    aspect: 'wide',
    year: '2025',
    source: 'web',
    captions: {
      es: 'Podio por Equipos de Club — Campeones de España de Mini Rifle',
      en: 'Club Teams Podium — Spanish National Mini Rifle Champions',
      nl: 'Clubteam-podium — Spaans Kampioen Mini Rifle',
      de: 'Vereinsteam-Podium — Spanische Meister im Mini Rifle',
      ru: 'Командный подиум — Чемпионы Испании по Mini Rifle',
    },
  },
  {
    id: 'real-club-2',
    src: '/images/real/club-florida-usa.jpg',
    category: 'club',
    aspect: 'landscape',
    year: '2026',
    source: 'web',
    captions: {
      es: 'Delegación de Adeje Shooters Club con la bandera de Costa Adeje en el USA Extreme Open (Florida)',
      en: 'Adeje Shooters Club team with the Costa Adeje flag at the USA Extreme Open (Florida)',
      nl: 'Team van Adeje Shooters Club met vlag van Costa Adeje op de USA Extreme Open (Florida)',
      de: 'Team des Adeje Shooters Club mit Costa-Adeje-Fahne beim USA Extreme Open (Florida)',
      ru: 'Делегация Adeje Shooters Club с флагом Коста-Адехе на USA Extreme Open (Флорида)',
    },
  },
  {
    id: 'real-club-3',
    src: '/images/real/club-canarias-team.jpg',
    category: 'club',
    aspect: 'landscape',
    year: '2025',
    source: 'web',
    captions: {
      es: 'Equipo del club con medallas en el Campeonato de Canarias de Mini Rifle',
      en: 'Club team celebrating medals at the Canary Islands Mini Rifle Championship',
      nl: 'Clubteam met medailles op het Canarisch Kampioenschap Mini Rifle',
      de: 'Vereinsteam mit Medaillen bei der Kanarischen Mini-Rifle-Meisterschaft',
      ru: 'Команда клуба с медалями на Чемпионате Канарских островов по Mini Rifle',
    },
  },
  // III Extreme
  {
    id: 'real-eiii-1',
    src: '/images/real/extreme-iii-01.jpg',
    category: 'extreme-iii',
    aspect: 'landscape',
    year: '2024',
    source: 'web',
    captions: {
      es: 'Tiradora con equipación oficial del club en recorrido de Arma Corta — III Extreme',
      en: 'Club shooter in official team jersey on a Handgun stage — III Extreme',
      nl: 'Clubschutter in officieel clubshirt tijdens Handgun-stage — III Extreme',
      de: 'Vereinsschützin im offiziellen Trikot auf einer Handgun-Stage — III Extreme',
      ru: 'Спортсменка клуба в официальной форме на упражнении — III Extreme',
    },
  },
  {
    id: 'real-eiii-2',
    src: '/images/real/extreme-iii-02.jpg',
    category: 'extreme-iii',
    aspect: 'landscape',
    year: '2024',
    source: 'web',
    captions: {
      es: 'Modalidad carabina PCC / Mini Rifle junto a la bandera de Adeje Shooters Club — III Extreme',
      en: 'PCC / Mini Rifle division by the Adeje Shooters Club banner — III Extreme',
      nl: 'PCC / Mini Rifle naast de vlag van Adeje Shooters Club — III Extreme',
      de: 'PCC / Mini Rifle vor dem Banner des Adeje Shooters Club — III Extreme',
      ru: 'Дивизион PCC / Mini Rifle рядом с флагом клуба — III Extreme',
    },
  },
  {
    id: 'real-eiii-3',
    src: '/images/real/extreme-iii-03.jpg',
    category: 'extreme-iii',
    aspect: 'landscape',
    year: '2024',
    source: 'web',
    captions: {
      es: 'Participación internacional (UKPSA) apuntando a través de ventana táctica — III Extreme',
      en: 'International (UKPSA) competitor aiming through a stage port — III Extreme',
      nl: 'Internationale deelnemer (UKPSA) richtend door een stage-venster — III Extreme',
      de: 'Internationaler Starter (UKPSA) beim Zielen durch ein Stage-Fenster — III Extreme',
      ru: 'Международный участник (UKPSA) в окне декорации — III Extreme',
    },
  },
  // II Open
  {
    id: 'real-open-1',
    src: '/images/real/open-ii-01.jpg',
    category: 'open-ii',
    aspect: 'landscape',
    year: '2023',
    source: 'web',
    captions: {
      es: 'Compañerismo y arbitraje en pista — II Open Adeje Shooters Club',
      en: 'Camaraderie and Range Officers on the bay — II Open Adeje Shooters Club',
      nl: 'Kameraadschap en Range Officers op de baan — II Open Adeje Shooters Club',
      de: 'Kameradschaft und Range Officers auf dem Stand — II Open Adeje Shooters Club',
      ru: 'Командный дух и судьи на стрельбище — II Open Adeje Shooters Club',
    },
  },
  {
    id: 'real-open-2',
    src: '/images/real/open-ii-02.jpg',
    category: 'open-ii',
    aspect: 'landscape',
    year: '2023',
    source: 'web',
    captions: {
      es: 'Preparación de equipo y cargadores antes de iniciar el ejercicio — II Open',
      en: 'Gear and magazine preparation before the stage briefing — II Open',
      nl: 'Voorbereiding van uitrusting en magazijnen voor de stage — II Open',
      de: 'Vorbereitung von Ausrüstung und Magazinen vor dem Start — II Open',
      ru: 'Подготовка снаряжения перед стартом упражнения — II Open',
    },
  },
  // Training & Range Practice
  {
    id: 'real-tr-1',
    src: '/images/real/training-stage-window.jpg',
    category: 'training',
    aspect: 'landscape',
    year: '2025',
    source: 'web',
    captions: {
      es: 'Estudio del recorrido y estrategia de stage con compañeros del club en Tenerife',
      en: 'Walkthrough and stage planning with club teammates in Tenerife',
      nl: 'Stage-verkenning en strategie met clubgenoten op Tenerife',
      de: 'Walkthrough und Stage-Planung mit Vereinskameraden auf Teneriffa',
      ru: 'Изучение брифинга и тактики прохождения упражнения с командой',
    },
  },
  {
    id: 'real-tr-2',
    src: '/images/real/training-barricade.jpg',
    category: 'training',
    aspect: 'landscape',
    year: '2025',
    source: 'web',
    captions: {
      es: 'Práctica supervisada de precisión y seguridad en barricada — F.I.T.O. Tenerife',
      en: 'Supervised accuracy and safety practice through a barricade — F.I.T.O. Tenerife',
      nl: 'Begeleide precisie- en veiligheidstraining bij barricade — F.I.T.O. Tenerife',
      de: 'Betreutes Präzisions- und Sicherheitstraining an der Barrikade — F.I.T.O. Teneriffa',
      ru: 'Тренировка точности и безопасности под контролем тренера — F.I.T.O. Tenerife',
    },
  },
];

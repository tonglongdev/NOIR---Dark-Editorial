export interface TrackItem {
  number: string;
  title: string;
  duration: string;
  durationSeconds: number;
  bpm: number;
  baseFreq: number;
  harmonicFreq: number;
  filterCutoff: number;
  pulseRate: number;
}

export interface VisualItem {
  id: string;
  title: string;
  category: string;
  meta: string;
  year: string;
  location: string;
  credits: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  aspectClass: string;
  gridClass: string;
}

export interface SocialLink {
  label: string;
  handle: string;
  url: string;
  note: string;
}

export const NOIR_IMAGES = {
  heroPortrait:
    'https://lh3.googleusercontent.com/aida/ALJJyrB1AvrR63Z_8jI3e_vB2QbJchjSVI2djvsuKQiAzzEay6kS6kGObMNOvuCWfjMdHuJKpRcsRDSehTSWrCwgelXAXxv8CbCPnnuz42dTOjzbJzAvpOFvVM7AhKcuM0lgMULZ9w5aUBa-EaMrIT8xmowvBBWVvz-HgGgdxsrMrUbUqg5uP0BJd8NKYco--eshRke018wMVd1PMDZmqW8RoyP9YgfPJX-Or8YyTuZpceWsrIfM2nM8EEiy',
  albumCover:
    'https://lh3.googleusercontent.com/aida/ALJJyrCfex6rJoQFEAM8kgG8bPEKahEbO69GDFfcD6bYu8TQc5oLxc-VU7e2LqqOrJKMyRXULPNBVnqcjvbPDHp1wMGaQAYwYQw0R2yIZeeluRUpz2_PIyisj774go7YjHaaPONqsMBQVsJ0jCghAOHETy2NMBFBE8MdV0Z8jUpq4l4PWDpKTxVrhJzivWY8R1s5Sn9DrYRMTzdOUUAucoAMSLWWTWyPVU7ueePUHNWd5ukBoGXcgw8h',
  visualVideo:
    'https://lh3.googleusercontent.com/aida/ALJJyrDLJbWhQKzHJRO3-5SrsefDQCLDGoSDht7rhpkXCZt0YnyUSVmepfoqVfeEWpq73IYBSYO0mmYmFve5fHJXm3tVC-Llk_9FqplgL04FCuNp1p2xis5iiouqurBkAuWGRoCCdDap6KyywzF8Jyncn46XgJ9Ml59kqDwLgMcRd2gD749fpjSZxKS4TfkpTA_As9z2ocfEyTvML6NguHtMd-c7vrRQMmx4VW68J9Gsl6KxmeDjmLj7Ww',
  visualPhoto:
    'https://lh3.googleusercontent.com/aida/ALJJyrBeyFPWOBAT4w5N1woHQJExgjVo0ecqdxiD1gXcvsunhrgrZWbVwdaUhRTipDBgNKg_JBj-pKjLJhfscrUdh2j5LVh9GBacko-C75PR7xMW3NgkdYRZzIUlK3l4gGiFXY-3Eg9sSAJGja5hPbry68JCFByyUwUyjzIIqj8Y7U2A7QxxI5qhhQs8g6XmqAnC79cqkX-RR3Z_1E2vU6Q2cPom7eXb7eP6G5BuBuctAxLRKyaHCpje',
  visualBts:
    'https://lh3.googleusercontent.com/aida/ALJJyrBwGAzLcv5rKDeFaS6YRsFp1xmY7fqGGB1cZy_bV90drSfGCnLnGdEJLNSdyGjb3lK6x8B8brvO6bFerd9c9dfEw01DUEplTvnm9LrWSPwwe1i5JWVDMVFfbUH9gP8ioviQPZiO2ulHA9LPctIOcboaQSaY87fletbop6nqvYfczwfFxhuwC-O-cxe302XFTR3nqkaSiobKoe2cXhejgMOSW5nAwXhonXN471ALzEuaM34S-1E',
  aboutPortrait:
    'https://lh3.googleusercontent.com/aida/ALJJyrA_Ty1Ry0RKDfYBC4wa6ocQcw2Wu1-vzW3viacpXPsUYa-CCQjQiqZ8a-3ICh7ji1IBiT7ygsQdq0k8rIyS3XKRNZezBwGBuZ6cBclhqpEk0tTWs1XCTnPPTUS89nz3OSSTta2b6sWzopJDpzMEh9dACJKXi_D94XA9h6Y5N1JKK7mw95aJLbYesNUlu1I1zv_oGq3cwxQadqXTykBv5FzOsIw5XK4HRi4ufVxm8gA90DKuuZpKDqMxFw',
};

export const ALBUM_TRACKS: TrackItem[] = [
  {
    number: '01',
    title: 'STATIC PRELUDE',
    duration: '03:12',
    durationSeconds: 192,
    bpm: 78,
    baseFreq: 55.0,
    harmonicFreq: 82.41,
    filterCutoff: 320,
    pulseRate: 0.25,
  },
  {
    number: '02',
    title: 'THAMES FOG',
    duration: '04:40',
    durationSeconds: 280,
    bpm: 84,
    baseFreq: 49.0,
    harmonicFreq: 73.42,
    filterCutoff: 280,
    pulseRate: 0.32,
  },
  {
    number: '03',
    title: 'GLASS FREQUENCY',
    duration: '03:55',
    durationSeconds: 235,
    bpm: 96,
    baseFreq: 61.74,
    harmonicFreq: 92.5,
    filterCutoff: 440,
    pulseRate: 0.5,
  },
  {
    number: '04',
    title: 'CONCRETE ECHOES',
    duration: '05:14',
    durationSeconds: 314,
    bpm: 92,
    baseFreq: 46.25,
    harmonicFreq: 69.3,
    filterCutoff: 360,
    pulseRate: 0.42,
  },
  {
    number: '05',
    title: 'SUB-ZERO',
    duration: '03:48',
    durationSeconds: 228,
    bpm: 110,
    baseFreq: 41.2,
    harmonicFreq: 61.74,
    filterCutoff: 250,
    pulseRate: 0.65,
  },
  {
    number: '06',
    title: 'NIGHT BUS 24',
    duration: '04:06',
    durationSeconds: 246,
    bpm: 102,
    baseFreq: 51.91,
    harmonicFreq: 77.78,
    filterCutoff: 390,
    pulseRate: 0.48,
  },
  {
    number: '07',
    title: 'OBSIDIAN PULSE',
    duration: '04:22',
    durationSeconds: 262,
    bpm: 118,
    baseFreq: 43.65,
    harmonicFreq: 65.41,
    filterCutoff: 410,
    pulseRate: 0.72,
  },
  {
    number: '08',
    title: 'UNEXPLAINED',
    duration: '03:39',
    durationSeconds: 219,
    bpm: 88,
    baseFreq: 58.27,
    harmonicFreq: 87.31,
    filterCutoff: 340,
    pulseRate: 0.3,
  },
  {
    number: '09',
    title: 'MONOLITH',
    duration: '04:51',
    durationSeconds: 291,
    bpm: 76,
    baseFreq: 38.89,
    harmonicFreq: 58.27,
    filterCutoff: 240,
    pulseRate: 0.2,
  },
  {
    number: '10',
    title: 'TAPE DECAY',
    duration: '02:57',
    durationSeconds: 177,
    bpm: 70,
    baseFreq: 55.0,
    harmonicFreq: 77.78,
    filterCutoff: 300,
    pulseRate: 0.18,
  },
  {
    number: '11',
    title: 'AFTER THE SILENCE',
    duration: '03:34',
    durationSeconds: 214,
    bpm: 82,
    baseFreq: 49.0,
    harmonicFreq: 73.42,
    filterCutoff: 370,
    pulseRate: 0.28,
  },
];

export const VISUAL_WORKS: VisualItem[] = [
  {
    id: 'visual-film',
    title: 'CONCRETE ECHOES',
    category: 'MUSIC VIDEO',
    meta: 'MUSIC VIDEO // 04:12',
    year: '2026',
    location: 'ROYAL VICTORIA DOCKS, LONDON',
    credits: 'DIR. NOIR // DP. M. HENDRIKS // 16MM KODAK TRI-X',
    description:
      'Captured inside a decommissioned grain warehouse after midnight using a single tungsten overhead rig and bowed steel resonance.',
    imageUrl: NOIR_IMAGES.visualVideo,
    imageAlt: 'Concrete Echoes music video still inside brutalist warehouse',
    aspectClass: 'aspect-video',
    gridClass: 'lg:col-span-7',
  },
  {
    id: 'visual-editorial',
    title: 'THAMES BRUTALISM',
    category: '35MM',
    meta: '35MM',
    year: '2026',
    location: 'SOUTHBANK & WOOLWICH, LONDON',
    credits: 'STILLS. E. KOWALSKI // SILVER GELATIN CONTACT PRINTS',
    description:
      'Monochrome photographic study documenting post-war concrete geometry along the lower Thames tide line between 03:00 and first light.',
    imageUrl: NOIR_IMAGES.visualPhoto,
    imageAlt: 'NOIR monochrome fashion editorial photograph in London',
    aspectClass: 'aspect-[3/4]',
    gridClass: 'lg:col-span-5',
  },
  {
    id: 'visual-bts',
    title: 'HACKNEY TAPE SESSIONS',
    category: 'BEHIND THE SCENES',
    meta: 'BEHIND THE SCENES // 2026',
    year: '2026',
    location: 'HACKNEY WICK, EAST LONDON',
    credits: 'ARCHIVE. STUDIO B // QUARTER-INCH MASTER REELS',
    description:
      'Signal-chain notes and live room documentation from the final seven nights tracking AFTER THE SILENCE directly to magnetic tape.',
    imageUrl: NOIR_IMAGES.visualBts,
    imageAlt: 'Behind the scenes inside London analog recording studio',
    aspectClass: 'aspect-[4/3]',
    gridClass: 'lg:col-span-8 lg:col-start-3',
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'INSTAGRAM',
    handle: '@noir.ldn',
    url: 'https://instagram.com/noir.ldn',
    note: 'Studio stills, 35mm contact sheets, and unannounced London show coordinates.',
  },
  {
    label: 'YOUTUBE',
    handle: 'NOIR ARCHIVE',
    url: 'https://youtube.com/@noirarchive',
    note: 'Warehouse live films, 16mm visual pieces, and full album audio streams.',
  },
  {
    label: 'SPOTIFY',
    handle: 'NOIR // LDN',
    url: 'https://open.spotify.com',
    note: 'High-bitrate streaming catalog including AFTER THE SILENCE and earlier EPs.',
  },
];

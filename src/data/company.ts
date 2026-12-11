/** Verified company facts — source: visionplus.dk (see docs/PROJECT_BRIEF.md). */
export const company = {
  name: 'Vision+',
  legalName: 'Vision+ ApS',
  tagline: 'Rådgivende ingeniører',
  cvr: '33146361',
  cvrDisplay: '33 14 63 61',
  phone: '+4520886654',
  phoneDisplay: '+45 2088 6654',
  email: 'info@visionplus.dk',
  hours: '08:00–16:00',
  address: {
    street: 'Trigevej 20',
    postalCode: '8382',
    city: 'Hinnerup',
    country: 'Danmark',
    countryCode: 'DK',
  },
  geo: { lat: 56.2391295, lng: 10.0974923 },
  mapsUrl:
    'https://www.google.com/maps/place/Vision%2B+R%C3%A5dgivende+ingeni%C3%B8rer/@56.2391295,10.0949174,17z/data=!3m1!4b1!4m6!3m5!1s0x464c40686e38b335:0x6d8f8b053df3beac!8m2!3d56.2391295!4d10.0974923',
  social: {
    linkedin: 'https://www.linkedin.com/company/visionplus-byggeraadgivning/',
    facebook: 'https://www.facebook.com/people/Vision-R%C3%A5dgivende-Ingeni%C3%B8rer-ApS/100064937833241/',
  },
  founders: ['Thor Kappel', 'Rolf Dixen'],
} as const;

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

/** Figures published on the current homepage counters. */
export const stats: Stat[] = [
  { value: 15, suffix: '+', label: 'års erfaring' },
  { value: 160, suffix: '+', label: 'kunder' },
  { value: 2100, suffix: '+', label: 'fuldførte projekter' },
  { value: 8, suffix: '', label: 'medarbejdere' },
];

export interface Client {
  name: string;
  sector?: string;
  caseSlug?: string;
}

/** Clients whose logos appear on the current site. */
export const clients: Client[] = [
  { name: 'McDonald’s', sector: 'Restauration', caseSlug: 'mcdonalds' },
  { name: 'Q8', sector: 'Energi & mobilitet', caseSlug: 'q8-f24' },
  { name: 'F24', sector: 'Energi & mobilitet', caseSlug: 'q8-f24' },
  { name: 'AAB', sector: 'Almene boliger', caseSlug: 'aab' },
  { name: 'IDS', sector: 'Energi & mobilitet', caseSlug: 'q8-f24' },
  { name: 'Kosangas', sector: 'Energi' },
  { name: 'Thisted Kommune', sector: 'Offentlig' },
  { name: 'FoodFolk', sector: 'Restauration' },
  { name: 'Stella' },
];

export const nav = [
  { href: '/ydelser/', label: 'Ydelser' },
  { href: '/projekter/', label: 'Projekter' },
  { href: '/om-os/', label: 'Om Vision+' },
  { href: '/jobs/', label: 'Jobs' },
] as const;

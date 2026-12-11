import type { ImageMetadata } from 'astro';
import raadgivning from '@/assets/photos/raadgivning.jpg';
import inspektion from '@/assets/photos/tag-inspektion.jpg';
import indeklima from '@/assets/photos/indeklima.jpg';
import lca from '@/assets/photos/lca-trae.jpg';
import renovering from '@/assets/projects/aab-viborggaarden.jpg';
import projektledelse from '@/assets/projects/mcdonalds-brabrand.jpg';

export type ServiceId = 'byggeraadgivning' | 'energioptimering' | 'projektledelse' | 'indeklima' | 'renovering' | 'lca';

export interface Service {
  id: ServiceId;
  title: string;
  /** One-line customer outcome, used in indexes. */
  summary: string;
  /** Long description — adapted from visionplus.dk/services-ny. */
  body: string;
  points: string[];
  image: ImageMetadata;
  imageAlt: string;
  /** Where the service "lives" in the interactive building section. */
  zone: string;
}

export const services: Service[] = [
  {
    id: 'byggeraadgivning',
    title: 'Byggerådgivning',
    summary: 'Kompetent rådgivning fra myndighedsbehandling til færdiggørelse, så byggeriet lever op til alle krav.',
    body:
      'I får mere end rådgivning. Vi guider jer sikkert gennem hele byggeprocessen – fra første idé til det færdige byggeri – med overblik over økonomi, tidsplan og byggetekniske detaljer, så I kan træffe informerede beslutninger.',
    points: [
      'Grundig behovsanalyse og løsningsforslag',
      'Rådgivning om økonomi, lovgivning og tidsplaner',
      'Myndighedsbehandling og tilladelser',
      'Håndtering af alle parter i byggeprocessen',
    ],
    image: raadgivning,
    imageAlt: 'Rådgiver gennemgår tegninger på en tablet sammen med en kunde på byggepladsen',
    zone: 'Grund, lokalplan og myndighed',
  },
  {
    id: 'energioptimering',
    title: 'Energioptimering',
    summary: 'Vi finder og realiserer energibesparelser, der reducerer både forbrug, omkostninger og miljøbelastning.',
    body:
      'Gennem en grundig analyse af energiforbrug og systemer finder vi optimeringsmulighederne i jeres bygninger. Energirenovering er vores speciale, og vi kombinerer stærk teknisk viden med mange års erfaring.',
    points: [
      'Analyse af energiforbrug og tekniske systemer',
      'Anbefaling af effektive energiløsninger',
      'Samarbejde med certificerede specialister',
      'Fokus på bæredygtighed og besparelser',
    ],
    image: inspektion,
    imageAlt: 'To ingeniører inspicerer varmepumper og ventilationsanlæg på et fladt tag',
    zone: 'Klimaskærm og tekniske anlæg',
  },
  {
    id: 'projektledelse',
    title: 'Projektledelse',
    summary: 'Vi leder byggeprojektet fra start til slut og holder tidsplan, budget og kvalitet.',
    body:
      'Med Vision+ som projektleder får I en erfaren partner, der holder styr på alle aspekter – fra planlægning og koordinering til kvalitetssikring og økonomistyring. Tæt dialog, effektiv planlægning og levering til tiden.',
    points: [
      'Detaljeret projektplanlægning og risikostyring',
      'Udbud og forhandling med entreprenører',
      'Koordinering mellem bygherre og leverandører',
      'Overvågning af tidsplaner, budgetter og rapportering',
    ],
    image: projektledelse,
    imageAlt: 'Færdig McDonald’s-restaurant med McCafé i sandfarvet beton',
    zone: 'Hele byggepladsen – fra første spadestik til aflevering',
  },
  {
    id: 'indeklima',
    title: 'Indeklima',
    summary: 'Sund luftkvalitet, optimal komfort og energieffektiv ventilation, der forbedrer trivsel.',
    body:
      'Et godt indeklima er afgørende for både trivsel og produktivitet. Vi analyserer og optimerer luftkvalitet, temperaturstyring og ventilation, og arbejder tæt sammen med jer om at implementere de bedste løsninger.',
    points: [
      'Analyse af luftkvalitet, temperatur og ventilation',
      'Skræddersyede løsninger til optimering af indeklima',
      'Fokus på energibesparelser og komfort',
      'Samarbejde med specialister inden for området',
    ],
    image: indeklima,
    imageAlt: 'Ventilationsrist i en vindueskarm set tæt på',
    zone: 'Rum, luft og ventilation',
  },
  {
    id: 'renovering',
    title: 'Renovering',
    summary: 'Fra planlægning til færdiggørelse – vi bygger videre på eksisterende kvaliteter og moderniserer funktionen.',
    body:
      'Når I står over for en renovering, sikrer vi en effektiv og omkostningsbevidst proces. Vi tager udgangspunkt i jeres ønsker og bygningens eksisterende kvaliteter – fra små til store erhvervs- og boligbyggerier.',
    points: [
      'Analyse af nuværende bygningstilstand',
      'Løsningsforslag til æstetisk og funktionel forbedring',
      'Budgetlægning og tidsstyring',
      'Koordinering af håndværkere og myndigheder',
    ],
    image: renovering,
    imageAlt: 'Renoverede altaner i indfarvet fiberbeton på AAB Viborggården i Aarhus',
    zone: 'Facader, altaner, tage og installationer',
  },
  {
    id: 'lca',
    title: 'LCA',
    summary: 'LCA-beregninger, der dokumenterer bygningens klimapåvirkning – så I står stærkt, når kravene skærpes.',
    body:
      'Vi giver jer overblik over en bygnings miljøaftryk – fra første byggesten til sidste skrue – og sikrer, at dokumentationen lever op til klimakravene i bygningsreglementet. Bæredygtige valg, der holder i praksis og på papiret.',
    points: [
      'Beregning og dokumentation af bygningens CO₂-aftryk',
      'Klimakravene i bygningsreglementet – fra første beregning',
      'Strategisk og fremtidssikret materialevalg',
    ],
    image: lca,
    imageAlt: 'Trækonstruktion i lyse limtræsbjælker mod en blå himmel',
    zone: 'Materialer og konstruktion – hele livscyklussen',
  },
];

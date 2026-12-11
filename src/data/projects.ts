import type { ImageMetadata } from 'astro';
import q8Motorvej from '@/assets/projects/q8-motorvej.jpg';
import q8Vask1 from '@/assets/projects/q8-vaskehal-1.jpg';
import q8Vask2 from '@/assets/projects/q8-vaskehal-2.jpg';
import idsLng from '@/assets/projects/ids-lng-padborg.jpg';
import f24Light from '@/assets/projects/f24-light.jpg';
import q8TilF24 from '@/assets/projects/q8-til-f24.jpg';
import f24Station from '@/assets/projects/f24-station.jpg';
import mcBrabrand from '@/assets/projects/mcdonalds-brabrand.jpg';
import mcDanmark from '@/assets/projects/mcdonalds-danmark.jpg';
import mcSonderborg from '@/assets/projects/mcdonalds-soenderborg.jpg';
import aabFjeldev from '@/assets/projects/aab-fjeldev.jpg';
import aabAffald from '@/assets/projects/aab-affaldssystem.jpg';
import aabViborg from '@/assets/projects/aab-viborggaarden.jpg';
import lethal from '@/assets/projects/lethal-harboore.jpg';
import lethal2 from '@/assets/projects/lethal-harboore-2.jpg';
import kalo from '@/assets/projects/kaloe-slotsruin.jpg';
import kalo1 from '@/assets/projects/kaloe-trappe-1.jpg';
import kalo2 from '@/assets/projects/kaloe-trappe-2.jpg';
import hasle from '@/assets/projects/hasle-sognegaard.jpg';
import jelling from '@/assets/projects/jelling-sognehus.jpg';

export interface Figure {
  image: ImageMetadata;
  alt: string;
  caption?: string;
}

export interface CaseChapter {
  title: string;
  body: string[];
  figure?: Figure;
}

export interface Project {
  slug: string;
  title: string;
  client: string;
  sector: string;
  /** Only years stated on visionplus.dk */
  period?: string;
  location?: string;
  excerpt: string;
  roles: string[];
  /** Verified key facts, shown as large numerals. */
  facts?: { value: string; label: string }[];
  collaborators?: string[];
  hero: Figure;
  chapters: CaseChapter[];
  links?: { href: string; label: string }[];
  featured?: boolean;
}

export const projects: Project[] = [
  {
    slug: 'q8-f24',
    title: 'Servicestationer for Q8 og F24',
    client: 'Q8 Danmark A/S',
    sector: 'Energi & mobilitet',
    location: 'Hele Danmark',
    excerpt:
      'Vaskehaller, et LNG-anlæg, et nyt kompakt stationskoncept og mere end 40 konverteringer fra bemandet butik til automatdrift.',
    roles: ['Bygherrerådgivning', 'Projektledelse', 'Myndighedsprojekt', 'Projektering', 'Design'],
    facts: [
      { value: '40+', label: 'konverteringer fra Q8 til F24 automatanlæg' },
      { value: '20%', label: 'op til lavere CO₂-udledning med LNG ift. konventionel diesel' },
      { value: '6', label: 'lokationer med nye vaskefaciliteter' },
    ],
    hero: { image: q8Motorvej, alt: 'Visualisering af ny Q8 motorvejsstation med langt bølgende skærmtag i dagslys' },
    chapters: [
      {
        title: 'Nye vaskehaller og vaskecentre',
        body: [
          'På flere eksisterende servicestationer har Vision+ stået for renovering og tilbygning af nye vaskehaller. Nogle lokationer har fået et helt nyt vaskecenter med vask-selv og bilplejefunktioner under overdækning – i et opdateret design og med den nyeste teknologi inden for vandgenbrug.',
          'Vi udførte hele projekteringen fra skitseprojekt med bygningernes placering og indretning til endeligt projekt, indhentede myndighedstilladelser til bygninger, skiltning og spildevand, og var tovholder for byggemøder og koordinering med alle parter.',
          'De nye vaskefaciliteter kan benyttes ved Q8 i Hillerød, Karlslunde, Silkeborg, Egå og Horsens samt F24 Ikast.',
        ],
        figure: { image: q8Vask1, alt: 'Ny Q8 vaskehal med glasfacade og overdækket vaskecenter' },
      },
      {
        title: 'Nyt LNG-anlæg ved IDS Padborg',
        body: [
          'LNG – flydende naturgas – er et nyere brændstof til primært lastbiler. Svovludledningen forsvinder, sodpartiklerne bliver markant færre, og CO₂-udledningen reduceres med op til 20 % i forhold til konventionel diesel.',
          'I samarbejde med totalleverandøren af anlægget udførte Vision+ projektet fra start til slut – herunder tilladelser fra beredskab, spildevandsmyndighed, VVM, miljø og Sikkerhedsstyrelsen.',
        ],
        figure: { image: idsLng, alt: 'LNG-tankanlæg ved IDS Padborg' },
      },
      {
        title: 'F24 light – et koncept til trange pladser',
        body: [
          'Sammen med Q8 udviklede vi F24 light: et anlæg til steder, hvor pladsen kun tillader det absolut nødvendige. Én langsgående service-ø, hvor en dobbeltsidet stander betjener to tankende på samme tid, under et skærmtag båret af en midtersøjle, der huser teknik og installationer.',
          'Anlægget er i drift på Nordre Ringvej 56 i Kerteminde.',
        ],
        figure: { image: f24Light, alt: 'Designvisualisering af F24 light-konceptet med én service-ø og skærmtag på midtersøjle' },
      },
      {
        title: 'Fra bemandet butik til automatdrift',
        body: [
          'Ved konvertering fra en bemandet Q8 til et ubemandet F24-anlæg rebrandes stationen, butikken rives ned eller får ny facade, og forpladsen renoveres, så alle fire brændstofprodukter kan sælges fra to standere – ofte med nye brændstofrør og omfordeling af produkter i oplagstankene.',
          'Som bygherrerådgiver og projektleder har Vision+ gennemført mere end 40 konverteringssager på stationer i hele landet.',
        ],
        figure: { image: q8TilF24, alt: 'Konverteret F24 automatstation efter ombygning' },
      },
    ],
    featured: true,
  },
  {
    slug: 'mcdonalds',
    title: 'Restauranter for McDonald’s Danmark',
    client: 'McDonald’s Danmark ApS',
    sector: 'Restauration',
    period: 'Siden 2015',
    location: 'Brande, Ikast, Vordingborg, Sønderborg, Frederiksværk, Fredericia m.fl.',
    excerpt:
      'Fra bygningskoncept for fremtidens restauranter til tre nye familierestauranter, tilbygninger og myndighedsprojekter.',
    roles: ['Bygherrerådgivning', 'Projektledelse', 'Design og projektering', 'Myndighedstilladelser'],
    facts: [
      { value: '3', label: 'nye familierestauranter i nyt bygningskoncept' },
      { value: '30 m', label: 'pylon ved motorvejen i Fredericia' },
      { value: '78 m²', label: 'ny lobby med legeland i Sønderborg' },
    ],
    hero: { image: mcBrabrand, alt: 'McDonald’s-restaurant med McCafé i sandfarvet betonelementbyggeri' },
    chapters: [
      {
        title: 'Et bygningskoncept for fremtidens restauranter',
        body: [
          'Gennem en lang række om- og tilbygningssager har Vision+ opbygget et indgående kendskab til de indretningsønsker, behov og krav, McDonald’s stiller for at drive en professionel restaurant. På den baggrund valgte McDonald’s Danmark Vision+ til at udarbejde et bygningskoncept til fremtidens restauranter.',
          'Efter godkendelse af designlinjen hos McDonald’s hovedkontor fortsatte vi projekteringen frem til aflevering og åbning af tre nye restauranter – i Brande, Ikast og Vordingborg. Bygningerne er udført som betonelementbyggeri med et sandfarvet udtryk og et nyt design, der udnytter pladsen bedst muligt for både gæster og personale.',
          'Vi stod for hele projekteringen fra skitseprojekt, indhentede myndighedstilladelser til restauranter, skiltning og spildevand, og var som bygherrerådgiver tovholder for byggemøder i tæt samarbejde med McDonald’s tekniske afdeling og totalentreprenøren.',
        ],
        figure: { image: mcDanmark, alt: 'McDonald’s-restaurant set fra parkeringspladsen' },
      },
      {
        title: 'Tilbygning i Sønderborg',
        body: [
          'En tilbygning på 78 m² lobby med stort legeland og siddepladser. Vi var med fra idéfasen med 3D-skitser og sparring med bygherre, og havde derefter ansvaret for myndighedsgodkendelse, tegninger, udbud, kontrahering og projektstyring. Byggeriet blev afleveret før tid, primo juli 2018.',
        ],
        figure: { image: mcSonderborg, alt: 'Ny lobby med legeland i McDonald’s Sønderborg' },
      },
      {
        title: 'Frederiksværk og Fredericia',
        body: [
          'I Frederiksværk forestod Vision+ tilsyn og myndighedsbehandling ved en gennemgribende ombygning og udvidelse, mens datterselskabet Vision+ Entreprise var totalentreprenør. Restauranten åbnede til tiden den 22. december 2016.',
          'I Fredericia udarbejdede vi design- og myndighedsprojektet for en ny restaurant på Strevelinsvej samt en ny 30 meter høj pylon ved motorvejen.',
        ],
      },
    ],
    featured: true,
  },
  {
    slug: 'aab',
    title: 'Renovering og drift for AAB Aarhus',
    client: 'Boligforeningen AAB',
    sector: 'Almene boliger',
    location: 'Aarhus',
    excerpt:
      'Nedgravede affaldssystemer, nye altaner i fiberbeton, faldstammer, installationer og tilstandsvurderinger – med beboerne i centrum.',
    roles: ['Rådgivning', 'Projektledelse', 'Udbud og kontrahering', 'Tilsyn', 'Beboerdialog'],
    hero: { image: aabFjeldev, alt: 'Boligbebyggelse for AAB i Aarhus' },
    chapters: [
      {
        title: 'Nedgravet affaldssystem – Trillegården',
        body: [
          'For AAB afd. 35 Trillegården var målet at få affaldet væk fra gårdrum, stier og veje og samtidig frigøre plads. Efter en grundig sammenligning af alternativer valgte bygherre Århus-modellen: en fuldt nedgravet løsning til håndtering og sortering, hvor kun indkasthuset står over terræn – uden lugtgener og rotter.',
          'Vision+ fandt en teknisk løsning, der tilgodeså både kravene til tømning og sortering og bygherrens krav til det visuelle og til brugerbetjeningen, og stod for alle faser fra design til aflevering i sommeren 2020.',
        ],
        figure: { image: aabAffald, alt: 'Nedgravede affaldscontainere med indkasthuse i et grønt gårdrum' },
      },
      {
        title: 'Nye altaner – Viborggården',
        body: [
          'Kommunen krævede, at det oprindelige design blev bevaret. Løsningen blev at udskifte de malede betonbrystninger med nye formstøbte elementer i indfarvet fiberbeton med galvaniserede værn, samtidig med at altandæk, armering og murværk blev renoveret. Resultatet er autentisk mod det oprindelige udtryk – og næsten vedligeholdelsesfrit.',
        ],
        figure: { image: aabViborg, alt: 'Renoverede altaner med brystninger i indfarvet fiberbeton' },
      },
      {
        title: 'Installationer, faldstammer og tage',
        body: [
          'Vi har haft det overordnede ansvar for udskiftning af tekniske installationer på tværs af flere afdelinger – fra blandingsbatterier til totale installationer, og fra små opgaver til renoveringer i millionklassen. På Trøjborg renoverede vi faldstammer ved spray-relining i 2016, og for et større boligområde udarbejdede vi en handlingsanvisende tilstandsvurdering af tagkonstruktionen med fugtmålinger i trækonstruktionen.',
        ],
      },
    ],
    featured: true,
  },
  {
    slug: 'kaloe-slotsruin',
    title: 'Trappen i Kalø Slotsruin',
    client: 'Realdania – “Stedet Tæller”',
    sector: 'Historiske bygninger',
    period: 'Indviet 13. januar 2016',
    location: 'Kalø, Djursland',
    excerpt:
      'En ny trappe i tårnet på en af Danmarks bedst bevarede middelalderborge – fæstnet i kun fire punkter, så ruinen ikke tager skade.',
    roles: ['Ingeniørdesign', '3D-scanning og -modellering', 'Konstruktionsberegning'],
    facts: [
      { value: '72', label: 'gange blev trappen gentegnet' },
      { value: '4', label: 'fæstnelsespunkter i den gamle ruin' },
    ],
    collaborators: ['MAP Architects (hovedrådgiver)', 'MAST-Studio', 'Marco Mercuri'],
    hero: { image: kalo, alt: 'Ny trækonstruktion i tårnet på Kalø Slotsruin mod blå himmel' },
    chapters: [
      {
        title: 'Millimeterpræcision i en middelalderruin',
        body: [
          'Kalø Slotsruin er en af Danmarks bedst bevarede middelalderborge. Projektet var en del af Realdanias initiativ “Stedet Tæller” og omfattede ny ankomst, parkering, sti og udsigtstårn. Vision+ bistod designet af trappekonstruktionen til ruinens tårn.',
          'Vi startede med at 3D-scanne ruinen. 3D-modellering og -beregning blev en essentiel del af samarbejdet – for at sikre tolerancerne mod den gamle ruin, og som en måde at kommunikere den komplekse geometri mellem alle parter.',
          'Trappen blev gentegnet ikke mindre end 72 gange og er kun fæstnet i fire punkter, så tårnet ikke tager skade – og så trappen kan fjernes igen, hvis ønsket opstår.',
        ],
        figure: { image: kalo1, alt: 'Trappen i Kalø Slotsruins tårn set nedefra' },
      },
    ],
    featured: true,
  },
  {
    slug: 'lethal-harboore',
    title: 'Lethal i Harboøre',
    client: 'Lokale og Anlægsfonden',
    sector: 'Idrætsanlæg',
    location: 'Harboøre',
    excerpt:
      'En ny type idrætshal på et anlægsbudget på maks. 5 mio. kr. – tildelt en olympisk bronzemedalje af IOC.',
    roles: ['Konstruktionsberegning', 'Indeklimavurdering', 'Teknisk rådgivning i designprocessen'],
    facts: [
      { value: 'IOC', label: 'olympisk bronzemedalje til byggeriet' },
      { value: '5 mio.', label: 'kr. – maksimal anlægsøkonomi' },
    ],
    collaborators: ['JaJa Architects'],
    hero: { image: lethal, alt: 'Lethal i Harboøre: lav hal med blå facade og cyklister på pumptrack i forgrunden' },
    chapters: [
      {
        title: 'Version II af fondens lethaller',
        body: [
          'Lokale og Anlægsfonden inviterede i 2012 tre prækvalificerede teams til at udvikle “Version II” af fondens lethaller. Vision+ og JaJa Architects gik sammen om opgaven – under en stram anlægsøkonomi på maks. 5 mio. kr., der krævede kreativ og stringent tænkning.',
          'Vores rolle var at tilføre teknisk know-how til den arkitektoniske proces. Konstruktionsberegninger og indeklimavurderinger førte til en række arkitektoniske undersøgelser, og resultatet er et byggeri, hvor arkitektur og teknik hænger sammen.',
          'Byggeriet blev af IOC tildelt en olympisk bronzemedalje.',
        ],
        figure: { image: lethal2, alt: 'Lethallen i Harboøre set udefra' },
      },
    ],
    links: [{ href: 'https://www.youtube.com/watch?v=C9suNawEqHM', label: 'Se film fra tildelingskomiteen' }],
  },
  {
    slug: 'hasle-sognegaard',
    title: 'Hasle Sognegård',
    client: 'Hasle Kirke',
    sector: 'Kultur & fællesskab',
    location: 'Aarhus',
    excerpt: 'Ny sognegård, der rækker ud mod lokalsamfundet – med ingeniørprojekt for installationer, konstruktioner og brand.',
    roles: ['Installationer', 'Konstruktioner', 'Branddimensionering', 'Designsparring'],
    collaborators: ['OOJA Architects', 'Kimthorsell Architects'],
    hero: { image: hasle, alt: 'Hasle Kirkes nye sognegård' },
    chapters: [
      {
        title: 'Et hus med fire takker mod byen',
        body: [
          'Hasle Kirkes nye sognegård på Viborgvej er tegnet af OOJA Architects og Kimthorsell Architects. Vision+ stod for ingeniørprojektet – installationer, konstruktioner og branddimensionering – og var samarbejdspartner i designfasen.',
          '“Med den nye bygning er det nærmest, som om vi rækker hånden ud mod samfundet,” sagde præst Berit Schelde Christensen ved indvielsen.',
        ],
      },
    ],
  },
  {
    slug: 'jelling-sognehus',
    title: 'Jelling Sognehus',
    client: 'Konkurrenceprojekt',
    sector: 'Kultur & fællesskab',
    location: 'Jelling',
    excerpt: 'Prækvalificeret konkurrenceforslag, hvor juryen fremhævede den tekniske og bæredygtige beskrivelse som “i særklasse”.',
    roles: ['Konstruktionsberegning', 'Energi og indeklima', 'Økonomi'],
    collaborators: ['OOJA Architects', 'Kimthorsell Architects', 'LOOP Architects'],
    hero: { image: jelling, alt: 'Visualisering af konkurrenceforslag til Jelling Sognehus' },
    chapters: [
      {
        title: 'Juryens ord',
        body: [
          '“Forslaget har en meget udførlig og overbevisende teknisk beskrivelse, og især afsnittet omkring hvorledes projektet forholder sig til bæredygtighed, energi og miljørigtig projektering er i særklasse.”',
          'Energi og indeklima blev prioriteret højt og integreret i designet i tæt samarbejde mellem arkitekter og ingeniører – den rette kombination af luft, lys og lyd. Samtidig bidrog Vision+ med løsninger, der gav et økonomisk afstemt byggeri.',
        ],
      },
    ],
  },
];

/** Extra imagery used on the homepage reel. */
export const reelImages = { f24Station, q8Vask2, kalo2 };

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

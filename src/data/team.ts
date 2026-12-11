import type { ImageMetadata } from 'astro';
import thor from '@/assets/team/thor-kappel.jpg';
import rolf from '@/assets/team/rolf-dixen.jpg';
import claus from '@/assets/team/claus-mols-jensen.jpg';
import patrick from '@/assets/team/patrick-thielemann.jpg';
import jesper from '@/assets/team/jesper-clausen.jpg';
import janni from '@/assets/team/janni-kielsgaard-kappel.jpg';
import anja from '@/assets/team/anja-kiilsgaard.jpg';
import lumina from '@/assets/team/lumina-koch.jpg';

export interface Person {
  name: string;
  role: string;
  bio: string;
  email: string;
  phone?: string;
  phoneDisplay?: string;
  linkedin?: string;
  image: ImageMetadata;
  partner?: boolean;
}

/** Source: visionplus.dk/om-vision (Feb–Mar 2025 update). */
export const team: Person[] = [
  {
    name: 'Thor Kappel',
    role: 'Partner, direktør og projektleder',
    bio: 'Projektleder på flere sager for McDonald’s og Q8 og hovedkontakt for Q8. Leder større projekter som optimering af ventilationssystemer på internationalt plan, og arbejder med spildevandsansøgninger, placering og tilslutning.',
    email: 'thor@visionplus.dk',
    phone: '+4520886654',
    phoneDisplay: '+45 2088 6654',
    linkedin: 'https://www.linkedin.com/in/thor-kappel-040a4610/',
    image: thor,
    partner: true,
  },
  {
    name: 'Rolf Dixen',
    role: 'Partner, direktør og projektleder',
    bio: 'Med fra opstarten af store og små projekter, bidrager til tegninger og forhandler med entreprenører. Udvikler byggeprogrammer for McDonald’s med præcise krav til byggematerialer.',
    email: 'rolf@visionplus.dk',
    phone: '+4522267099',
    phoneDisplay: '+45 2226 7099',
    linkedin: 'https://www.linkedin.com/in/rolf-dixen-79083a21/',
    image: rolf,
    partner: true,
  },
  {
    name: 'Claus Mols Jensen',
    role: 'Bygherrerådgiver',
    bio: 'Sørger for, at alt er på plads fra idé til projektstart: forhandler med grundejere, sikrer lokalplangodkendelse hos kommunen og korrekt placering i forhold til byggelinjer.',
    email: 'cmj@visionplus.dk',
    phone: '+4561302143',
    phoneDisplay: '+45 6130 2143',
    linkedin: 'https://www.linkedin.com/in/claus-mols-jensen-0905645/',
    image: claus,
  },
  {
    name: 'Patrick Thielemann',
    role: 'Projektleder og diplomingeniør',
    bio: 'Styrer projekterne sikkert fra start til slut, udarbejder udbudsmateriale, forhandler priser med entreprenører og sikrer med statiske beregninger, at konstruktionerne lever op til alle krav.',
    email: 'pt@visionplus.dk',
    phone: '+4530228853',
    phoneDisplay: '+45 3022 8853',
    linkedin: 'https://www.linkedin.com/in/patrick-thielemann-837b05bb/',
    image: patrick,
  },
  {
    name: 'Jesper Clausen',
    role: 'Projektleder og bygningskonstruktør',
    bio: 'Deltager aktivt i opstarten, hvor projektering og udbudsmateriale udarbejdes, og forhandler de bedste priser med entreprenører – med skarpt øje for detaljerne i byggeprocessen.',
    email: 'jc@visionplus.dk',
    phone: '+4561302105',
    phoneDisplay: '+45 6130 2105',
    linkedin: 'https://www.linkedin.com/in/jesper-clausen-096b1a128/',
    image: jesper,
  },
  {
    name: 'Janni Kielsgaard Kappel',
    role: 'Jurist',
    bio: 'Sikrer de nødvendige tilladelser, forhandler kontrakter og løser uenigheder med entreprenører – fra tinglysning af elledninger til overholdelse af udbudskrav.',
    email: 'jkk@visionplus.dk',
    phone: '+4561302352',
    phoneDisplay: '+45 6130 2352',
    linkedin: 'https://www.linkedin.com/in/janni-kielsgaard-kappel-0b5650b7/',
    image: janni,
  },
  {
    name: 'Anja Kiilsgaard',
    role: 'Projektleder',
    bio: 'Håndterer byggeansøgninger, byggetilladelser, spildevandstilladelser, dispensationer for vejbyggelinjer, el-ladestandere og gasanlæg – og tager dialogen med kommunen.',
    email: 'ak@visionplus.dk',
    phone: '+4561300935',
    phoneDisplay: '+45 6130 0935',
    linkedin: 'https://www.linkedin.com/in/anja-kiilsgaard-660a291a7/',
    image: anja,
  },
  {
    name: 'Lumina Koch',
    role: 'Teknisk tegner',
    bio: 'Holder styr på hele tegneprocessen i 2D og 3D – fra placering af transformerskabe til opbygning af restauranter og tankstationer.',
    email: 'li@visionplus.dk',
    linkedin: 'https://www.linkedin.com/in/lumina-koch-9b06aa79/',
    image: lumina,
  },
];

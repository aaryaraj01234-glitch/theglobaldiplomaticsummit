import { EXTRACTED_IMAGES } from './extractedImages';

export interface NavLinkItem {
  label: string;
  href: string;
  isCta?: boolean;
}

export interface StatItem {
  value: string;
  label: string;
  rotation: string;
}

export interface TeamMember {
  name: string;
  role: string;
  rotation: string;
  image: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BrochureSlide {
  pageNumber: number;
  title: string;
  imageSrc: string;
}

export const EXTERNAL_LINKS = {
  whatsapp: 'https://wa.me/918602944347',
  discord: 'https://discord.gg/GjApfSubU',
  instagram:
    'https://www.instagram.com/_.thegdsmun._?psln=MXVieGg0MndhcHExMA==',
  linkedin: 'https://www.linkedin.com',
  registrationForm:
    'https://docs.google.com/forms/d/e/1FAIpQLSeDRbURVaYjyNpqAqTvNPOATlR7P6BUPajEhhPNPDhGSl-NqQ/viewform?usp=publish-editor',
  email: 'mailto:theglobaldiplomaticsummit10@gmail.com',
  emailDisplay: 'theglobaldiplomaticsummit10@gmail.com',
  whatsappDisplay: '+91 86029 44347',
} as const;

export const BROCHURE_PDF_URL =
  '/assets/aistudio/GLOBAL_DIPLOMATIC_SUMMIT_BROCHURE__1__a07b4893.pdf';

export const HANDBOOK_PDF_URL =
  '/assets/aistudio/GDS_2026_Delegate_Gift_Kit_66708989.pdf';

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Register', href: '#register' },
  { label: 'About', href: '#about' },
  { label: 'Workshop', href: '#workshop' },
  { label: 'Team', href: '#team' },
  { label: 'FAQs', href: '#faq' },
  { label: 'Contact ↗', href: '#contact', isCta: true },
];

export const HERO_PILLS: string[] = [
  'Workshop • 21–22 Nov',
  'MUN • 5–6 Dec',
  'Global • Online',
];

export const COMMITTEES: string[] = ['UNHRC', 'UNW', 'UNGA'];

export const ABOUT_STATS: StatItem[] = [
  { value: '100%', label: 'Student-Led', rotation: '-2deg' },
  { value: '100%', label: 'Remote', rotation: '1deg' },
  { value: '🌍', label: 'Global Community', rotation: '-1deg' },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Anupriya',
    role: 'Founder',
    rotation: '-1.5deg',
    image: EXTRACTED_IMAGES['Anupriya'] || '',
  },
  {
    name: 'Sana',
    role: 'Co-Founder',
    rotation: '1deg',
    image: EXTRACTED_IMAGES['Sana'] || '',
  },
  {
    name: 'Angel',
    role: 'Secretary-General',
    rotation: '-1deg',
    image: EXTRACTED_IMAGES['Angel'] || '',
  },
  {
    name: 'Tanishka',
    role: 'Deputy Secretary-General',
    rotation: '1.5deg',
    image: EXTRACTED_IMAGES['Tanishka'] || '',
  },
  {
    name: 'Hadika',
    role: 'Deputy Secretary-General',
    rotation: '1deg',
    image: EXTRACTED_IMAGES['Hadika'] || '',
  },
  {
    name: 'Gurnoor',
    role: 'Under-Secretary-General',
    rotation: '-1.5deg',
    image: EXTRACTED_IMAGES['Gurnoor'] || '',
  },
  {
    name: 'Vibhooti',
    role: 'Under-Secretary-General',
    rotation: '1.5deg',
    image: EXTRACTED_IMAGES['Vibhooti'] || '',
  },
  {
    name: 'Bhavya',
    role: 'Under-Secretary-General',
    rotation: '1deg',
    image: EXTRACTED_IMAGES['Bhavya'] || '',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'I’m a beginner, can I participate in this MUN?',
    answer:
      'Yes! This MUN is specifically aimed at beginners, and we have workshops, mentors and mock MUNs to help them.',
  },
  {
    question: 'Will it be completely online?',
    answer: 'Yes, it will be held completely online.',
  },
  {
    question: 'On what app will the workshops, mock MUN and MUN be held?',
    answer: 'They will be held on Google Meet.',
  },
  {
    question: 'Will it be completely free?',
    answer:
      'The first day of the workshop is completely free! To unlock the following workshop and the mock MUNs, you have to pay a small fee of ₹99 only.',
  },
  {
    question: 'When does everything happen?',
    answer:
      'The workshop takes place on 21–22 November and the MUN conference on 5–6 December.',
  },
  {
    question: 'How do I register?',
    answer:
      'Fill in the registration form in the Register section at the top of this page (or tap “Apply as a Delegate” in the contact section), or email us at theglobaldiplomaticsummit10@gmail.com and we’ll guide you through the process.',
  },
];

export const HERO_LOGO_IMAGE =
  EXTRACTED_IMAGES['Global Diplomatic Summit logo'] || '';
export const BROCHURE_COVER_IMAGE = '/assets/brochure/page-1.jpg';

const BROCHURE_PAGE_TITLES: string[] = [
  "Global Diplomatic Summit Presents 'The Big Debate'",
  'About Us',
  'About GDS',
  'Meet Our Team',
  "Founder's Message",
  'Our Vision',
  'GDS Workshop Series',
  'About Workshop',
  'Mock MUN — From Learning to Debating',
  'Committees and Agenda (UNW, UNHRC, UNGA)',
  'Perks',
  'Registration Details',
];

const HANDBOOK_PAGE_TITLES: string[] = [
  'GDS 2026 Delegate Gift Kit — Cover',
  'A Thank-You Note & Part 1: Model UN Basics',
  'How a Typical Committee Session Flows & Types of MUN Committees',
  'Part 2: The UN and the Most Used MUN Committees',
  'MUN Committees Reference Table',
  'Part 3: The Position Paper',
  'Where to Find Facts & Part 4: Speeches, Questions and Negotiation',
  'Negotiation, Lobbying & Diplomatic Language',
  'Part 5: Working Papers and Draft Resolutions',
  'Operative Words, Order of Clauses & Example Draft Resolution',
  'Resolution Checklist & Part 6: Rules of Procedure Cheat-Sheet',
  'Motions, Points, Voting Basics & Traditions',
  'Part 7: Research Guide and Official Sources',
  'Government Sources, Podcasts, Videos & More MUN Skills',
  'Part 8: Blocs, Crisis Committees and Online MUNs',
  'Part 9: Glossary',
  'Part 10: Checklists and What to Do Next',
];

export function getBrochureSlides(): BrochureSlide[] {
  return BROCHURE_PAGE_TITLES.map((title, idx) => {
    const pageNumber = idx + 1;
    return {
      pageNumber,
      title,
      imageSrc: `/assets/brochure/page-${pageNumber}.jpg`,
    };
  });
}

export function getHandbookSlides(): BrochureSlide[] {
  return HANDBOOK_PAGE_TITLES.map((title, idx) => {
    const pageNumber = idx + 1;
    return {
      pageNumber,
      title,
      imageSrc: `/assets/handbook/page-${pageNumber}.jpg`,
    };
  });
}

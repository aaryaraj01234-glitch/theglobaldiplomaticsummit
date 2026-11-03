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
  subtitle: string;
  bullets: string[];
  theme: 'maroon' | 'oxford' | 'cream';
  imageSrc: string;
}

export const EXTERNAL_LINKS = {
  whatsapp: 'https://wa.me/918602944347',
  discord: 'https://discord.gg/GjApfSubU',
  registrationForm:
    'https://docs.google.com/forms/d/e/1FAIpQLSeDRbURVaYjyNpqAqTvNPOATlR7P6BUPajEhhPNPDhGSl-NqQ/viewform?usp=publish-editor',
  email: 'mailto:theglobaldiplomaticsummit10@gmail.com',
  emailDisplay: 'theglobaldiplomaticsummit10@gmail.com',
  whatsappDisplay: '+91 86029 44347',
} as const;

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Register', href: '#register' },
  { label: 'About', href: '#about' },
  { label: 'Workshop', href: '#workshop' },
  { label: 'Team', href: '#team' },
  { label: 'FAQs', href: '#faq' },
  { label: 'Contact ↗', href: '#contact', isCta: true },
];

export const HERO_PILLS: string[] = [
  'Workshop • 14–15 Nov',
  'MUN • 28–29 Nov',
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
      'The workshop takes place on 14–15 November and the MUN conference on 28–29 November.',
  },
  {
    question: 'How do I register?',
    answer:
      'Fill in the registration form in the Register section at the top of this page (or tap “Apply as a Delegate” in the contact section), or email us at theglobaldiplomaticsummit10@gmail.com and we’ll guide you through the process.',
  },
];

export const HERO_LOGO_IMAGE =
  EXTRACTED_IMAGES['Global Diplomatic Summit logo'] || '';
export const BROCHURE_COVER_IMAGE = EXTRACTED_IMAGES['Brochure cover'] || '';

function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function createBrochureSlideSvgDataUri(
  pageNumber: number,
  sectionTag: string,
  title: string,
  subtitle: string,
  bullets: string[],
  theme: 'maroon' | 'oxford' | 'cream'
): string {
  const palettes = {
    maroon: {
      bg1: '#681F32',
      bg2: '#461220',
      accent: '#C9A24B',
      text: '#FFFFFF',
      muted: '#F1DADE',
      cardBg: 'rgba(255,255,255,0.08)',
      border: 'rgba(201,162,75,0.45)',
    },
    oxford: {
      bg1: '#0A2540',
      bg2: '#002147',
      accent: '#C9A24B',
      text: '#FFFFFF',
      muted: '#D5DEE7',
      cardBg: 'rgba(255,255,255,0.08)',
      border: 'rgba(201,162,75,0.45)',
    },
    cream: {
      bg1: '#FBF7F2',
      bg2: '#F4EDE4',
      accent: '#681F32',
      text: '#13202C',
      muted: '#48535C',
      cardBg: '#FFFFFF',
      border: '#E2D8CF',
    },
  };

  const p = palettes[theme];
  const bulletRows = bullets
    .map((b, idx) => {
      const y = 450 + idx * 78;
      return `
        <g transform="translate(140, ${y})">
          <rect x="0" y="-34" width="1320" height="58" rx="6" fill="${p.cardBg}" stroke="${p.border}" stroke-width="1.5" />
          <circle cx="34" cy="-5" r="8" fill="${p.accent}" />
          <text x="62" y="3" font-family="Arial, Helvetica, sans-serif" font-size="24" fill="${p.text}">${escapeXml(b)}</text>
        </g>
      `;
    })
    .join('');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="1600" height="900">
    <defs>
      <linearGradient id="bgGrad_${pageNumber}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${p.bg1}" />
        <stop offset="100%" stop-color="${p.bg2}" />
      </linearGradient>
    </defs>
    <rect width="1600" height="900" fill="url(#bgGrad_${pageNumber})" />
    <rect x="48" y="48" width="1504" height="804" fill="none" stroke="${p.border}" stroke-width="2" />
    <text x="140" y="135" font-family="Arial, Helvetica, sans-serif" font-size="18" font-weight="bold" letter-spacing="4" fill="${p.accent}">${escapeXml(sectionTag.toUpperCase())}</text>
    <text x="1460" y="135" text-anchor="end" font-family="Georgia, serif" font-size="20" font-weight="bold" fill="${p.accent}">GDS • PAGE ${String(pageNumber).padStart(2, '0')} / 12</text>
    <text x="140" y="235" font-family="Georgia, serif" font-size="64" font-weight="bold" fill="${p.text}">${escapeXml(title)}</text>
    <text x="140" y="310" font-family="Arial, Helvetica, sans-serif" font-size="26" fill="${p.muted}">${escapeXml(subtitle)}</text>
    <line x1="140" y1="355" x2="420" y2="355" stroke="${p.accent}" stroke-width="4" />
    ${bulletRows}
    <text x="140" y="815" font-family="Georgia, serif" font-size="18" fill="${p.muted}">THE GLOBAL DIPLOMATIC SUMMIT • 100% STUDENT-LED • 100% REMOTE</text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export function getBrochureSlides(): BrochureSlide[] {
  const rawSlides: Omit<BrochureSlide, 'imageSrc'>[] = [
    {
      pageNumber: 1,
      title: 'The Global Diplomatic Summit',
      subtitle: 'Official Delegate Brochure • 100% Student-Led • 100% Remote',
      bullets: [
        'Workshop: 14–15 November • MUN Conference: 28–29 November',
        'Hosted 100% Online via Google Meet',
      ],
      theme: 'maroon',
    },
    {
      pageNumber: 2,
      title: 'Welcome to the Table',
      subtitle: 'Where young minds meet global affairs and international diplomacy.',
      bullets: [
        'Built by students, for students passionate about global leadership.',
        'Designed specifically to welcome first-time MUN delegates and beginners.',
        'Interactive workshops, dedicated mentorship, and realistic mock MUN sessions.',
        'Connect with a vibrant international community from anywhere in the world.',
      ],
      theme: 'cream',
    },
    {
      pageNumber: 3,
      title: 'Why Join GDS?',
      subtitle: 'Diplomacy, debate, negotiation, and leadership made accessible.',
      bullets: [
        'Master public speaking, structured debate, and formal parliamentary procedure.',
        'Learn how to research complex foreign policy and draft UN resolutions.',
        'Build confidence in moderated and unmoderated caucusing.',
        'Earn recognition and certificates while sharpening real-world negotiation skills.',
      ],
      theme: 'oxford',
    },
    {
      pageNumber: 4,
      title: 'Committees Overview',
      subtitle: 'Three dynamic United Nations councils tailored for impactful debate.',
      bullets: [
        'UNHRC — United Nations Human Rights Council',
        'UNW — United Nations Entity for Gender Equality (UN Women)',
        'UNGA — United Nations General Assembly',
        'Committee allocations are first-come, first-served upon registration.',
      ],
      theme: 'cream',
    },
    {
      pageNumber: 5,
      title: 'Committee 01: UNHRC',
      subtitle: 'United Nations Human Rights Council',
      bullets: [
        'Focus: Protecting fundamental human rights and addressing urgent global crises.',
        'Format: Beginner-friendly double/single delegation parliamentary debate.',
        'Key Skills: Humanitarian policy analysis, coalition building, and crisis response.',
        'Platform: Live moderated & unmoderated sessions on Google Meet.',
      ],
      theme: 'maroon',
    },
    {
      pageNumber: 6,
      title: 'Committee 02: UN Women (UNW)',
      subtitle: 'United Nations Entity for Gender Equality & the Empowerment of Women',
      bullets: [
        'Focus: Advancing gender equity, policy reform, and global empowerment.',
        'Format: Collaborative diplomacy with guided procedural support for newcomers.',
        'Key Skills: Policy drafting, consensus negotiation, and impactful speeches.',
        'Platform: Live interactive sessions on Google Meet.',
      ],
      theme: 'oxford',
    },
    {
      pageNumber: 7,
      title: 'Committee 03: UNGA',
      subtitle: 'United Nations General Assembly',
      bullets: [
        'Focus: Main deliberative policymaking organ addressing multilateral challenges.',
        'Format: Classic General Assembly rules of procedure with mentor guidance.',
        'Key Skills: Multilateral diplomacy, resolution writing, and voting procedure.',
        'Platform: Live interactive sessions on Google Meet.',
      ],
      theme: 'cream',
    },
    {
      pageNumber: 8,
      title: 'Workshop: Diplomacy 101',
      subtitle: '14–15 November • Two days. One starting point.',
      bullets: [
        'Day 1 (Free): Introduction to MUN, rules of procedure, and country research.',
        'Day 2: Opening speeches, caucusing strategy, negotiation & resolution writing.',
        'Includes hands-on Mock MUN practice before the main conference.',
        'Day 1 is 100% Free • ₹99 unlocks remaining workshop & Mock MUN sessions.',
      ],
      theme: 'maroon',
    },
    {
      pageNumber: 9,
      title: 'Key Dates & Roadmap',
      subtitle: 'Your step-by-step journey at The Global Diplomatic Summit.',
      bullets: [
        'Step 1: Register online and select your preferred committee (UNHRC / UNW / UNGA).',
        'Step 2: 14–15 November — Join the two-day Diplomacy 101 Workshop on Google Meet.',
        'Step 3: Participate in guided Mock MUN prep and receive country allocations.',
        'Step 4: 28–29 November — Take your seat at the GDS MUN Conference!',
      ],
      theme: 'oxford',
    },
    {
      pageNumber: 10,
      title: 'The Secretariat Leadership',
      subtitle: 'Meet the student team orchestrating The Global Diplomatic Summit.',
      bullets: [
        'Founder: Anupriya • Co-Founder: Sana',
        'Secretary-General: Angel',
        'Deputy Secretaries-General: Tanishka & Hadika',
        'Under-Secretaries-General: Gurnoor, Vibhooti & Bhavya',
      ],
      theme: 'cream',
    },
    {
      pageNumber: 11,
      title: 'Frequently Asked Questions',
      subtitle: 'Everything delegates need to know before registering.',
      bullets: [
        'Beginners Welcome: Specifically crafted for first-time delegates with full support.',
        '100% Online: All workshops, mock MUNs, and committees take place on Google Meet.',
        'Accessible Pricing: Day 1 of the workshop is free; ₹99 for remaining days.',
        'Support Channels: Reach us anytime via WhatsApp, Discord, or Email.',
      ],
      theme: 'maroon',
    },
    {
      pageNumber: 12,
      title: 'Your Seat at the Table Awaits',
      subtitle: 'Contact & Registration Details',
      bullets: [
        'Email: theglobaldiplomaticsummit10@gmail.com',
        'WhatsApp: +91 86029 44347',
        'Community: Join our official Discord server for delegate updates',
        'Register Today: Click "Register Now" on the summit homepage!',
      ],
      theme: 'oxford',
    },
  ];

  return rawSlides.map((slide) => {
    if (slide.pageNumber === 1 && BROCHURE_COVER_IMAGE) {
      return {
        ...slide,
        imageSrc: BROCHURE_COVER_IMAGE,
      };
    }
    return {
      ...slide,
      imageSrc: createBrochureSlideSvgDataUri(
        slide.pageNumber,
        `GDS Brochure • Section ${slide.pageNumber}`,
        slide.title,
        slide.subtitle,
        slide.bullets,
        slide.theme
      ),
    };
  });
}

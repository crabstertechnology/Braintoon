import extracted from './extractedAssets.json';

// Works cleanly on GitHub Pages (/Braintoon/), Vercel (/), Netlify (/), and localhost
const BASE = import.meta.env.BASE_URL || './';
export function withBase(path: string | null | undefined): string {
  if (!path) return '';
  if (/^(https?:)?\/\//i.test(path) || path.startsWith('data:')) return path;
  const cleanBase = BASE.endsWith('/') ? BASE : `${BASE}/`;
  return `${cleanBase}${path.replace(/^\/+/, '')}`;
}

export interface BookProject {
  id: string;
  title: string;
  rawTitle: string;
  category: string;
  description: string;
  cover: string;
  pages: string[];
  pageCount: number;
  filterGroup: 'educational' | 'folklore' | 'mystery' | 'civic';
  accent: string;
}

export interface TechDemo {
  id: string;
  kicker: string;
  title: string;
  caption: string;
  video: string | null;
  poster: string | null;
}

export interface MotionItem {
  id: string;
  label: string;
  video: string;
  poster: string | null;
  type: 'style-reference' | 'motion-reference';
}

export interface OutreachPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  location: string;
  date: string;
  caption: string;
}

export interface ProofImage {
  src: string;
  alt: string;
}

export interface ProofVideo {
  id: string;
  title: string;
  video: string;
}

const ACCENTS = [
  '#FF6B2C',
  '#38BDF8',
  '#FACC15',
  '#8B5CF6',
  '#FB7185',
  '#34D399',
];

function classifyBook(id: string, cat: string, title: string): BookProject['filterGroup'] {
  const hay = `${cat} ${title}`.toLowerCase();
  if (
    hay.includes('horror') ||
    hay.includes('mystery') ||
    hay.includes('suspense') ||
    hay.includes('psycho') ||
    hay.includes('missing truth') ||
    hay.includes('the line')
  ) {
    if (id === '12') return 'folklore';
    return 'mystery';
  }
  if (
    hay.includes('tamil') ||
    hay.includes('hindi') ||
    hay.includes('kannada') ||
    hay.includes('malayalam') ||
    hay.includes('telugu') ||
    hay.includes('folklore') ||
    hay.includes('historical')
  ) {
    return 'folklore';
  }
  if (
    hay.includes('startup') ||
    hay.includes('tax') ||
    hay.includes('money') ||
    hay.includes('price tag') ||
    hay.includes('civic')
  ) {
    return 'civic';
  }
  return 'educational';
}

export const BRAND_LOGO: string = withBase('/assets/logo/braintoon-logo.png');
export const HERO_SHOWCASE: string = withBase(extracted.heroFallback);
export const DPIIT_CERT: string = withBase(extracted.dpiitCert);

export const BUY_WHATSAPP_NUMBER = '919345359539';

export function getProductBuyUrl(productTitle: string, editionId?: string): string {
  const label = editionId ? `#${editionId} ${productTitle}` : productTitle;
  const text = `Hi BrainToon, I would like to buy "${label}". Please share order and pricing details.`;
  return `https://wa.me/${BUY_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export const WHAT_WE_DO_ITEMS = [
  {
    number: '01',
    title: 'Educational Comics',
    subtitle: 'Curriculum & Concept Storytelling',
    description:
      'Syllabus-aligned educomics, manga, and sequential narratives that transform science, history, mathematics, and civic lessons into engaging visual adventures.',
    highlights: ['Multi-subject Educomics', 'Regional Languages', 'Active Visual Recall'],
    image: withBase('/assets/art/cap-edu.webp'),
    accent: '#FF6B2C',
  },
  {
    number: '02',
    title: 'Illustrations',
    subtitle: 'Characters, Worlds & Editorial Art',
    description:
      'Expressive original characters, atmospheric environments, historical settings, and science visuals crafted to bring emotion, clarity, and identity to every page.',
    highlights: ['Character Design', 'Worldbuilding Art', 'Science & Historical Visuals'],
    image: withBase('/assets/art/cap-illustration.webp'),
    accent: '#38BDF8',
  },
  {
    number: '03',
    title: 'Learning Products',
    subtitle: 'Books, Editions & Visual Media',
    description:
      'Illustrated print and digital books, interactive story editions, and custom educational publications built for classrooms, institutions, and young readers.',
    highlights: ['27 Illustrated Editions', 'Print & Digital Books', 'Custom Publications'],
    image: withBase('/assets/art/cap-ip.webp'),
    accent: '#FACC15',
  },
];

export const BOOKS: BookProject[] = extracted.books
  .filter((b) => b.id !== '03' && b.id !== '04')
  .map((b, idx) => ({
    ...b,
    cover: withBase(b.cover),
    pages: b.pages.map((pg) => withBase(pg)),
    filterGroup: classifyBook(b.id, b.category, b.title),
    accent: ACCENTS[idx % ACCENTS.length],
  }));

export const ORBIT_ZERO_ASSETS = {
  cover: withBase(extracted.orbitZero.cover),
  video: withBase(extracted.orbitZero.video),
  environment: withBase('/assets/art/orbit-zero-env.webp'),
  navigator: withBase('/assets/art/orbit-zero-navigator.webp'),
  navigatorWindMask: withBase('/assets/art/nav-wind-mask.png'),
};

export const HERO_ART = {
  world: withBase('/assets/art/hero-world.webp'),
  character: withBase('/assets/art/hero-character.webp'),
  blink: withBase('/assets/art/hero-blink.webp'),
  windMask: withBase('/assets/art/hero-wind-mask.png'),
};

export const TECH_DEMOS: TechDemo[] = extracted.technology.map((t) => ({
  ...t,
  video: t.video ? withBase(t.video) : null,
  poster: t.poster ? withBase(t.poster) : null,
}));

export const MOTION_ITEMS: MotionItem[] = extracted.motion.map((m, idx) => ({
  id: m.id,
  label: `Motion & Visual Reference ${String(idx + 1).padStart(2, '0')}`,
  video: withBase(m.video),
  poster: m.poster ? withBase(m.poster) : null,
  type: m.type === 'style-reference' ? 'style-reference' : 'motion-reference',
}));

export const OUTREACH_PHOTOS: OutreachPhoto[] = extracted.outreach.map((o) => ({
  ...o,
  src: withBase(o.src),
}));

export const PROOF_DATA = {
  trustSalem: (extracted.proof.trustSalem as ProofImage[]).map((im) => ({
    ...im,
    src: withBase(im.src),
  })),
  ngoKozhikode: (extracted.proof.ngoKozhikode as ProofImage[]).map((im) => ({
    ...im,
    src: withBase(im.src),
  })),
  clientGracyVideos: (extracted.proof.clientGracyVideos as ProofVideo[]).map((v) => ({
    ...v,
    video: withBase(v.video),
  })),
  clientGracyScreenshots: (extracted.proof.clientGracyScreenshots as ProofImage[]).map((im) => ({
    ...im,
    src: withBase(im.src),
  })),
  pilotNgp: {
    ...(extracted.proof.pilotNgp as ProofImage),
    src: withBase((extracted.proof.pilotNgp as ProofImage).src),
  },
};

export const CAPABILITIES = [
  {
    number: '01',
    title: 'Educational Visual Storytelling',
    description:
      'Subject-led stories, learning experiences and visual explanations that turn abstract syllabus concepts into memorable narrative worlds.',
    tags: ['Curriculum Design', 'Visual Explanations', 'Active Recall'],
    image: withBase('/assets/art/cap-edu.webp'),
    accent: '#FF6B2C',
  },
  {
    number: '02',
    title: 'Comics & Manga',
    description:
      'Sequential storytelling across manga-inspired and manhwa-inspired formats, crafted for high visual momentum and reader engagement.',
    tags: ['Sequential Art', 'Manga & Manhwa', 'Multi-Language'],
    image: withBase('/assets/art/cap-manga.webp'),
    accent: '#38BDF8',
  },
  {
    number: '03',
    title: 'Illustration',
    description:
      'Expressive characters, atmospheric environments, historical settings, science visuals and editorial artwork built to carry mood.',
    tags: ['Environments', 'Historical Worlds', 'Science Art'],
    image: withBase('/assets/art/cap-illustration.webp'),
    accent: '#FACC15',
  },
  {
    number: '04',
    title: 'Character-led Storytelling',
    description:
      'Original characters designed as vehicles for emotion, perspective, curiosity, discovery and lasting audience connection.',
    tags: ['Original Casts', 'Emotion', 'Brand Mascots'],
    image: withBase('/assets/brand/hero-showcase.webp'),
    accent: '#8B5CF6',
  },
  {
    number: '05',
    title: '2D Animation',
    description:
      "Story-led motion and 2D animation crafted within BrainToon's established capability level to give illustrated worlds breath and rhythm.",
    tags: ['Storyboards', 'Motion Loops', 'Visual Rhythm'],
    image: withBase('/assets/art/cap-animation.webp'),
    accent: '#FF9A3D',
  },
  {
    number: '06',
    title: 'Original IP',
    description:
      'Creative properties built from the ground up to expand across comics, interactive visual novels, publishing, learning and animation.',
    tags: ['Worldbuilding', 'Franchise Ready', 'Interactive Media'],
    image: withBase('/assets/art/cap-ip.webp'),
    accent: '#34D399',
  },
];

export const ECOSYSTEM_NODES = [
  {
    id: 'education',
    title: 'Education',
    short: 'Learning & EdTech',
    description:
      'Learning content, curriculum-aligned educomics, and interactive educational storytelling such as SMS Educomics, Geo-Heroes, and Orbit Zero.',
    outputs: ['Class 6–10 Educomics', 'Interactive Science', 'College Pilots'],
    color: '#FF6B2C',
    angle: -90,
  },
  {
    id: 'studio',
    title: 'Studio / Visual Production',
    short: 'Craft & Animation',
    description:
      'Illustration, sequential comics, manga, visual worlds, character design and story-led 2D motion produced inside one cohesive visual direction.',
    outputs: ['Illustration', 'Comics & Manga', '2D Motion'],
    color: '#38BDF8',
    angle: -18,
  },
  {
    id: 'marketing',
    title: 'Marketing / Brand Communication',
    short: 'Narrative Campaigns',
    description:
      'Visual storytelling and narrative campaign communication helping brands and institutions speak memorably through character and imagery.',
    outputs: ['Visual Campaigns', 'Explainer Comics', 'Client Deliverables'],
    color: '#FACC15',
    angle: 54,
  },
  {
    id: 'research',
    title: 'Research & Strategy',
    short: 'Audience Thinking',
    description:
      'Audience insight, pedagogical framing, visual language research and content strategy grounding every story before the first panel is drawn.',
    outputs: ['Learning Design', 'Content Strategy', 'Prototype Testing'],
    color: '#8B5CF6',
    angle: 126,
  },
  {
    id: 'ip',
    title: 'Intellectual Property',
    short: 'Original Worlds',
    description:
      'Long-term original worlds, characters and narrative properties created to move effortlessly across publishing, interactive media and animation.',
    outputs: ['Original Universes', 'Multi-Language Stories', 'Visual Novels'],
    color: '#34D399',
    angle: 198,
  },
];

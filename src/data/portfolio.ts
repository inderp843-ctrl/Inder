export type SkillCategory = 'marketing' | 'tools';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  categoryLabel: string;
  icon:
    | 'search'
    | 'manage-search'
    | 'share'
    | 'calendar'
    | 'code'
    | 'trending'
    | 'mic'
    | 'palette'
    | 'video'
    | 'hub'
    | 'analytics'
    | 'ads'
    | 'table'
    | 'globe'
    | 'sparkles';
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  category: string;
  summary: string;
  tags: string[];
  imageUrl: string;
  imageAlt: string;
  featured?: boolean;
  liveUrl?: string;
  caseStudy: {
    objective: string;
    research: string[];
    strategy: string[];
    execution: string[];
    toolsUsed: string[];
    deliverables: string[];
    learnings: string[];
  };
}

export interface FocusHighlight {
  id: string;
  title: string;
  description: string;
  icon: 'compass' | 'megaphone' | 'insights' | 'store';
}

export const PROFILE = {
  monogram: 'IP',
  name: 'Inder Parihar',
  headline: 'Digital Business Student & Aspiring Digital Marketer',
  subtitle:
    'Exploring the intersection of SEO, social media marketing, content strategy and digital business.',
  availability: 'Available for Internship',
  location: 'Mumbai, Maharashtra, India',
  shortYear: 'SYBBA',
  email: 'inderp843@gmail.com',
  phone: '+91 8955565494',
  phoneHref: '+918955565494',
  linkedInUrl: 'https://www.linkedin.com/in/inderpariharofficial',
  linkedInLabel: 'linkedin.com/in/inderpariharofficial',
  targetRoles: [
    'Digital Marketing Intern',
    'SEO Intern',
    'Social Media Marketing Intern',
  ],
  portraitUrl: '/assets/inder.jpg',
  portraitAlt:
    'Inder Parihar, SYBBA Digital Business student and aspiring digital marketer in Mumbai wearing a formal black suit',
  resumeRoleLine: 'SYBBA (Digital Business) Student · Aspiring Digital Marketer',
  resumeFileName: 'Inder_Parihar_Digital_Marketing_Resume.pdf',
};

export const FOCUS_HIGHLIGHTS: FocusHighlight[] = [
  {
    id: 'seo',
    title: 'SEO & Search Intent',
    description:
      'Keyword research, on-page optimization, meta structure, and internal linking for organic discoverability.',
    icon: 'compass',
  },
  {
    id: 'social',
    title: 'Social & Content Planning',
    description:
      'Audience persona mapping, editorial calendars, and structured brand communication across platforms.',
    icon: 'megaphone',
  },
  {
    id: 'brand',
    title: 'Brand & Market Research',
    description:
      'Analyzing customer loyalty drivers, retention loops, and digital positioning for modern brands.',
    icon: 'insights',
  },
  {
    id: 'local',
    title: 'Local Digital Business',
    description:
      'Designing practical local SEO concepts, product catalogues, and WhatsApp enquiry workflows.',
    icon: 'store',
  },
];

export const SKILLS: SkillItem[] = [
  // Marketing Skills (7)
  {
    id: 'seo',
    name: 'Search Engine Optimization',
    category: 'marketing',
    categoryLabel: 'Marketing',
    icon: 'search',
  },
  {
    id: 'keyword-research',
    name: 'Keyword Research',
    category: 'marketing',
    categoryLabel: 'Marketing',
    icon: 'manage-search',
  },
  {
    id: 'social-media-marketing',
    name: 'Social Media Marketing',
    category: 'marketing',
    categoryLabel: 'Marketing',
    icon: 'share',
  },
  {
    id: 'content-planning',
    name: 'Content Planning',
    category: 'marketing',
    categoryLabel: 'Marketing',
    icon: 'calendar',
  },
  {
    id: 'on-page-seo',
    name: 'On-Page SEO',
    category: 'marketing',
    categoryLabel: 'Marketing',
    icon: 'code',
  },
  {
    id: 'campaign-research',
    name: 'Digital Campaign Research',
    category: 'marketing',
    categoryLabel: 'Marketing',
    icon: 'trending',
  },
  {
    id: 'brand-communication',
    name: 'Brand Communication',
    category: 'marketing',
    categoryLabel: 'Marketing',
    icon: 'mic',
  },
  // Tools (8)
  {
    id: 'canva',
    name: 'Canva',
    category: 'tools',
    categoryLabel: 'Tool',
    icon: 'palette',
  },
  {
    id: 'capcut',
    name: 'CapCut',
    category: 'tools',
    categoryLabel: 'Tool',
    icon: 'video',
  },
  {
    id: 'meta-business-suite',
    name: 'Meta Business Suite',
    category: 'tools',
    categoryLabel: 'Tool',
    icon: 'hub',
  },
  {
    id: 'google-analytics',
    name: 'Google Analytics',
    category: 'tools',
    categoryLabel: 'Tool',
    icon: 'analytics',
  },
  {
    id: 'google-ads',
    name: 'Google Ads',
    category: 'tools',
    categoryLabel: 'Tool',
    icon: 'ads',
  },
  {
    id: 'microsoft-excel',
    name: 'Microsoft Excel',
    category: 'tools',
    categoryLabel: 'Tool',
    icon: 'table',
  },
  {
    id: 'wordpress',
    name: 'WordPress',
    category: 'tools',
    categoryLabel: 'Tool',
    icon: 'globe',
  },
  {
    id: 'google-ai-studio',
    name: 'Google AI Studio',
    category: 'tools',
    categoryLabel: 'Tool',
    icon: 'sparkles',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'stock-market-crashes',
    index: '01',
    title: 'Stock Market Crashes – SEO Website',
    shortTitle: 'Stock Market Crashes',
    category: 'Academic Project',
    featured: true,
    summary:
      'Website built using Google AI Studio with keyword research, on-page SEO, SEO titles, meta descriptions, image alt text, internal linking, and articles covering three major stock market crashes.',
    tags: ['Google AI Studio', 'Keyword Research', 'On-Page SEO'],
    imageUrl: '/src/assets/images/dark_stock_market_crashes_1798784695445.jpg',
    imageAlt:
      'Financial desk laptop showing stock market crash trend chart for Inder Parihar SEO website project',
    liveUrl: 'https://market-crashes.vercel.app/',
    caseStudy: {
      objective:
        'Design and publish an informational finance website structured from the ground up for organic search discoverability around historical stock market crashes.',
      research: [
        'Identified informational search intent and keyword themes around major stock market crash events.',
        'Mapped primary and supporting terms to individual article pages to avoid keyword overlap.',
        'Reviewed how educational financial articles organize headings and summary takeaways for readability.',
      ],
      strategy: [
        'Structured the site around a clear topic hub linking to three dedicated deep-dive articles.',
        'Paired every article with search-friendly titles, concise meta descriptions, and descriptive image alt text.',
        'Planned contextual internal links so readers can move seamlessly between historical case comparisons.',
      ],
      execution: [
        'Built and deployed the multi-page website using Google AI Studio and modern web hosting.',
        'Wrote and formatted three structured articles detailing major market crash events.',
        'Implemented semantic heading hierarchy, metadata tags, and internal navigation links across pages.',
      ],
      toolsUsed: ['Google AI Studio', 'Keyword Research', 'On-Page SEO'],
      deliverables: [
        'Live deployed SEO website (market-crashes.vercel.app)',
        'Three long-form educational articles on stock market crashes',
        'SEO title, meta description, alt text, and internal link structure',
      ],
      learnings: [
        'Clear information architecture strengthens both reader navigation and search crawlability.',
        'Consistent on-page metadata and descriptive alt text turn static content into search-ready pages.',
        'Mapping internal links early keeps topical clusters cohesive as a site grows.',
      ],
    },
  },
  {
    id: 'zerodha-social-strategy',
    index: '02',
    title: 'Zerodha – Social Media Marketing Strategy',
    shortTitle: 'Zerodha Social Strategy',
    category: 'Academic Project',
    summary:
      'Audience persona development, structured social media content planning, and a 22-day content calendar designed for retail investor education.',
    tags: ['Content Planning', 'Social Strategy'],
    imageUrl: '/src/assets/images/dark_zerodha_social_plan_1798784697196.jpg',
    imageAlt:
      'Editorial content calendar grid and smartphone representing Zerodha 22-day social media marketing strategy',
    caseStudy: {
      objective:
        'Develop a cohesive social media content strategy tailored to retail investor education without relying on hype-driven financial messaging.',
      research: [
        'Studied how young and first-time retail investors discover investing concepts on social platforms.',
        'Segmented target audience personas by knowledge level, learning goals, and preferred content formats.',
      ],
      strategy: [
        'Balanced educational explainers, myth-busting carousels, and community engagement prompts.',
        'Aligned brand voice with clarity, patience, and transparent financial education.',
      ],
      execution: [
        'Built audience persona profiles guiding topic selection and caption tone.',
        'Mapped out a structured 22-day content calendar specifying daily post formats, themes, and intent.',
      ],
      toolsUsed: ['Content Planning', 'Social Media Marketing', 'Microsoft Excel', 'Canva'],
      deliverables: [
        'Target audience persona profiles',
        'Structured content pillars framework',
        '22-day social media editorial calendar',
      ],
      learnings: [
        'Education-first brands build stronger trust when content consistency replaces promotional noise.',
        'Planning formats across a multi-week calendar prevents repetitive messaging and balances workload.',
      ],
    },
  },
  {
    id: 'jiohotstar-research',
    index: '03',
    title: 'JioHotstar – Digital Marketing Research',
    shortTitle: 'JioHotstar Research',
    category: 'Academic Project',
    summary:
      'In-depth brand research, digital marketing strategy evaluation, and audience engagement analysis for streaming platform positioning.',
    tags: ['Brand Research', 'Campaign Research'],
    imageUrl: '/src/assets/images/dark_jiohotstar_analytics_1798784697341.jpg',
    imageAlt:
      'Desktop monitor displaying streaming engagement analytics for JioHotstar digital marketing research project',
    caseStudy: {
      objective:
        'Evaluate how a large-scale streaming platform positions its brand digitally and sustains audience engagement across diverse viewer segments.',
      research: [
        'Examined platform content mix across live sports, regional entertainment, and original series.',
        'Reviewed digital touchpoints used to drive viewer awareness, habit formation, and cross-category discovery.',
      ],
      strategy: [
        'Analyzed audience engagement triggers across social clips, event-led campaigns, and personalized discovery.',
        'Benchmarked messaging clarity for mass-market accessibility versus niche entertainment segments.',
      ],
      execution: [
        'Compiled structured brand research notes evaluating digital channels and campaign positioning.',
        'Summarized key engagement opportunities and positioning observations into an academic research brief.',
      ],
      toolsUsed: ['Digital Campaign Research', 'Brand Communication', 'Microsoft Excel'],
      deliverables: [
        'Brand positioning and digital channel evaluation',
        'Audience engagement analysis summary',
        'Campaign research observations and takeaways',
      ],
      learnings: [
        'Streaming growth relies heavily on converting single-event viewers into recurring multi-genre audiences.',
        'Aligning social communication with live cultural moments amplifies organic shareability.',
      ],
    },
  },
  {
    id: 'nescafe-loyalty',
    index: '04',
    title: 'Nescafé – Customer Loyalty Strategy',
    shortTitle: 'Nescafé Loyalty Strategy',
    category: 'Academic Project',
    summary:
      'Customer loyalty research exploring repeat purchase drivers, retention touchpoints, and digital engagement strategies.',
    tags: ['Brand Communication', 'Retention Research'],
    imageUrl: '/src/assets/images/dark_nescafe_loyalty_mood_1798784697839.jpg',
    imageAlt:
      'Black coffee mug and brand research notebook illustrating Nescafé customer loyalty and retention strategy',
    caseStudy: {
      objective:
        'Investigate what drives repeat purchasing and emotional brand attachment in an everyday beverage category.',
      research: [
        'Reviewed habitual consumption triggers such as morning routines, familiarity, and flavour consistency.',
        'Mapped post-purchase and digital brand touchpoints that keep the brand top-of-mind between store visits.',
      ],
      strategy: [
        'Focused on reinforcing brand recall through lifestyle storytelling and community-led digital content.',
        'Identified simple retention touchpoints that reward repeat buyers and encourage product discovery.',
      ],
      execution: [
        'Documented repeat purchase drivers across awareness, trial, habit, and advocacy stages.',
        'Outlined practical digital engagement ideas connecting packaging, social content, and ongoing loyalty.',
      ],
      toolsUsed: ['Brand Communication', 'Digital Campaign Research', 'Content Planning'],
      deliverables: [
        'Customer loyalty and retention driver mapping',
        'Digital engagement touchpoint outline',
        'Academic strategy presentation summary',
      ],
      learnings: [
        'Retention in FMCG blends functional product consistency with relatable, everyday brand storytelling.',
        'Mapping the customer journey highlights subtle moments where digital communication reinforces habit.',
      ],
    },
  },
  {
    id: 'jawan-bhai-local-business',
    index: '05',
    title: 'Jawan Bhai Marwadi Khichiya Wala',
    shortTitle: 'Jawan Bhai Khichiya Wala',
    category: 'Academic Project',
    summary:
      'Local business website concept featuring local SEO strategy, WhatsApp-based customer enquiries, and structured product catalogue planning.',
    tags: ['Local SEO', 'Catalogue Planning'],
    imageUrl: '/src/assets/images/dark_khichiya_food_studio_1798784698817.jpg',
    imageAlt:
      'Crispy roasted Marwadi khichiya papad on ceramic plate for Jawan Bhai local SEO and catalogue concept',
    caseStudy: {
      objective:
        'Create a practical digital presence concept for a traditional local food business to improve local discoverability and streamline customer orders.',
      research: [
        'Assessed how nearby customers search for regional snacks and verify product offerings before ordering.',
        'Identified friction in phone-only ordering compared to browsing a clear digital catalogue first.',
      ],
      strategy: [
        'Prioritized local SEO fundamentals, clear regional keywords, and trust-focused business information.',
        'Chose a low-friction WhatsApp enquiry workflow suited to how local Indian customers prefer to order.',
      ],
      execution: [
        'Planned website sections covering brand story, categorized product catalogue, and enquiry CTAs.',
        'Structured product descriptions and local search terms to support neighbourhood discovery.',
      ],
      toolsUsed: ['Keyword Research', 'On-Page SEO', 'WordPress', 'Canva'],
      deliverables: [
        'Local SEO website architecture concept',
        'Structured product catalogue layout plan',
        'WhatsApp-based customer enquiry flow',
      ],
      learnings: [
        'Local businesses benefit most from simple, mobile-first flows rather than complex checkout systems.',
        'Organizing a clean product catalogue immediately builds credibility and saves enquiry time.',
      ],
    },
  },
];

export const EDUCATION = {
  status: 'Currently Pursuing SYBBA',
  location: 'Mumbai, Maharashtra, India',
  degree: 'Bachelor of Business Administration (Digital Business)',
  institution: 'K.P.B. Hinduja College of Commerce × IIDE',
  description:
    'Second-year undergraduate curriculum combining core commerce and business management with practical digital marketing, SEO, social media strategy, and digital business modules.',
};

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  linkHref?: string;
  linkLabel?: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'internship-roles',
    question: 'What internship roles is Inder Parihar looking for?',
    answer:
      'I am actively seeking internship opportunities as a Digital Marketing Intern, SEO Intern, or Social Media Marketing Intern in Mumbai or remote.',
    linkHref: '#contact',
    linkLabel: 'Get in touch about an internship',
  },
  {
    id: 'seo-skills-tools',
    question: 'Which SEO skills and digital marketing tools does Inder use?',
    answer:
      'My core skills cover Search Engine Optimization (SEO), Keyword Research, On-Page SEO, Social Media Marketing, Content Planning, Digital Campaign Research, and Brand Communication, paired with tools such as Canva, CapCut, Meta Business Suite, Google Analytics, Google Ads, Microsoft Excel, WordPress, and Google AI Studio.',
    linkHref: '#skills',
    linkLabel: 'Explore all 15 skills & tools',
  },
  {
    id: 'academic-projects',
    question: 'What academic projects are featured in this portfolio?',
    answer:
      'Featured projects include the live Stock Market Crashes SEO Website, Zerodha Social Media Marketing Strategy with a 22-day content calendar, JioHotstar Digital Marketing Research, Nescafé Customer Loyalty Strategy, and the Jawan Bhai Marwadi Khichiya Wala local SEO concept.',
    linkHref: '#projects',
    linkLabel: 'Browse featured projects',
  },
  {
    id: 'education-background',
    question: 'Where is Inder Parihar currently studying?',
    answer:
      'I am currently pursuing SYBBA (Digital Business) at K.P.B. Hinduja College of Commerce × IIDE in Mumbai, Maharashtra.',
    linkHref: '#education',
    linkLabel: 'View education details',
  },
  {
    id: 'contact-recruiter',
    question: 'How can recruiters or teams contact Inder Parihar?',
    answer:
      'You can reach me directly via email at inderp843@gmail.com, phone at +91 8955565494, LinkedIn, or the contact form below. You can also print or save a copy of my resume.',
    linkHref: '#resume',
    linkLabel: 'Preview or download resume',
  },
];

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;

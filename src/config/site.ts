export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface SiteConfig {
  identity: {
    name: string;
    founder: string;
    role: string;
    tagline: string;
    supportingCopy: string;
    audienceNote: string;
  };
  seo: {
    title: string;
    description: string;
    siteUrl: string | null;
    ogImagePath: string;
  };
  navigation: NavItem[];
  plannedRoutes: ReadonlyArray<{ path: string; purpose: string }>;
  valuePillars: ReadonlyArray<{ title: string; detail: string }>;
  contact: {
    heading: string;
    lead: string;
    email: string | null;
    phone: string | null;
    phoneHref: string | null;
    bookingUrl: string | null;
    bookingLabel: string;
    unconfiguredLabel: string;
    unconfiguredNote: string;
    checklistHeading: string;
    checklistItems: string[];
    socialLinks: SocialLink[];
  };
  footer: {
    availabilityNote: string;
    copyrightOwner: string;
  };
}

export const siteConfig: SiteConfig = {
  identity: {
    name: 'Reduwork',
    founder: 'Pradeep Jha',
    role: 'Automation & Custom Software · Led by Pradeep Jha',
    tagline: 'Less manual work. More room to grow.',
    supportingCopy:
      'Custom software and automation that handle repetitive PDFs, portals, and spreadsheets so your team can focus on real client work.',
    audienceNote:
      'Built for accounting practices, legal firms, environmental consultants, and growing teams.',
  },
  seo: {
    title: 'Reduwork — Custom Software & Workflow Automation',
    description:
      'Reduwork builds custom software and automation tools that cut out repetitive document, portal, and spreadsheet work for growing businesses.',
    siteUrl: null,
    ogImagePath: '/og-card.png',
  },
  navigation: [
    { label: 'Home', href: '/' },
    { label: 'Work', href: '/work' },
    { label: 'What we do', href: '/what-we-do' },
    { label: 'Contact', href: '#contact' },
  ],
  plannedRoutes: [
    { path: '/', purpose: 'Homepage' },
    { path: '/work', purpose: 'All projects' },
    { path: '/work/[slug]', purpose: 'Project case studies' },
    { path: '/what-we-do', purpose: 'Services and how we work' },
    { path: '/contact', purpose: 'Client enquiries (#contact)' },
  ],
  valuePillars: [
    {
      title: 'Less manual retyping',
      detail: 'Pull clean tables out of digital PDFs, notices, and bills so staff only check what needs attention.',
    },
    {
      title: 'Nothing slips through the cracks',
      detail: 'Swap scattered tracking spreadsheets for one clear queue of deadlines and client tasks.',
    },
    {
      title: 'Software built to fit your office',
      detail: 'Tools shaped around how your team actually works, instead of forcing awkward SaaS workarounds.',
    },
  ],
  contact: {
    heading: 'Have something worth automating?',
    lead: 'If your team spends hours each week checking portals, copying PDFs, or updating spreadsheets by hand, tell us what is slowing you down.',
    email: 'pradeepjha853@gmail.com',
    phone: '+91 9321889641',
    phoneHref: 'tel:+919321889641',
    bookingUrl: null,
    bookingLabel: 'Schedule an introductory call',
    unconfiguredLabel: 'Direct Enquiry Channel Pending',
    unconfiguredNote:
      'Direct contact email and call scheduling details are currently awaiting final publication before launch.',
    checklistHeading: 'Helpful to share in your first note',
    checklistItems: [
      'The repetitive task taking up the most hours each week',
      'Which spreadsheets, PDFs, or portals are involved',
      'What a clean, reliable result looks like for your team',
    ],
    socialLinks: [],
  },
  footer: {
    availabilityNote: 'Custom Software & Workflow Automation',
    copyrightOwner: 'Reduwork',
  },
};

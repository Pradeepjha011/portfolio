export interface CapabilityItem {
  index: string;
  title: string;
  description: string;
  outcome: string;
}

export const capabilities: CapabilityItem[] = [
  {
    index: '01',
    title: 'Workflow automation',
    description:
      'Replace slow portal logins, status chasing, and manual copy-paste steps with software that runs cleanly.',
    outcome: 'Hours saved every week across recurring client work.',
  },
  {
    index: '02',
    title: 'Custom internal tools',
    description:
      'Small, focused web apps and dashboards built specifically around how your team works.',
    outcome: 'Tools your staff pick up right away without changing how you operate.',
  },
  {
    index: '03',
    title: 'Document & PDF extraction',
    description:
      'Turn digital GST notices, bills, challans, and filings into clean Excel sheets and formatted Word files.',
    outcome: 'Faster reviews with uncertain fields clearly flagged for staff.',
  },
  {
    index: '04',
    title: 'Connecting portals & files',
    description:
      'Move data smoothly between Excel sheets, client portals, and Word packs without retyping everything twice.',
    outcome: 'Fewer copy-paste mistakes and cleaner client records.',
  },
  {
    index: '05',
    title: 'Clear dashboards & reports',
    description:
      'Simple screens showing upcoming deadlines, missing paperwork, and completed batches at a glance.',
    outcome: 'Know where every client case stands without hunting through folders.',
  },
];

export const aboutContent = {
  eyebrow: 'About',
  heading: 'Practical software shaped around how offices actually work.',
  paragraphs: [
    'Most growing firms do not fall behind because of a lack of effort. They get bogged down moving numbers between PDFs, portals, spreadsheets, and inboxes because generic software rarely fits their daily routine.',
    'Working independently with business owners and partners, I build quiet, dependable software tailored to those exact gaps, so your team spends less time chasing paperwork and more time serving clients.',
  ],
  principles: [
    {
      label: 'Talk directly to the builder',
      detail: 'You work straight with the engineer designing and coding your tool, with no sales handoffs.',
    },
    {
      label: 'Staff stay in control',
      detail: 'Built for everyday office use, with clear review steps wherever human sign-off matters.',
    },
    {
      label: 'Simple to own and run',
      detail: 'Straightforward code built to last without heavy ongoing software fees.',
    },
  ],
};

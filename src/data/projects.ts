import type { ImageMetadata } from 'astro';
import gstExplorer from '../assets/projects/gst-notice-explorer.webp';
import gstOverview from '../assets/projects/gst-notice-overview.webp';
import gstReports from '../assets/projects/gst-notice-reports.webp';
import emailDashboard from '../assets/projects/email-campaign-dashboard.webp';
import emailCopyStudio from '../assets/projects/email-copy-studio.webp';
import legalHomepage from '../assets/projects/legal-01-homepage.webp';
import legalOverview from '../assets/projects/legal-02-firm-overview.webp';
import legalServices from '../assets/projects/legal-03-services.webp';
import gstPdfExcelUi from '../assets/projects/gst-pdf-to-excel-extractor.webp';
import gstatCauseListUi from '../assets/projects/gstat-cause-list-ui.webp';
import mpcbBotDashboard from '../assets/projects/mpcb-bot-dashboard.webp';
import mpcbConsentPortal from '../assets/projects/mpcb-consent-portal.webp';
import portalBatchRunner from '../assets/projects/portal-batch-runner.webp';
import maitriPortalForm from '../assets/projects/maitri-portal-form.webp';
import docparseWorkbench from '../assets/projects/docparse-annexure-workbench.webp';
import equityFoLedger from '../assets/projects/equity-fo-accounting-ledger.webp';
import whatsappTeamInbox from '../assets/projects/whatsapp-team-inbox.webp';
import zaubacorpPortal from '../assets/projects/zaubacorp-registry-portal.webp';
import contactResearchExplorer from '../assets/projects/contact-research-explorer.webp';
import marketBacktestRunner from '../assets/projects/market-backtest-runner.webp';

export type ProjectCategory =
  | 'Compliance & Portals'
  | 'Document Intelligence'
  | 'Finance & Accounting'
  | 'Communication & Research'
  | 'Web & Specialist Systems';

export type ProjectStatus =
  | 'client-used'
  | 'built-tested'
  | 'in-development'
  | 'prototype'
  | 'concept';

export interface ProjectVisual {
  image: ImageMetadata;
  title: string;
  alt: string;
  caption: string;
}

export interface WorkflowStep {
  label: string;
  detail: string;
  kind: 'input' | 'process' | 'review' | 'output';
}

export interface ProjectEntry {
  slug: string;
  title: string;
  shortTitle?: string;
  clientLabel?: string;
  category: ProjectCategory;
  status: ProjectStatus;
  statusLabel: string;
  isExploration: boolean;
  featuredOnHome: boolean;
  needsVerification?: boolean;
  sector: string;
  audience: string;
  headline: string;
  summary: string;
  problem: string;
  solution: string;
  outcome: string;
  deliverables: string[];
  capabilities: string[];
  steps: WorkflowStep[];
  technologyNote?: string;
  evidence: string;
  limitations: string;
  visualType: 'screenshot' | 'flow-diagram';
  visualDisclaimer: string;
  relatedSlugs: string[];
  heroVisual: ProjectVisual | null;
  gallery: ProjectVisual[];
}

export type FeaturedProject = ProjectEntry;

export const PROJECT_CATEGORIES: readonly ProjectCategory[] = [
  'Compliance & Portals',
  'Document Intelligence',
  'Finance & Accounting',
  'Communication & Research',
  'Web & Specialist Systems',
];

export const IMPLEMENTED_STATUSES: ReadonlyArray<{ value: ProjectStatus; label: string }> = [
  { value: 'client-used', label: 'Client-Used' },
  { value: 'built-tested', label: 'Built & Tested' },
  { value: 'in-development', label: 'Pilot / In Development' },
  { value: 'prototype', label: 'Working Prototype' },
];

export const allProjects: ProjectEntry[] = [
  // =========================================================================
  // FEATURED 01 — GST Notice & Order Collection System
  // =========================================================================
  {
    slug: 'gst-notice-automation',
    title: 'GST Notice Automation',
    shortTitle: 'GST Notice & Order Collection',
    category: 'Compliance & Portals',
    status: 'built-tested',
    statusLabel: 'Built & Tested',
    isExploration: false,
    featuredOnHome: true,
    needsVerification: true,
    sector: 'Tax & Compliance Operations',
    audience: 'CA/GST firms, compliance teams and tax consultants',
    headline: 'From fragmented portal checks to one structured notice queue.',
    summary:
      'Windows browser agent and Notice Control Centre dashboard for assisted GST portal notice collection, case tracking and CSV exports.',
    problem:
      'Staff repeatedly sign into many GST accounts to locate new notices, orders, replies and supporting documents, creating repetitive coordination and missed-item risk.',
    solution:
      'A Windows browser agent pairs with a coordinating dashboard/server to navigate GST portal workflows after user-assisted CAPTCHA/OTP sign-in, collecting notice metadata and accessible PDFs by client account and case.',
    outcome:
      'Earlier visibility into pending notices and structured run inventories with clear separation of complete, partial and incomplete cases.',
    deliverables: ['Assisted Portal Sync', 'Notice Classification', 'Deadline Queue', 'CSV Reporting'],
    capabilities: [
      'Batch account processing with progress and agent heartbeat monitoring',
      'Searchable Notice Explorer retaining complete, partial and incomplete case distinctions',
      'Document inventory with error diagnostics, resumable runs and scoped access',
      'Structured CSV exports for account results, notices, documents and failed/review records',
    ],
    steps: [
      {
        label: 'Client Account Queue',
        detail: 'Load registered GST accounts and run scope.',
        kind: 'input',
      },
      {
        label: 'Local CAPTCHA & OTP Sign-In',
        detail: 'Staff complete portal authentication locally on the client PC.',
        kind: 'review',
      },
      {
        label: 'Notice & PDF Collection',
        detail: 'Agent discovers notices, orders and accessible PDFs across portals.',
        kind: 'process',
      },
      {
        label: 'Notice Explorer & CSV Exports',
        detail: 'Structured case inventory, exception flags and downloadable reports.',
        kind: 'output',
      },
    ],
    technologyNote: 'Windows browser agent paired with a Notice Control Centre dashboard.',
    evidence:
      'Built and tested across pilot GST runs. Screen counts and company names shown here are sample placeholders.',
    limitations:
      'Staff still complete the GST portal CAPTCHA and OTP login on their own computer. Any partial or timed-out account stays flagged instead of looking finished.',
    visualType: 'screenshot',
    visualDisclaimer: 'Sample company names and counts shown',
    relatedSlugs: [
      'document-intelligence-gst-pdf-to-excel',
      'gstat-cause-list-matching',
      'business-document-and-annexure-automation',
    ],
    heroVisual: {
      image: gstExplorer,
      title: 'Notice Explorer',
      alt: 'GST Operations Notice Explorer interface displaying searchable compliance cases with sample client names, due dates, document counts, and completion statuses.',
      caption: 'Notice Explorer — searchable notice inventory with due-date tracking and status filters (illustrative sample records).',
    },
    gallery: [
      {
        image: gstExplorer,
        title: 'Notice Explorer',
        alt: 'GST Operations Notice Explorer interface displaying searchable compliance cases with sample client names, due dates, document counts, and completion statuses.',
        caption: 'Searchable notice inventory preserving complete, partial and pending case distinctions (sample records).',
      },
      {
        image: gstOverview,
        title: 'Operations Desk Overview',
        alt: 'GST Operations Desk Overview showing illustrative sample summary counters for registered accounts, notices discovered, and downloaded PDF records.',
        caption: 'Operations Desk overview — illustrative sample coverage across accounts, notices and downloaded PDFs.',
      },
      {
        image: gstReports,
        title: 'Structured CSV Exports',
        alt: 'GST Operations Reports view offering structured CSV export cards for account results, notice inventory, document inventory, and incomplete records.',
        caption: 'Structured CSV export desk for account summaries, notice inventories and incomplete or review-required records.',
      },
    ],
  },

  // =========================================================================
  // FEATURED 02 — Structured GST Notice PDF-to-Excel Extraction
  // =========================================================================
  {
    slug: 'document-intelligence-gst-pdf-to-excel',
    title: 'Document Intelligence — GST PDF to Excel',
    shortTitle: 'GST Notice PDF-to-Excel Extraction',
    category: 'Document Intelligence',
    status: 'built-tested',
    statusLabel: 'Built & Tested',
    isExploration: false,
    featuredOnHome: true,
    sector: 'Document Processing & Finance',
    audience: 'CA firms, GST legal/tax teams and compliance offices',
    headline: 'Turn supported digital GST notice PDFs into structured Excel workbooks.',
    summary:
      'Format-aware extraction for eligible text-based GST notices (such as tested ASMT, DRC and APL layouts), routing uncertain documents for review.',
    problem:
      'Specialists spend hours retyping case IDs, tax periods, dates, statutory references, demand figures and line-item tables from lengthy GST notices into Excel trackers.',
    solution:
      'A format-aware PDF text and table extraction pipeline identifies supported standardized GST notice layouts, maps structured fields and tables into Excel exports, and routes ambiguous or unsupported PDFs to a human review queue.',
    outcome:
      'Cuts out hours of manual retyping on standard digital notices while flagging uncertain fields for staff.',
    deliverables: ['Digital PDF Extraction', 'Table Normalisation', 'Review Flagging', 'Excel Export'],
    capabilities: [
      'Layout identification across implemented standardized GST notice families (e.g., tested ASMT/DRC/APL formats)',
      'Structured extraction of case IDs, dates, statutory sections, demand figures and tables',
      'Automated eligibility screening that separates scanned or mixed-image PDFs from automatic parsing',
      'Validation checks that flag uncertain values for human review before final tracker export',
    ],
    steps: [
      {
        label: 'Supported Text PDF',
        detail: 'Screen incoming GST notices for digital text-based eligibility.',
        kind: 'input',
      },
      {
        label: 'Identify Notice Layout',
        detail: 'Match against implemented ASMT, DRC and APL format rules.',
        kind: 'process',
      },
      {
        label: 'Validate & Flag Review',
        detail: 'Verify table structure and route uncertain or image-heavy files.',
        kind: 'review',
      },
      {
        label: 'Structured Excel Export',
        detail: 'Output normalised scalar fields and table rows for review.',
        kind: 'output',
      },
    ],
    technologyNote: 'Format-specific text and table parsing with built-in review checks.',
    evidence:
      'Tested on 30 sample GST PDFs: 21 were clear digital PDFs (18 extracted cleanly, 3 flagged for review) and 9 were skipped as scanned or image-based files.',
    limitations:
      'Reads standard digital text-based GST PDFs only. Scanned or mixed-image PDFs are flagged and excluded; electricity bills, challans, cancelled cheques, and annexures use separate tools.',
    visualType: 'screenshot',
    visualDisclaimer: 'Sample interface preview (digital text PDFs only)',
    relatedSlugs: [
      'gst-notice-automation',
      'business-document-and-annexure-automation',
      'gstat-cause-list-matching',
    ],
    heroVisual: {
      image: gstPdfExcelUi,
      title: 'GST Notice PDF-to-Excel Extractor',
      alt: 'Split-screen GST notice digital PDF viewer alongside structured Excel extraction columns for GSTIN, Form Type, Section, Tax Demand and Due Date',
      caption: 'Side-by-side extraction from supported digital text-based GST notice PDFs into structured Excel registers (illustrative sample records).',
    },
    gallery: [
      {
        image: gstPdfExcelUi,
        title: 'Digital Notice PDF to Structured Workbook',
        alt: 'GST Notice PDF-to-Excel Extractor displaying highlighted PDF fields beside the structured Excel data table',
        caption: 'Supported digital text-based PDFs map deterministically into workbook columns while scanned PDFs are excluded for separate handling.',
      },
    ],
  },

  // =========================================================================
  // FEATURED 03 — Business Email Campaign Management
  // =========================================================================
  {
    slug: 'email-campaign-management',
    title: 'Email Campaign Management',
    shortTitle: 'Business Email Outreach Automation',
    category: 'Communication & Research',
    status: 'client-used',
    statusLabel: 'Client-Used',
    isExploration: false,
    featuredOnHome: true,
    sector: 'Client Communication & Operations',
    audience: 'Consultancies, B2B teams and professional services',
    headline: 'Structured outreach and follow-up without spreadsheet wrangling.',
    summary:
      'Client-used outreach system uniting CSV variable templates, multi-account scheduling and latest delivery state tracking.',
    problem:
      'Repeating personalized outreach and coordinating sending schedules across sender accounts and scattered spreadsheets is slow and hard to audit.',
    solution:
      'A dedicated campaign system combining Copy Studio CSV personalization, reusable template and attachment libraries, sender account allocation, scheduled outbound queues and a status/reply tracking dashboard.',
    outcome:
      'Dependable, repeatable outreach operations managed cleanly from one internal command centre.',
    deliverables: ['Operations Dashboard', 'CSV Copy Studio', 'Account Scheduling', 'Delivery Tracking'],
    capabilities: [
      'CSV column detection with one-click {{first_name}} and {{company}} template variables',
      'Reusable outreach template library with attachment support',
      'Multi-account allocation and threaded batch dispatch scheduling',
      'Latest-state message tracking across sent, opened and replied activity',
    ],
    steps: [
      {
        label: 'Lead CSV & Variables',
        detail: 'Import target contact lists and detect personalization columns.',
        kind: 'input',
      },
      {
        label: 'Copy Studio Templates',
        detail: 'Compose reusable outreach templates and attach supporting files.',
        kind: 'process',
      },
      {
        label: 'Account Queue Dispatch',
        detail: 'Allocate sender accounts and schedule controlled batch sends.',
        kind: 'review',
      },
      {
        label: 'Latest Status Dashboard',
        detail: 'Monitor one latest delivery, open or reply state per message.',
        kind: 'output',
      },
    ],
    technologyNote: 'Web dashboard with CSV templating and multi-account send queues.',
    evidence:
      'Built for active client outreach and used to send around 6,000 messages.',
    limitations:
      'Actual inbox delivery and replies always depend on domain reputation, provider send limits, and contact consent. Screens show anonymized sample contacts.',
    visualType: 'screenshot',
    visualDisclaimer: 'Sample contacts and numbers shown',
    relatedSlugs: [
      'whatsapp-team-inbox',
      'business-contact-research',
      'company-registry-research',
    ],
    heroVisual: {
      image: emailDashboard,
      title: 'Cold Email Operations Dashboard',
      alt: 'Email Campaign Management operations dashboard showing anonymized sample delivery status rows, illustrative daily counts, and status filters.',
      caption: 'Operations Dashboard — unified campaign oversight with anonymized sample delivery records and illustrative metrics.',
    },
    gallery: [
      {
        image: emailDashboard,
        title: 'Operations Command Centre',
        alt: 'Email Campaign Management operations dashboard showing anonymized sample delivery status rows, illustrative daily counts, and status filters.',
        caption: 'Live campaign status oversight with anonymized sample entries and illustrative daily metrics.',
      },
      {
        image: emailCopyStudio,
        title: 'Copy Studio & Template Library',
        alt: 'MailCraft Copy Studio and Template Library screen showing CSV variable mapping, subject line editor, message body composer, and reusable outreach templates.',
        caption: 'Copy Studio — CSV column variable detection paired with a reusable template and attachment library.',
      },
    ],
  },

  // =========================================================================
  // FEATURED 04 — Legal Website & CMS (Ravi Bhadani & Partners)
  // =========================================================================
  {
    slug: 'legal-website-and-cms',
    title: 'Legal Website & CMS',
    shortTitle: 'Ravi Bhadani & Partners Website & CMS',
    clientLabel: 'Ravi Bhadani & Partners',
    category: 'Web & Specialist Systems',
    status: 'built-tested',
    statusLabel: 'Built & Hosted',
    isExploration: false,
    featuredOnHome: true,
    needsVerification: true,
    sector: 'Legal Practice & Publishing',
    audience: 'Law firms, advisors and professional service providers',
    headline: 'Authoritative practice presence for Ravi Bhadani & Partners paired with structured publishing.',
    summary:
      'Editorial law-firm website and structured CMS for practice areas, leadership storytelling, people and firm insights.',
    problem:
      'A specialist law firm needs a credible, responsive digital presence where staff can maintain people, practice area and insight content without rewriting page code.',
    solution:
      'Designed and built an editorial practice website paired with structured CMS-backed content workflows covering the firm overview, leadership timeline, sector practices and insights.',
    outcome:
      'Stronger client-facing authority and organized internal content management for practice updates.',
    deliverables: ['Practice Website', 'Structured CMS', 'Editorial Publishing'],
    capabilities: [
      'Responsive editorial homepage and brand positioning for specialist counsel',
      'Firm overview and leadership experience timeline presentation',
      'Structured sector architecture (Insurance, Financial Services, GIFT City – IFSC)',
      'CMS-backed content collections with static hosting integration',
    ],
    steps: [
      {
        label: 'CMS Content Update',
        detail: 'Editors update practice areas, team profiles or insights.',
        kind: 'input',
      },
      {
        label: 'Structured Data Sync',
        detail: 'Content entries map into typed practice and sector schemas.',
        kind: 'process',
      },
      {
        label: 'Editorial Review',
        detail: 'Partner review of matter confidentiality and publication consent.',
        kind: 'review',
      },
      {
        label: 'Published Practice Site',
        detail: 'Fast static pages across home, firm overview, services and insights.',
        kind: 'output',
      },
    ],
    evidence:
      'Website built and hosted for Ravi Bhadani & Partners with structured practice, team, and insights editing.',
    limitations:
      'Live publishing updates and new legal articles remain subject to partner review and consent.',
    visualType: 'screenshot',
    visualDisclaimer: 'Client website screens',
    relatedSlugs: [
      'gst-notice-automation',
      'business-document-and-annexure-automation',
      'gstat-cause-list-matching',
    ],
    heroVisual: {
      image: legalHomepage,
      title: 'Practice Homepage',
      alt: 'Ravi Bhadani & Partners Advocates website homepage displayed in a dark browser frame featuring editorial typography and practice navigation.',
      caption: 'Ravi Bhadani & Partners — homepage and brand presentation.',
    },
    gallery: [
      {
        image: legalHomepage,
        title: 'Homepage & Brand Presentation',
        alt: 'Ravi Bhadani & Partners Advocates website homepage displayed in a dark browser frame featuring editorial typography and practice navigation.',
        caption: 'Editorial homepage introducing the firm’s focus across insurance, financial services and transactions.',
      },
      {
        image: legalOverview,
        title: 'Firm Overview & Leadership Timeline',
        alt: 'Ravi Bhadani & Partners firm overview page showing editorial copy alongside a vertical leadership experience timeline.',
        caption: 'Firm storytelling layout pairing partner narrative with a structured experience timeline.',
      },
      {
        image: legalServices,
        title: 'Practice & Sector Architecture',
        alt: 'Ravi Bhadani & Partners services overview featuring three sector columns for Insurance, Financial Services, and GIFT City IFSC.',
        caption: 'Structured sector discovery across Insurance, Financial Services and GIFT City – IFSC.',
      },
    ],
  },

  // =========================================================================
  // 05 — GSTAT Cause List Automation & Case Matching
  // =========================================================================
  {
    slug: 'gstat-cause-list-matching',
    title: 'GSTAT Cause List Matching & PDF Library',
    category: 'Compliance & Portals',
    status: 'built-tested',
    statusLabel: 'Built & Tested',
    isExploration: false,
    featuredOnHome: false,
    sector: 'Tax Litigation & Case Tracking',
    audience: 'Tax advocates, litigation support and GSTAT case-tracking teams',
    headline: 'Normalize court cause lists, match client matters and link directly to verified PDFs.',
    summary:
      'Cause list PDF library and matching engine comparing court benches against client masters with exact-first and review-only fuzzy matching.',
    problem:
      'Teams manually scan multiple bench and date-wise cause list PDFs for client names or case IDs despite inconsistent punctuation and party spelling.',
    solution:
      'Collects or imports cause list PDFs, normalizes filing references and party aliases against a client master list, surfaces confirmed matches separately from review-needed fuzzy candidates, and links each entry to its verified source PDF.',
    outcome:
      'Focused daily cause-list review backed by searchable PDF previews and confirmed-empty bench records.',
    deliverables: ['Cause List Library', 'Reference Normalization', 'Fuzzy Review Queue', 'Verified PDF Links'],
    capabilities: [
      'Bench and date-wise cause list ingestion with searchable PDF library previews',
      'Normalization of filing numbers, case IDs and party name aliases',
      'Strict separation between exact identifier matches and review-only fuzzy candidates',
      'Audit trail distinguishing verified empty benches from unsearched courts',
    ],
    steps: [
      {
        label: 'Bench & Date Selection',
        detail: 'Fetch or upload date-wise GSTAT cause list PDFs.',
        kind: 'input',
      },
      {
        label: 'Parse & Normalize',
        detail: 'Extract case tables and standardize party/filing formats.',
        kind: 'process',
      },
      {
        label: 'Exact + Fuzzy Review',
        detail: 'Auto-flag exact matches; queue fuzzy name candidates for review.',
        kind: 'review',
      },
      {
        label: 'Case Dashboard & PDFs',
        detail: 'Matched hearing view with verified source PDF links and Excel exports.',
        kind: 'output',
      },
    ],
    evidence:
      'Built and tested on sample cause lists (such as Jaipur bench checks), complete with searchable PDF previews and confirmed-empty court logs.',
    limitations:
      'Built around tested court benches and uploaded PDFs rather than claiming every GSTAT court nationwide. Fuzzy name matches always need staff confirmation.',
    visualType: 'screenshot',
    visualDisclaimer: 'Sample screen preview (test entities shown)',
    relatedSlugs: ['gst-notice-automation', 'document-intelligence-gst-pdf-to-excel', 'legal-website-and-cms'],
    heroVisual: {
      image: gstatCauseListUi,
      title: 'GSTAT Cause List & PDF Archive',
      alt: 'GSTAT Cause List and PDF Archive dashboard listing matched entities, bench names, notice PDFs and review statuses',
      caption: 'Centralized GSTAT cause list matcher pairing hearing notices with client GSTIN/trade-name records for staff verification.',
    },
    gallery: [
      {
        image: gstatCauseListUi,
        title: 'Cause List Matching & PDF Library',
        alt: 'GSTAT compliance interface showing Mumbai Bench hearing matches and notice PDF attachments',
        caption: 'Tracks bench filters, matched appellate notices and explicit review status pills (illustrative sample entities).',
      },
    ],
  },

  // =========================================================================
  // 06 — MPCB Consent PDF Retrieval & Organization
  // =========================================================================
  {
    slug: 'mpcb-consent-retrieval',
    title: 'MPCB Consent PDF Retrieval & Organization',
    category: 'Compliance & Portals',
    status: 'client-used',
    statusLabel: 'Client-Used',
    isExploration: false,
    featuredOnHome: false,
    needsVerification: true,
    sector: 'Environmental Compliance',
    audience: 'Environmental consultants, industrial compliance firms and factories',
    headline: 'Turn multi-thousand company compliance lists into organized MPCB PDF folders and status sheets.',
    summary:
      'Browser-assisted collector scanning permitted MPCB portal records from Excel lists, organizing downloaded consent PDFs and tracking retry exceptions.',
    problem:
      'Consultants must look up pollution-control records company by company, download consent PDFs and maintain client-wise compliance registers manually.',
    solution:
      'A Chrome/CDP browser-assisted collector reads company master Excel sheets, executes permitted portal lookups (pausing for staff OTP where required), saves available consent PDFs into company-wise folders and outputs a status/retry workbook.',
    outcome:
      'Organized document folders and transparent separation between records scanned and PDFs actually downloaded.',
    deliverables: ['Excel Input Queue', 'CDP Browser Collector', 'Folder Organization', 'Status & Retry Sheet'],
    capabilities: [
      'Batch company lookup driven from structured Excel master lists',
      'Local Chrome/CDP browser control with staff OTP handling where required',
      'Automatic company-wise folder naming and consent PDF filing',
      'Consolidated status spreadsheet separating saved files from missing or timed-out lookups',
    ],
    steps: [
      {
        label: 'Company Master Excel',
        detail: 'Ingest company identifiers and search parameters.',
        kind: 'input',
      },
      {
        label: 'Permitted Portal Lookup',
        detail: 'Local browser session runs MPCB queries with staff OTP when needed.',
        kind: 'review',
      },
      {
        label: 'Download & File PDFs',
        detail: 'Save available consent documents into structured company folders.',
        kind: 'process',
      },
      {
        label: 'Status & Retry Report',
        detail: 'Export workbook tracking downloaded vs missing or failed lookups.',
        kind: 'output',
      },
    ],
    technologyNote: 'Local Chrome browser runner controlled from an operator dashboard.',
    evidence:
      'Used in client compliance work across large company Excel lists (including a 5,125-company input list), separating records checked from PDFs actually saved.',
    limitations:
      'Staff handle any OTP prompts on their own device. Missing portal documents or portal timeouts are recorded in the retry sheet rather than ignored.',
    visualType: 'screenshot',
    visualDisclaimer: 'Sanitized screenshots (phone numbers and private URLs removed)',
    relatedSlugs: [
      'maitri-portal-form-automation',
      'business-document-and-annexure-automation',
      'gst-notice-automation',
    ],
    heroVisual: {
      image: mpcbBotDashboard,
      title: 'MPCB Automation Control Dashboard',
      alt: 'MPCB Bot Dashboard showing Excel input path, local CDP browser controls, sanitized webhook endpoint and client-device OTP confirmation status',
      caption: 'Operator dashboard managing Excel batch uploads, local CDP browser control and client-device OTP confirmation.',
    },
    gallery: [
      {
        image: mpcbBotDashboard,
        title: 'Batch Collector Dashboard',
        alt: 'MPCB Bot Dashboard interface displaying Excel upload controls, local browser session settings and active batch sync cards',
        caption: 'Coordinates company master Excel files and live sync status while keeping OTP authentication on the operator side.',
      },
      {
        image: mpcbConsentPortal,
        title: 'MPCB Official Consent Search Portal',
        alt: 'Maharashtra Pollution Control Board consent grant and refuse copies search form with industry lookup fields and CAPTCHA step',
        caption: 'Official MPCB portal search flow accessed via the local browser session with human-in-the-loop verification where prompted.',
      },
      {
        image: portalBatchRunner,
        title: 'Saved Runs & Batch Execution Log',
        alt: 'Portal automation saved runs list displaying completed Excel batch counts and downloadable status workbooks',
        caption: 'Shared batch runner tracking active lookup progress, browser session state and downloadable completion sheets (sample batch names shown).',
      },
    ],
  },

  // =========================================================================
  // 07 — MAITRI Portal Form-Filling Assistant
  // =========================================================================
  {
    slug: 'maitri-portal-form-automation',
    title: 'MAITRI Portal Form-Filling Assistant',
    category: 'Compliance & Portals',
    status: 'in-development',
    statusLabel: 'Pilot / In Development',
    isExploration: false,
    featuredOnHome: false,
    needsVerification: true,
    sector: 'Industrial Approvals & Liaisoning',
    audience: 'Industrial approvals, subsidy consultants and liaisoning advisors',
    headline: 'Pre-fill repetitive MAITRI portal fields from validated Excel masters under staff control.',
    summary:
      'Pilot browser assistant mapping validated company and project spreadsheets into supported MAITRI application screens before manual review and submission.',
    problem:
      'Long online industrial approval applications repeat the same company, promoter and financial figures across dozens of portal screens.',
    solution:
      'Reads validated client master Excel workbooks and populates supported MAITRI form fields via browser automation while leaving staff verification, CAPTCHA/OTP and final submission strictly manual.',
    outcome:
      'Reduces repetitive typing during application preparation while keeping final compliance review with advisors.',
    deliverables: ['Master Sheet Mapping', 'Assisted Field Entry', 'Human Review Gate'],
    capabilities: [
      'Typed mapping from agreed master Excel templates to supported portal fields',
      'Section-by-section assisted form population with pause points for review',
      'Explicit human handoff for dynamic fields, CAPTCHA/OTP and final portal submit',
    ],
    steps: [
      {
        label: 'Validated Client Excel',
        detail: 'Confirm company, project and financial values in master sheet.',
        kind: 'input',
      },
      {
        label: 'Field Mapping Engine',
        detail: 'Translate spreadsheet columns to supported MAITRI form selectors.',
        kind: 'process',
      },
      {
        label: 'Assisted Portal Entry',
        detail: 'Populate fields and pause for staff verification and CAPTCHA/OTP.',
        kind: 'review',
      },
      {
        label: 'Staff-Verified Submission',
        detail: 'Consultant reviews every entry and completes final portal submit.',
        kind: 'output',
      },
    ],
    evidence:
      'Pilot tool developed around real client MAITRI workflows (handling roughly 65 to 70 applications a year).',
    limitations:
      'Portal layout updates require occasional selector updates, and consultants always check every entry and complete final submission by hand.',
    visualType: 'screenshot',
    visualDisclaimer: 'Sanitized portal screen (sample company details shown)',
    relatedSlugs: [
      'mpcb-consent-retrieval',
      'business-document-and-annexure-automation',
      'gst-notice-automation',
    ],
    heroVisual: {
      image: maitriPortalForm,
      title: 'MAITRI IPS Application Form Interface',
      alt: 'Maharashtra MAITRI portal IPS incentive application form displaying policy period inputs and sanitized industrial unit details',
      caption: 'Structured multi-step MAITRI IPS claim screen targeted for assisted Excel-to-portal field pre-filling (sample industrial unit shown).',
    },
    gallery: [
      {
        image: maitriPortalForm,
        title: 'MAITRI IPS Claim & Unit Details Form',
        alt: 'MAITRI portal application view showing period dates, policy selectors and pre-populated unit fields under review',
        caption: 'Pre-populates eligible unit and claim period fields cleanly while leaving final policy verification and portal submission to staff.',
      },
    ],
  },

  // =========================================================================
  // 08 (Combined 8, 9, 10, 11) — Business Document Extraction & Annexure Suite
  // =========================================================================
  {
    slug: 'business-document-and-annexure-automation',
    title: 'Document Extraction & Annexure Automation',
    shortTitle: 'Bills, Challans, Cheques & Word Annexures',
    category: 'Document Intelligence',
    status: 'client-used',
    statusLabel: 'Client-Used & Prototype Suite',
    isExploration: false,
    featuredOnHome: false,
    sector: 'Industrial Consulting, Onboarding & Tax Packs',
    audience: 'Industrial consultants, CA firms, onboarding teams and advisory offices',
    headline:
      'Format-specific extractors for bills, challans and cancelled cheques paired with Excel-to-Word annexure generation.',
    summary:
      'Unified suite combining client-used Excel-to-Word annexure packs (Annexure A–D), electricity bill and challan extraction, and a working cancelled-cheque OCR prototype.',
    problem:
      'Consulting and onboarding teams repeatedly pull reference numbers, billing fields and bank details from electricity bills, challans and cancelled cheques into Excel registers, then copy those same records into prescribed Word annexures.',
    solution:
      'Separate format-specific parsers handle each document type with missing-field and confidence checks (including OCR prototype support for cancelled cheques with leading-zero preservation), feeding validated Excel masters into a template engine that generates batches of prescribed Word documents and annexures.',
    outcome:
      'Faster assembly of structured Excel registers and 12–13-document Word annexure packs while keeping uncertain OCR or layout fields under mandatory human review.',
    deliverables: [
      'Electricity Bill Parsing',
      'Challan Field Extraction',
      'Cheque OCR Prototype',
      'Excel-to-Word Annexures',
    ],
    capabilities: [
      'Electricity bills: extracts selected consumer, meter and billing fields from supported regional layouts into Excel registers',
      'Challans & GST docs: extracts reference IDs, dates and monetary figures into annexure schedules with missing-field flags',
      'Cancelled cheques (working OCR prototype): proposes bank, branch, IFSC and account digits while preserving leading zeros for mandatory confirmation',
      'Excel-to-Word generator: populates prescribed Word templates, repeating tables and Annexure A–D packs from validated master sheets',
    ],
    steps: [
      {
        label: 'Bills, Challans & Cheques',
        detail: 'Separate parsers handle supported utility bills, challans and cheque scans.',
        kind: 'input',
      },
      {
        label: 'Layout & OCR Extraction',
        detail: 'Format-specific rules extract selected fields and map to master Excel.',
        kind: 'process',
      },
      {
        label: 'Mandatory Human Review',
        detail: 'Staff confirm payment-sensitive cheque digits, missing cells and scans.',
        kind: 'review',
      },
      {
        label: 'Excel + Word Annexure Packs',
        detail: 'Generate structured workbooks and formatted Word Annexure A–D batches.',
        kind: 'output',
      },
    ],
    technologyNote:
      'Tailored layout/OCR extractors feeding an Excel-to-Word template builder.',
    evidence:
      'Excel-to-Word generation and electricity-bill tools are used in live client packs (usually 12 to 13 Word annexures per batch); challan extraction is tested; cheque OCR is a working prototype.',
    limitations:
      'Each document format uses its own parser. Utility bills must match supported regional formats, and bank digits from cancelled cheques always need a quick manual check.',
    visualType: 'screenshot',
    visualDisclaimer: 'Sample screen preview (separate extractors with staff review)',
    relatedSlugs: [
      'document-intelligence-gst-pdf-to-excel',
      'mpcb-consent-retrieval',
      'maitri-portal-form-automation',
    ],
    heroVisual: {
      image: docparseWorkbench,
      title: 'DocParse & Annexure Workbench',
      alt: 'Document Extraction and Annexure Workbench showing queued bills, challans, cheque scan and extracted fields with Confirmed and Human Review tags',
      caption: 'Unified view of format-specific extraction across electricity bills, GST challans and cheque OCR feeding Excel and Word Annexure outputs.',
    },
    gallery: [
      {
        image: docparseWorkbench,
        title: 'Multi-Format Extraction & Annexure Export',
        alt: 'DocParse interface listing extracted Consumer Number, Challan CPIN and cheque IFSC fields alongside Excel and Word export actions',
        caption: 'Confirmed layout fields flow into Excel and Word Annexure A–D packs while OCR-sensitive fields remain flagged for human confirmation.',
      },
    ],
  },

  // =========================================================================
  // 09 — Equity & Futures/Options Portfolio Accounting
  // =========================================================================
  {
    slug: 'equity-fo-portfolio-accounting',
    title: 'Equity & F&O Portfolio Accounting',
    category: 'Finance & Accounting',
    status: 'built-tested',
    statusLabel: 'Built & Tested',
    isExploration: false,
    featuredOnHome: false,
    needsVerification: true,
    sector: 'Investment Operations & Ledger Accounting',
    audience: 'Portfolio operations and internal investment-accounting teams',
    headline: 'Reconstruct holdings, futures rollovers, charges and P&L across equity and derivatives.',
    summary:
      'Position and trade ledger application handling opening balances, split executions, contract expiries, monthly futures rollovers and statement exports.',
    problem:
      'Manual Excel accounting workbooks frequently drift out of sync when trades span opening balances, partial fills, broker charges, contract expiries and monthly F&O rollovers.',
    solution:
      'A structured trade and position ledger system ingests trade files and opening balances, runs position and Rollover v2 calculations, reconciles broker charges and delivers filtered Excel and PDF statements with role-based access.',
    outcome:
      'Traceable position history and charge reconciliation catching source workbook errors cleanly.',
    deliverables: ['Position & Rollover Ledger', 'Charge Reconciliation', 'Margin Snapshots', 'Excel / PDF Statements'],
    capabilities: [
      'Holdings reconstruction across equity, futures and options instruments',
      'Monthly futures Rollover v2 detection and split-execution handling',
      'Broker charge reconciliation, margin snapshots and filtered P&L statements',
      'Admin roles with downloadable Excel and PDF accounting reports',
    ],
    steps: [
      {
        label: 'Trade Files & Openings',
        detail: 'Import broker trade logs, opening balances and charge sheets.',
        kind: 'input',
      },
      {
        label: 'Ledger & Rollover Engine',
        detail: 'Run validations, FIFO/position tracking and Rollover v2 logic.',
        kind: 'process',
      },
      {
        label: 'Charge & Workbook Audit',
        detail: 'Cross-check broker levies and surface source workbook discrepancies.',
        kind: 'review',
      },
      {
        label: 'Statements & Reports',
        detail: 'Filtered holdings, realized P&L and Excel/PDF exports.',
        kind: 'output',
      },
    ],
    evidence:
      'Core application built and tested across futures rollovers, charge checks, and workbook mismatch detection.',
    limitations:
      'Clean outputs depend on clean broker trade files and opening balances. Intended as an internal accounting workbench, not tax filing or investment advice.',
    visualType: 'screenshot',
    visualDisclaimer: 'Sample screen preview (zero real client figures shown)',
    relatedSlugs: ['payment-reconciliation', 'bank-statement-summarization', 'market-backtesting-paper-trading'],
    heroVisual: {
      image: equityFoLedger,
      title: 'Equity & F&O Accounting Ledger',
      alt: 'TaxLedger CA Equity and F&O Accounting Ledger displaying processed contract notes, FIFO lots, Section 44AB turnover status and trade matching table',
      caption: 'FIFO equity lot matching and F&O turnover audit workbench built from broker contract notes (illustrative sample ledger entries).',
    },
    gallery: [
      {
        image: equityFoLedger,
        title: 'Contract Notes & FIFO Reconciliation Ledger',
        alt: 'Equity and F&O accounting dashboard showing contract note counts, turnover readiness and matched scrip-level realised P&L rows',
        caption: 'Tracks scrip-wise buy/sell quantities, realised P&L and reconciliation breaks across equity and derivatives segments.',
      },
    ],
  },

  // =========================================================================
  // 10 — Shared WhatsApp Business Inbox & Campaign Operations
  // =========================================================================
  {
    slug: 'whatsapp-team-inbox',
    title: 'Shared WhatsApp Business Inbox & Campaigns',
    category: 'Communication & Research',
    status: 'in-development',
    statusLabel: 'In Development',
    isExploration: false,
    featuredOnHome: false,
    needsVerification: true,
    sector: 'Client Messaging Operations',
    audience: 'Client-facing service teams and small businesses',
    headline: 'Coordinate multi-staff responses and approved template updates from one WhatsApp number.',
    summary:
      'Shared team inbox and campaign operations built around the WhatsApp Cloud API with conversation ownership, internal notes and tags.',
    problem:
      'When multiple staff share one business WhatsApp number on phones or browser tabs, messages lose context, ownership blurs and follow-ups fall through.',
    solution:
      'A multi-user Cloud API inbox routing opted-in conversations to assigned staff with internal notes, status tags, contact imports and approved template campaign scheduling.',
    outcome:
      'Structured team visibility over client conversations without sharing one physical handset.',
    deliverables: ['Shared Team Inbox', 'Internal Notes & Tags', 'Approved Template Campaigns'],
    capabilities: [
      'Centralized conversation history with agent assignment and internal staff notes',
      'Tagging and contact list management for opted-in business contacts',
      'Support for Meta-approved template notifications and campaign status tracking',
    ],
    steps: [
      {
        label: 'Opted-In Client Message',
        detail: 'Inbound WhatsApp Cloud API message enters shared queue.',
        kind: 'input',
      },
      {
        label: 'Route & Tag Thread',
        detail: 'Assign team owner, apply status tags and log internal notes.',
        kind: 'process',
      },
      {
        label: 'Staff Reply & Template Check',
        detail: 'Team responds or queues Meta-approved template follow-ups.',
        kind: 'review',
      },
      {
        label: 'Tracked Client History',
        detail: 'Auditable conversation state and campaign delivery log.',
        kind: 'output',
      },
    ],
    technologyNote: 'Shared web inbox connected to the WhatsApp Cloud API.',
    evidence:
      'Core inbox interface built and actively under development before live production webhook testing.',
    limitations:
      'Requires an approved Meta Business account, pre-approved message templates, and customer opt-in.',
    visualType: 'screenshot',
    visualDisclaimer: 'Sanitized screen (all phone numbers and messages are sample threads)',
    relatedSlugs: ['email-campaign-management', 'client-document-request-tracking', 'business-contact-research'],
    heroVisual: {
      image: whatsappTeamInbox,
      title: 'Shared WhatsApp Business Inbox',
      alt: 'Three-pane shared WhatsApp Business team inbox showing assigned client threads, active compliance checklist conversation and contact tags panel',
      caption: 'Multi-user team inbox with shared client threads, status tags and compliance document follow-ups (anonymized sample threads shown).',
    },
    gallery: [
      {
        image: whatsappTeamInbox,
        title: 'Three-Pane Team Inbox & Contact Metadata',
        alt: 'WhatsApp Business inbox UI showing thread queue on the left, active client conversation in the center and company notes and tags on the right',
        caption: 'Keeps shared conversation history, client tags, notes and shared media attachments visible to assigned staff.',
      },
    ],
  },

  // =========================================================================
  // 11 — Zauba / Company Registry Data Extractor
  // =========================================================================
  {
    slug: 'company-registry-research',
    title: 'Zauba / Company Registry Data Extractor',
    category: 'Communication & Research',
    status: 'client-used',
    statusLabel: 'Client-Used',
    isExploration: false,
    featuredOnHome: false,
    sector: 'Corporate Research & Due Diligence',
    audience: 'Consultants, diligence and business research teams',
    headline: 'Convert repetitive company registry lookups into structured research spreadsheets.',
    summary:
      'Browser-assisted extractor gathering directors, registered charges, NIC classifications and accessible corporate fields into normalized Excel sheets.',
    problem:
      'Analysts waste hours opening public company registry pages one by one and copying directors, charges, NIC categories and status fields into spreadsheets.',
    solution:
      'A browser-assisted extraction workflow reads target company lists, parses publicly accessible company profile fields, logs source notes and exports normalized research workbooks.',
    outcome:
      'Consistent corporate research tables ready for qualification and advisory review.',
    deliverables: ['Registry Field Extraction', 'Source Notes', 'Normalized Excel Export'],
    capabilities: [
      'Batch processing from company name or CIN input lists',
      'Extraction of director names, registered charges, NIC categories and accessible profile metadata',
      'Source-annotated Excel exports highlighting missing or unavailable records',
    ],
    steps: [
      {
        label: 'Target Company List',
        detail: 'Load list of company names or CIN identifiers.',
        kind: 'input',
      },
      {
        label: 'Permitted Registry Lookup',
        detail: 'Retrieve publicly accessible company profile pages.',
        kind: 'process',
      },
      {
        label: 'Field & Source Check',
        detail: 'Flag incomplete records or source access blocks.',
        kind: 'review',
      },
      {
        label: 'Research Workbook',
        detail: 'Export normalized directors, charges and NIC data to Excel.',
        kind: 'output',
      },
    ],
    evidence:
      'Built and used in client corporate research batches.',
    limitations:
      'Coverage depends on what is publicly accessible on the source registry at the time of each run.',
    visualType: 'screenshot',
    visualDisclaimer: 'Sanitized batch runner & public portal screens',
    relatedSlugs: ['business-contact-research', 'email-campaign-management', 'mpcb-consent-retrieval'],
    heroVisual: {
      image: portalBatchRunner,
      title: 'Registry Extraction & Saved Runs Runner',
      alt: 'Batch automation runner displaying connected browser progress and downloadable completed Excel registry workbooks',
      caption: 'Batch execution controller tracking company registry lookups and exporting completed Excel workbooks (sanitized run list).',
    },
    gallery: [
      {
        image: portalBatchRunner,
        title: 'Batch Queue & Completed Excel Exports',
        alt: 'Saved runs runner UI showing completed Excel registry files with download actions and active browser progress counter',
        caption: 'Monitors batch lookup progress row by row and generates normalized corporate research sheets for review.',
      },
      {
        image: zaubacorpPortal,
        title: 'Public Corporate Registry Entry Portal',
        alt: 'ZaubaCorp public research platform homepage interface used as reference source for permitted corporate metadata lookup',
        caption: 'Public corporate registry source queried within permitted scope for directors, charges and classification fields.',
      },
    ],
  },

  // =========================================================================
  // 12 — Business Contact & Employee Research Automation
  // =========================================================================
  {
    slug: 'business-contact-research',
    title: 'Business Contact & Employee Research',
    category: 'Communication & Research',
    status: 'built-tested',
    statusLabel: 'Built & Tested',
    isExploration: false,
    featuredOnHome: false,
    sector: 'B2B Account Qualification',
    audience: 'B2B prospecting and account qualification teams',
    headline: 'Organize publicly available company contacts and role signals into verified outreach sheets.',
    summary:
      'Limited-scope research workflows gathering and deduplicating public company and employee role context for manual verification.',
    problem:
      'Business development teams spend hours cross-checking public company websites and directories to identify relevant roles and deduplicate contact sheets.',
    solution:
      'Structured gathering and deduplication workflows collect accessible public company and role signals into clean candidate sheets ready for manual verification before outreach.',
    outcome:
      'Cleaner prospecting lists with fewer duplicate rows and clear source provenance.',
    deliverables: ['Public Signal Gathering', 'Deduplication', 'Verification-Ready Export'],
    capabilities: [
      'Company-level gathering of publicly listed office contacts and role context',
      'Automated deduplication across multi-source prospect sheets',
      'Structured export preserving source context for manual verification',
    ],
    steps: [
      {
        label: 'Company Names',
        detail: 'Input target B2B accounts for role qualification.',
        kind: 'input',
      },
      {
        label: 'Public Context Lookup',
        detail: 'Gather accessible company and role signals within scope.',
        kind: 'process',
      },
      {
        label: 'Dedupe & Manual Check',
        detail: 'Remove duplicate records and flag unverified candidates.',
        kind: 'review',
      },
      {
        label: 'Qualified Contact Sheet',
        detail: 'Structured CSV/Excel sheet ready for human-approved outreach.',
        kind: 'output',
      },
    ],
    evidence:
      'Used in focused B2B prospecting and account cleanup work.',
    limitations:
      'Collects publicly listed company roles within scope and flags uncertain entries for manual check rather than guessing personal emails.',
    visualType: 'screenshot',
    visualDisclaimer: 'Sample screen preview (synthetic .example data shown)',
    relatedSlugs: ['company-registry-research', 'email-campaign-management', 'whatsapp-team-inbox'],
    heroVisual: {
      image: contactResearchExplorer,
      title: 'Company & Role Research Explorer',
      alt: 'Company and Role Research Explorer table filtering synthetic manufacturing firms, target roles, example domains and verification statuses',
      caption: 'Deduplicated B2B account qualification table surfacing organizational roles with explicit verification flags (synthetic data shown).',
    },
    gallery: [
      {
        image: contactResearchExplorer,
        title: 'Deduplicated Role Qualification View',
        alt: 'Clean data table showing sector filtering, organization names, target roles and Verified or Needs Review status badges',
        caption: 'Prepares clean CSV/Excel exports while keeping uncertain role matches clearly flagged for manual human check.',
      },
    ],
  },

  // =========================================================================
  // 13 — Market Strategy Backtesting & Paper Trading
  // =========================================================================
  {
    slug: 'market-backtesting-paper-trading',
    title: 'Market Strategy Backtesting & Paper Trading',
    category: 'Web & Specialist Systems',
    status: 'prototype',
    statusLabel: 'Research Prototype',
    isExploration: false,
    featuredOnHome: false,
    sector: 'Quantitative Simulation & Research',
    audience: 'Technical research and personal simulation users',
    headline: 'Evaluate trading rules against historical candles and simulated fills before live execution.',
    summary:
      'Technical research platform providing historical backtests, simulated order fills, risk guards and paper-session position logs.',
    problem:
      'Rule-based market strategies require structured historical simulation, charge modelling and risk verification before any live capital consideration.',
    solution:
      'A personal research and simulation platform combining historical candle feeds, strategy decision hooks, simulated fills and brokerage charge calculations, risk controls and paper-session P&L logs.',
    outcome:
      'Repeatable simulation environment for testing strategy rules and risk limits safely.',
    deliverables: ['Historical Backtester', 'Simulated Order Engine', 'Risk Controls', 'Paper Position Logs'],
    capabilities: [
      'Historical OHLC candle replay and strategy signal evaluation',
      'Simulated order fills incorporating estimated charges and slippage assumptions',
      'Configurable paper-session risk limits, position tracking and event logs',
    ],
    steps: [
      {
        label: 'Historical Market Candles',
        detail: 'Load candle series and strategy parameter sets.',
        kind: 'input',
      },
      {
        label: 'Strategy & Risk Engine',
        detail: 'Evaluate entry/exit rules against risk guardrails.',
        kind: 'process',
      },
      {
        label: 'Simulated Fills & Charges',
        detail: 'Model paper executions, charges and exposure limits.',
        kind: 'review',
      },
      {
        label: 'Paper P&L & Event Logs',
        detail: 'Export simulated position history and diagnostic reports.',
        kind: 'output',
      },
    ],
    evidence:
      'Personal research prototype built and tested against historical candle datasets.',
    limitations:
      'Simulates historical paper trades only; it does not predict live fills, liquidity, or future returns.',
    visualType: 'screenshot',
    visualDisclaimer: 'Research prototype preview (simulated historical data only)',
    relatedSlugs: ['equity-fo-portfolio-accounting', 'ai-dark-pattern-website-audit', 'payment-reconciliation'],
    heroVisual: {
      image: marketBacktestRunner,
      title: 'Strategy Backtest & Paper Runner',
      alt: 'Quantitative strategy backtesting workbench displaying parameter rules, simulated cumulative return curve and historical paper trade execution log',
      caption: 'Historical candle backtest and paper-trading runner tracking rule triggers, simulated slippage and drawdown metrics (sample simulation).',
    },
    gallery: [
      {
        image: marketBacktestRunner,
        title: 'Historical Replay & Simulated Execution Log',
        alt: 'Backtesting UI displaying 15m timeframe settings, equity curve chart and simulated entry/exit trade table',
        caption: 'Evaluates strategy rule behavior over historical windows strictly as a paper-trading simulation prototype.',
      },
    ],
  },

  // =========================================================================
  // EXPLORATIONS & CONCEPTS (5 Projects — Clearly Separated on /work)
  // =========================================================================
  {
    slug: 'insurance-regulatory-obligation-tracker',
    title: 'Insurance Regulatory Obligation Tracker',
    category: 'Compliance & Portals',
    status: 'concept',
    statusLabel: 'Exploration / Concept',
    isExploration: true,
    featuredOnHome: false,
    needsVerification: true,
    sector: 'IRDAI Regulatory Compliance',
    audience: 'IRDAI compliance professionals and insurance legal teams',
    headline: 'Concept for mapping published insurance circulars into review-approved obligation calendars.',
    summary:
      'Exploration for extracting candidate compliance provisions from regulatory circulars into a specialist-approved obligations register.',
    problem:
      'Compliance and legal teams must manually translate dense regulatory circulars into company-specific obligations, due dates, evidence requirements and internal owners.',
    solution:
      'Proposed workflow combining source-linked candidate provision extraction, applicability tagging, mandatory legal specialist review and a living obligations calendar.',
    outcome:
      'Conceptual architecture aimed at traceable obligation registers backed by source citations.',
    deliverables: ['Candidate Extraction Concept', 'Specialist Review Queue', 'Obligation Calendar'],
    capabilities: [
      'Source-linked candidate obligation extraction from published circulars',
      'Department and applicability mapping prior to legal review',
      'Specialist sign-off gate before entries enter the active compliance calendar',
    ],
    steps: [
      {
        label: 'Published Regulation',
        detail: 'Ingest regulatory circular with section/clause links.',
        kind: 'input',
      },
      {
        label: 'Candidate Extraction',
        detail: 'Propose structured obligations and tentative due dates.',
        kind: 'process',
      },
      {
        label: 'Legal Specialist Review',
        detail: 'Qualified compliance team approves applicability and wording.',
        kind: 'review',
      },
      {
        label: 'Obligations Calendar',
        detail: 'Tracked register linking owners, deadlines and evidence.',
        kind: 'output',
      },
    ],
    evidence:
      'Early concept only, not yet built for a client.',
    limitations:
      'Intended to speed up circular review — legal applicability always stays with qualified compliance counsel.',
    visualType: 'flow-diagram',
    visualDisclaimer: 'Early concept only',
    relatedSlugs: ['legal-website-and-cms', 'gst-notice-automation', 'ai-dark-pattern-website-audit'],
    heroVisual: null,
    gallery: [],
  },

  {
    slug: 'payment-reconciliation',
    title: 'Payment-to-Customer Matching & Reconciliation',
    category: 'Finance & Accounting',
    status: 'concept',
    statusLabel: 'Design / Prototype Concept',
    isExploration: true,
    featuredOnHome: false,
    needsVerification: true,
    sector: 'Collections & Bank Reconciliation',
    audience: 'Accounting and collections teams, associations and transaction-heavy firms',
    headline: 'Evidence-based bank credit matching separating strong UTR matches from ambiguous exceptions.',
    summary:
      'Solution design and prototype direction matching bank credits to customer obligations without auto-confirming ambiguous amount-only matches.',
    problem:
      'Incoming bank credits frequently arrive through intermediaries or partial payments without matching customer names, creating tedious reconciliation work.',
    solution:
      'Proposed two-pass matching engine combining strong UTR/RRN and master-reference matching with explainable candidate queues for partial or ambiguous credits.',
    outcome:
      'Audit-safe reconciliation buckets that highlight exceptions clearly for accounting approval.',
    deliverables: ['Reference Matching Design', 'Exception Buckets', 'Approved Excel Output'],
    capabilities: [
      'Deterministic matching on UTR/RRN references and linked customer identifiers',
      'Separation of matched, partial, ambiguous-review and unmatched buckets',
      'Strict safeguard preventing automatic confirmation of ambiguous amount-only matches',
    ],
    steps: [
      {
        label: 'Bank Credits + Ledger',
        detail: 'Combine bank transaction statements with customer obligations.',
        kind: 'input',
      },
      {
        label: 'Reference Match Engine',
        detail: 'Match UTR/RRN and strong customer master identifiers first.',
        kind: 'process',
      },
      {
        label: 'Ambiguous Review Queue',
        detail: 'Hold amount-only or partial matches for human confirmation.',
        kind: 'review',
      },
      {
        label: 'Approved Recon Excel',
        detail: 'Export matched, partial and unmatched reconciliation sheets.',
        kind: 'output',
      },
    ],
    evidence:
      'Early solution design only, not yet rolled out in production.',
    limitations:
      'Holds any amount-only or partial matches in a review queue so staff confirm them before posting.',
    visualType: 'flow-diagram',
    visualDisclaimer: 'Early solution design',
    relatedSlugs: [
      'bank-statement-summarization',
      'equity-fo-portfolio-accounting',
      'business-document-and-annexure-automation',
    ],
    heroVisual: null,
    gallery: [],
  },

  {
    slug: 'bank-statement-summarization',
    title: 'Bank Statement Categorization & Summaries',
    category: 'Finance & Accounting',
    status: 'concept',
    statusLabel: 'Proposed Concept',
    isExploration: true,
    featuredOnHome: false,
    needsVerification: true,
    sector: 'Bookkeeping & Financial Support',
    audience: 'Bookkeepers, CA offices and financial support teams',
    headline: 'Proposed classification and concise narration summaries for supported bank statements.',
    summary:
      'Discovery and quoted concept normalizing supported bank CSV/PDF/Excel statements into categorized working sheets with unknown-item review.',
    problem:
      'Bookkeepers spend repetitive hours categorizing long bank statements and writing concise working narrations before final accounting entry.',
    solution:
      'Proposed pipeline normalizes supported bank statement exports, applies narration-based categorization rules, routes unknown transactions for review and outputs categorized monthly Excel summaries.',
    outcome:
      'Cleaner working papers for accounting teams while keeping categorization rules transparent.',
    deliverables: ['Statement Normalization', 'Category Rules', 'Unknown-Item Review', 'Monthly Excel'],
    capabilities: [
      'Support for structured bank CSV/Excel and selected PDF statement layouts',
      'Rule-assisted transaction classification and short summary generation',
      'Dedicated review bucket for unrecognized narrations prior to export',
    ],
    steps: [
      {
        label: 'Supported Statement',
        detail: 'Import bank CSV, Excel or supported statement PDF.',
        kind: 'input',
      },
      {
        label: 'Normalize & Classify',
        detail: 'Standardise columns and apply narration-based category rules.',
        kind: 'process',
      },
      {
        label: 'Review Unknown Rows',
        detail: 'Bookkeeper confirms unrecognized or split entries.',
        kind: 'review',
      },
      {
        label: 'Categorized Excel',
        detail: 'Monthly category totals and concise working summaries.',
        kind: 'output',
      },
    ],
    evidence:
      'Scoped and quoted concept, not yet built.',
    limitations:
      'Format support and category rules depend on the actual bank export samples provided.',
    visualType: 'flow-diagram',
    visualDisclaimer: 'Proposed concept only',
    relatedSlugs: [
      'payment-reconciliation',
      'equity-fo-portfolio-accounting',
      'business-document-and-annexure-automation',
    ],
    heroVisual: null,
    gallery: [],
  },

  {
    slug: 'client-document-request-tracking',
    title: 'WhatsApp/Email Document Request Tracking',
    category: 'Communication & Research',
    status: 'concept',
    statusLabel: 'Solution Proposal',
    isExploration: true,
    featuredOnHome: false,
    sector: 'Client Paperwork Operations',
    audience: 'Accounting firms, law offices and document-heavy client services',
    headline: 'Proposal linking client document checklists with incoming email and WhatsApp attachments.',
    summary:
      'Proposed client-wise paperwork checklist tracking requested files, incoming attachments and missing-document follow-ups.',
    problem:
      'Requested client documents routinely get buried across separate email threads and WhatsApp chats, making follow-up tracking manual and error-prone.',
    solution:
      'Proposed workspace ties per-client required-document checklists directly to communication history and assigned team owners so missing files surface immediately.',
    outcome:
      'Conceptual operational tracker replacing ad-hoc manual chase lists.',
    deliverables: ['Client Doc Checklists', 'Attachment Association', 'Follow-Up Ownership'],
    capabilities: [
      'Client-wise required document checklists with status tracking',
      'Structured association between incoming email/WhatsApp attachments and checklist items',
      'Team owner assignment for overdue document follow-ups',
    ],
    steps: [
      {
        label: 'Document Request List',
        detail: 'Define required paperwork checklist per client engagement.',
        kind: 'input',
      },
      {
        label: 'Incoming Attachments',
        detail: 'Capture permitted email/WhatsApp replies and files.',
        kind: 'process',
      },
      {
        label: 'Match to Client Task',
        detail: 'Staff associate received files and confirm completeness.',
        kind: 'review',
      },
      {
        label: 'Missing-File Follow-Up',
        detail: 'Clear checklist showing pending vs received client records.',
        kind: 'output',
      },
    ],
    evidence:
      'Planned workflow proposal, not yet built.',
    limitations:
      'Requires permitted email/WhatsApp Business hooks; cannot read private consumer WhatsApp groups.',
    visualType: 'flow-diagram',
    visualDisclaimer: 'Concept proposal only',
    relatedSlugs: ['whatsapp-team-inbox', 'email-campaign-management', 'gst-notice-automation'],
    heroVisual: null,
    gallery: [],
  },

  {
    slug: 'ai-dark-pattern-website-audit',
    title: 'AI-Assisted Dark Pattern Website Audit',
    category: 'Web & Specialist Systems',
    status: 'in-development',
    statusLabel: 'In Scope / Feasibility',
    isExploration: true,
    featuredOnHome: false,
    needsVerification: true,
    sector: 'Consumer Protection & UX Auditing',
    audience: 'Compliance reviewers, UX researchers and regulatory audit teams',
    headline: 'Observe permitted browsing journeys, capture screenshots and flag candidate dark patterns for review.',
    summary:
      'Client-agreed scope combining user-driven browsing capture, screenshot logging and AI-assisted candidate flagging for expert review.',
    problem:
      'Auditing e-commerce and consumer web flows for manipulative dark patterns requires tedious manual screenshot documentation across multi-step checkout journeys.',
    solution:
      'A guided audit tool observes permitted user browsing steps (alongside complementary automated flows where approved), logs screenshots and highlights candidate manipulative interface patterns for specialist verification.',
    outcome:
      'Structured visual evidence pack supporting human UX and regulatory review.',
    deliverables: ['Journey Capture', 'Screenshot Logging', 'Candidate Pattern Flagging', 'Expert Review'],
    capabilities: [
      'Step-by-step screenshot capture during user-driven browsing journeys',
      'Complementary automated flow inspection only on permitted target journeys',
      'AI-assisted candidate flagging paired with mandatory human audit sign-off',
    ],
    steps: [
      {
        label: 'Permitted User Journey',
        detail: 'Auditor or client walks through target web flow.',
        kind: 'input',
      },
      {
        label: 'Capture Screenshots',
        detail: 'Log interface states and journey steps automatically.',
        kind: 'process',
      },
      {
        label: 'Candidate Pattern Review',
        detail: 'AI proposes candidate dark patterns; human expert verifies.',
        kind: 'review',
      },
      {
        label: 'Evidence Audit Pack',
        detail: 'Structured findings report backed by captured screen evidence.',
        kind: 'output',
      },
    ],
    evidence:
      'Early scope and feasibility work in progress, not yet a finished delivery.',
    limitations:
      'Flags suspicious checkout steps for an auditor to verify rather than issuing automated rulings.',
    visualType: 'flow-diagram',
    visualDisclaimer: 'Feasibility scope (not yet delivered)',
    relatedSlugs: ['insurance-regulatory-obligation-tracker', 'legal-website-and-cms', 'market-backtesting-paper-trading'],
    heroVisual: null,
    gallery: [],
  },
];

export const featuredProjects = allProjects.filter((p) => p.featuredOnHome);
export const implementedProjects = allProjects.filter((p) => !p.isExploration);
export const explorationProjects = allProjects.filter((p) => p.isExploration);

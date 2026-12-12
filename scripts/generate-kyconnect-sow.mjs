import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  Table,
  TableRow,
  TableCell,
  WidthType,
  HeadingLevel,
  AlignmentType,
  BorderStyle,
  ShadingType,
  PageBreak,
} from 'docx';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDocx = path.join(__dirname, '..', 'Scope of Work_ KyConnect Platform.docx');

const HOURLY = 1300;
const QA_HOURLY = 500;
const CORE_DAYS = 80;
const QA_DAYS = 25;
const DAYS = CORE_DAYS + QA_DAYS; // 105
const HRS_PER_DAY = 8;
const TOTAL_HOURS = DAYS * HRS_PER_DAY; // 840
// Core: 80 days @ ₹1300; QA: 25 days @ ₹500
const TOTAL_COST = CORE_DAYS * HRS_PER_DAY * HOURLY + QA_DAYS * HRS_PER_DAY * QA_HOURLY; // 9,32,000

const border = { style: BorderStyle.SINGLE, size: 4, color: '94A3B8' };
const borders = { top: border, bottom: border, left: border, right: border };
const headerShade = { type: ShadingType.CLEAR, fill: '1E293B' };
const altShade = { type: ShadingType.CLEAR, fill: 'F8FAFC' };
const totalShade = { type: ShadingType.CLEAR, fill: 'E2E8F0' };

const inr = (n) => n.toLocaleString('en-IN');

function cell(text, opts = {}) {
  const {
    bold = false,
    header = false,
    width = 1800,
    align = AlignmentType.LEFT,
    shade = null,
    color = null,
  } = opts;
  return new TableCell({
    borders,
    width: { size: width, type: WidthType.DXA },
    shading: shade || (header ? headerShade : undefined),
    children: [
      new Paragraph({
        alignment: align,
        spacing: { before: 40, after: 40 },
        children: [
          new TextRun({
            text: String(text),
            bold: bold || header,
            color: color || (header ? 'FFFFFF' : '0F172A'),
            size: 18,
            font: 'Calibri',
          }),
        ],
      }),
    ],
  });
}

function makeTable(headers, rows, colWidths, { highlightLast = false } = {}) {
  return new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: colWidths,
    rows: [
      new TableRow({
        children: headers.map((h, i) =>
          cell(h, { header: true, width: colWidths[i], bold: true, align: AlignmentType.CENTER }),
        ),
      }),
      ...rows.map((row, ri) => {
        const isLast = highlightLast && ri === rows.length - 1;
        return new TableRow({
          children: row.map((v, i) =>
            cell(v, {
              width: colWidths[i],
              bold: isLast,
              shade: isLast ? totalShade : ri % 2 === 1 ? altShade : null,
              align: i === 0 ? AlignmentType.LEFT : AlignmentType.CENTER,
            }),
          ),
        });
      }),
    ],
  });
}

function title(text) {
  return new Paragraph({
    spacing: { after: 60 },
    children: [new TextRun({ text, bold: true, font: 'Calibri', size: 36, color: '0F172A' })],
  });
}

function subtitle(text) {
  return new Paragraph({
    spacing: { after: 200 },
    children: [new TextRun({ text, bold: true, font: 'Calibri', size: 32, color: '0F172A' })],
  });
}

function h1(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 320, after: 140 },
    children: [new TextRun({ text, bold: true, font: 'Calibri', size: 26, color: '0F172A' })],
  });
}

function h2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 220, after: 100 },
    children: [new TextRun({ text, bold: true, font: 'Calibri', size: 22, color: '1E293B' })],
  });
}

function p(text, opts = {}) {
  return new Paragraph({
    spacing: { after: 100 },
    children: [
      new TextRun({
        text,
        font: 'Calibri',
        size: 20,
        bold: opts.bold,
        italics: opts.italics,
        color: opts.color || '1E293B',
      }),
    ],
  });
}

function bullet(label, rest = '') {
  return new Paragraph({
    spacing: { after: 70 },
    indent: { left: 288 },
    children: [
      new TextRun({ text: '•  ', font: 'Calibri', size: 20, color: '1E293B' }),
      ...(label
        ? [new TextRun({ text: `${label}: `, bold: true, font: 'Calibri', size: 20, color: '1E293B' })]
        : []),
      new TextRun({ text: rest || label, font: 'Calibri', size: 20, color: '1E293B' }),
    ].filter((_, i, arr) => {
      // if only label provided as full text, don't duplicate
      if (!rest && label && i === arr.length - 1 && arr.length === 3) return false;
      return true;
    }),
  });
}

function bulletFull(text) {
  return new Paragraph({
    spacing: { after: 70 },
    indent: { left: 288 },
    children: [
      new TextRun({ text: `•  ${text}`, font: 'Calibri', size: 20, color: '1E293B' }),
    ],
  });
}

function bulletBoldLead(lead, body) {
  return new Paragraph({
    spacing: { after: 70 },
    indent: { left: 288 },
    children: [
      new TextRun({ text: '•  ', font: 'Calibri', size: 20 }),
      new TextRun({ text: `${lead}: `, bold: true, font: 'Calibri', size: 20, color: '1E293B' }),
      new TextRun({ text: body, font: 'Calibri', size: 20, color: '1E293B' }),
    ],
  });
}

function meta(label, value) {
  return new Paragraph({
    spacing: { after: 40 },
    children: [
      new TextRun({ text: `${label}: `, bold: true, font: 'Calibri', size: 20 }),
      new TextRun({ text: value, font: 'Calibri', size: 20 }),
    ],
  });
}

function numbered(n, text) {
  return new Paragraph({
    spacing: { after: 80 },
    indent: { left: 288 },
    children: [
      new TextRun({ text: `${n}.  ${text}`, font: 'Calibri', size: 20, color: '1E293B' }),
    ],
  });
}

// Phase cost breakdown matching Resume Builder SOW style
const phases = [
  {
    name: 'Core Platform Development',
    weeks: 4,
    days: 20,
    hours: 160,
    rate: HOURLY,
    cost: 160 * HOURLY,
  },
  {
    name: 'Staffing & Pipeline Features',
    weeks: 6,
    days: 30,
    hours: 240,
    rate: HOURLY,
    cost: 240 * HOURLY,
  },
  {
    name: 'Multi-role Modules & Shared Workspace',
    weeks: 6,
    days: 30,
    hours: 240,
    rate: HOURLY,
    cost: 240 * HOURLY,
  },
  {
    name: 'QA Testing & Final Deployment',
    weeks: 5,
    days: QA_DAYS,
    hours: QA_DAYS * HRS_PER_DAY,
    rate: QA_HOURLY,
    cost: QA_DAYS * HRS_PER_DAY * QA_HOURLY,
  },
];

const doc = new Document({
  creator: 'KyConnect Scope of Work',
  title: 'Scope of Work: KyConnect Platform',
  description: 'Scope of Work for KyConnect Version 1 staffing platform',
  sections: [
    {
      properties: {
        page: { margin: { top: 720, right: 720, bottom: 720, left: 720 } },
      },
      children: [
        title('Scope of Work: KyConnect'),
        subtitle('Platform'),
        meta('Project', 'KyConnect — B2B Staffing / Hotlist / Multi-role ATS Workspace'),
        meta('Release', 'Version 1 (V1)'),
        meta('Date of Issue', '15-10-2026'),
        meta('Hourly Rate (Development)', `₹${inr(HOURLY)}`),
        meta('Hourly Rate (QA Testing)', `₹${inr(QA_HOURLY)}`),
        meta('Total Effort', `${DAYS} working days · ${TOTAL_HOURS} hours`),
        meta('Total Project Cost', `₹${inr(TOTAL_COST)}`),

        h1('1. Project Overview'),
        p(
          'The objective of this project is to develop a comprehensive, web-based B2B staffing collaboration platform — KyConnect. The application will enable recruiters, bench sales specialists, job seekers, employer admins, hiring managers, end clients, and platform administrators to collaborate on hotlists, job requirements, candidate submissions, and placement workflows.',
        ),
        p('The platform is designed to streamline staffing operations by allowing users to:'),
        bulletFull('Create and manage candidate hotlists and job postings across partner networks.'),
        bulletFull('Search and match talent to requirements with role-based workspaces.'),
        bulletFull('Track submissions through a structured interview and placement pipeline.'),
        bulletFull('Operate across seven stakeholder roles with shared notifications, documents, and settings.'),
        bulletFull('Export and manage compliance-oriented documents in a centralized vault.'),

        h1('2. Key Features'),

        h2('2.1 User Management & Authentication'),
        bulletBoldLead('Secure Access', 'Implementation of robust signup and login protocols, including forgot-password recovery.'),
        bulletBoldLead('Role-Based Access', 'Authentication and authorization across seven workspace roles (Recruiter, Bench Sales, Job Seeker, Employer Admin, Hiring Manager, End Client, Platform Admin).'),
        bulletBoldLead('Profile Management', 'User-centric dashboards and account settings for updating preferences, verification status, and workspace profile.'),

        h2('2.2 Public & Informational Pages'),
        bulletBoldLead('Landing Page', 'A product marketing overview highlighting key value propositions and features.'),
        bulletBoldLead('Public Jobs & Talent', 'Browseable public views for open requirements and available talent (guest / marketing funnel).'),
        bulletBoldLead('Pricing Structure', 'Transparent display of subscription tiers and plan details for employer / staffing firm seats.'),
        bulletBoldLead('Help & Support', 'In-app help hub with guides and contact pathways for multi-role SaaS onboarding.'),

        h2('2.3 Hotlist & Candidate Engine'),
        bulletBoldLead('Lifecycle Management', 'Capability to create, onboard, edit, hotlist, save, and manage candidate profiles.'),
        bulletBoldLead('Repository', 'Centralized hotlist / saved-items views for recruiters and bench sales specialists.'),
        bulletBoldLead('Search for Talent', 'Filtered search across visa, skills, location, experience, and partner inventory.'),

        h2('2.4 Jobs & Requirements'),
        bulletBoldLead('Job Posting', 'Create and manage job / requirement postings with end-client and visa metadata.'),
        bulletBoldLead('Search Requirements', 'Browse and filter active C2C / W2 requirements for bench sales and seekers.'),
        bulletBoldLead('Applicants & Submissions', 'Track applicants and run a multi-stage submissions pipeline through to placement.'),

        h2('2.5 Network & Collaboration'),
        bulletBoldLead('Connections', 'Grow and manage staffing partner / recruiter network with connection requests.'),
        bulletBoldLead('In-app Messaging', 'Chat threads between recruiters and seekers; floating chat for active conversations.'),
        bulletBoldLead('Notifications Center', 'Centralized alerts for matches, connections, jobs, and pipeline activity.'),

        h2('2.6 Multi-role Workspaces'),
        bulletBoldLead('Job Seeker', 'Dashboard, profile, assessments, public profile, placement view, and job applications.'),
        bulletBoldLead('Employer Admin', 'Pipeline metrics, candidate / job approvals, clients & accounts, team seats, and subscription management.'),
        bulletBoldLead('Hiring Manager', 'Manager dashboard, shortlist review, interviews and scorecards.'),
        bulletBoldLead('End Client / MSP', 'Client dashboard, open requisitions, vendor partners, and timesheet approvals.'),
        bulletBoldLead('Platform Admin', 'Platform operations, trust & verification, disputes & moderation.'),

        h2('2.7 Documents, Analytics & Settings'),
        bulletBoldLead('Documents Vault', 'Central storage for contracts, I-9s, COI, and offer letters.'),
        bulletBoldLead('Analytics & Reports (V1)', 'Role-scoped summary dashboards for pipeline and placement metrics.'),
        bulletBoldLead('Settings & Theme', 'Workspace preferences with global light/dark theme controlled via ThemeContext.'),

        h2('2.8 Subscriptions & Seats (V1)'),
        bulletBoldLead('Tiered Access', 'Employer / firm seat and subscription views as designed in the current UI.'),
        bulletBoldLead('Payment Processing', 'Basic subscription management hooks in V1; full payment-gateway go-live legal/tax setup may be phased if required separately.'),

        h1('3. Technology Approach'),
        p('The platform will utilize a modern web stack designed for performance, security, and scalability.'),
        new Paragraph({ spacing: { after: 80 }, children: [] }),
        makeTable(
          ['Component', 'Responsibility'],
          [
            ['Frontend', 'Responsive UI (React + Vite + TypeScript + Tailwind), role workspaces, live dark/light theme'],
            ['Backend', 'User & tenancy data, hotlist/jobs/pipeline logic, RBAC security, file storage APIs'],
            ['Integrations', 'Email notifications, calendar/interview hooks, file/object storage'],
            ['Infrastructure', 'Scalable hosting, staging + production environments, secure data storage'],
          ],
          [2800, 6560],
        ),

        h1('4. Project Timeline'),
        new Paragraph({ spacing: { after: 80 }, children: [] }),
        makeTable(
          ['Phase', 'Description', 'Estimated Duration'],
          [
            ['Phase 1', 'Core Platform Development (auth, RBAC, shell, theme)', '4 Weeks'],
            ['Phase 2', 'Staffing & Pipeline Features (hotlist, jobs, search, submissions)', '6 Weeks'],
            ['Phase 3', 'Multi-role Modules & Shared Workspace (7 roles + docs/analytics/settings)', '6 Weeks'],
            ['Phase 4', 'QA Testing & Final Deployment', '5 Weeks'],
            ['Total', `Estimated Project Completion (${DAYS} working days)`, '21 Weeks'],
          ],
          [1600, 4960, 2800],
          { highlightLast: true },
        ),
        new Paragraph({ spacing: { before: 120 }, children: [] }),
        p(
          `Note: With 2–3 engineers working in parallel, calendar elapsed time is typically ~10–12 weeks while total effort remains ${DAYS} person-days.`,
          { italics: true, color: '64748B' },
        ),

        h1('5. Cost Estimate'),
        new Paragraph({ spacing: { after: 80 }, children: [] }),
        makeTable(
          ['Phase', 'Duration (Weeks)', 'Working Days', 'Total Hours (8 hrs/day)', 'Hourly Rate (₹)', 'Total Cost (₹)'],
          [
            ...phases.map((ph) => [
              ph.name,
              String(ph.weeks),
              String(ph.days),
              String(ph.hours),
              inr(ph.rate),
              inr(ph.cost),
            ]),
            [
              'Total Project Cost',
              String(phases.reduce((s, p) => s + p.weeks, 0)),
              String(DAYS),
              String(TOTAL_HOURS),
              '—',
              inr(TOTAL_COST),
            ],
          ],
          [2400, 1200, 1200, 1600, 1400, 1560],
          { highlightLast: true },
        ),
        new Paragraph({ spacing: { before: 140 }, children: [] }),
        p(
          `Development: ₹${inr(HOURLY)}/hr  ·  QA Testing: ₹${inr(QA_HOURLY)}/hr  ·  Working days: ${DAYS}  ·  Hours: ${TOTAL_HOURS}  ·  Total: ₹${inr(TOTAL_COST)}`,
          { bold: true },
        ),

        h1('6. Payment Schedule'),
        p(`Payments shall be made as follows against the total project cost of ₹${inr(TOTAL_COST)}:`),
        new Paragraph({ spacing: { after: 80 }, children: [] }),
        makeTable(
          ['Milestone', '%', 'Amount (₹)', 'Trigger'],
          [
            [
              'Advance / Kickoff',
              '30%',
              inr(Math.round(TOTAL_COST * 0.3)),
              'Payable in advance at project commencement / SOW sign-off',
            ],
            [
              'Full Product Demo',
              '60%',
              inr(Math.round(TOTAL_COST * 0.6)),
              'Payable at the time of full product demo',
            ],
            [
              'Final / Bug Closure',
              '10%',
              inr(Math.round(TOTAL_COST * 0.1)),
              'Payable after all bugs are fixed',
            ],
            ['Total', '100%', inr(TOTAL_COST), '—'],
          ],
          [2400, 1000, 1800, 4160],
          { highlightLast: true },
        ),

        h1('7. Assumptions & Exclusions'),

        h2('7.1 Project Assumptions'),
        bulletFull('UI/UX reference is the current KyConnect frontend prototype (approximately 48 full screens and ~17 modal flows).'),
        bulletFull('Screen development shall be limited to the screens already designed / built in the prototype, with minor changes.'),
        bulletFull('Third-party service costs (email, SMS, cloud storage, AI APIs if any) are external to the development budget.'),
        bulletFull('The scope is strictly limited to a web-based application for Version 1.'),
        bulletFull(`Client feedback and content/approvals will be provided within agreed turnaround times to protect the ${DAYS}-day effort box.`),

        h2('7.2 Out of Scope (Exclusions)'),
        bulletFull('Native mobile application development (iOS/Android).'),
        bulletFull('Deep production ATS connectors and per-vendor sync mapping (available as a post-V1 change order).'),
        bulletFull('Custom AI matching model training beyond V1 hooks / recommendation UI already present.'),
        bulletFull('Advanced BI / custom report builders beyond V1 summary analytics.'),
        bulletFull('Full payment-gateway / tax / legal go-live setup beyond subscription UI hooks, unless explicitly added.'),
        bulletFull('Any screens newly added and major changes to screens finalized in the prototype shall be considered out of scope and shall need a new SOW.'),

        h1('8. Risks & Success Criteria'),

        h2('8.1 Risks & Considerations'),
        bulletBoldLead('Data Accuracy', 'Candidate and job data quality depends on user input and partner feeds; validation rules will be enforced but factual content remains user-owned.'),
        bulletBoldLead('Feedback Loops', 'Project timeline is subject to the speed of client feedback cycles.'),
        bulletBoldLead('Scope Creep', 'Additional feature requests will require a formal change order and may impact delivery dates and cost.'),

        h2('8.2 Success Criteria'),
        p('The project will be deemed successful upon fulfillment of the following:'),
        numbered(1, 'Users across the seven roles can sign in and access their intended V1 workspace without technical friction.'),
        numbered(2, 'Recruiters / bench sales can create hotlists, post or search jobs, and advance submissions through the pipeline.'),
        numbered(3, 'Job seekers can complete profile/assessment flows and apply / chat as designed in V1.'),
        numbered(4, 'Employer Admin, Hiring Manager, End Client, and Platform Admin core screens operate for their primary V1 workflows.'),
        numbered(5, 'Notifications, settings (including theme), documents vault, and help are available from the shared workspace navigation.'),
        numbered(6, 'The application demonstrates responsive performance across modern web browsers and is deployed to staging and production.'),

        h1('9. Approval & Sign-off'),
        new Paragraph({ spacing: { after: 200 }, children: [] }),
        p('Project Representative: ________________________________'),
        new Paragraph({ spacing: { after: 120 }, children: [] }),
        p('Client Representative: ________________________________'),
        new Paragraph({ spacing: { after: 120 }, children: [] }),
        p('Date: ____________________'),
        new Paragraph({ spacing: { before: 280 }, children: [] }),
        p(
          'This Scope of Work covers Version 1 only. Enhancements beyond the inclusions above will be estimated under a separate SOW / change order.',
          { italics: true, color: '64748B' },
        ),
      ],
    },
  ],
});

const buffer = await Packer.toBuffer(doc);
fs.writeFileSync(outDocx, buffer);
console.log(`Wrote ${outDocx}`);
console.log(`Total: ${DAYS} days × ${HRS_PER_DAY} hrs × ₹${HOURLY} = ₹${inr(TOTAL_COST)}`);

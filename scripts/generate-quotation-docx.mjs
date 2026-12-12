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
} from 'docx';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outPath = path.join(__dirname, '..', 'KyConnect-Development-Quotation.docx');

const border = { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' };
const borders = { top: border, bottom: border, left: border, right: border };
const headerShade = { type: ShadingType.CLEAR, fill: '2445A6' };
const altShade = { type: ShadingType.CLEAR, fill: 'F1F5F9' };
const highlightShade = { type: ShadingType.CLEAR, fill: 'DBEAFE' };

function cell(text, opts = {}) {
  const {
    bold = false,
    header = false,
    width = 2340,
    align = AlignmentType.LEFT,
    shade = null,
  } = opts;
  return new TableCell({
    borders,
    width: { size: width, type: WidthType.DXA },
    shading: shade || (header ? headerShade : undefined),
    children: [
      new Paragraph({
        alignment: align,
        children: [
          new TextRun({
            text: String(text),
            bold: bold || header,
            color: header ? 'FFFFFF' : '0F172A',
            size: 18,
            font: 'Calibri',
          }),
        ],
      }),
    ],
  });
}

function table(headers, rows, colWidths, { highlightLast = false } = {}) {
  const headerRow = new TableRow({
    children: headers.map((h, i) =>
      cell(h, { header: true, width: colWidths[i], bold: true }),
    ),
  });
  const dataRows = rows.map((row, ri) => {
    const isLast = highlightLast && ri === rows.length - 1;
    return new TableRow({
      children: row.map((v, i) =>
        cell(v, {
          width: colWidths[i],
          bold: isLast || (typeof v === 'string' && v.includes('₹14,40,000')),
          shade: isLast ? highlightShade : ri % 2 === 1 ? altShade : null,
          align: i > 0 ? AlignmentType.RIGHT : AlignmentType.LEFT,
        }),
      ),
    });
  });
  return new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: colWidths,
    rows: [headerRow, ...dataRows],
  });
}

function h1(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 360, after: 160 },
    children: [new TextRun({ text, bold: true, color: '2445A6', font: 'Calibri', size: 28 })],
  });
}

function h2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 280, after: 120 },
    children: [new TextRun({ text, bold: true, color: '1C388C', font: 'Calibri', size: 24 })],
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
        color: opts.color || '0F172A',
      }),
    ],
  });
}

function bullet(text) {
  return new Paragraph({
    spacing: { after: 60 },
    indent: { left: 360 },
    children: [
      new TextRun({ text: `•  ${text}`, font: 'Calibri', size: 20, color: '0F172A' }),
    ],
  });
}

function meta(label, value) {
  return new Paragraph({
    spacing: { after: 40 },
    children: [
      new TextRun({ text: `${label}: `, bold: true, font: 'Calibri', size: 20, color: '334155' }),
      new TextRun({ text: value, font: 'Calibri', size: 20, color: '0F172A' }),
    ],
  });
}

const doc = new Document({
  creator: 'KyConnect Quotation',
  title: 'KyConnect — Version 1 Development Quotation',
  description: '90-day Version 1 development quotation for KyConnect',
  sections: [
    {
      properties: {
        page: { margin: { top: 720, right: 720, bottom: 720, left: 720 } },
      },
      children: [
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 80 },
          children: [
            new TextRun({
              text: 'KyConnect',
              bold: true,
              font: 'Calibri',
              size: 40,
              color: '2445A6',
            }),
          ],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 80 },
          children: [
            new TextRun({
              text: 'Version 1 Development Quotation',
              bold: true,
              font: 'Calibri',
              size: 28,
              color: '0F172A',
            }),
          ],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 280 },
          children: [
            new TextRun({
              text: '90 person-days  ·  ₹14,40,000',
              bold: true,
              font: 'Calibri',
              size: 24,
              color: '2445A6',
            }),
          ],
        }),

        meta('Prepared', '15 Oct 2026'),
        meta('Project', 'KyConnect (B2B staffing / hotlist / multi-role ATS workspace)'),
        meta('Release', 'Version 1 (V1) — production-ready first release'),
        meta('Timeline', '90 person-days (~8–10 weeks calendar with 2–3 engineers)'),
        meta('Day rate', '₹16,000 / person-day'),
        meta('V1 total cost', '₹14,40,000  (90 × ₹16,000)'),

        h1('1. V1 summary (decision view)'),
        table(
          ['Item', 'Figure'],
          [
            ['Release', 'Version 1'],
            ['Development effort', '90 person-days'],
            ['Calendar (2–3 engineers)', '~8–10 weeks'],
            ['Day rate', '₹16,000'],
            ['Total V1 cost', '₹14,40,000'],
            ['Screens in UI reference', '48 full + ~17 modals'],
            ['Roles in V1', '7 (scoped depth)'],
          ],
          [4680, 4680],
          { highlightLast: false },
        ),

        h1('2. What Version 1 includes'),
        p(
          'V1 ships a usable multi-role staffing platform based on the current KyConnect UI prototype — auth, core recruiter/bench flows, job seeker, notifications/settings, and essential admin/client paths. Depth is prioritized for go-live usage, not every advanced edge case.',
        ),

        h2('Effort breakdown (90 days)'),
        table(
          ['Phase', 'Scope (V1)', 'Days', 'Cost (₹)'],
          [
            [
              'A. Foundation',
              'Auth, RBAC (7 roles), tenancy basics, theme/config, staging + production, CI',
              '14',
              '2,24,000',
            ],
            [
              'B. Core staffing',
              'Hotlist, jobs, candidates, submissions, search, connections, notifications',
              '28',
              '4,48,000',
            ],
            [
              'C. Role workspaces',
              'Seeker; Employer Admin; Hiring Manager; End Client; Platform Admin (V1 depth)',
              '24',
              '3,84,000',
            ],
            [
              'D. Documents & settings',
              'Documents vault, settings + theme, forgot password, help hub',
              '8',
              '1,28,000',
            ],
            [
              'E. Analytics (V1)',
              'Role-scoped summary dashboards (no heavy BI suite)',
              '6',
              '96,000',
            ],
            [
              'F. Integrations (V1)',
              'Email notifications, file storage, basic calendar/interview hooks',
              '5',
              '80,000',
            ],
            [
              'G. QA / UAT',
              'Critical-path UAT, bug fix, go-live polish',
              '5',
              '80,000',
            ],
            ['V1 total', 'Full Version 1 release', '90', '₹14,40,000'],
          ],
          [2000, 4360, 1200, 1800],
          { highlightLast: true },
        ),

        h1('3. Screen inventory (UI reference)'),
        table(
          ['Category', 'Count', 'Notes'],
          [
            ['Full application screens', '48', 'Includes notifications, settings, analytics, help, documents, forgot password'],
            ['Modal / overlay flows', '~17', 'Candidate, job, pricing, chat, schedule, approvals, etc.'],
            ['Roles', '7', 'Recruiter, Bench Sales, Job Seeker, Employer Admin, Hiring Manager, End Client, Platform Admin'],
          ],
          [2800, 1200, 5360],
        ),
        new Paragraph({ spacing: { after: 120 }, children: [] }),
        bullet('Auth & public (6): Landing, Login/Signup, Forgot Password, Public Jobs, Public Talent, Sign-up wizard'),
        bullet('Recruiter / Bench (15): Home, search, network, companies, hotlist/jobs, applicants, saved, chats, requests, post job, onboard, edit, pipeline, board'),
        bullet('Job Seeker (7): Dashboard, profile, public profile, placement, jobs, assessment, chats'),
        bullet('Employer Admin (6): Dashboard, candidate approvals, jobs, clients, team, subscription'),
        bullet('Hiring Manager (3): Dashboard, shortlists, scorecards'),
        bullet('End Client (4): Dashboard, reqs, vendors, timesheets'),
        bullet('Platform Admin (3): Ops, trust, disputes'),
        bullet('Shared (5): Notifications, Settings, Analytics, Help, Documents'),

        h1('4. Out of V1 (post-V1 / V1.1+)'),
        table(
          ['Deferred item', 'Why'],
          [
            ['Deep production ATS connectors', 'Needs partner APIs + per-vendor mapping'],
            ['Advanced AI matching / model training', 'Beyond V1 hooks'],
            ['Native iOS / Android apps', 'Separate mobile track'],
            ['Full billing / tax / payment go-live legal', 'Product + finance dependency'],
            ['Heavy analytics BI / custom report builder', 'V1 = summary dashboards only'],
            ['Ongoing support retainer', 'Quote separately (typically 15–20% of build / year)'],
          ],
          [4200, 5160],
        ),

        h1('5. Payment schedule (suggested)'),
        table(
          ['Milestone', '%', 'Amount (₹)'],
          [
            ['Kickoff', '30%', '4,32,000'],
            ['Mid-UAT', '40%', '5,76,000'],
            ['Go-live', '30%', '4,32,000'],
            ['Total', '100%', '₹14,40,000'],
          ],
          [4680, 1800, 2880],
          { highlightLast: true },
        ),

        h1('6. Bottom line'),
        table(
          ['Item', 'Figure'],
          [
            ['Version', 'V1'],
            ['Duration', '90 person-days (~8–10 weeks calendar)'],
            ['Investment', '₹14,40,000'],
          ],
          [4680, 4680],
        ),
        new Paragraph({ spacing: { before: 200 }, children: [] }),
        p(
          'Final SOW can be fixed-price after a short discovery workshop (3–5 days) to lock V1 acceptance criteria.',
          { italics: true, color: '64748B' },
        ),
      ],
    },
  ],
});

const buffer = await Packer.toBuffer(doc);
fs.writeFileSync(outPath, buffer);
console.log(`Wrote ${outPath}`);

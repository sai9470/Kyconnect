/** Shared demo credentials & selectors — single source for all Playwright specs. */
export const BASE_URL = process.env.PLAYWRIGHT_BASE_URL || 'http://127.0.0.1:3000';
export const API_URL = process.env.PLAYWRIGHT_API_URL || 'http://127.0.0.1:8000/api/v1';
export const MOCKS_URL = process.env.PLAYWRIGHT_MOCKS_URL || 'http://127.0.0.1:8090';

export const PASSWORD = 'Password123!';

export const USERS = {
  recruiter: { email: 'recruiter@kyconnect.demo', role: 'Recruiter', name: 'Recruiter Demo' },
  bench: { email: 'bench@kyconnect.demo', role: 'Bench Sales', name: 'Bench Demo' },
  seeker: { email: 'seeker@kyconnect.demo', role: 'Job Seeker', name: 'Seeker Demo' },
  employer: { email: 'employer@kyconnect.demo', role: 'Employer Admin', name: 'Employer Demo' },
  hm: { email: 'hm@kyconnect.demo', role: 'Hiring Manager', name: 'HM Demo' },
  client: { email: 'client@kyconnect.demo', role: 'End Client', name: 'Client Demo' },
  admin: { email: 'admin@kyconnect.demo', role: 'Platform Admin', name: 'Platform Demo' },
} as const;

export type DemoUserKey = keyof typeof USERS;

/** Sidebar labels by role for navigation helpers */
export const SIDEBAR = {
  recruiter: [
    'Home',
    'Requests',
    'My Network',
    'Search for Talent',
    'Staffing Companies',
    'My Jobs',
    'My Applicants',
    'My Saved Items',
    'Notifications',
    'Analytics & Reports',
    'Documents Vault',
    'Settings',
    'Help & Support',
  ],
  bench: [
    'Home',
    'Requests',
    'My Network',
    'Search Requirements',
    'Staffing Companies',
    'My Hotlist',
    'My Submissions',
    'My Saved Items',
  ],
  seeker: [
    'Dashboard',
    'Profile Page',
    'Public Profile',
    'Post-Placement',
    'Jobs',
    'Skill Assessments',
    'Recruiter Inquiries',
  ],
  employer: [
    'Admin Dashboard',
    'Candidate Approvals',
    'Job Approvals',
    'Clients & Accounts',
    'Team & Seats',
    'Manage Subscription',
  ],
  hm: ['Manager Dashboard', 'Review Shortlists', 'Interviews & Scorecards'],
  client: ['Client Dashboard', 'Open Requisitions', 'Vendor Partners', 'Timesheets'],
  admin: ['Platform Operations', 'Trust & Verification', 'Disputes & Moderation'],
} as const;

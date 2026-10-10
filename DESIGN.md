# KyConnect - System Design & Architecture Specification

## 1. Executive Overview

**KyConnect** (formerly Stafflow) is a B2B talent networking and candidate hotlist matching platform designed for staffing agencies, prime vendors, recruiters, bench sales specialists, and independent job seekers.

The platform eliminates tier-2 broker noise, manual CSV mailing lists, and fragmented spreadsheets by providing real-time requirement matching, verified bench consultant hotlisting, direct B2B messaging, and interactive skill assessments.

---

## 2. Technology Stack & System Architecture

### Frontend Architecture
- **Framework:** React 18 with TypeScript & Vite
- **Styling:** Tailwind CSS with dark/light theme switching
- **Icons:** Lucide React (`lucide-react`)
- **Animations:** Motion (`motion/react`)
- **State Management:** Local React component state with lifted context for user roles, active tabs, filter states, and chat sessions
- **Asset Processing:** Canvas-based image cropping and aspect ratio adjustment for community media posts

### Deployment & Runtime
- **Port:** 3000 (Proxy routed via Nginx)
- **Environment:** Single Page Application (SPA) compiled via Vite
- **Build Output:** Static assets bundled in `/dist`

---

## 3. Role-Based Feature Matrix

| Page / Area | Feature Description | Recruiter | Bench Sales | Job Seeker | Public / Pre-Login |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **Top Navigation** | Brand Logo & Theme Toggle | Yes | Yes | Yes | Yes |
| **Top Navigation** | Global Search & Notifications | Yes | Yes | Yes | No |
| **Top Navigation** | Role Switcher & Profile Dropdown | Yes | Yes | Yes | No |
| **Top Navigation** | "Search Jobs" & "Search Talent" Links | No | No | No | **Yes** |
| **Landing / Marketing** | Value Proposition & Platform Features | No | No | No | **Yes** |
| **Auth / Onboarding** | Multi-Step SignUp Wizard with Role Verification | No | No | No | **Yes** |
| **Public Jobs Page** | Browse Live Requirements & Filter by Location/Title | No | No | No | **Yes** |
| **Public Talent Page** | Browse Bench Candidates & Filter by Visa Status/Skills | No | No | No | **Yes** |
| **Talent Directory** | Filter Candidates by Skills, Visa, Experience | **Yes** | **Yes** | No | Read-only |
| **Talent Directory** | Save Candidates & Connect with Bench Owners | **Yes** | **Yes** | No | Prompt Login |
| **Job Requirements Feed** | Filter Open Roles by Title, Location, Company | **Yes** | **Yes** | No | Read-only |
| **Job Requirements Feed** | Post New Client Requirement | **Yes** | No | No | No |
| **Job Requirements Feed** | Submit Bench Candidate to Requirement | No | **Yes** | No | Prompt Login |
| **Bench Marketing** | Onboard Bench Consultant to Roster | No | **Yes** | No | No |
| **Community Feed** | Choose & Crop Photo for Community Media Post | **Yes** | **Yes** | No | No |
| **Messaging / Chat** | Direct B2B Messaging with Agencies & Partners | **Yes** | **Yes** | No | No |
| **Job Seeker Dashboard** | Resume Manager & Profile Editor | No | No | **Yes** | No |
| **Job Seeker Dashboard** | Skill Verification Assessments & Badges | No | No | **Yes** | No |
| **Job Seeker Dashboard** | Instant Match Job Applications | No | No | **Yes** | No |

---

## 4. Page-by-Page Breakdown

### 4.1 Header & Navigation (`/src/components/Header.tsx`)
- **Brand Logo:** Displays `KyConnect - B2B TALENT CENTER`
- **Pre-Login Links:** Direct navigation to `Search Jobs` and `Search Talent` pages before authenticating
- **Global Controls:** Theme switcher (Light/Dark mode), Search bar, Notifications dropdown, Account role switcher

### 4.2 Public / Pre-Login Pages
1. **Marketing Page (`/src/components/MarketingPage.tsx`)**
   - Hero banner with CTA buttons (Sign In / Register)
   - Value proposition grid highlighting instant bench marketing, direct recruiter channels, and verified profiles
   - Testimonial highlights from staffing leaders
2. **Public Jobs Search (`/src/components/PublicJobs.tsx`)**
   - Live feed of client requirements with title and location search
   - Detailed job briefing drawer with direct registration CTA
3. **Public Talent Search (`/src/components/PublicTalent.tsx`)**
   - Directory of ready-to-start bench consultants filtered by Work Authorization (US Citizen, Green Card, H1B, OPT, H4 EAD)
   - Profile summary detailing core competencies and verification badges
4. **Authentication & Wizard (`/src/components/AuthPage.tsx`, `/src/components/SignUpWizard.tsx`)**
   - Identity verification modal enforcing valid corporate emails
   - Role selector (Recruiter, Bench Sales, Job Seeker) with tailored setup steps

### 4.3 Recruiter & Bench Sales Workspace (`/src/App.tsx`, `/src/components/RightColumn.tsx`, `/src/components/ChatPanel.tsx`)
- **Main Feed:** Dual tabs for Candidate Hotlists (Cards/Table view) and Job Requirements
- **Post Job Modal (`/src/components/CreateJobPosting.tsx`):** Quick form to publish active client requirements
- **Candidate Onboarding Modal:** Add new consultants with visa status, experience years, and skill tags
- **Community Media Publisher:** Image cropping modal to crop and publish photo updates to the network
- **Direct Messaging (`ChatPanel`):** Real-time chat list for direct vendor-to-vendor communication

### 4.4 Job Seeker Dashboard (`/src/components/JobSeekerDashboard.tsx`)
- **Profile Overview:** Contact details, work authorization, location preference, and experience history
- **Interactive Skill Assessment Engine:** Multiple-choice quiz modules to earn verified skill tags
- **Matched Job Openings:** High-percentile job match feed with direct instant application buttons

---

## 5. Data Models (`/src/types.ts`)

### Candidate
```typescript
interface Candidate {
  id: string;
  visaStatus: string;
  jobTitle: string;
  location: string;
  experienceYears: number;
  education: string;
  skills: string[];
  postedBy: string;
  postedByInitials: string;
  company: string;
  companyInitials: string;
  timestamp: string;
  isSaved?: boolean;
  notes?: string;
  isImagePost?: boolean;
  postImage?: string;
}
```

### Job Requirement
```typescript
interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  views: number;
  applications: number;
  status: 'Active' | 'Closed' | 'Draft';
  datePosted: string;
}
```

---

## 6. Design System & UI Principles

1. **Color Palette:**
   - **Primary Light Canvas:** Clean slate-50 background (`#F8FAFC`) with dark slate borders
   - **Dark Mode Canvas:** Midnight slate background (`#0A121A`) with deep navy panels
   - **Accent Colors:** Royal Blue (`#2563EB`) for Recruiters, Emerald Green (`#059669`) for Bench Sales & Verification Badges
2. **Typography:**
   - Primary Font: Plus Jakarta Sans / Inter for dense UI tables and controls
   - Display Font: System Sans Display for header titles
3. **Accessibility & Usability:**
   - Full keyboard navigation and touch-friendly target padding (min 44px on mobile)
   - Responsive drawer/off-canvas mobile sidebar navigation

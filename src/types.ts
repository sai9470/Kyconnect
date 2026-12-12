export type UserRole =
  | 'Recruiter'
  | 'Bench Sales'
  | 'Job Seeker'
  | 'Employer Admin'
  | 'Hiring Manager'
  | 'End Client'
  | 'Platform Admin';

export type VisaStatus = 'H1B' | 'US Citizen' | 'Green Card' | 'OPT' | 'H4 EAD' | 'L2';

export interface Candidate {
  id: string;
  visaStatus: VisaStatus | string;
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
  isHotlisted?: boolean;
}

export interface Connection {
  id: string;
  name: string;
  connectionsCount: number;
  company: string;
  role: string;
  isActiveHotlist: number;
  avatarColor: string;
  status: 'Connect' | 'Pending' | 'Connected';
}

export interface StaffingCompany {
  id: string;
  name: string;
  logoText: string;
  logoBg: string;
  teamCount: number;
  jobsCount: number;
  hotlistCount: number;
  isSaved?: boolean;
}

export interface TaggedAssessment {
  id: string;
  title: string;
  category: string;
  durationMinutes: number;
  questionsCount: number;
  passingScore: number;
  skills: string[];
  autoInviteOnApply: boolean;
}

export interface JobApplicant {
  id: string;
  name: string;
  avatar?: string;
  email: string;
  phone?: string;
  location: string;
  experienceYears: number;
  currentRole: string;
  matchScore: number;
  stage: 'Applied' | 'Screening' | 'Assessment' | 'Round 1' | 'Round 2' | 'Offer' | 'Placed' | 'Rejected';
  assessmentScore?: number;
  assessmentStatus?: 'Pending' | 'Passed' | 'Failed';
  screeningNotes?: string;
  appliedDate: string;
  resumeUrl?: string;
}

export interface JobCycleEvent {
  stage: string;
  title: string;
  timestamp: string;
  completed: boolean;
  notes?: string;
  actor?: string;
}

export type SubmittalStage = 
  | 'Submittal & Screening' 
  | 'Technical Evaluation / Round 1' 
  | 'Client Manager / Round 2' 
  | 'Offer Extended' 
  | 'Placed & Onboarding';

export interface InterviewScheduleItem {
  id: string;
  stageName: string;
  scheduledAt: string;
  durationMinutes: number;
  interviewerName: string;
  interviewerEmail: string;
  candidateEmail: string;
  meetingUrl: string;
  status: 'Scheduled' | 'Completed' | 'Rescheduled' | 'Cancelled';
  feedbackNotes?: string;
  rating?: number;
  emailSent?: boolean;
  chatDispatched?: boolean;
  agenda?: string;
}

export interface OnboardingPhaseItem {
  id: string;
  phaseNumber: number;
  title: string;
  responsibleRole: string;
  description: string;
  completed: boolean;
  completedAt?: string;
  completedBy?: string;
}

export interface SubmittalCycle {
  id: string;
  jobId: string;
  jobTitle: string;
  clientCompany: string;
  location: string;
  candidateId: string;
  candidateName: string;
  candidateRole: string;
  candidateExperienceYears: number;
  candidateSkills: string[];
  candidateEmail: string;
  candidatePhone?: string;
  candidateVisa?: string;
  recruiterName: string;
  recruiterEmail: string;
  hiringManagerName: string;
  hiringManagerEmail: string;
  currentStageIndex: number;
  stage: SubmittalStage;
  status: 'In Progress' | 'Scheduled' | 'Action Needed' | 'Offer Extended' | 'Placed' | 'Rejected';
  submittalDate: string;
  billRate: string;
  payRate: string;
  margin: string;
  assessmentScore?: number;
  assessmentStatus?: 'Passed' | 'Pending' | 'Failed';
  screeningNotes?: string;
  interviews: InterviewScheduleItem[];
  onboardingPhases?: OnboardingPhaseItem[];
  placementDetails?: {
    placedDate: string;
    startDate: string;
    tenure: string;
    clientManager: string;
    margin: string;
    workModel?: 'Remote' | 'Hybrid' | 'On-site';
  };
}

export interface CandidateInterviewCycle {
  id: string;
  candidateId: string;
  clientName: string;
  roleTitle: string;
  stage: 'Screening' | 'Round 1 Technical' | 'Round 2 Manager' | 'Offer' | 'Placed';
  status: 'Scheduled' | 'In Progress' | 'Cleared' | 'Offer Extended' | 'Placed' | 'Rejected';
  submittalDate: string;
  billRate: string;
  payRate: string;
  interviewDate?: string;
  interviewer?: string;
  feedback?: string;
  meetingLink?: string;
  placementDetails?: {
    placedDate: string;
    startDate: string;
    tenure: string;
    clientManager: string;
    margin: string;
  };
}

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  views: number;
  applications: number;
  status: 'Active' | 'Draft' | 'Closed' | 'On Hold' | 'Filled';
  datePosted: string;
  matchScore?: number;
  jobDescription?: string;
  skills?: string[];
  experienceYears?: number;
  workType?: 'Remote' | 'Hybrid' | 'On-site';
  employmentType?: string;
  rate?: string;
  recruiterDetails?: {
    name: string;
    company: string;
    verified: boolean;
  };
  isFilled?: boolean;
  filledCandidate?: {
    name: string;
    id: string;
    rate: string;
    date: string;
    role: string;
    timeToFillDays: number;
    notes?: string;
  };
  taggedAssessment?: TaggedAssessment;
  applicantsList?: JobApplicant[];
  jobCycleEvents?: JobCycleEvent[];
  country?: string;
  state?: string;
  city?: string;
  zipcode?: string;
  minExp?: number;
  maxExp?: number;
  openings?: string | number;
  visaStatus?: string;
  payType?: 'Hourly' | 'Annual' | 'Monthly';
  minRate?: number;
  maxRate?: number;
}

export interface PartnerRequest {
  id: string;
  sender: string;
  company: string;
  type: 'Submittal Proposal' | 'Interview Query' | 'Bench Partnership' | string;
  candidateId: string;
  candidateTitle: string;
  details: string;
  timestamp: string;
  status: 'Pending' | 'Accepted' | 'Declined';
}

export type AuthView =
  | 'landing'
  | 'login'
  | 'signup'
  | 'forgot-password'
  | 'search-jobs'
  | 'search-talent';

export type ActiveTab =
  | 'home'
  | 'search'
  | 'search-jobs'
  | 'grow'
  | 'companies'
  | 'jobs'
  | 'applications'
  | 'saved'
  | 'chats'
  | 'requests'
  | 'post-job'
  | 'onboard-candidate'
  | 'edit-candidate'
  | 'recruiter-profile'
  | 'bench-profile'
  | 'seeker-profile'
  | 'seeker-public-profile'
  | 'seeker-placement'
  | 'seeker-jobs'
  | 'seeker-dashboard'
  | 'seeker-assessment'
  | 'seeker-chats'
  | 'employer-admin'
  | 'employer-candidates'
  | 'employer-jobs'
  | 'employer-clients'
  | 'employer-team'
  | 'employer-subscription'
  | 'hiring-manager'
  | 'manager-shortlists'
  | 'manager-scorecards'
  | 'end-client'
  | 'client-reqs'
  | 'client-vendors'
  | 'client-timesheets'
  | 'platform-admin'
  | 'admin-trust'
  | 'admin-disputes'
  | 'notifications'
  | 'settings'
  | 'analytics'
  | 'help'
  | 'documents';

export type AssessmentStatus = 'pending' | 'passed' | 'failed';

export type SeekerSignupType = 'own' | 'bench-sales';

export interface RecruiterChatMessage {
  id: string;
  sender: 'recruiter' | 'seeker';
  text: string;
  timestamp: string;
  isInitialInquiry?: boolean;
}

export interface RecruiterChatThread {
  id: string;
  recruiterName: string;
  recruiterTitle: string;
  recruiterCompany: string;
  recruiterAvatar?: string;
  recruiterVerified: boolean;
  jobReference?: {
    id: string;
    title: string;
    rate?: string;
    location: string;
  };
  candidateId?: string;
  candidateName?: string;
  initializedAt: string;
  lastMessageAt: string;
  status: 'active' | 'archived';
  unread: boolean;
  messages: RecruiterChatMessage[];
}

export type AssessmentTier = 'onboarding_profile' | 'job_requisition';

export interface AssessmentTest {
  id: string;
  title: string;
  category: string;
  passingScore: number;
  durationMinutes: number;
  portalName: string;
  status: AssessmentStatus;
  score?: number;
  completedAt?: string;
  attempts: number;
  skillsCovered: string[];
  description: string;
  tier?: AssessmentTier; // 'onboarding_profile' (Admin initiated) | 'job_requisition' (Recruiter + HR Manager co-selected)
  initiatedBy?: {
    role: 'Employer Admin' | 'Recruiter';
    name: string;
    coSignHRManager?: string; // HR Manager from Client or Staffing Agency
  };
  jobContext?: {
    jobId: string;
    jobTitle: string;
    company: string;
  };
}

export interface ApprovedBenchCandidate {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  jobTitle: string;
  experienceYears: number;
  visaStatus: string;
  state: string;
  city: string;
  primarySkills: string;
  secondarySkills: string;
  education: string;
  approvedDate: string;
  assessmentScore: number;
  accountManager: string;
  profileStrengths: string[];
}

export interface EmployerCandidateApproval {
  id: string;
  name: string;
  email: string;
  phone: string;
  jobTitle: string;
  experienceYears: number;
  visaStatus: string;
  location: string;
  education?: string;
  skills: string[];
  source: 'Bench Sales' | 'Employer Admin';
  submittedBy: string; // e.g. "Rajesh V (Bench Sales)" or "Surendra K (Admin)"
  submittedDate: string;
  status: 'Pending Approval' | 'In Review' | 'Approved' | 'Revision Requested';
  assignedBenchSalesRecruiter?: string; // e.g. "Rajesh V", "Elena Rostova"
  adminAssessmentNotes?: string;
  interviewCallNotes?: string;
  gapsIdentified?: string;
  gapsFilledNotes?: string;
  billRate?: string;
  payRate?: string;
  resumeSnippet?: string;
  lastUpdated?: string;
  communicationRating?: number; // 1-5
  technicalRating?: number; // 1-5
  onboardingAssessmentScore?: number;
  onboardingAssessmentStatus?: 'Not Initiated' | 'Assessment Pending' | 'Passed' | 'Failed';
  onboardingAssessmentMode?: 'automatic' | 'manual';
}

export interface ClientAccount {
  id: string;
  companyName: string;
  logoText: string;
  logoBg: string;
  type: 'Direct End Client' | 'MSP Partner' | 'Tier-1 Vendor' | 'Implementation Partner';
  accountAdmin: string; // assigned Account Admin / Manager
  status: 'Active MSA' | 'Preferred Tier-1' | 'Pending Renewal' | 'Under Review';
  activeRequisitionsCount: number;
  activeBenchPlacementsCount: number;
  paymentTerms: string; // "Net 30", "Net 45"
  primaryContact: {
    name: string;
    email: string;
    phone: string;
    role: string;
  };
  contractExpiry: string;
  notes?: string;
}

export interface RecruiterPerformance {
  id: string;
  name: string;
  avatarColor: string;
  initials: string;
  role: 'Recruiter';
  assignedJobs: number;
  submittalsMade: number;
  interviewsScheduled: number;
  jobsFilled: number;
  fillRatePercentage: number;
  avgTimeToFillDays: number;
}

export interface BenchSalesPerformance {
  id: string;
  name: string;
  avatarColor: string;
  initials: string;
  role: 'Bench Sales Recruiter';
  candidatesAdded: number;
  sentForApproval: number;
  approvedOnBench: number;
  clientSubmittals: number;
  interviewsWon: number;
  placementsClosed: number;
}




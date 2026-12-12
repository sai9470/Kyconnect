import { useState, FormEvent, useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import RightColumn from './components/RightColumn';
import HotlistBoard from './components/HotlistBoard';
import CandidateModal from './components/CandidateModal';
import PostJobModal from './components/PostJobModal';
import JobDetailsModal from './components/JobDetailsModal';
import CreateJobPosting from './components/CreateJobPosting';
import JobSeekerDashboard from './components/JobSeekerDashboard';
import ChatPanel from './components/ChatPanel';
import RecruiterProfileModal from './components/RecruiterProfileModal';
import OnboardCandidate from './components/OnboardCandidate';
import EditCandidate from './components/EditCandidate';
import MyHotlist from './components/MyHotlist';
import RecruiterApplicants from './components/RecruiterApplicants';
import SignUpWizard from './components/SignUpWizard';
import MarketingPage from './components/MarketingPage';
import AuthPage from './components/AuthPage';
import PublicJobs from './components/PublicJobs';
import PublicTalent from './components/PublicTalent';
import CandidateCard from './components/common/CandidateCard';
import CandidateFilterBar from './components/common/CandidateFilterBar';
import ImageCropperModal from './components/common/ImageCropperModal';
import CompanyDetailsModal from './components/common/CompanyDetailsModal';
import EmployerAdminDashboard from './components/EmployerAdminDashboard';
import EmployerCandidateApprovals from './components/EmployerCandidateApprovals';
import EmployerClients from './components/EmployerClients';
import EmployerSubscription from './components/EmployerSubscription';
import HiringManagerDashboard from './components/HiringManagerDashboard';
import EndClientDashboard from './components/EndClientDashboard';
import PlatformAdminDashboard from './components/PlatformAdminDashboard';
import EmployerJobs from './components/EmployerJobs';
import EmployerTeam from './components/EmployerTeam';
import ManagerShortlists from './components/ManagerShortlists';
import ManagerScorecards from './components/ManagerScorecards';
import ClientReqs from './components/ClientReqs';
import ClientVendors from './components/ClientVendors';
import ClientTimesheets from './components/ClientTimesheets';
import AdminTrust from './components/AdminTrust';
import AdminDisputes from './components/AdminDisputes';
import AccountSettingsModal, { RecruiterProfileData } from './components/AccountSettingsModal';

import SearchJobs from './components/SearchJobs';
import SubmissionsPipeline from './components/SubmissionsPipeline';
import JobApplicantsModal from './components/JobApplicantsModal';
import SeekerRecruiterChatModal from './components/SeekerRecruiterChatModal';
import InitiateRecruiterChatModal from './components/InitiateRecruiterChatModal';
import FloatingChatWidget from './components/FloatingChatWidget';
import NotificationsCenter from './components/NotificationsCenter';
import SettingsPage from './components/SettingsPage';
import AnalyticsReports from './components/AnalyticsReports';
import HelpSupport from './components/HelpSupport';
import DocumentsVault from './components/DocumentsVault';
import ForgotPasswordPage from './components/ForgotPasswordPage';
import { useTheme } from './theme';
import { getStoredUser, getToken, logout as apiLogout, resources } from './api';
import { useToast } from './ui';
import { 
  INITIAL_CANDIDATES, 

  INITIAL_CONNECTIONS, 
  INITIAL_STAFFING_COMPANIES, 
  INITIAL_JOBS,
  INITIAL_EMPLOYER_CANDIDATE_APPROVALS,
  INITIAL_CLIENT_ACCOUNTS
} from './data';
import { Candidate, Connection, StaffingCompany, Job, ActiveTab, UserRole, AuthView, AssessmentTest, SeekerSignupType, RecruiterChatThread, RecruiterChatMessage, ApprovedBenchCandidate, EmployerCandidateApproval, ClientAccount } from './types';
import { 
  MessageSquare, 
  Heart, 
  Bookmark, 
  Share2, 
  Sparkles, 
  Send, 
  User, 
  Image, 
  FileText, 
  MapPin, 
  Search, 
  Check, 
  FolderLock, 
  ExternalLink,
  ChevronRight,
  Filter,
  X,
  Menu,
  UserCheck,
  Briefcase,
  Users,
  Star,
  Crop,
  CheckCircle2,
  Eye
} from 'lucide-react';

export default function App() {
  // Global theme (ThemeProvider in main.tsx) — do not duplicate localStorage here
  const { theme, setTheme } = useTheme();
  const toast = useToast();

  // Master lists state
  const [candidates, setCandidates] = useState<Candidate[]>(INITIAL_CANDIDATES);
  const [connections, setConnections] = useState<Connection[]>(INITIAL_CONNECTIONS);
  const [companies, setCompanies] = useState<StaffingCompany[]>(INITIAL_STAFFING_COMPANIES);
  const [jobs, setJobs] = useState<Job[]>(INITIAL_JOBS);
  const [employerCandidateApprovals, setEmployerCandidateApprovals] = useState<EmployerCandidateApproval[]>(INITIAL_EMPLOYER_CANDIDATE_APPROVALS);
  const [clientAccounts, setClientAccounts] = useState<ClientAccount[]>(INITIAL_CLIENT_ACCOUNTS);

  // Layout navigation states
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [editingCandidate, setEditingCandidate] = useState<Candidate | null>(null);

  // Lifted role state
  const [currentRole, setCurrentRole] = useState<UserRole>('Recruiter');
  const [authView, setAuthView] = useState<AuthView>('landing');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Job Seeker Assessment state
  const [seekerAssessmentsCompleted, setSeekerAssessmentsCompleted] = useState<boolean>(false);
  const [seekerProfileData, setSeekerProfileData] = useState<any>(null);
  const [assessmentTests, setAssessmentTests] = useState<AssessmentTest[]>([
    {
      id: 'test-onboard-profile',
      tier: 'onboarding_profile',
      title: 'Profile & Resume Onboarding Eligibility Assessment',
      category: 'Portal Onboarding Eligibility',
      passingScore: 75,
      durationMinutes: 30,
      portalName: 'Employer Admin Gateway Lab',
      status: 'passed',
      score: 88,
      attempts: 1,
      completedAt: 'Yesterday',
      initiatedBy: {
        role: 'Employer Admin',
        name: 'Surendra K (Employer Admin)'
      },
      skillsCovered: ['Resume Gap Verification', 'Communication Baseline', 'Core Domain Skills', 'Work Authorization'],
      description: 'First assessment that makes the job seeker eligible to onboard into the portal. Initiated by Employer Admin based on user resume and screening profile.'
    },
    {
      id: 'test-req-devops',
      tier: 'job_requisition',
      title: 'Senior Cloud DevOps Requisition Assessment',
      category: 'Job-Specific Qualification',
      passingScore: 80,
      durationMinutes: 45,
      portalName: 'Client Requisition Sandbox',
      status: 'pending',
      attempts: 0,
      initiatedBy: {
        role: 'Recruiter',
        name: 'Michael Chen (Staffing Recruiter)',
        coSignHRManager: 'Jessica Davis (HR Manager @ CloudScale Tech)'
      },
      jobContext: {
        jobId: 'JOB-2024-001',
        jobTitle: 'Senior Cloud DevOps Engineer',
        company: 'CloudScale Technologies'
      },
      skillsCovered: ['Terraform IaC', 'Kubernetes Helm', 'AWS Multi-Account CI/CD', 'Production Incident Triage'],
      description: 'Second assessment when the candidate is qualified for a job. Based on job description and requirement, selected by Recruiter with HR Manager.'
    },
    {
      id: 'test-req-fullstack',
      tier: 'job_requisition',
      title: 'Full Stack React & Node Architecture Assessment',
      category: 'Job-Specific Qualification',
      passingScore: 80,
      durationMinutes: 40,
      portalName: 'Agency Client Skill Matrix',
      status: 'passed',
      score: 92,
      attempts: 1,
      completedAt: 'Today',
      initiatedBy: {
        role: 'Recruiter',
        name: 'Sarah Jenkins (Apex Staffing)',
        coSignHRManager: 'Marcus Vance (HR Manager @ FinTech Matrix)'
      },
      jobContext: {
        jobId: 'JOB-2024-002',
        jobTitle: 'Full Stack Software Engineer',
        company: 'FinTech Matrix'
      },
      skillsCovered: ['React State & Concurrent Mode', 'Node Microservices', 'PostgreSQL Query Optimization', 'Secure JWT Auth'],
      description: 'Second assessment based on specific job requirements, co-selected by Recruiter with Client HR Manager.'
    }
  ]);

  // Seeker signup type: 'own' (Full access: Dashboard, Profile, Jobs, Assessments) vs 'bench-sales' (Restricted: Dashboard with Applied Jobs only, Profile, Assessments)
  const [seekerSignupType, setSeekerSignupType] = useState<SeekerSignupType>('own');

  // Recruiter Chat Modal States (Recruiter Must initialize this conversation)
  const [seekerChatModalOpen, setSeekerChatModalOpen] = useState(false);
  const [selectedChatThreadId, setSelectedChatThreadId] = useState<string | null>(null);
  const [initiateChatModalOpen, setInitiateChatModalOpen] = useState(false);
  const [targetCandidateForRecruiterChat, setTargetCandidateForRecruiterChat] = useState<Candidate | null>(null);

  const [recruiterThreads, setRecruiterThreads] = useState<RecruiterChatThread[]>([
    {
      id: 'thread-rec-1',
      recruiterName: 'Sarah Jenkins',
      recruiterTitle: 'Lead Technical Recruiter',
      recruiterCompany: 'TechStaff Apex Partners',
      recruiterAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150',
      recruiterVerified: true,
      jobReference: {
        id: 'job-ts-01',
        title: 'Senior Frontend / TypeScript Architect',
        rate: '$145,000 / yr ($75/hr C2C)',
        location: 'San Francisco, CA (Hybrid / Remote)'
      },
      initializedAt: 'Today, 10:14 AM',
      lastMessageAt: 'Today, 10:14 AM',
      status: 'active',
      unread: true,
      messages: [
        {
          id: 'msg-01',
          sender: 'recruiter',
          text: 'Hi Surendra, I reviewed your verified domain assessment results (80% score) and React architecture portfolio on KyConnect. We have an active requirement with our client Techsol Enterprises that closely aligns with your background. Are you open for a quick 15-minute alignment call this week?',
          timestamp: 'Today, 10:14 AM',
          isInitialInquiry: true
        }
      ]
    },
    {
      id: 'thread-rec-2',
      recruiterName: 'Marcus Vance',
      recruiterTitle: 'Senior Talent Acquisition Partner',
      recruiterCompany: 'TekSolutions Inc.',
      recruiterAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
      recruiterVerified: true,
      jobReference: {
        id: 'job-tek-02',
        title: 'Lead UI Software Engineer',
        rate: '$160,000 / yr',
        location: 'Austin, TX (Remote)'
      },
      initializedAt: 'Yesterday, 03:45 PM',
      lastMessageAt: 'Yesterday, 03:45 PM',
      status: 'active',
      unread: false,
      messages: [
        {
          id: 'msg-02',
          sender: 'recruiter',
          text: 'Hello Surendra, your verified assessment benchmark in systems logic and architecture caught our attention. Our client Vanguard IT has an immediate opening for a Staff UI Engineer. Could you confirm your current work authorization and availability date?',
          timestamp: 'Yesterday, 03:45 PM',
          isInitialInquiry: true
        }
      ]
    },
    {
      id: 'thread-rec-3',
      recruiterName: 'Priya Sharma',
      recruiterTitle: 'Bench Delivery Director',
      recruiterCompany: 'Acetech Group Corp',
      recruiterAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=150',
      recruiterVerified: true,
      jobReference: {
        id: 'job-ace-03',
        title: 'React & Next.js Specialization Expert',
        rate: '$85/hr Corp-to-Corp',
        location: 'Dallas, TX (Hybrid)'
      },
      initializedAt: '2 days ago',
      lastMessageAt: '2 days ago',
      status: 'active',
      unread: false,
      messages: [
        {
          id: 'msg-03',
          sender: 'recruiter',
          text: 'Hi Surendra, we submitted your profile to the client hiring manager for the React Expert role. The client gave very positive initial feedback on your proctored assessment score and would like to conduct an interview round this week.',
          timestamp: '2 days ago',
          isInitialInquiry: true
        }
      ]
    }
  ]);

  const handleSeekerSendMessage = (threadId: string, text: string) => {
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newMsg: RecruiterChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'seeker',
      text,
      timestamp: `Today, ${timeStr}`
    };

    setRecruiterThreads(prev => prev.map(t => {
      if (t.id === threadId) {
        return {
          ...t,
          lastMessageAt: `Today, ${timeStr}`,
          messages: [...t.messages, newMsg]
        };
      }
      return t;
    }));

    // Auto-respond from recruiter to simulate realistic conversation loop
    setTimeout(() => {
      const respTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const automatedReply: RecruiterChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'recruiter',
        text: `Thanks for the prompt response, Surendra! I have noted this down and updated the client submission record. Let me coordinate the interview slot and send calendar details.`,
        timestamp: `Today, ${respTime}`
      };

      setRecruiterThreads(prev => prev.map(t => {
        if (t.id === threadId) {
          return {
            ...t,
            lastMessageAt: `Today, ${respTime}`,
            messages: [...t.messages, automatedReply]
          };
        }
        return t;
      }));
    }, 1500);
  };

  const handleConfirmInitiateRecruiterChat = (newThread: RecruiterChatThread) => {
    setRecruiterThreads(prev => [newThread, ...prev]);
    setInitiateChatModalOpen(false);
  };

  // Auto-redirect Bench Sales from post-job to onboard-candidate
  useEffect(() => {
    if (currentRole === 'Bench Sales' && activeTab === 'post-job') {
      setActiveTab('onboard-candidate');
    }
  }, [currentRole, activeTab]);

  // Guard function to intercept user actions if they are logged out
  const handleAction = (action: () => void) => {
    if (!isLoggedIn) {
      setAuthView('login');
    } else {
      action();
    }
  };

  const handleRoleChange = (role: UserRole) => {
    setCurrentRole(role);
    if (role === 'Job Seeker') {
      if (!seekerAssessmentsCompleted) {
        setActiveTab('seeker-assessment');
      } else {
        setActiveTab('seeker-profile');
      }
    } else if (role === 'Employer Admin') {
      setActiveTab('employer-admin');
    } else if (role === 'Hiring Manager') {
      setActiveTab('hiring-manager');
    } else if (role === 'Platform Admin') {
      setActiveTab('platform-admin');
    } else if (role === 'End Client') {
      setActiveTab('end-client');
    } else {
      setActiveTab('home');
    }
  };

  // Restore API session + hydrate lists when possible
  useEffect(() => {
    const token = getToken();
    const user = getStoredUser<{ role?: UserRole; seeker_signup_type?: string }>();
    if (!token || !user?.role) return;
    setIsLoggedIn(true);
    if (user.seeker_signup_type === 'own' || user.seeker_signup_type === 'bench-sales') {
      setSeekerSignupType(user.seeker_signup_type);
    }
    handleRoleChange(user.role);
    void (async () => {
      try {
        const [apiCandidates, apiJobs, apiCompanies] = await Promise.all([
          resources.candidates(),
          resources.jobs(),
          resources.companies(),
        ]);
        if (apiCandidates?.length) {
          setCandidates(
            apiCandidates.map((c: any) => ({
              id: c.id,
              visaStatus: c.visa_status || 'H1B',
              jobTitle: c.job_title,
              location: c.location || '',
              experienceYears: c.experience_years || 0,
              education: c.education || '',
              skills: c.skills || [],
              postedBy: c.full_name,
              postedByInitials: (c.full_name || 'U').slice(0, 2).toUpperCase(),
              company: 'KyConnect',
              companyInitials: 'KC',
              timestamp: 'just now',
              isHotlisted: !!c.is_hotlisted,
              notes: c.notes,
            })),
          );
        }
        if (apiJobs?.length) {
          setJobs(
            apiJobs.map((j: any) => ({
              id: j.id,
              title: j.title,
              company: 'Workspace',
              location: j.location || '',
              views: 0,
              applications: 0,
              status: j.status || 'Active',
              datePosted: 'recent',
            })),
          );
        }
        if (apiCompanies?.length) {
          setCompanies(
            apiCompanies.map((o: any) => ({
              id: o.id,
              name: o.name,
              location: o.location || '',
              logoText: o.logo_text || o.name?.slice(0, 2)?.toUpperCase() || 'CO',
              logoBg: '#2445A6',
              specialties: [],
              openJobs: 0,
              hotlistCount: 0,
              verificationStatus: o.verification_status || 'pending',
            })) as any,
          );
        }
      } catch {
        toast.push('API unreachable — showing local demo data', 'info');
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSignUpComplete = (role: UserRole, data: any) => {
    setIsLoggedIn(true);
    
    // Add dynamically created candidate to match user inputs
    const isSeeker = role === 'Job Seeker';
    const isBench = role === 'Bench Sales';
    
    if (isSeeker) {
      setSeekerAssessmentsCompleted(false);
      setSeekerProfileData(data);
      if (data?.seekerSignupType) {
        setSeekerSignupType(data.seekerSignupType);
      }
      if (data?.targetJobTitle) {
        setAssessmentTests(prev => prev.map((t, idx) => {
          if (idx === 0) {
            return {
              ...t,
              title: `${data.targetJobTitle} Core Skills`,
              description: `Practical questions covering key concepts, tools, and best practices for ${data.targetJobTitle}.`,
              skillsCovered: data.seekerSkills?.length > 0 ? data.seekerSkills.slice(0, 5) : t.skillsCovered
            };
          }
          return t;
        }));
      }
      setCurrentRole(role);
      setActiveTab('seeker-assessment');
    } else {
      handleRoleChange(role);
    }
    
    if (isSeeker || isBench) {
      const skillsToUse = (isSeeker ? data.seekerSkills : data.benchTechs) || ["React", "TypeScript", "Node.js"];
      const newCand: Candidate = {
        id: `CAND${Math.floor(1000 + Math.random() * 9000)}`,
        visaStatus: (isSeeker ? data.selectedVisaStatus : "H1B") || "US Citizen",
        jobTitle: (isSeeker ? data.targetJobTitle : "Senior Java & Spring Cloud Lead") || "Instructional Designer",
        location: isSeeker && data.seekerState ? `${data.seekerCity}, ${data.seekerState}${data.seekerCountry ? ` (${data.seekerCountry})` : ''}` : (data.seekerCountry ? `${data.seekerCity || 'Austin'}, ${data.seekerCountry}` : "Austin, TX"),
        experienceYears: parseInt(isSeeker ? data.targetExperience : "10") || 10,
        education: "Masters",
        skills: skillsToUse,
        postedBy: data.fullName || "Surendra Kumar",
        postedByInitials: "SK",
        company: (isSeeker ? "Independent" : data.companyName) || "Kyconnect Corp",
        companyInitials: "KC",
        timestamp: "Just now",
        isSaved: false,
        notes: "Onboarded via interactive signup wizard flow."
      };
      setCandidates(prev => [newCand, ...prev]);
    }
  };

  // Layout navigation states
  const [searchTerm, setSearchTerm] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [seekerVerificationStatus, setSeekerVerificationStatus] = useState<'Submitted' | 'Under Review' | 'Complete' | 'Incomplete'>('Under Review');

  // Local Requests system state from partners
  const [incomingRequests, setIncomingRequests] = useState([
    {
      id: 'REQ-01',
      sender: 'D. Yadav',
      company: 'Acetech Group Corp',
      type: 'Submittal Proposal',
      candidateId: 'HPSLS13VI',
      candidateName: 'Sanjay Sharma',
      candidateTitle: 'Spring Boot dev',
      targetJob: 'Senior Java Developer',
      details: 'Requesting review of Sanjay for your Senior Java developer requirement.',
      timestamp: 'Today, 10:25 AM',
      status: 'Pending'
    },
    {
      id: 'REQ-02',
      sender: 'Marcus C.',
      company: 'Techsol Enterprises',
      type: 'Interview Query',
      candidateId: 'SLS886X9',
      candidateName: 'Priya Patel',
      candidateTitle: 'React SPA dev',
      targetJob: 'Frontend React Engineer',
      details: 'Client requests 30m technical pre-screen interview slots for this Thursday.',
      timestamp: 'Today, 09:12 AM',
      status: 'Pending'
    },
    {
      id: 'REQ-03',
      sender: 'Kiran P.',
      company: 'Vanguard IT Partners',
      type: 'Bench Partnership',
      candidateId: '-',
      candidateName: '-',
      candidateTitle: 'Partner Deck',
      targetJob: 'N/A',
      details: 'Proposed establishing mutual hotlist exchange terms with 10% lower markups.',
      timestamp: 'Yesterday, 04:30 PM',
      status: 'Accepted'
    }
  ]);

  const handleUpdateRequestStatus = (id: string, newStatus: 'Accepted' | 'Declined') => {
    setIncomingRequests(prev =>
      prev.map(r => r.id === id ? { ...r, status: newStatus } : r)
    );
  };
  
  // Interactive view toggle for dashboard feed (Feed Cards vs Table board)
  const [feedView, setFeedView] = useState<'cards' | 'board'>('cards');

  // Modal / Detail views state
  const [selectedCandidateId, setSelectedCandidateIdRaw] = useState<string | null>(null);
  const setSelectedCandidateId = (id: string | null) => {
    if (id && !isLoggedIn) {
      setAuthView('login');
      return;
    }
    setSelectedCandidateIdRaw(id);
  };
  const [postJobModalOpen, setPostJobModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState<Job | null>(null);
  const [viewingJobApplicants, setViewingJobApplicants] = useState<Job | null>(null);
  const [targetCandidateForModal, setTargetCandidateForModal] = useState<string | undefined>(undefined);
  const [activeApplicantJobId, setActiveApplicantJobId] = useState<string | undefined>(undefined);
  const [accountSettingsOpen, setAccountSettingsOpen] = useState(false);
  const [recruiterProfile, setRecruiterProfile] = useState<RecruiterProfileData>({
    name: 'Surendra Kumar',
    role: currentRole === 'Bench Sales' ? 'Senior Bench Sales Executive' : 'Technical Recruiter & Account Lead',
    company: 'Kyconnect Technical Staffing',
    location: 'Reston, VA',
    phone: '+1 (703) 555-0192',
    email: 'surendra@kyconnect.com',
    bio: 'Specializing in high-velocity tech placements across Fortune 500 financial, healthcare, and enterprise clients. Managing elite pre-vetted candidate bench and active W2/C2C requisitions with zero-friction turnaround.',
    specialties: ['Java / Cloud Architecture', 'React & Full-Stack', 'Data & Analytics', 'DevOps / SRE'],
    linkedinUrl: 'https://linkedin.com/in/surendra-kyconnect',
    experienceYears: 8,
    hotlistVisibility: 'Public',
    instantNotifications: true,
    autoShareHotlist: true
  });

  // Direct Chat Target trigger
  const [directChatTarget, setDirectChatTargetRaw] = useState<{ name: string; role: string; avatarColor?: string } | null>(null);
  const setDirectChatTarget = (target: { name: string; role: string; avatarColor?: string } | null) => {
    if (target && !isLoggedIn) {
      setAuthView('login');
      return;
    }
    setDirectChatTargetRaw(target);
  };

  // Crop image and text post states
  const [cropModalOpen, setCropModalOpen] = useState(false);
  const [cropSourceImage, setCropSourceImage] = useState<string | null>(null);
  const [cropPostText, setCropPostText] = useState('');
  const [cropZoom, setCropZoom] = useState(1);
  const [cropOffsetPercentX, setCropOffsetPercentX] = useState(50);
  const [cropOffsetPercentY, setCropOffsetPercentY] = useState(50);
  const [cropPreviewUrl, setCropPreviewUrl] = useState<string | null>(null);

  // Live Canvas cropper on off-screen renderer
  useEffect(() => {
    if (!cropSourceImage) {
      setCropPreviewUrl(null);
      return;
    }
    const img = new Image();
    img.src = cropSourceImage;
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 500;
      canvas.height = 400;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#0F172A';
        ctx.fillRect(0, 0, 500, 400);

        const imageWidth = img.naturalWidth;
        const imageHeight = img.naturalHeight;

        const srcAspect = imageWidth / imageHeight;
        const dstAspect = 500 / 400;

        let baseWidth = imageWidth;
        let baseHeight = imageHeight;

        if (srcAspect > dstAspect) {
          baseWidth = imageHeight * dstAspect;
        } else {
          baseHeight = imageWidth / dstAspect;
        }

        const sWidth = baseWidth / cropZoom;
        const sHeight = baseHeight / cropZoom;

        const maxOffsetX = imageWidth - sWidth;
        const maxOffsetY = imageHeight - sHeight;

        const sX = Math.max(0, Math.min(maxOffsetX, (cropOffsetPercentX / 100) * maxOffsetX));
        const sY = Math.max(0, Math.min(maxOffsetY, (cropOffsetPercentY / 100) * maxOffsetY));

        ctx.drawImage(img, sX, sY, sWidth, sHeight, 0, 0, 500, 400);
        setCropPreviewUrl(canvas.toDataURL('image/jpeg', 0.85));
      }
    };
  }, [cropSourceImage, cropZoom, cropOffsetPercentX, cropOffsetPercentY]);

  // Quick share box text state
  const [shareInput, setShareInput] = useState('');
  const [shareSelectedVisa, setShareSelectedVisa] = useState<'H1B' | 'US Citizen' | 'Green Card' | 'OPT'>('H1B');
  const [shareCandidateTitle, setShareCandidateTitle] = useState('');
  const [shareExperience, setShareExperience] = useState('8');

  // Filter query states for Search page
  const [searchFilterVisa, setSearchFilterVisa] = useState<string>('All');
  const [searchFilterState, setSearchFilterState] = useState<string>('All');
  const [searchFilterExperience, setSearchFilterExperience] = useState<string>('');

  // Local chat system simulator
  const [chatMessages, setChatMessages] = useState<Array<{ sender: string; text: string; time: string }>>([
    { sender: 'D. Yadav', text: 'Hi Surendra, do you have any clients looking for an AWS Spring Boot Engineer? Candidate HPSLS13VI is ready to interview.', time: '10:30 AM' },
    { sender: 'You', text: 'Hey D. Yadav, let me review this profile. I will update you with our client requirements soon.', time: '10:32 AM' },
    { sender: 'D. Yadav', text: 'Great! He is Reston local but comfortable with hybrid as well.', time: '10:34 AM' }
  ]);
  const [newChatMessageText, setNewChatMessageText] = useState('');

  // Toggled likes list (candidate id mapped to boolean)
  const [likedCandidates, setLikedCandidates] = useState<Record<string, boolean>>({});
  const [selectedHotlistConnection, setSelectedHotlistConnection] = useState<Connection | null>(null);

  // AI picks filter state for candidate-to-job matching
  const [aiFilterCandidate, setAiFilterCandidate] = useState<Candidate | null>(null);

  // Pre-filled approved candidate sent from Account Manager to Bench Sales
  const [prefilledOnboardCandidate, setPrefilledOnboardCandidate] = useState<ApprovedBenchCandidate | null>(null);

  const handleNavigateToJobMatches = (candidate: Candidate) => {
    setAiFilterCandidate(candidate);
    setActiveTab('search-jobs');
  };

  const handleUpdateEmployerCandidate = (up: EmployerCandidateApproval) => {
    setEmployerCandidateApprovals(prev => prev.map(c => c.id === up.id ? up : c));
    if (up.status === 'Approved') {
      setCandidates(prev => {
        const existingIdx = prev.findIndex(c => c.id === up.id || (c.jobTitle.toLowerCase() === up.jobTitle.toLowerCase() && c.location === up.location));
        const approvedCandidate: Candidate = {
          id: up.id,
          visaStatus: up.visaStatus as any,
          jobTitle: up.jobTitle,
          location: up.location,
          experienceYears: up.experienceYears,
          education: up.education || 'Bachelors',
          skills: up.skills,
          postedBy: up.assignedBenchSalesRecruiter || up.submittedBy || 'Bench Sales',
          postedByInitials: (up.assignedBenchSalesRecruiter || up.submittedBy || 'BS').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase(),
          company: 'AstroLite Partners',
          companyInitials: 'AP',
          timestamp: 'Just now',
          isSaved: false,
          isHotlisted: true,
          notes: up.adminAssessmentNotes || `Approved by Employer Admin. Target rate: ${up.billRate || '$85/hr'}`,
        };
        if (existingIdx >= 0) {
          const updated = [...prev];
          updated[existingIdx] = { ...updated[existingIdx], ...approvedCandidate, isHotlisted: true };
          return updated;
        }
        return [approvedCandidate, ...prev];
      });
    }
  };

  const handleActivateApprovedCandidate = (approvedCand: EmployerCandidateApproval, destination: 'hotlist' | 'onboarded') => {
    const candidateItem: Candidate = {
      id: approvedCand.id,
      visaStatus: approvedCand.visaStatus as any,
      jobTitle: approvedCand.jobTitle,
      location: approvedCand.location,
      experienceYears: approvedCand.experienceYears,
      education: approvedCand.education || 'Bachelors',
      skills: approvedCand.skills,
      postedBy: approvedCand.assignedBenchSalesRecruiter || 'Surendra',
      postedByInitials: 'SK',
      company: 'AstroLite Partners',
      companyInitials: 'AP',
      timestamp: 'Just now',
      isSaved: false,
      isHotlisted: destination === 'hotlist',
      notes: approvedCand.adminAssessmentNotes || `Approved by Employer Admin. Target rate: ${approvedCand.billRate || '$85/hr'}`,
    };
    setCandidates(prev => [candidateItem, ...prev.filter(c => c.id !== candidateItem.id)]);
  };

  // Selected staffing company state for detailed view
  const [selectedCompany, setSelectedCompany] = useState<StaffingCompany | null>(null);
  const [companyDetailsTab, setCompanyDetailsTab] = useState<'team' | 'jobs' | 'hotlist'>('team');
  const [companySearchQuery, setCompanySearchQuery] = useState('');
  const [companySearchQueryMain, setCompanySearchQueryMain] = useState('');
  const [companyFilterSize, setCompanyFilterSize] = useState<'all' | 'large' | 'mid' | 'active'>('all');
  const [companyConnections, setCompanyConnections] = useState<Record<string, 'Connect' | 'Pending' | 'Connected'>>({});
  const [companyTeamPage, setCompanyTeamPage] = useState(1);

  // Helper to connect with team members from detailed company view
  const handleCompanyMemberConnect = (memberName: string) => {
    if (!isLoggedIn) {
      setAuthView('login');
      return;
    }
    setCompanyConnections(prev => ({ ...prev, [memberName]: 'Pending' }));
    setTimeout(() => {
      setCompanyConnections(prev => ({ ...prev, [memberName]: 'Connected' }));
    }, 1500);
  };

  // Connect helper to bridge connections and header badges dynamically
  const handleConnect = (id: string) => {
    if (!isLoggedIn) {
      setAuthView('login');
      return;
    }
    setConnections(prev => 
      prev.map(c => {
        if (c.id === id) {
          const nextStatus = c.status === 'Connect' ? 'Pending' : c.status;
          return { ...c, status: nextStatus };
        }
        return c;
      })
    );

    // Simulate auto-accept after 1.5 seconds to feel highly dynamic
    setTimeout(() => {
      setConnections(prev =>
        prev.map(c => {
          if (c.id === id && c.status === 'Pending') {
            return { ...c, status: 'Connected' };
          }
          return c;
        })
      );
    }, 1500);
  };

  const handleViewRecruiterProfile = (name: string, companyName: string) => {
    if (!isLoggedIn) {
      setAuthView('login');
      return;
    }
    const existing = connections.find(c => c.name.toLowerCase() === name.toLowerCase());
    if (existing) {
      setSelectedHotlistConnection(existing);
    } else {
      const dummyConnection: Connection = {
        id: `conn-dyn-${Date.now()}`,
        name: name,
        company: companyName,
        role: "Bench Sales Partner",
        connectionsCount: Math.floor(1200 + Math.random() * 3000),
        isActiveHotlist: candidates.filter(c => c.postedBy.toLowerCase() === name.toLowerCase()).length || 5,
        avatarColor: "bg-indigo-600",
        status: "Connected"
      };
      setSelectedHotlistConnection(dummyConnection);
    }
  };

  const handleViewCompanyProfile = (companyName: string) => {
    if (!isLoggedIn) {
      setAuthView('login');
      return;
    }
    const existing = companies.find(c => c.name.toLowerCase() === companyName.toLowerCase());
    if (existing) {
      setSelectedCompany(existing);
    } else {
      const words = companyName.split(' ');
      const logoText = words.length > 1 ? (words[0][0] + (words[1] ? words[1][0] : '')).toUpperCase() : companyName.substring(0, 2).toUpperCase();
      const dynamicComp: StaffingCompany = {
        id: `comp-dyn-${Date.now()}`,
        name: companyName,
        logoText: logoText || "SC",
        logoBg: "bg-indigo-100 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300",
        teamCount: 14,
        jobsCount: 3,
        hotlistCount: 22,
        isSaved: false
      };
      setSelectedCompany(dynamicComp);
      setCompanies(prev => [dynamicComp, ...prev]);
    }
    setActiveTab('companies');
  };

  const activeConnectionsCount = connections.filter(c => c.status === 'Connected').length + 48;

  // Toggle saving candidates across tabs
  const handleToggleSaveCandidate = (id: string) => {
    if (!isLoggedIn) {
      setAuthView('login');
      return;
    }
    setCandidates(prev => 
      prev.map(c => (c.id === id ? { ...c, isSaved: !c.isSaved } : c))
    );
  };

  // Update notes of a candidate (persists to state)
  const handleUpdateCandidateNotes = (id: string, notes: string) => {
    setCandidates(prev =>
      prev.map(c => (c.id === id ? { ...c, notes } : c))
    );
  };

  // Submit quick job/candidate post from top of feed
  const handleCreateQuickShare = (e: FormEvent) => {
    if (!isLoggedIn) {
      setAuthView('login');
      return;
    }
    if (!shareInput.trim()) return;

    const lowercaseInput = shareInput.toLowerCase();
    let titleFromInput = "Senior Software Engineer";
    
    if (lowercaseInput.includes("react")) {
      titleFromInput = "Senior React Developer";
    } else if (lowercaseInput.includes("java")) {
      titleFromInput = "Java Spring Boot Engineer";
    } else if (lowercaseInput.includes("python")) {
      titleFromInput = "Lead Python Developer";
    } else if (lowercaseInput.includes("cloud") || lowercaseInput.includes("aws")) {
      titleFromInput = "Cloud DevOps Architect";
    } else if (lowercaseInput.includes("product") || lowercaseInput.includes("manager")) {
      titleFromInput = "Technical Product Manager";
    } else if (shareInput.length < 35) {
      titleFromInput = shareInput;
    }

    const possibleSkills = ["Java", "React", "TypeScript", "Spring Boot", "AWS", "Python", "Kubernetes", "SQL", "Docker"];
    const foundSkills = possibleSkills.filter(skill => lowercaseInput.includes(skill.toLowerCase()));
    const finalSkills = foundSkills.length > 0 ? foundSkills : ["Core Java", "Microservices", "REST API", "Docker"];

    const newCand: Candidate = {
      id: `CAND${Math.floor(1000 + Math.random() * 9000)}`,
      visaStatus: "US Citizen",
      jobTitle: titleFromInput,
      location: "Reston, VA (Hybrid)",
      experienceYears: 10,
      education: "Masters",
      skills: finalSkills,
      postedBy: "Surendra Kumar",
      postedByInitials: "SK",
      company: "Kyconnect Corp",
      companyInitials: "KC",
      timestamp: "Just now",
      isSaved: false,
      notes: shareInput
    };

    setCandidates(prev => [newCand, ...prev]);
    setShareInput('');
    setFeedView('cards');
  };

  // Submit formal job requirement from modal
  const handlePostJob = (jobData: Omit<Job, 'id' | 'views' | 'applications' | 'datePosted'>) => {
    const newJob: Job = {
      ...jobData,
      id: `JOB-${Date.now()}`,
      views: 1,
      applications: 0,
      datePosted: new Date().toISOString().split('T')[0]
    };
    setJobs(prev => [newJob, ...prev]);
  };

  // Toggle dynamic lists matching search constraints
  const getFilteredCandidates = () => {
    let list = candidates;

    // Global Search Term Filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      list = list.filter(c => 
        c.id.toLowerCase().includes(term) ||
        c.jobTitle.toLowerCase().includes(term) ||
        c.skills.some(s => s.toLowerCase().includes(term)) ||
        c.company.toLowerCase().includes(term) ||
        c.postedBy.toLowerCase().includes(term)
      );
    }

    // Visa Filter
    if (searchFilterVisa !== 'All') {
      list = list.filter(c => c.visaStatus === searchFilterVisa);
    }

    // State Filter
    if (searchFilterState !== 'All') {
      list = list.filter(c => c.location.toLowerCase().includes(searchFilterState.toLowerCase()));
    }

    // Experience Filter
    if (searchFilterExperience) {
      const expLimit = parseInt(searchFilterExperience);
      if (!isNaN(expLimit)) {
        list = list.filter(c => c.experienceYears >= expLimit);
      }
    }

    return list;
  };

  const filteredCandidates = getFilteredCandidates();
  const selectedCandidateObject = candidates.find(c => c.id === selectedCandidateId) || null;

  // Retrieve active hotlist candidates mapped by connection
  const getDrawerCandidates = (conn: Connection) => {
    let list = candidates.filter(c => c.postedBy === conn.name);
    if (list.length === 0) {
      return [
        {
          id: `${conn.name.split(' ').map(n => n[0]).join('')}XD${conn.isActiveHotlist}A`,
          jobTitle: `${conn.company} Enterprise Architect`,
          location: "Dallas, TX",
          visaStatus: "US Citizen",
          experienceYears: 12,
          education: "Masters",
          skills: ["Cloud", "SaaS", "Microservices"],
          postedBy: conn.name,
          postedByInitials: conn.name.split(' ').map(n => n[0]).join(''),
          company: conn.company,
          companyInitials: conn.company.substring(0, 2).toUpperCase(),
          timestamp: "Just now",
          isSaved: false,
          notes: ""
        },
        {
          id: `${conn.name.split(' ').map(n => n[0]).join('')}XD${conn.isActiveHotlist}B`,
          jobTitle: `Lead Backend Developer`,
          location: "Reston, VA",
          visaStatus: "US Citizen",
          experienceYears: 9,
          education: "Bachelors",
          skills: ["Java", "Spring Boot", "AWS"],
          postedBy: conn.name,
          postedByInitials: conn.name.split(' ').map(n => n[0]).join(''),
          company: conn.company,
          companyInitials: conn.company.substring(0, 2).toUpperCase(),
          timestamp: "Just now",
          isSaved: false,
          notes: ""
        }
      ];
    }
    return list;
  };

  // Toggle Likes helper
  const toggleLike = (id: string) => {
    if (!isLoggedIn) {
      setAuthView('login');
      return;
    }
    setLikedCandidates(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Send a simulated chat message
  const handleSendMessage = (e: FormEvent) => {
    e.preventDefault();
    if (!newChatMessageText.trim()) return;

    setChatMessages(prev => [
      ...prev,
      { sender: 'You', text: newChatMessageText, time: 'Just now' }
    ]);
    setNewChatMessageText('');

    // Simulate auto answer after 1.5s
    setTimeout(() => {
      setChatMessages(prev => [
        ...prev,
        { sender: 'D. Yadav', text: 'This looks excellent. Let\'s schedule a quick introductory session tomorrow if possible!', time: 'Just now' }
      ]);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#070B19] font-sans text-[#0F172A] dark:text-white flex flex-col antialiased selection:bg-[#2445A6] selection:text-white pb-12 transition-colors duration-250" id="app-root-container">
      {/* Global Header */}
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        searchTerm={searchTerm} 
        setSearchTerm={setSearchTerm}
        connectionsCount={activeConnectionsCount}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        theme={theme}
        setTheme={setTheme}
        currentRole={currentRole}
        setCurrentRole={handleRoleChange}
        seekerSignupType={seekerSignupType}
        setSeekerSignupType={setSeekerSignupType}
        onOpenSignUp={() => setAuthView('signup')}
        isLoggedIn={isLoggedIn}
        onSignOut={() => {
          apiLogout();
          setIsLoggedIn(false);
          setAuthView('landing');
          toast.push('Signed out', 'success');
        }}
        onLoginClick={() => setAuthView('login')}
        authView={authView}
        setAuthView={setAuthView}
        onOpenAccountSettings={() => setAccountSettingsOpen(true)}
      />

      {/* Mobile/Tablet off-canvas sidebar drawer */}
      {mobileMenuOpen && isLoggedIn && (
        <div className="fixed inset-0 z-50 flex lg:hidden" id="mobile-sidebar-drawer">
          {/* Backdrop Overlay with fade animation */}
          <div 
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity duration-200"
            onClick={() => setMobileMenuOpen(false)}
            id="mobile-drawer-backdrop"
          />

          {/* Drawer Panel content with slide animation */}
          <div 
            className="relative flex w-full max-w-[250px] flex-col bg-gray-50 p-5 shadow-2xl h-full overflow-y-auto animate-slide-in"
            id="mobile-drawer-content"
          >
            {/* Drawer Close & Brand Header */}
            <div className="flex items-center justify-between border-b border-gray-200 pb-4 mb-4 select-none">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white shadow">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-4.5 w-4.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </div>
                <span className="text-sm font-bold text-gray-900">Workspace Menu</span>
              </div>
              <button 
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg p-1.5 text-gray-550 hover:bg-gray-300 hover:text-gray-950 transition cursor-pointer"
                title="Close Menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Sidebar content in drawer */}
            <div className="flex-1 w-full">
              <Sidebar 
                activeTab={activeTab} 
                setActiveTab={(tab) => {
                  setActiveTab(tab);
                  setMobileMenuOpen(false); // Close drawer menu on navigation click!
                }} 
                onPostJobClick={() => {
                  setActiveTab('post-job');
                  setMobileMenuOpen(false); // Close drawer menu!
                }} 
                jobsCount={jobs.length}
                savedCount={candidates.filter(c => c.isSaved).length}
                connectionsCount={activeConnectionsCount}
                currentRole={currentRole}
                seekerSignupType={seekerSignupType}
                seekerVerificationStatus={seekerVerificationStatus}
                setSeekerVerificationStatus={setSeekerVerificationStatus}
                seekerAssessmentsCompleted={seekerAssessmentsCompleted}
              />
            </div>
          </div>
        </div>
      )}

      {/* Main Core Layout Wrapper */}
      <main 
        className={`flex-1 w-full px-3 sm:px-4 lg:px-6 ${
          isLoggedIn ? 'pt-4 pb-8 flex flex-col lg:flex-row gap-4.5 lg:gap-5 items-start' : 'py-6 block'
        }`} 
        id="main-grid"
      >
        {!isLoggedIn ? (
          authView === 'landing' ? (
            <MarketingPage 
              onOpenSignUp={() => setAuthView('signup')}
              onOpenLogin={() => setAuthView('login')}
            />
          ) : authView === 'search-jobs' ? (
            <PublicJobs 
              initialJobs={jobs}
              onNavigateToAuth={(mode) => setAuthView(mode)}
            />
          ) : authView === 'search-talent' ? (
            <PublicTalent 
              initialCandidates={candidates}
              onNavigateToAuth={(mode) => setAuthView(mode)}
            />
          ) : authView === 'forgot-password' ? (
            <ForgotPasswordPage onBackToLogin={() => setAuthView('login')} />
          ) : (
            <AuthPage
              initialMode={authView === 'login' ? 'login' : 'signup'}
              onBackToLanding={() => setAuthView('landing')}
              onForgotPassword={() => setAuthView('forgot-password')}
              onAuthComplete={(role, fullName, email, fullData) => {
                handleSignUpComplete(role, { ...fullData, fullName, email });
                setAuthView('landing');
              }}
              theme={theme}
            />
          )
        ) : (
          <>
            {/* Desktop Sidebar (hidden on mobile, permanently pinned with zero movement on desktop) */}
            <div 
              className="hidden lg:block w-56 shrink-0 sticky top-20 self-start max-h-[calc(100vh-5.5rem)] overflow-y-auto overflow-x-hidden select-none animate-fade-in" 
              id="desktop-sidebar-container"
            >
          <Sidebar 
            activeTab={activeTab} 
            setActiveTab={setActiveTab} 
            onPostJobClick={() => setActiveTab('post-job')}
            jobsCount={jobs.length}
            savedCount={candidates.filter(c => c.isSaved).length}
            connectionsCount={activeConnectionsCount}
            currentRole={currentRole}
            seekerSignupType={seekerSignupType}
            seekerVerificationStatus={seekerVerificationStatus}
            setSeekerVerificationStatus={setSeekerVerificationStatus}
            seekerAssessmentsCompleted={seekerAssessmentsCompleted}
          />
        </div>

        {/* Center column dashboard viewport */}
        <div className="flex-1 w-full min-w-0" id="center-viewport">
          
          {/* TAB 1: HOME FEED VIEW */}
          {activeTab === 'home' && (
            <div className="flex flex-col gap-5 animate-fade-in" id="feed-panel">
              
              {/* Landing Hero Banner when logged out */}
              {!isLoggedIn && (
                <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-indigo-700 text-white rounded-3xl p-6 sm:p-8 text-left shadow-xl shadow-blue-600/10 relative overflow-hidden animate-fade-in" id="landing-hero-widget">
                  <div className="absolute top-0 right-0 h-40 w-40 bg-white/5 rounded-full blur-2xl translate-x-12 -translate-y-12 select-none pointer-events-none" />
                  <div className="absolute bottom-0 left-0 h-32 w-32 bg-indigo-500/20 rounded-full blur-2xl -translate-x-12 translate-y-12 select-none pointer-events-none" />
                  
                  <div className="relative max-w-xl">
                    <span className="inline-flex items-center gap-1 bg-white/10 text-blue-100 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4 select-none">
                      <Sparkles className="h-3 w-3 text-amber-300 fill-amber-300 animate-pulse" />
                      Interactive B2B Network
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold font-display leading-tight tracking-tight">
                      Find talent, post hotlists & match requirements instantly.
                    </h2>
                    <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed font-sans mt-3">
                      Join Kyconnect to unlock complete candidate profiles, interact directly with Bench Sales Specialists, or broadcast your available talent pool.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-3 mt-6">
                      <button
                        onClick={() => setAuthView('login')}
                        className="flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-blue-900 text-xs font-bold px-5 py-3 rounded-xl transition duration-150 cursor-pointer shadow-md shadow-black/5"
                        id="hero-linkedin-login-btn"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-4.5 w-4.5 fill-[#0A66C2]">
                          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                        </svg>
                        Sign In with LinkedIn
                      </button>
                      <button
                        onClick={() => setAuthView('signup')}
                        className="flex items-center justify-center bg-transparent border border-white/30 hover:border-white/60 text-white text-xs font-semibold px-5 py-3 rounded-xl transition duration-150 cursor-pointer"
                        id="hero-manual-signup-btn"
                      >
                        Register Manually
                      </button>
                    </div>
                  </div>
                </div>
              )}



              {/* CANDIDATE FEED VIEW */}
              <div className="flex flex-col gap-4" id="feed-cards-viewport">
                {filteredCandidates.map((cand) => (
                  <CandidateCard
                    key={cand.id}
                    candidate={cand}
                    currentRole={currentRole}
                    isLiked={!!likedCandidates[cand.id]}
                    onSelectCandidate={(id) => setSelectedCandidateId(id)}
                    onToggleSave={(id) => handleToggleSaveCandidate(id)}
                    onToggleLike={(id) => toggleLike(id)}
                    onStartChat={(postedBy, company) => {
                      setDirectChatTarget({
                        name: postedBy,
                        role: `${company} | Recruiting Partner`,
                        avatarColor: 'bg-indigo-650'
                      });
                    }}
                    onViewCompanyProfile={(company) => handleViewCompanyProfile(company)}
                  />
                ))}
              </div>
            </div>
          )}

          {/* TAB 2B: SEARCH FOR JOBS VIEW (Bench Sales) */}
          {activeTab === 'search-jobs' && (
            <SearchJobs 
              initialJobs={INITIAL_JOBS} 
              candidates={candidates} 
              initialFilterCandidate={aiFilterCandidate}
              onClearCandidateFilter={() => setAiFilterCandidate(null)}
            />
          )}

          {/* TAB 2: SEARCH FOR TALENT VIEW */}
          {activeTab === 'search' && (
            <div className="flex flex-col gap-5 animate-fade-in" id="search-view-panel">
              
              {/* Complex Search Panel from Screenshot 4 */}
              <div className="bg-white dark:bg-[#0A1630] rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm overflow-hidden text-left" id="search-inputs-widget">
                <div className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white p-5">
                  <h3 className="font-sans font-bold text-sm tracking-tight text-white">Search from 25,000+ Active Profiles</h3>
                  <p className="text-[11px] text-blue-100/90 leading-normal mt-0.5">Use descriptive filters or Boolean keywords for robust bench matching results.</p>
                </div>

                <div className="p-5 flex flex-col gap-4">
                  {/* Boolean text search row */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    <div className="flex-1 relative">
                      <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                        <Search className="h-4 w-4 text-gray-400" />
                      </span>
                      <input
                        type="text"
                        placeholder="E.g. Java Spring Boot Developer, AWS, Microservices"
                        className="w-full text-xs rounded-xl border border-gray-300 dark:border-slate-800 bg-white dark:bg-slate-900 py-3 pl-9 pr-4.5 outline-none focus:border-blue-500 text-gray-900 dark:text-white transition focus:bg-gray-50/20"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                    </div>
                    <button className="bg-blue-600 hover:bg-blue-700 text-white font-sans font-bold text-xs px-6 py-3 rounded-xl transition cursor-pointer">
                      Search Talent
                    </button>
                    <button 
                      onClick={() => { setSearchTerm(''); setSearchFilterVisa('All'); setSearchFilterState('All'); setSearchFilterExperience(''); }}
                      className="border border-gray-200 dark:border-slate-800 hover:bg-gray-50 dark:hover:bg-slate-800 text-gray-600 dark:text-gray-300 font-bold text-xs px-4 py-3 rounded-xl transition cursor-pointer"
                    >
                      Clear All
                    </button>
                  </div>

                  {/* Criteria filters Row */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-3 bg-gray-50/50 dark:bg-slate-900/40 p-4 rounded-xl border border-gray-100/40 dark:border-slate-800/80 select-none">
                    {/* Exp Filter */}
                    <div>
                      <label className="block text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-1">Min Exp Years</label>
                      <input
                        type="number"
                        placeholder="E.g. 5, 8, 10+"
                        className="w-full text-xs bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 text-gray-900 dark:text-white rounded-lg px-2.5 py-1.5 outline-none focus:border-blue-500"
                        value={searchFilterExperience}
                        onChange={(e) => setSearchFilterExperience(e.target.value)}
                      />
                    </div>

                    {/* Visa Status select */}
                    <div>
                      <label className="block text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-1">Candidate Visa Status</label>
                      <select
                        className="w-full text-xs bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 text-gray-900 dark:text-white rounded-lg px-2.5 py-1.5 outline-none focus:border-blue-500"
                        value={searchFilterVisa}
                        onChange={(e) => setSearchFilterVisa(e.target.value)}
                      >
                        <option value="All" className="bg-white dark:bg-slate-900 text-gray-800 dark:text-slate-100">All Visa Categories</option>
                        <option value="H1B" className="bg-white dark:bg-slate-900 text-gray-800 dark:text-slate-100">H1B Visa</option>
                        <option value="US Citizen" className="bg-white dark:bg-slate-900 text-gray-800 dark:text-slate-100">US Citizen</option>
                        <option value="Green Card" className="bg-white dark:bg-slate-900 text-gray-800 dark:text-slate-100">Green Card</option>
                        <option value="OPT" className="bg-white dark:bg-slate-900 text-gray-800 dark:text-slate-100">F1-OPT</option>
                      </select>
                    </div>

                    {/* State Location Select */}
                    <div>
                      <label className="block text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-1">State Location</label>
                      <select
                        className="w-full text-xs bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 text-gray-900 dark:text-white rounded-lg px-2.5 py-1.5 outline-none focus:border-blue-500"
                        value={searchFilterState}
                        onChange={(e) => setSearchFilterState(e.target.value)}
                      >
                        <option value="All" className="bg-white dark:bg-slate-900 text-gray-800 dark:text-slate-100">All States</option>
                        <option value="Virginia" className="bg-white dark:bg-slate-900 text-gray-800 dark:text-slate-100">Virginia (VA)</option>
                        <option value="TX" className="bg-white dark:bg-slate-900 text-gray-800 dark:text-slate-100">Texas (TX)</option>
                        <option value="IL" className="bg-white dark:bg-slate-900 text-gray-800 dark:text-slate-100">Illinois (IL)</option>
                        <option value="CA" className="bg-white dark:bg-slate-900 text-gray-800 dark:text-slate-100">California (CA)</option>
                        <option value="NY" className="bg-white dark:bg-slate-900 text-gray-800 dark:text-slate-100">New York (NY)</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
              {/* Grid Candidate results mimicking Screenshot 4 row cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4" id="search-candidates-cards-grid">
                {filteredCandidates.length === 0 ? (
                  <div className="bg-white border rounded-2xl p-8 col-span-2 text-center text-gray-400 text-xs">
                    No bench candidates matched the specific search query factors.
                  </div>
                ) : (
                  filteredCandidates.map((cand) => (
                    <div 
                      key={cand.id} 
                      className="bg-white dark:bg-[#0A1630] border border-gray-100 dark:border-slate-800 rounded-2xl p-4 shadow-sm hover:shadow-md transition text-left flex flex-col gap-3.5 relative"
                      id={`search-card-${cand.id}`}
                    >
                      {/* Top Header Card */}
                      <div className="flex items-start justify-between gap-2.5">
                        <div className="flex items-center gap-2.5">
                          <div className="h-10 w-10 bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-400 font-extrabold text-xs rounded-full flex items-center justify-center select-none font-display">
                            {cand.id.substring(0, 4)}
                          </div>
                          <div>
                            <span className="text-[10px] bg-gray-50 dark:bg-slate-800 text-gray-500 dark:text-gray-400 font-bold px-1.5 py-0.2 rounded font-mono">
                              ID: {cand.id}
                            </span>
                            <h4 className="text-sm font-bold text-gray-900 dark:text-white mt-0.5 font-display">{cand.jobTitle}</h4>
                            <p className="text-[10px] text-gray-400 dark:text-gray-400 mt-0.5 flex items-center gap-1">
                              <MapPin className="h-3 w-3 inline text-gray-400 dark:text-gray-500" />
                              {cand.location}
                            </p>
                          </div>
                        </div>

                        <span className={`text-[9.5px] font-bold border rounded-full px-2 py-0.2 uppercase shrink-0 ${
                          cand.visaStatus === 'US Citizen' 
                            ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-900/50' 
                            : cand.visaStatus === 'Green Card' 
                            ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/50'
                            : 'bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-900/50'
                        }`}>
                          {cand.visaStatus}
                        </span>
                      </div>

                      {/* Detail row metadata */}
                      <div className="grid grid-cols-2 gap-2 text-xs border-y border-gray-50 dark:border-slate-800/60 py-2">
                        <div>
                          <p className="text-[10px] text-gray-400 dark:text-gray-500 leading-none">Experience</p>
                          <p className="font-bold text-gray-800 dark:text-gray-300 mt-1">{cand.experienceYears} Years XP</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-gray-400 dark:text-gray-500 leading-none">Education</p>
                          <p className="font-bold text-gray-800 dark:text-gray-300 mt-1">{cand.education} Degree</p>
                        </div>
                      </div>

                      {/* Dynamic Editable user Log Notes (persists in state) */}
                      <div>
                        <label className="block text-[9px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest leading-none mb-1">
                          Private Screening Notes
                        </label>
                        <input
                          type="text"
                          value={cand.notes || ''}
                          placeholder="Click to type background check logs or rates..."
                          onChange={(e) => handleUpdateCandidateNotes(cand.id, e.target.value)}
                          className="w-full text-xs bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-800 text-gray-800 dark:text-gray-300 rounded-lg py-1 px-2 outline-none focus:bg-white dark:focus:bg-slate-950 focus:border-blue-500"
                        />
                      </div>

                      {/* Action trigger row buttons */}
                      <div className="flex gap-2.5 mt-1 select-none">
                        <button
                          onClick={() => { alert(`Direct mail sent to bench sales partner contact: ${cand.postedBy} of ${cand.company}`); }}
                          className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-sans text-[11px] font-bold py-2 rounded-lg transition text-center cursor-pointer shadow-sm"
                        >
                          Contact Bench
                        </button>
                        <button
                          onClick={() => setSelectedCandidateId(cand.id)}
                          className="flex-1 bg-blue-50 dark:bg-blue-950/50 border border-blue-100 dark:border-blue-900 text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-950/80 text-[11px] font-bold py-2 rounded-lg transition text-center cursor-pointer"
                        >
                          View Profile
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 3: GROW YOUR NETWORK VIEW */}
          {activeTab === 'grow' && (
            <div className="flex flex-col gap-5 animate-fade-in" id="grow-view-panel">
                           {/* Build Recruitment Connection Banner - Screenshot 5 */}
              <div className="bg-white dark:bg-[#0A1630] rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm p-5 text-left" id="grow-banner-card">
                <div className="max-w-xl">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white tracking-tight font-display">Build a Powerful Recruitment Network</h3>
                  <p className="text-xs text-gray-400 dark:text-gray-400 mt-1 font-sans">Acquire up-to-date bench listings 10x faster. Complete connection queries to establish dedicated partnership paths across Kyconnect.</p>
                </div>
                
                {/* Simulated filters row */}
                <div className="flex flex-wrap gap-2 mt-4 select-none">
                  <span className="bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/50 text-blue-800 dark:text-blue-300 text-[11px] font-bold px-3 py-1.5 rounded-xl cursor-pointer">
                    ★ Matched Roles
                  </span>
                  <span className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 text-gray-600 dark:text-gray-300 text-[11px] font-bold px-3 py-1.5 rounded-xl cursor-pointer hover:bg-gray-50 dark:hover:bg-slate-800 transition">
                    Has Candidate Hotlists
                  </span>
                  <span className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 text-gray-600 dark:text-gray-300 text-[11px] font-bold px-3 py-1.5 rounded-xl cursor-pointer hover:bg-gray-50 dark:hover:bg-slate-800 transition">
                    Has Hiring Jobs
                  </span>
                </div>
              </div>

              {/* Grid connections cards - ratio-preserved across wide displays */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4.5" id="connections-grid-list">
                {connections.map((conn) => (
                  <div 
                    key={conn.id} 
                    className="bg-white dark:bg-[#0A1630] border border-gray-100 dark:border-slate-800 rounded-2xl p-4.5 shadow-sm text-left flex flex-col justify-between gap-4 group min-h-[210px]"
                    id={`grow-card-${conn.id}`}
                  >
                    <div>
                      <div className="flex items-start justify-between">
                        <div className={`h-11 w-11 rounded-xl ${conn.avatarColor} text-white flex items-center justify-center font-bold text-sm shadow-md`}>
                          {conn.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 bg-blue-50/70 dark:bg-blue-950/40 border border-blue-100/40 dark:border-blue-900/40 px-2.5 py-0.5 rounded">
                          {conn.connectionsCount} Connections
                        </span>
                      </div>

                      <div className="mt-3">
                        <h4 className="text-sm font-bold text-gray-900 dark:text-white group-hover:text-blue-600 transition flex items-center gap-1 font-display">
                          {conn.name}
                          <span className="h-4 w-4 bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-400 text-[8px] font-bold rounded-full flex items-center justify-center">✓</span>
                        </h4>
                        <p className="text-xs text-gray-400 dark:text-gray-500 mt-1 font-medium font-sans">{conn.role}</p>
                        <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 mt-0.5 font-sans">{conn.company}</p>
                      </div>
                    </div>

                    <div className="border-t border-gray-50 dark:border-slate-800/80 pt-3 flex gap-2 select-none">
                      <button
                        onClick={() => handleConnect(conn.id)}
                        className={`flex-1 py-1.5 px-3 text-xs font-bold rounded-xl transition cursor-pointer flex items-center justify-center gap-1 ${
                          conn.status === 'Connect'
                            ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm'
                            : conn.status === 'Pending'
                            ? 'bg-gray-100 dark:bg-slate-800 text-gray-500 dark:text-gray-400 cursor-not-allowed'
                            : 'bg-green-50 dark:bg-emerald-950/15 text-green-700 dark:text-emerald-400 border border-green-200 dark:border-emerald-900/50'
                        }`}
                        disabled={conn.status === 'Pending'}
                      >
                        {conn.status === 'Connect' && 'Add Network'}
                        {conn.status === 'Pending' && 'Pending...'}
                        {conn.status === 'Connected' && 'Connected'}
                      </button>

                      <button 
                        onClick={() => setSelectedHotlistConnection(conn)}
                        className="flex-1 py-1.5 px-3 bg-blue-50 dark:bg-blue-950/40 hover:bg-blue-100 dark:hover:bg-blue-900 border border-blue-200/50 dark:border-blue-900 text-blue-700 dark:text-blue-300 hover:text-blue-800 rounded-xl cursor-pointer transition select-none flex items-center justify-center gap-1.5 font-bold text-xs"
                        title="Open Hotlist Drawer"
                      >
                        <FileText className="h-3.5 w-3.5" />
                        <span>Hotlist ({conn.isActiveHotlist})</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: STAFFING COMPANIES VIEW */}
          {activeTab === 'companies' && (
            <div className="flex flex-col gap-5 animate-fade-in" id="companies-view-panel">
              {(() => {
                // Constants for companies
                const COMPANY_DESC: Record<string, string> = {
                  'comp-1': "Alpha Tech Group specializes in customer-centric IT solutions, including application management, cybersecurity, cloud computing, and data analytics. They focus on streamlining processes, personalizing services, and enhancing customer experiences, helping businesses leverage technology to solve complex business problems.",
                  'comp-2': "Beta Talent Corp is a premier global technology consulting and talent solutions provider. We design, build, and support specialized software applications, cloud transitions, and staffing enhancements across a wide range of vertical markets.",
                  'comp-3': "Gamma Software Lab delivers state-of-the-art enterprise engineering and professional services. Focused on agile delivery, React/Java stacks, and robust backend microservices architecture.",
                  'comp-4': "Delta Consulting provides premium consulting, cloud integrations, and digital transformation strategy. Helping clients deploy modern business tools and optimize operational productivity.",
                  'comp-5': "Epsilon Systems is an industry leader in engineering workforce management and talent deployment, bridging specialized developers with tier-1 enterprise organizations.",
                  'comp-6': "Zeta Solutions is a specialized product engineering and technology advisory firm. We design modern developer ecosystems, SaaS products, and resilient infrastructure architectures."
                };

                const COMPANY_LOCATIONS: Record<string, string> = {
                  'comp-1': "Houston, TX",
                  'comp-2': "New York, NY",
                  'comp-3': "Chicago, IL",
                  'comp-4': "Dallas, TX",
                  'comp-5': "Atlanta, GA",
                  'comp-6': "San Francisco, CA"
                };

                const COMPANY_TEAMS: Record<string, Array<{ name: string; role: string; initials: string; bg: string; text: string }>> = {
                  'comp-1': [
                    { name: "Team Member A1", role: "Recruiter", initials: "TA", bg: "bg-purple-100 text-purple-700 dark:bg-purple-950/40 dark:text-purple-300", text: "text-purple-750" },
                    { name: "Team Member A2", role: "Bench Sales Recruiter", initials: "TA", bg: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300", text: "text-emerald-755" },
                    { name: "Team Member A3", role: "Bench Sales Recruiter", initials: "TA", bg: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300", text: "text-slate-800" },
                    { name: "Team Member A4", role: "Bench Sales Recruiter", initials: "TA", bg: "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300", text: "text-amber-755" },
                    { name: "Team Member A5", role: "Bench Sales Recruiter", initials: "TA", bg: "bg-teal-100 text-teal-700 dark:bg-teal-950/40 dark:text-teal-300", text: "text-teal-755" },
                    { name: "Team Member A6", role: "Bench Sales Recruiter", initials: "TA", bg: "bg-indigo-100 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300", text: "text-indigo-755" },
                    { name: "Team Member A7", role: "Bench Sales Recruiter", initials: "TA", bg: "bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300", text: "text-rose-755" },
                    { name: "Team Member A8", role: "Bench Sales Recruiter", initials: "TA", bg: "bg-blue-100 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300", text: "text-blue-755" },
                    { name: "Team Member A9", role: "Bench Sales Recruiter", initials: "TA", bg: "bg-cyan-100 text-cyan-700 dark:bg-cyan-950/40 dark:text-cyan-300", text: "text-cyan-800" },
                    { name: "Team Member A10", role: "Recruiter", initials: "TA", bg: "bg-yellow-100 text-yellow-700 dark:bg-yellow-950/40 dark:text-yellow-300", text: "text-yellow-805" },
                    { name: "Team Member A11", role: "Bench Sales Recruiter", initials: "TA", bg: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300", text: "text-emerald-755" },
                    { name: "Team Member A12", role: "Recruiter & Bench Sales", initials: "TA", bg: "bg-lime-100 text-lime-700 dark:bg-lime-950/40 dark:text-lime-300", text: "text-lime-805" }
                  ],
                  'default': [
                    { name: "Team Member D1", role: "Talent Delivery Lead", initials: "TD", bg: "bg-blue-100 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300", text: "text-blue-755" },
                    { name: "Team Member D2", role: "Technical Recruiter", initials: "TD", bg: "bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300", text: "text-rose-755" },
                    { name: "Team Member D3", role: "Bench Sales Recruiter", initials: "TD", bg: "bg-purple-100 text-purple-700 dark:bg-purple-950/40 dark:text-purple-300", text: "text-purple-755" },
                    { name: "Team Member D4", role: "Lead Bench Sales Associate", initials: "TD", bg: "bg-orange-100 text-orange-700 dark:bg-orange-950/40 dark:text-orange-300", text: "text-orange-755" }
                  ]
                };

                const COMPANY_JOBS: Record<string, Array<{ id: string; title: string; location: string; type: string; salary: string; daysAgo: string }>> = {
                  'comp-1': [
                    { id: "jk-1", title: "Lead Java Developer", location: "Houston, TX (Hybrid)", type: "Fulltime", salary: "$130k - $145k / yr", daysAgo: "2 days ago" },
                    { id: "jk-2", title: "React Frontend Engineer", location: "Remote / Texas", type: "Contract (C2C)", salary: "$70 - $80 / hr", daysAgo: "4 days ago" },
                    { id: "jk-3", title: "Data Analyst / Tableau Specialist", location: "Houston, TX", type: "Contract", salary: "$65 - $75 / hr", daysAgo: "1 week ago" },
                    { id: "jk-4", title: "AWS Cloud DevOps Architect", location: "Remote", type: "Fulltime", salary: "$160k - $180k", daysAgo: "1 week ago" },
                    { id: "jk-5", title: "Sr. Python Automation Engineer", location: "Houston, TX", type: "Contract (W2)", salary: "$60 - $70 / hr", daysAgo: "1 week ago" },
                    { id: "jk-6", title: "Scrum Master / Agile Delivery Coordinator", location: "Houston, TX (Hybrid)", type: "Freelance", salary: "$85k - $100k", daysAgo: "2 weeks ago" }
                  ],
                  'default': [
                    { id: "jd-1", title: "Senior Software Engineer", location: "Hybrid / Remote", type: "Fulltime", salary: "$120k - $140k", daysAgo: "3 days ago" },
                    { id: "jd-2", title: "Recruitment Coordinator", location: "Houston, TX", type: "Fulltime", salary: "$60k - $70k", daysAgo: "1 week ago" }
                  ]
                };

                const COMPANY_HOTLIST: Record<string, Array<{ id: string; name: string; title: string; exp: string; visa: string; skills: string[]; resume: string }>> = {
                  'comp-1': [
                    { id: "CAND-K1", name: "Candidate A1", title: "Senior Java & Microservices Developer", exp: "11 Years", visa: "US Citizen", skills: ["Java", "Spring Boot", "AWS", "Kafka", "PostgreSQL"], resume: "Candidate_A1_Java.pdf" },
                    { id: "CAND-K2", name: "Candidate A2", title: "React / AWS Frontend Architect", exp: "9 Years", visa: "Green Card", skills: ["React", "TypeScript", "Tailwind", "AWS Cloud", "Node.js"], resume: "Candidate_A2_React.pdf" },
                    { id: "CAND-K3", name: "Candidate A3", title: "Principal BI & Tableau Analytics Consultant", exp: "13 Years", visa: "H1B", skills: ["Tableau", "Snowflake", "SQL", "Alteryx", "Power BI"], resume: "Candidate_A3_BI_Tableau.pdf" },
                    { id: "CAND-K4", name: "Candidate A4", title: "Golang & Kubernetes platform Developer", exp: "8 Years", visa: "H1B", skills: ["Golang", "Kubernetes", "Docker", "Istio", "AWS"], resume: "Candidate_A4_Platform.pdf" }
                  ],
                  'default': [
                    { id: "CAND-D1", name: "Candidate D1", title: "Backend Java Engineer", exp: "8 Years", visa: "H1B", skills: ["Java", "Spring", "Oracle SQL", "REST"], resume: "Candidate_D1_Java.pdf" },
                    { id: "CAND-D2", name: "Candidate D2", title: "Technical Business Analyst", exp: "10 Years", visa: "US Citizen", skills: ["Agile", "Jira", "SQL", "Tableau"], resume: "Candidate_D2_BA.pdf" }
                  ]
                };

                if (selectedCompany) {
                  const compDesc = COMPANY_DESC[selectedCompany.id] || COMPANY_DESC['comp-1'];
                  const compLoc = COMPANY_LOCATIONS[selectedCompany.id] || "Houston, TX";
                  
                  // Team members list
                  const allTeamMembers = COMPANY_TEAMS[selectedCompany.id] || COMPANY_TEAMS['default'];
                  const filteredTeam = allTeamMembers.filter(m => 
                    m.name.toLowerCase().includes(companySearchQuery.toLowerCase()) || 
                    m.role.toLowerCase().includes(companySearchQuery.toLowerCase())
                  );

                  // Pagination for team members: 8 per page
                  const ITEMS_PER_PAGE = 8;
                  const totalPages = Math.ceil(filteredTeam.length / ITEMS_PER_PAGE);
                  const paginatedTeam = filteredTeam.slice(
                    (companyTeamPage - 1) * ITEMS_PER_PAGE,
                    companyTeamPage * ITEMS_PER_PAGE
                  );

                  // Jobs list
                  const allJobs = COMPANY_JOBS[selectedCompany.id] || COMPANY_JOBS['default'];
                  const filteredJobs = allJobs.filter(j => 
                    j.title.toLowerCase().includes(companySearchQuery.toLowerCase()) || 
                    j.location.toLowerCase().includes(companySearchQuery.toLowerCase())
                  );

                  // Hotlists list
                  const allHotlists = COMPANY_HOTLIST[selectedCompany.id] || COMPANY_HOTLIST['default'];
                  const filteredHotlists = allHotlists.filter(c => 
                    c.name.toLowerCase().includes(companySearchQuery.toLowerCase()) || 
                    c.title.toLowerCase().includes(companySearchQuery.toLowerCase()) || 
                    c.skills.some(s => s.toLowerCase().includes(companySearchQuery.toLowerCase()))
                  );

                  return (
                    <div className="flex flex-col gap-4 text-left animate-fade-in animate-duration-200" id="company-detail-view-container">
                      {/* Sub Breadcrumb */}
                      <div className="flex items-center gap-2 font-sans select-none" id="comp-breadcrumb">
                        <button 
                          onClick={() => { setSelectedCompany(null); setCompanySearchQuery(''); setCompanyTeamPage(1); }}
                          className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer flex items-center gap-1"
                        >
                          ← Companies
                        </button>
                        <span className="text-xs text-gray-400">/</span>
                        <span className="text-xs font-bold text-gray-700 dark:text-gray-300">{selectedCompany.name}</span>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" id="comp-details-cols">
                        {/* LEFT COLUMN: COMPANY SIDEBAR */}
                        <div className="bg-white dark:bg-[#0A1630] border border-gray-100 dark:border-slate-800 rounded-2xl overflow-hidden shadow-xs flex flex-col" id="company-sidebar-panel">
                          {/* Banner background */}
                          <div className="h-32 bg-gradient-to-tr from-blue-600 via-indigo-600 to-teal-500 flex items-end justify-center pb-2 relative overflow-hidden" id="comp-banner-visual">
                            {/* Ambient cyber grid overlay */}
                            <div className="absolute inset-0 bg-[linear-gradient(45deg,#ffffff05_1px,transparent_1px),linear-gradient(-45deg,#ffffff05_1px,transparent_1px)] bg-[size:8px_8px]" />
                            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20" />
                            
                            {/* Overlay Avatar centered with modern rounded-2xl squircle border */}
                            <div className={`absolute -bottom-10 h-20 w-20 rounded-2xl border-4 border-white dark:border-[#0A1630] ${selectedCompany.logoBg} font-black text-2xl flex items-center justify-center shadow-lg transform transition hover:scale-105 duration-200`} id="comp-profile-avatar-circle">
                              {selectedCompany.logoText}
                            </div>
                          </div>

                          {/* Profile Data */}
                          <div className="px-5 pt-13 pb-5 flex flex-col gap-5 text-center items-center" id="comp-profile-inner">
                            <div className="w-full">
                              <h3 className="text-xl font-extrabold text-gray-950 dark:text-white flex items-center gap-1.5 justify-center font-display leading-tight tracking-tight">
                                <span>{selectedCompany.name}</span>
                                <a href="https://google.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-500 transition-colors" title="Visit Company Web Link">
                                  <ExternalLink className="h-4 w-4 inline cursor-pointer" />
                                </a>
                              </h3>
                              
                              {/* Polished interactive-looking location capsule */}
                              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-rose-50 dark:bg-rose-950/20 text-rose-500 dark:text-rose-400 rounded-full text-[11px] font-bold mt-2.5 border border-rose-100/40 dark:border-rose-900/40">
                                <MapPin className="h-3.5 w-3.5 text-rose-500 dark:text-rose-400" />
                                <span>{compLoc}</span>
                              </div>
                            </div>

                            {/* Stat Boxes with elegant border split dividers and styled figures */}
                            <div className="w-full grid grid-cols-3 gap-1 bg-slate-50/50 dark:bg-slate-900/40 border border-slate-100/60 dark:border-slate-800/60 p-2.5 rounded-xl text-center select-none" id="comp-grid-stats-row">
                              <div className="py-0.5 border-r border-slate-100 dark:border-slate-800/40 last:border-none">
                                <p className="text-base font-extrabold text-blue-600 dark:text-blue-400 leading-none">{selectedCompany.teamCount}</p>
                                <p className="text-[10px] text-gray-400 dark:text-gray-500 uppercase font-semibold mt-1.5 tracking-wider font-sans">Team</p>
                              </div>
                              <div className="py-0.5 border-r border-slate-100 dark:border-slate-800/40 last:border-none">
                                <p className="text-base font-extrabold text-emerald-600 dark:text-emerald-400 leading-none">{selectedCompany.jobsCount}</p>
                                <p className="text-[10px] text-gray-400 dark:text-gray-500 uppercase font-semibold mt-1.5 tracking-wider font-sans">Jobs</p>
                              </div>
                              <div className="py-0.5 border-r border-slate-100 dark:border-slate-800/40 last:border-none">
                                <p className="text-base font-extrabold text-purple-600 dark:text-purple-400 leading-none">{selectedCompany.hotlistCount}</p>
                                <p className="text-[10px] text-gray-400 dark:text-gray-500 uppercase font-semibold mt-1.5 tracking-wider font-sans">Hotlist</p>
                              </div>
                            </div>

                            {/* About the Company */}
                            <div className="text-left w-full border-t border-slate-50 dark:border-slate-800/80 pt-4" id="company-sidebar-about">
                              <h4 className="text-xs font-bold text-gray-800 dark:text-slate-350 uppercase tracking-widest font-sans flex items-center gap-1.5 mb-2">
                                <FileText className="h-3.5 w-3.5 text-blue-600" />
                                <span>About the Company</span>
                              </h4>
                              <p className="text-[11.5px] text-gray-500 dark:text-gray-400 leading-relaxed font-sans font-medium">
                                {compDesc}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* RIGHT COLUMN: DETAILED TABS AND FILTERED LISTS */}
                        <div className="lg:col-span-2 bg-white dark:bg-[#0A1630] border border-gray-100 dark:border-slate-800 rounded-2xl p-5 shadow-xs flex flex-col gap-4" id="company-details-main-panel">
                          
                          {/* Tabs Row + Search Bar */}
                          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-150 dark:border-slate-800 pb-3" id="comp-subtabs-row">
                            {/* 3 Tabs (Team, Jobs, Hotlist) */}
                            <div className="flex bg-slate-100/70 dark:bg-slate-900/45 p-1 rounded-xl w-full md:w-auto overflow-x-auto shrink-0 select-none" id="comp-tab-buttons-container">
                              <button 
                                onClick={() => { setCompanyDetailsTab('team'); setCompanySearchQuery(''); setCompanyTeamPage(1); }}
                                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-extrabold rounded-lg cursor-pointer transition shrink-0 ${
                                  companyDetailsTab === 'team' 
                                    ? 'bg-white dark:bg-[#16222F] text-blue-600 dark:text-blue-400 shadow-xs' 
                                    : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                                }`}
                              >
                                <Users className="h-3.5 w-3.5" />
                                <span>Team</span>
                                <span className={`text-[10px] font-bold px-1.5 rounded-full ${
                                  companyDetailsTab === 'team' 
                                    ? 'bg-blue-105 dark:bg-blue-950/80 text-blue-800 dark:text-blue-300' 
                                    : 'bg-slate-200/60 dark:bg-slate-800 text-gray-600 dark:text-gray-400'
                                }`}>
                                  {selectedCompany.teamCount}
                                </span>
                              </button>

                              <button 
                                onClick={() => { setCompanyDetailsTab('jobs'); setCompanySearchQuery(''); }}
                                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-extrabold rounded-lg cursor-pointer transition shrink-0 ${
                                  companyDetailsTab === 'jobs' 
                                    ? 'bg-white dark:bg-[#16222F] text-blue-600 dark:text-blue-400 shadow-xs' 
                                    : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                                }`}
                              >
                                <Briefcase className="h-3.5 w-3.5" />
                                <span>Jobs</span>
                                <span className={`text-[10px] font-bold px-1.5 rounded-full ${
                                  companyDetailsTab === 'jobs' 
                                    ? 'bg-blue-105 dark:bg-blue-950/80 text-blue-800 dark:text-blue-300' 
                                    : 'bg-slate-200/60 dark:bg-slate-800 text-gray-600 dark:text-gray-400'
                                }`}>
                                  {selectedCompany.jobsCount}
                                </span>
                              </button>

                              <button 
                                onClick={() => { setCompanyDetailsTab('hotlist'); setCompanySearchQuery(''); }}
                                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-extrabold rounded-lg cursor-pointer transition shrink-0 ${
                                  companyDetailsTab === 'hotlist' 
                                    ? 'bg-white dark:bg-[#16222F] text-blue-600 dark:text-blue-400 shadow-xs' 
                                    : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
                                }`}
                              >
                                <Star className="h-3.5 w-3.5" />
                                <span>Hotlist</span>
                                <span className={`text-[10px] font-bold px-1.5 rounded-full ${
                                  companyDetailsTab === 'hotlist' 
                                    ? 'bg-blue-105 dark:bg-blue-950/80 text-blue-800 dark:text-blue-300' 
                                    : 'bg-slate-200/60 dark:bg-slate-800 text-gray-600 dark:text-gray-405'
                                }`}>
                                  {selectedCompany.hotlistCount}
                                </span>
                              </button>
                            </div>

                            {/* Search Bar with Absolute Vertical Centering and rounded-full pill design */}
                            <div className="relative w-full md:w-56" id="comp-search-box">
                              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400 dark:text-gray-500" />
                              <input 
                                type="text" 
                                value={companySearchQuery}
                                onChange={(e) => { setCompanySearchQuery(e.target.value); setCompanyTeamPage(1); }}
                                placeholder="Search..."
                                className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-[#121A26] border border-gray-200 dark:border-slate-800 rounded-full text-xs placeholder-gray-400 dark:placeholder-gray-500 text-gray-850 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                              />
                            </div>
                          </div>

                          {/* List Content Panel */}
                          <div className="flex-1 min-h-[360px]" id="comp-tab-contents-panel">
                            {/* TAB 1: TEAM */}
                            {companyDetailsTab === 'team' && (
                              <div className="flex flex-col h-full justify-between gap-5 animate-fade-in" id="comp-tab-team">
                                {paginatedTeam.length === 0 ? (
                                  <div className="text-center py-10 text-xs text-gray-400 dark:text-gray-500">No team members match your filter query.</div>
                                ) : (
                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" id="comp-team-grid">
                                    {paginatedTeam.map((m, i) => {
                                      const connStatus = companyConnections[m.name] || 'Connect';
                                      return (
                                        <div 
                                          key={i}
                                          className="p-3 bg-white dark:bg-[#121A2A]/40 border border-slate-100 dark:border-[#212E4A]/80 hover:border-blue-100 dark:hover:border-blue-900 rounded-xl flex items-center justify-between gap-2.5 transition shadow-xs hover:shadow-xs text-left"
                                          id={`team-member-card-${i}`}
                                        >
                                          <div className="flex items-center gap-2.5">
                                            {/* Initial Avatar */}
                                            <div className={`h-10 w-10 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${m.bg}`}>
                                              {m.initials}
                                            </div>
                                            <div>
                                              <div className="flex items-center gap-1">
                                                <h5 className="text-[12.5px] font-bold text-gray-900 dark:text-white font-sans">{m.name}</h5>
                                                <span className="h-3.5 w-3.5 bg-blue-500 text-white text-[8px] font-bold rounded-full flex items-center justify-center" title="Verified Recruiter">✓</span>
                                              </div>
                                              <p className="text-[11px] text-gray-400 dark:text-gray-550 font-sans mt-0.5">{m.role}</p>
                                            </div>
                                          </div>

                                          <button
                                            onClick={() => handleCompanyMemberConnect(m.name)}
                                            disabled={connStatus === 'Pending' || connStatus === 'Connected'}
                                            className={`py-1.5 px-3 text-[11px] font-extrabold rounded-lg transition cursor-pointer select-none shrink-0 ${
                                              connStatus === 'Connect'
                                                ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-xs'
                                                : connStatus === 'Pending'
                                                ? 'bg-gray-105 dark:bg-slate-800 text-gray-400 cursor-not-allowed'
                                                : 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/40'
                                            }`}
                                          >
                                            {connStatus === 'Connect' && 'Connect'}
                                            {connStatus === 'Pending' && 'Pending...'}
                                            {connStatus === 'Connected' && 'Connected'}
                                          </button>
                                        </div>
                                      );
                                    })}
                                  </div>
                                )}

                                {/* PAGINATION COMPONENT - screenshot 2 layout */}
                                {totalPages > 1 && (
                                  <div className="flex items-center justify-center gap-1.5 select-none pt-4 border-t border-gray-50 dark:border-slate-800" id="comp-team-pagination">
                                    <button 
                                      onClick={() => setCompanyTeamPage(prev => Math.max(prev - 1, 1))}
                                      disabled={companyTeamPage === 1}
                                      className={`h-7 px-2 text-xs font-bold rounded-md shrink-0 cursor-pointer ${
                                        companyTeamPage === 1 ? 'text-gray-300 dark:text-gray-600 cursor-not-allowed' : 'text-gray-600 dark:text-gray-450 hover:bg-slate-100 dark:hover:bg-slate-800'
                                      }`}
                                    >
                                      &lt;
                                    </button>

                                    {Array.from({ length: totalPages }).map((_, idx) => {
                                      const pageNum = idx + 1;
                                      return (
                                        <button 
                                          key={pageNum}
                                          onClick={() => setCompanyTeamPage(pageNum)}
                                          className={`h-7 w-7 text-xs font-bold rounded-md transition cursor-pointer ${
                                            companyTeamPage === pageNum
                                              ? 'bg-blue-600 text-white'
                                              : 'text-gray-600 dark:text-gray-450 hover:bg-slate-100 dark:hover:bg-slate-800'
                                          }`}
                                        >
                                          {pageNum}
                                        </button>
                                      );
                                    })}

                                    <button 
                                      onClick={() => setCompanyTeamPage(prev => Math.min(prev + 1, totalPages))}
                                      disabled={companyTeamPage === totalPages}
                                      className={`h-7 px-2 text-xs font-bold rounded-md shrink-0 cursor-pointer ${
                                        companyTeamPage === totalPages ? 'text-gray-300 dark:text-gray-600 cursor-not-allowed' : 'text-gray-600 dark:text-gray-450 hover:bg-slate-100 dark:hover:bg-slate-800'
                                      }`}
                                    >
                                      &gt;
                                    </button>
                                  </div>
                                )}
                              </div>
                            )}

                            {/* TAB 2: JOBS */}
                            {companyDetailsTab === 'jobs' && (
                              <div className="flex flex-col gap-3 animate-fade-in" id="comp-tab-jobs">
                                {filteredJobs.length === 0 ? (
                                  <div className="text-center py-10 text-xs text-gray-400 dark:text-gray-500">No active jobs matches your query at {selectedCompany.name}.</div>
                                ) : (
                                  filteredJobs.map((job) => (
                                    <div 
                                      key={job.id} 
                                      className="p-3.5 bg-white dark:bg-[#121A2A]/40 border border-slate-100 dark:border-[#212E4A]/80 hover:border-slate-200 dark:hover:border-slate-700/80 rounded-xl flex items-start sm:items-center justify-between gap-3 text-left transition shadow-xs"
                                      id={`comp-job-card-${job.id}`}
                                    >
                                      <div>
                                        <h5 className="text-xs font-bold text-gray-900 dark:text-white leading-snug font-sans">{job.title}</h5>
                                        <div className="flex flex-wrap items-center gap-2 mt-1.5 select-none">
                                          <span className="text-[10px] text-gray-400 dark:text-gray-505 font-sans flex items-center gap-1">
                                            <MapPin className="h-3 w-3 text-red-400" />
                                            <span>{job.location}</span>
                                          </span>
                                          <span className="text-[10px] text-gray-400 dark:text-gray-500 font-mono">|</span>
                                          <span className="text-[10px] text-gray-550 dark:text-gray-450 font-bold font-sans bg-gray-50 dark:bg-slate-900/60 px-2 py-0.5 rounded-md border border-gray-100 dark:border-slate-800">
                                            {job.type}
                                          </span>
                                          <span className="text-[10px] text-gray-400 dark:text-gray-500 font-mono">|</span>
                                          <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold font-sans">
                                            {job.salary}
                                          </span>
                                        </div>
                                      </div>

                                      <div className="flex flex-col items-end gap-1.5 shrink-0">
                                        <span className="text-[10px] text-gray-400 font-medium font-sans">{job.daysAgo}</span>
                                        <button 
                                          onClick={() => alert(`Applying to ${job.title} at ${selectedCompany.name}. Application proposal successfully transmitted!`)}
                                          className="bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-300 border border-blue-105 dark:border-blue-900/80 py-1 px-3 rounded-lg text-[11px] font-bold cursor-pointer hover:bg-blue-100 dark:hover:bg-blue-950 transition select-none animate-duration-150"
                                        >
                                          Apply Now
                                        </button>
                                      </div>
                                    </div>
                                  ))
                                )}
                              </div>
                            )}

                            {/* TAB 3: HOTLIST */}
                            {companyDetailsTab === 'hotlist' && (
                              <div className="flex flex-col gap-3 animate-fade-in" id="comp-tab-hotlist">
                                {filteredHotlists.length === 0 ? (
                                  <div className="text-center py-10 text-xs text-gray-400 dark:text-gray-500">No hotlist candidates found matching your filter query.</div>
                                ) : (
                                  filteredHotlists.map((c) => (
                                    <div 
                                      key={c.id} 
                                      className="p-3.5 bg-white dark:bg-[#121A2A]/40 border border-slate-100 dark:border-[#212E4A]/80 hover:border-slate-200 dark:hover:border-slate-700/80 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left transition shadow-xs"
                                      id={`comp-hotlist-card-${c.id}`}
                                    >
                                      <div>
                                        <div className="flex items-center gap-2">
                                          <h5 className="text-xs font-black text-gray-950 dark:text-white font-sans">{c.name}</h5>
                                          <span className="bg-blue-50 dark:bg-blue-950/60 border border-blue-100 dark:border-blue-900/60 text-blue-700 dark:text-blue-300 text-[9px] font-bold px-1.5 rounded-md">
                                            {c.visa}
                                          </span>
                                          <span className="text-gray-400 font-mono text-xs">·</span>
                                          <span className="text-gray-500 dark:text-gray-400 text-[10px] font-bold font-sans">{c.exp} Experience</span>
                                        </div>

                                        <p className="text-[11px] text-gray-600 dark:text-gray-405 font-semibold font-sans mt-1.5">{c.title}</p>
                                        
                                        {/* Skills tags */}
                                        <div className="flex flex-wrap gap-1 mt-2">
                                          {c.skills.map((skill, index) => (
                                            <span 
                                              key={index}
                                              className="text-[9px] bg-slate-50 dark:bg-slate-900 text-gray-600 dark:text-gray-400 border border-slate-100 dark:border-slate-800/80 px-1.5 py-0.5 rounded font-mono"
                                            >
                                              {skill}
                                            </span>
                                          ))}
                                        </div>
                                      </div>

                                      <div className="flex sm:flex-col items-end gap-1.5 shrink-0 select-none">
                                        <button 
                                          onClick={() => alert(`Starting RFP submittal workflow for ${c.name}. Complete submittal setup with client requirements.`)}
                                          className="bg-blue-600 hover:bg-blue-700 text-white py-1 px-3 rounded-lg text-[11px] font-bold cursor-pointer transition shadow-xs"
                                        >
                                          Submit Candidate
                                        </button>
                                        <a 
                                          href="#" 
                                          onClick={(e) => { e.preventDefault(); alert(`Downloading resume profile: ${c.resume}`); }}
                                          className="text-[10px] text-blue-600 dark:text-blue-400 hover:underline font-bold font-sans"
                                        >
                                          Download Resume
                                        </a>
                                      </div>
                                    </div>
                                  ))
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                }

                // If no company is selected, render standard grid of staffing companies cards
                const filteredCompanies = companies.filter(comp => {
                  const matchesSearch = comp.name.toLowerCase().includes(companySearchQueryMain.toLowerCase()) || 
                                        comp.logoText.toLowerCase().includes(companySearchQueryMain.toLowerCase());
                  if (!matchesSearch) return false;
                  if (companyFilterSize === 'large') return comp.teamCount >= 150;
                  if (companyFilterSize === 'mid') return comp.teamCount >= 120 && comp.teamCount < 150;
                  if (companyFilterSize === 'active') return comp.jobsCount > 0;
                  return true;
                });

                const getCompanyGradient = (id: string): string => {
                  switch (id) {
                    case 'comp-1': return 'from-purple-600 to-indigo-600';
                    case 'comp-2': return 'from-blue-600 to-cyan-500';
                    case 'comp-3': return 'from-emerald-600 to-teal-500';
                    case 'comp-4': return 'from-rose-500 to-orange-500';
                    case 'comp-5': return 'from-amber-500 to-yellow-500';
                    case 'comp-6': return 'from-teal-600 to-cyan-500';
                    default: return 'from-indigo-500 to-teal-400';
                  }
                };

                const getCompanySpecialties = (id: string): string[] => {
                  switch (id) {
                    case 'comp-1': return ['Full-Stack', 'Data Eng', 'Workday'];
                    case 'comp-2': return ['Cloud Sec', 'Java/Spring', 'SaaS'];
                    case 'comp-3': return ['React SPAs', 'Backend MS', 'Agile'];
                    case 'comp-4': return ['Digital Strategy', 'Salesforce', 'BI'];
                    case 'comp-5': return ['Staffing Partner', 'Direct Hire', 'DevOps'];
                    case 'comp-6': return ['Product Advisory', 'Kubernetes', 'Cyber'];
                    default: return ['SaaS', 'Cloud', 'Java'];
                  }
                };

                return (
                  <div className="flex flex-col gap-6" id="explore-companies-wrapper">
                    {/* Premium Glassmorphic Hero Center */}
                    <div className="relative bg-gradient-to-br from-slate-900 via-slate-950 to-[#0A0F11] rounded-2xl border border-slate-800 p-6 sm:p-8 text-left overflow-hidden shadow-2xl" id="explore-companies-banner">
                      {/* Grid Line Accents */}
                      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
                      {/* Ambient light flares */}
                      <div className="absolute -top-12 -right-12 h-44 w-44 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />
                      <div className="absolute -bottom-16 -left-16 h-44 w-44 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />

                      <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                        <div className="max-w-xl">
                          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-full text-[10px] font-bold uppercase tracking-wider mb-3">
                            <Sparkles className="h-3.5 w-3.5" />
                            <span>Vetted Partners Ecosystem</span>
                          </div>
                          <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight font-display leading-tight">
                            Explore Technical Resource Agencies
                          </h3>
                          <p className="text-xs sm:text-sm text-gray-450 dark:text-gray-400 mt-2 font-sans max-w-lg leading-relaxed">
                            Connect with validated, elite bench vendor staffing firms. Gain instant live insights into talent hotlists, local delivery metrics, and fast-response recruiters.
                          </p>
                        </div>

                        {/* Live Counter badging */}
                        <div className="grid grid-cols-3 gap-3 bg-white/5 border border-white/10 p-3.5 rounded-xl text-center backdrop-blur-xs select-none shrink-0" id="live-platform-stats">
                          <div>
                            <p className="text-base sm:text-lg font-black text-blue-400 leading-none">14</p>
                            <p className="text-[9px] text-gray-500 uppercase font-semibold mt-1.5">Vetted Firms</p>
                          </div>
                          <div className="border-x border-white/10 px-3">
                            <p className="text-base sm:text-lg font-black text-emerald-400 leading-none">1,280</p>
                            <p className="text-[9px] text-gray-500 uppercase font-semibold mt-1.5">Live Bench</p>
                          </div>
                          <div>
                            <p className="text-base sm:text-lg font-black text-purple-400 leading-none">45</p>
                            <p className="text-[9px] text-gray-500 uppercase font-semibold mt-1.5">Hot Roles</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Integrated Control Panel (Search + Size Filters) */}
                    <div className="bg-white dark:bg-[#0A1630] border border-gray-100 dark:border-slate-800 p-4 rounded-2xl shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4 text-left" id="companies-controls-bar">
                      {/* Left: Input Text Filter */}
                      <div className="relative w-full md:w-80" id="companies-name-search">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400 dark:text-gray-500" />
                        <input 
                          type="text" 
                          value={companySearchQueryMain}
                          onChange={(e) => setCompanySearchQueryMain(e.target.value)}
                          placeholder="Search partners by name, keyword..."
                          className="w-full pl-9 pr-8 py-2 bg-slate-50 dark:bg-[#121A26] border border-gray-200 dark:border-slate-800 rounded-full text-xs placeholder-gray-400 dark:placeholder-gray-500 text-gray-850 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                        />
                        {companySearchQueryMain && (
                          <button 
                            onClick={() => setCompanySearchQueryMain('')}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-350 cursor-pointer"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        )}
                      </div>

                      {/* Right: Modern Filter Capsules Row */}
                      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 shrink-0" id="companies-filter-capsules">
                        <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mr-1.5 hidden sm:inline">Scale:</span>
                        
                        <button 
                          onClick={() => setCompanyFilterSize('all')}
                          className={`px-3 py-1.5 text-xs font-bold rounded-full border transition cursor-pointer shrink-0 ${
                            companyFilterSize === 'all'
                              ? 'bg-blue-600 border-blue-600 text-white shadow-xs'
                              : 'bg-white hover:bg-gray-50 dark:bg-slate-900 dark:hover:bg-slate-800 border-gray-200 dark:border-slate-850 text-gray-600 dark:text-gray-300'
                          }`}
                        >
                          All Partners
                        </button>

                        <button 
                          onClick={() => setCompanyFilterSize('large')}
                          className={`px-3 py-1.5 text-xs font-bold rounded-full border transition cursor-pointer shrink-0 ${
                            companyFilterSize === 'large'
                              ? 'bg-blue-600 border-blue-600 text-white shadow-xs'
                              : 'bg-white hover:bg-gray-50 dark:bg-slate-900 dark:hover:bg-slate-800 border-gray-200 dark:border-slate-850 text-gray-600 dark:text-gray-200'
                          }`}
                        >
                          Enterprise (150+)
                        </button>

                        <button 
                          onClick={() => setCompanyFilterSize('mid')}
                          className={`px-3 py-1.5 text-xs font-bold rounded-full border transition cursor-pointer shrink-0 ${
                            companyFilterSize === 'mid'
                              ? 'bg-blue-600 border-blue-600 text-white shadow-xs'
                              : 'bg-white hover:bg-gray-50 dark:bg-slate-900 dark:hover:bg-slate-800 border-gray-200 dark:border-slate-850 text-gray-600 dark:text-gray-200'
                          }`}
                        >
                          Mid-Size (120-150)
                        </button>

                        <button 
                          onClick={() => setCompanyFilterSize('active')}
                          className={`px-3 py-1.5 text-xs font-bold rounded-full border transition cursor-pointer shrink-0 ${
                            companyFilterSize === 'active'
                              ? 'bg-blue-600 border-blue-600 text-white shadow-xs'
                              : 'bg-white hover:bg-gray-50 dark:bg-slate-900 dark:hover:bg-slate-800 border-gray-200 dark:border-slate-850 text-gray-600 dark:text-gray-200'
                          }`}
                        >
                          With Active Jobs
                        </button>
                      </div>
                    </div>

                    {/* Grid Staffing Company Cards - Bento Styling */}
                    {filteredCompanies.length === 0 ? (
                      <div className="bg-white dark:bg-[#0A1630] border border-gray-100 dark:border-slate-800 rounded-3xl p-12 text-center flex flex-col items-center justify-center gap-3 animate-fade-in" id="companies-empty-state">
                        <div className="bg-slate-50 dark:bg-slate-900/60 p-4 rounded-full text-gray-400 dark:text-gray-500 mb-1">
                          <Users className="h-8 w-8" />
                        </div>
                        <h4 className="text-base font-bold text-gray-900 dark:text-white">No Staffing Partners Found</h4>
                        <p className="text-xs text-gray-400 max-w-sm mx-auto leading-relaxed">
                          We couldn't find any partners matching your search query or filter criteria. Try expanding your search terms or clearing constraints.
                        </p>
                        <button 
                          onClick={() => { setCompanySearchQueryMain(''); setCompanyFilterSize('all'); }}
                          className="mt-3 text-xs font-bold text-blue-650 hover:text-blue-500 transition-colors cursor-pointer"
                        >
                          Reset Filters & Search
                        </button>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-5" id="companies-cards-grid">
                        {filteredCompanies.map((comp) => {
                          const specialties = getCompanySpecialties(comp.id);
                          const grad = getCompanyGradient(comp.id);
                          return (
                            <div 
                              key={comp.id} 
                              className="group bg-white dark:bg-[#0A1630] border border-gray-100 dark:border-slate-800/80 rounded-2xl shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden text-left min-h-[320px]"
                              id={`company-card-${comp.id}`}
                            >
                              {/* Top Color Accent Line block */}
                              <div className={`h-1.5 w-full bg-gradient-to-r ${grad}`} />
                              
                              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                                <div>
                                  {/* Header: Logo + Vetted Badge indicator or Custom verified checkmark */}
                                  <div className="flex items-start justify-between gap-3">
                                    <div className={`h-12 w-12 rounded-xl ${comp.logoBg} font-black text-base flex items-center justify-center shadow-md transform transition group-hover:scale-105 duration-300`}>
                                      {comp.logoText}
                                    </div>
                                    
                                    {/* High-end badge */}
                                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400 rounded-full text-[9px] font-bold border border-blue-150/40 dark:border-blue-900/40 shrink-0">
                                      <UserCheck className="h-3 w-3 inline text-blue-550 dark:text-blue-400" />
                                      <span>Partner</span>
                                    </span>
                                  </div>

                                  {/* Title & Location details */}
                                  <div className="mt-4">
                                    <h4 className="text-base font-extrabold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-snug tracking-tight font-display">
                                      {comp.name}
                                    </h4>
                                    <p className="text-[11px] text-gray-400 dark:text-gray-500 font-semibold mt-1 flex items-center gap-1 font-sans">
                                      <MapPin className="h-3.5 w-3.5 text-rose-500/80" />
                                      <span>USA & Off-Shore Nodes</span>
                                    </p>
                                  </div>

                                  {/* Specialty Badges - Recruiter quick insights */}
                                  <div className="flex flex-wrap gap-1 mt-3.5">
                                    {specialties.map((spec, sIdx) => (
                                      <span 
                                        key={sIdx}
                                        className="text-[10px] font-semibold px-2 py-0.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-gray-600 dark:text-gray-400 rounded-md transition duration-150"
                                      >
                                        {spec}
                                      </span>
                                    ))}
                                  </div>

                                  {/* Split Grid metrics block */}
                                  <div className="grid grid-cols-3 gap-1 border border-gray-100 dark:border-slate-800 rounded-xl bg-slate-50/50 dark:bg-slate-900/30 p-2.5 mt-4 text-center select-none" id="comp-grid-mini-stats">
                                    <div className="border-r border-gray-100 dark:border-slate-800 last:border-none py-0.5">
                                      <p className="text-xs font-black text-blue-600 dark:text-blue-400 leading-none">{comp.teamCount}</p>
                                      <p className="text-[9px] text-gray-400 dark:text-gray-500 uppercase font-medium mt-1 font-sans">Team</p>
                                    </div>
                                    <div className="border-r border-gray-100 dark:border-slate-800 last:border-none py-0.5">
                                      <p className="text-xs font-black text-emerald-600 dark:text-emerald-400 leading-none">{comp.jobsCount}</p>
                                      <p className="text-[9px] text-gray-400 dark:text-gray-500 uppercase font-medium mt-1 font-sans">Jobs</p>
                                    </div>
                                    <div className="border-r border-gray-100 dark:border-slate-800 last:border-none py-0.5">
                                      <p className="text-xs font-black text-purple-600 dark:text-purple-400 leading-none">{comp.hotlistCount}</p>
                                      <p className="text-[9px] text-gray-400 dark:text-gray-500 uppercase font-medium mt-1 font-sans">Hotlist</p>
                                    </div>
                                  </div>
                                </div>

                                {/* Custom tactility View Details anchor */}
                                <button 
                                  onClick={() => { setSelectedCompany(comp); setCompanyDetailsTab('team'); setCompanySearchQuery(''); setCompanyTeamPage(1); }}
                                  className="w-full mt-2.5 bg-slate-50 dark:bg-slate-900/60 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 text-slate-800 dark:text-slate-200 text-xs font-bold py-2.5 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 group-hover:shadow-md animate-duration-150"
                                >
                                  <span>View Network Profile</span>
                                  <ChevronRight className="h-4 w-4 transform transition-transform group-hover:translate-x-1 duration-200" />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>
          )}

          {/* TAB 5: MY JOBS VIEW / MY HOTLIST */}
          {activeTab === 'jobs' && (
            currentRole === 'Bench Sales' ? (
              <MyHotlist 
                candidates={candidates}
                pendingApprovals={employerCandidateApprovals}
                onActivateApprovedCandidate={handleActivateApprovedCandidate}
                onAddCandidateClick={() => {
                  setPrefilledOnboardCandidate(null);
                  setActiveTab('onboard-candidate');
                }}
                onMarketApprovedCandidate={(approvedCand) => {
                  setPrefilledOnboardCandidate(approvedCand);
                  setActiveTab('onboard-candidate');
                }}
                onEditCandidate={(candidate) => {
                  setEditingCandidate(candidate);
                  setActiveTab('edit-candidate');
                }}
                onUpdateCandidate={(updatedCand) => setCandidates(prev => prev.map(c => c.id === updatedCand.id ? updatedCand : c))}
                onDeleteCandidate={(deletedId) => setCandidates(prev => prev.filter(c => c.id !== deletedId))}
                onNavigateToJobMatches={handleNavigateToJobMatches}
              />
            ) : (
              <div className="flex flex-col gap-5 animate-fade-in" id="jobs-view-panel">
                
                {/* Stats Summary Panel */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 bg-white dark:bg-[#0A1630] p-4.5 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm text-center select-none" id="my-jobs-stats-panel">
                  <div className="border-r border-gray-50 dark:border-slate-800 py-1.5 text-left pl-2">
                    <p className="text-[10px] uppercase tracking-wider font-bold text-gray-400 dark:text-gray-500">Total Jobs</p>
                    <p className="text-xl font-bold font-sans mt-1 text-gray-800 dark:text-white">{jobs.length}</p>
                  </div>
                  <div className="border-r border-gray-50 dark:border-slate-800 py-1.5 text-left pl-2">
                    <p className="text-[10px] uppercase tracking-wider font-bold text-gray-400 dark:text-gray-500">Total Job Views</p>
                    <p className="text-xl font-bold font-sans mt-1 text-blue-600 dark:text-blue-400">341</p>
                  </div>
                  <div className="border-r border-gray-50 dark:border-slate-800 py-1.5 text-left pl-2">
                    <p className="text-[10px] uppercase tracking-wider font-bold text-gray-400 dark:text-gray-500">Applications</p>
                    <p className="text-xl font-bold font-sans mt-1 text-emerald-600 dark:text-emerald-400">42</p>
                  </div>
                  <div className="py-1.5 text-left pl-2">
                    <p className="text-[10px] uppercase tracking-wider font-bold text-gray-400 dark:text-gray-500">Active Searches</p>
                    <p className="text-xl font-bold font-sans mt-1 text-orange-605 text-orange-600 dark:text-orange-400">
                      {jobs.filter(j => j.status === 'Active').length}
                    </p>
                  </div>
                </div>

                {/* Jobs Table List */}
                <div className="bg-white dark:bg-[#0A1630] rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm overflow-hidden text-left" id="my-jobs-container">
                  <div className="px-5 py-4 border-b border-gray-100 dark:border-slate-800 flex items-center justify-between">
                    <h3 className="text-sm font-bold text-gray-800 dark:text-white font-display">My Active Job Requirements</h3>
                    <button 
                      onClick={() => setActiveTab('post-job')}
                      className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-1.5 px-3.5 rounded-lg transition shadow-xs cursor-pointer select-none"
                    >
                      + Add Job Requirement
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr className="bg-gray-50/60 dark:bg-slate-900/60 border-b border-gray-100 dark:border-slate-800 select-none">
                          <th className="px-5 py-3 text-[10.5px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest text-left">Requirement Title</th>
                          <th className="px-5 py-3 text-[10.5px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest text-left">Company</th>
                          <th className="px-5 py-3 text-[10.5px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest text-center">Status</th>
                          <th className="px-5 py-3 text-[10.5px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest text-center">Views</th>
                          <th className="px-5 py-3 text-[10.5px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest text-center">Applications</th>
                          <th className="px-5 py-3 text-[10.5px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest text-left">Who Selected</th>
                          <th className="px-5 py-3 text-[10.5px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-50 dark:divide-slate-800/80">
                        {jobs.map((job) => {
                          const selectedCand = job.filledCandidate ? {
                            name: job.filledCandidate.name,
                            id: job.filledCandidate.id,
                            stage: 'Placed',
                            isPlaced: true
                          } : job.isFilled ? {
                            name: 'Ravi Kumar',
                            id: 'HPSLS13VI',
                            stage: 'Placed',
                            isPlaced: true
                          } : job.applicantsList?.find(a => a.stage === 'Placed') ? {
                            name: job.applicantsList.find(a => a.stage === 'Placed')!.name,
                            id: job.applicantsList.find(a => a.stage === 'Placed')!.id,
                            stage: 'Placed',
                            isPlaced: true
                          } : job.applicantsList && job.applicantsList.length > 0 ? {
                            name: job.applicantsList[0].name,
                            id: job.applicantsList[0].id,
                            stage: job.applicantsList[0].stage,
                            isPlaced: false
                          } : null;

                          return (
                            <tr key={job.id} className="hover:bg-gray-50/20 dark:hover:bg-slate-800/30 transition">
                              <td className="px-5 py-3.5 text-xs font-bold text-gray-800 dark:text-white font-sans">{job.title}</td>
                              <td className="px-5 py-3.5 text-xs text-gray-650 dark:text-gray-400 font-sans">{job.company} | {job.location}</td>
                              <td className="px-5 py-3.5 text-center">
                                <span className={`inline-block text-[9px] font-bold px-2 py-0.5 rounded-full ${
                                  job.status === 'Active' 
                                    ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/50' 
                                    : 'bg-gray-200 dark:bg-slate-800 text-gray-600 dark:text-gray-300'
                                }`}>
                                  {job.status}
                                </span>
                              </td>
                              <td className="px-5 py-3.5 text-center text-xs font-mono font-bold text-gray-500 dark:text-gray-400">{job.views}</td>
                              <td className="px-5 py-3.5 text-center">
                                <button
                                  onClick={() => {
                                    setViewingJobApplicants(job);
                                    setTargetCandidateForModal(undefined);
                                  }}
                                  title="Click to view applicants and requisition pipeline card"
                                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/50 text-xs font-mono font-bold transition cursor-pointer shadow-2xs group"
                                >
                                  <Users className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform" />
                                  <span>{job.applications}</span>
                                </button>
                              </td>
                              <td className="px-5 py-3.5 text-left">
                                {selectedCand ? (
                                  <button
                                    onClick={() => {
                                      setViewingJobApplicants(job);
                                      setTargetCandidateForModal(selectedCand.name);
                                    }}
                                    title={`Click to view ${selectedCand.name}'s status and roadmap in pop-up`}
                                    className="group flex items-center gap-2 text-left hover:opacity-90 transition cursor-pointer"
                                  >
                                    <div className={`h-6 w-6 rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0 shadow-2xs ${
                                      selectedCand.isPlaced ? 'bg-emerald-600' : 'bg-blue-600'
                                    }`}>
                                      {selectedCand.name.split(' ').map(n => n[0]).join('')}
                                    </div>
                                    <div className="min-w-0">
                                      <div className="flex items-center gap-1.5 flex-wrap">
                                        <span className="text-xs font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                          {selectedCand.name}
                                        </span>
                                        <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded-full inline-flex items-center gap-0.5 ${
                                          selectedCand.isPlaced 
                                            ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/80' 
                                            : selectedCand.stage === 'Offer'
                                            ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800/80'
                                            : 'bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800/80'
                                        }`}>
                                          {selectedCand.isPlaced && <CheckCircle2 className="h-2.5 w-2.5" />}
                                          {selectedCand.stage}
                                        </span>
                                      </div>
                                      <span className="text-[10px] text-blue-600 dark:text-blue-400 group-hover:underline block leading-none mt-0.5">
                                        View Status & Roadmap →
                                      </span>
                                    </div>
                                  </button>
                                ) : (
                                  <button
                                    onClick={() => {
                                      setViewingJobApplicants(job);
                                      setTargetCandidateForModal(undefined);
                                    }}
                                    className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition cursor-pointer"
                                    title="Click to view applicants and select candidate"
                                  >
                                    <span className="text-gray-400 dark:text-gray-500 italic">None</span>
                                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 border border-blue-200/50 dark:border-blue-900/50">
                                      + Select
                                    </span>
                                  </button>
                                )}
                              </td>
                              <td className="px-5 py-3.5 text-right">
                                <button 
                                  onClick={() => setEditingJob(job)}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white text-xs font-bold transition shadow-2xs hover:border-gray-300 cursor-pointer"
                                >
                                  <Eye className="h-3.5 w-3.5 text-gray-500" />
                                  <span>Edit / View</span>
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )
          )}

          {/* TAB 6: MY APPLICATIONS / MY APPLICANTS VIEW */}
          {activeTab === 'applications' && (
            currentRole === 'Job Seeker' ? (
              <div className="bg-white dark:bg-[#0A1630] rounded-2xl border border-gray-100 dark:border-slate-800 p-8 text-center animate-fade-in flex flex-col items-center justify-center gap-3.5" id="applications-view-panel">
                <div className="h-14 w-14 rounded-full bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                  <FileText className="h-7 w-7" />
                </div>
                <div className="max-w-md">
                  <h3 className="text-sm font-bold text-gray-900 dark:text-white font-display">My Applications</h3>
                  <p className="text-xs text-gray-400 dark:text-gray-400 mt-1 font-sans">Track your applied roles.</p>
                </div>
              </div>
            ) : currentRole === 'Recruiter' ? (
              <RecruiterApplicants 
                jobs={jobs} 
                initialSelectedJobId={activeApplicantJobId}
                onUpdateJob={(updatedJob) => {
                  setJobs(prev => prev.map(j => j.id === updatedJob.id ? updatedJob : j));
                }} 
                onDispatchChatInvite={(invitePayload) => {
                  const now = new Date();
                  const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                  const newThread: RecruiterChatThread = {
                    id: `thread-${Date.now()}`,
                    recruiterName: recruiterProfile.name || 'Sarah Jenkins',
                    recruiterTitle: 'Lead Technical Recruiter',
                    recruiterCompany: recruiterProfile.company || 'KyConnect Enterprise Partners',
                    recruiterVerified: true,
                    candidateName: invitePayload.applicantName,
                    candidateId: invitePayload.applicantId,
                    jobReference: {
                      id: `job-${Date.now()}`,
                      title: invitePayload.jobTitle,
                      location: 'Remote/Hybrid'
                    },
                    initializedAt: 'Today, ' + timeStr,
                    lastMessageAt: timeStr,
                    status: 'active',
                    unread: true,
                    messages: [
                      {
                        id: `msg-${Date.now()}`,
                        sender: 'recruiter',
                        text: invitePayload.message,
                        timestamp: timeStr,
                        isInitialInquiry: true
                      }
                    ]
                  };
                  setRecruiterThreads(prev => [newThread, ...prev]);
                }}
              />
            ) : (
              <SubmissionsPipeline jobs={jobs} />
            )
          )}

          {/* TAB 7: MY SAVED ITEMS VIEW */}
          {activeTab === 'saved' && (
            <div className="flex flex-col gap-5 animate-fade-in" id="saved-view-panel">
              <div className="bg-white dark:bg-[#0A1630] rounded-2xl border border-gray-100 dark:border-slate-800 p-5 text-left" id="saved-banner-card">
                <h3 className="text-base font-bold text-gray-900 dark:text-white font-display">My Saved Hotlist Portfolios</h3>
                <p className="text-xs text-gray-400 dark:text-gray-400 mt-1 font-sans">Bookmarked candidate profiles saved for instant client matching queues.</p>
              </div>

              {candidates.filter(c => c.isSaved).length === 0 ? (
                <div className="bg-white dark:bg-[#0A1630] rounded-2xl border border-gray-100 dark:border-slate-800 p-12 text-center flex flex-col items-center justify-center gap-3 animate-fade-in" id="saved-empty-state">
                  <div className="h-12 w-12 rounded-full bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-1">
                    <Bookmark className="h-5 w-5" />
                  </div>
                  <h4 className="text-sm font-bold text-gray-800 dark:text-white">Nothing Bookmarked Yet</h4>
                  <p className="text-xs text-gray-400 dark:text-gray-400 max-w-sm font-sans">Bookmark candidates while reading the Home Feed or searching active profiles to review them here.</p>
                  <button 
                    onClick={() => setActiveTab('home')}
                    className="mt-1 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-2 px-4 rounded-xl cursor-pointer transition select-none font-sans"
                  >
                    Browse Home Feed
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4" id="saved-cards-view">
                  {candidates.filter(c => c.isSaved).map((cand) => (
                    <div 
                      key={cand.id} 
                      className="bg-white dark:bg-[#0A1630] border border-gray-100 dark:border-slate-800 rounded-2xl p-4.5 shadow-sm text-left flex flex-col justify-between gap-4"
                      id={`saved-card-${cand.id}`}
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex items-center gap-2.5">
                          <div className="h-9 w-9 bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-400 rounded-full flex items-center justify-center text-xs font-bold">
                            {cand.id.substring(0, 4)}
                          </div>
                          <div>
                            <span className="text-[9px] bg-gray-50 dark:bg-slate-800 text-gray-400 dark:text-gray-400 font-bold px-1.5 rounded font-mono">ID: {cand.id}</span>
                            <h4 className="text-xs font-bold text-gray-900 dark:text-white mt-0.5 font-display">{cand.jobTitle}</h4>
                          </div>
                        </div>
                        <button 
                          onClick={() => handleToggleSaveCandidate(cand.id)}
                          className="text-blue-600 dark:text-blue-450 hover:text-red-650 transition pointer"
                        >
                          <Bookmark className="h-4.5 w-4.5 fill-blue-600 dark:fill-blue-500 text-blue-600 dark:text-blue-450" />
                        </button>
                      </div>

                      <div className="text-[11px] text-gray-500 dark:text-gray-400 border-t border-gray-50 dark:border-slate-800/80 pt-2.5 flex flex-wrap gap-2 font-sans">
                        <span>XP: {cand.experienceYears} Yrs</span>
                        <span>•</span>
                        <span>Visa: {cand.visaStatus}</span>
                      </div>

                      <button 
                        onClick={() => setSelectedCandidateId(cand.id)}
                        className="w-full bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/60 hover:bg-blue-100 dark:hover:bg-blue-950/80 text-blue-700 dark:text-blue-350 text-xs font-bold py-2 rounded-xl cursor-pointer transition text-center"
                      >
                        Launch Resume Detail
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 9: INCOMING PARTNER REQUESTS VIEW */}
          {activeTab === 'requests' && (
            <div className="flex flex-col gap-5 animate-fade-in" id="requests-view-panel">
              {/* Requests Header component */}
              <div className="bg-white dark:bg-[#0A1630] rounded-2xl border border-gray-100 dark:border-slate-800 p-5 text-left" id="requests-banner-card">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-base font-bold text-gray-900 dark:text-white font-display">Requests & Submittals Center</h3>
                    <p className="text-xs text-gray-400 dark:text-gray-400 mt-1 font-sans">Manage active submittal proposals, candidate reviews, and team partnership requests in your workspace.</p>
                  </div>
                  <div className="shrink-0 flex items-center gap-1.5 bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-400 px-3.5 py-1.5 rounded-xl border border-blue-100 dark:border-blue-900 font-bold text-xs select-none">
                    <UserCheck className="h-4 w-4" />
                    <span>{incomingRequests.filter(r => r.status === 'Pending').length} Pending Requests</span>
                  </div>
                </div>
              </div>

              {/* Grid of requests cards */}
              <div className="flex flex-col gap-4" id="requests-cards-list">
                {incomingRequests.map((req) => (
                  <div 
                    key={req.id} 
                    className="bg-white dark:bg-[#0A1630] border border-gray-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm text-left flex flex-col md:flex-row md:items-center justify-between gap-5 transition hover:shadow-md cursor-pointer hover:border-blue-300 dark:hover:border-blue-700/50"
                    id={`request-item-${req.id}`}
                    onClick={() => {
                      if (req.candidateId !== '-') {
                        setSelectedCandidateId(req.candidateId);
                      }
                    }}
                  >
                    <div className="flex items-start gap-4">
                      {/* Left icon wrapper */}
                      <div className={`h-11 w-11 shrink-0 rounded-xl flex items-center justify-center ${
                        req.status === 'Accepted' 
                          ? 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/50' 
                          : req.status === 'Declined' 
                          ? 'bg-rose-50 dark:bg-rose-955/20 text-rose-600 dark:text-rose-450 border border-rose-200 dark:border-rose-900/50'
                          : 'bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-900/50'
                      }`}>
                        <UserCheck className="h-5 w-5" />
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center flex-wrap gap-2 select-none">
                          <span className="text-[10px] bg-gray-50 dark:bg-slate-800 text-gray-500 dark:text-gray-400 font-bold px-1.5 py-0.2 rounded font-mono">
                            ID: {req.id}
                          </span>
                          <span className="text-[10px] bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 font-bold px-2 py-0.5 rounded-md">
                            {req.type}
                          </span>
                          <span className="text-[10px] text-gray-400 dark:text-gray-500 font-medium font-sans">
                            {req.timestamp}
                          </span>
                        </div>

                        <h4 className="text-sm font-bold text-gray-900 dark:text-white mt-2 font-display">
                          {req.sender} <span className="font-semibold text-gray-500 dark:text-gray-400 font-sans">at {req.company}</span>
                        </h4>

                        {req.candidateId !== '-' && (
                          <div className="mt-1 text-xs font-sans">
                            <span className="font-bold text-gray-400 dark:text-gray-500">Candidate: </span>
                            <span className="text-blue-600 dark:text-blue-300 font-semibold hover:underline">{req.candidateName}</span> 
                            <span className="text-gray-400 dark:text-gray-500 font-mono text-[10px] ml-1">({req.candidateId})</span>
                          </div>
                        )}

                        {req.targetJob && req.targetJob !== 'N/A' && (
                          <div className="mt-0.5 text-xs font-sans">
                            <span className="font-bold text-gray-400 dark:text-gray-500">Target Job: </span>
                            <span className="text-gray-800 dark:text-gray-200 font-medium">{req.targetJob}</span> 
                          </div>
                        )}

                        <p className="text-xs text-gray-600 dark:text-gray-305 mt-2 leading-relaxed font-sans">
                          {req.details}
                        </p>
                      </div>
                    </div>

                    {/* Interactive Accept Decline Action States */}
                    <div className="flex items-center gap-2 md:self-center">
                      {req.status === 'Pending' ? (
                        <>
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              handleUpdateRequestStatus(req.id, 'Declined');
                            }}
                            className="bg-gray-100 dark:bg-slate-800 hover:bg-rose-50 dark:hover:bg-rose-955/40 text-gray-600 dark:text-gray-300 hover:text-rose-700 dark:hover:text-rose-400 font-bold text-xs px-4 py-2 rounded-xl transition cursor-pointer select-none"
                          >
                            Decline
                          </button>
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              handleUpdateRequestStatus(req.id, 'Accepted');
                            }}
                            className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4.5 py-2 rounded-xl transition cursor-pointer select-none shadow-md shadow-blue-500/10"
                          >
                            Accept Submittal
                          </button>
                        </>
                      ) : (
                        <div className={`text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1.5 select-none ${
                          req.status === 'Accepted'
                            ? 'bg-emerald-50 dark:bg-emerald-950/35 text-emerald-700 dark:text-emerald-450 border border-emerald-200 dark:border-emerald-900/50'
                            : 'bg-gray-100 dark:bg-slate-800 text-gray-500 dark:text-gray-400'
                        }`}>
                          <span className="h-1.5 w-1.5 rounded-full bg-current" />
                          {req.status === 'Accepted' ? 'Accepted & Added' : 'Declined'}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 8: CHATS (MESSAGING PANEL - REPURPOSED FOR ALL ROLES INCLUDING JOB SEEKER) */}
          {(activeTab === 'chats' || activeTab === 'seeker-chats') && (
            <ChatPanel 
              onPostJobClick={() => setActiveTab(currentRole === 'Bench Sales' ? 'onboard-candidate' : 'post-job')} 
              directChatTarget={directChatTarget}
              onClearDirectChatTarget={() => setDirectChatTarget(null)}
              currentRole={currentRole}
              initialSeekerThreadId={selectedChatThreadId}
            />
          )}

          {/* TAB 9: DETAILED CREATE JOB POSTING VIEW */}
          {activeTab === 'post-job' && (
            <CreateJobPosting 
              onPostJob={handlePostJob} 
              onCancel={() => setActiveTab('jobs')} 
            />
          )}

          {/* TAB 9B: ONBOARD CANDIDATE VIEW */}
          {activeTab === 'onboard-candidate' && (
            <OnboardCandidate 
              initialData={prefilledOnboardCandidate}
              onSubmitForApproval={(approvalItem) => {
                setEmployerCandidateApprovals(prev => [approvalItem, ...prev]);
              }}
              onOnboardCandidate={(newCandidate) => {
                setCandidates(prev => [newCandidate, ...prev]);
                setPrefilledOnboardCandidate(null);
                setActiveTab(currentRole === 'Bench Sales' ? 'jobs' : 'home');
              }} 
              onCancel={() => {
                setPrefilledOnboardCandidate(null);
                setActiveTab(currentRole === 'Bench Sales' ? 'jobs' : 'home');
              }} 
            />
          )}

          {/* TAB 9C: EDIT CANDIDATE DETAILS VIEW */}
          {activeTab === 'edit-candidate' && (
            <EditCandidate 
              candidate={editingCandidate}
              onSaveCandidate={(updatedCandidate) => {
                setCandidates(prev => prev.map(c => c.id === updatedCandidate.id ? updatedCandidate : c));
                setActiveTab(currentRole === 'Bench Sales' ? 'jobs' : 'home');
              }}
              onCancel={() => {
                setActiveTab(currentRole === 'Bench Sales' ? 'jobs' : 'home');
              }}
            />
          )}

          {/* TAB 10: JOB SEEKER DASHBOARDS */}
          {activeTab.startsWith('seeker-') && activeTab !== 'seeker-chats' && (
            <JobSeekerDashboard 
              activeTab={activeTab} 
              setActiveTab={setActiveTab} 
              theme={theme}
              seekerVerificationStatus={seekerVerificationStatus}
              setSeekerVerificationStatus={setSeekerVerificationStatus}
              seekerAssessmentsCompleted={seekerAssessmentsCompleted}
              setSeekerAssessmentsCompleted={setSeekerAssessmentsCompleted}
              assessmentTests={assessmentTests}
              setAssessmentTests={setAssessmentTests}
              seekerProfileData={seekerProfileData}
              seekerSignupType={seekerSignupType}
              setSeekerSignupType={setSeekerSignupType}
              recruiterThreads={recruiterThreads}
              onOpenChatModal={(threadId) => {
                if (threadId) setSelectedChatThreadId(threadId);
                setActiveTab('seeker-chats');
              }}
            />
          )}

          {/* TAB 11: NEW ENTERPRISE DASHBOARDS */}
          {activeTab === 'employer-admin' && (
            <EmployerAdminDashboard 
              onNavigateTab={setActiveTab}
              candidates={employerCandidateApprovals}
              onUpdateCandidate={handleUpdateEmployerCandidate}
              onAddCandidate={(newC) => setEmployerCandidateApprovals(prev => [newC, ...prev])}
            />
          )}
          {activeTab === 'employer-candidates' && (
            <EmployerCandidateApprovals 
              candidates={employerCandidateApprovals}
              onUpdateCandidate={handleUpdateEmployerCandidate}
              onAddCandidate={(newC) => setEmployerCandidateApprovals(prev => [newC, ...prev])}
            />
          )}
          {activeTab === 'employer-jobs' && <EmployerJobs />}
          {activeTab === 'employer-clients' && (
            <EmployerClients 
              clients={clientAccounts}
              onAddClient={(newCli) => setClientAccounts(prev => [newCli, ...prev])}
              onUpdateClient={(upCli) => setClientAccounts(prev => prev.map(c => c.id === upCli.id ? upCli : c))}
            />
          )}
          {activeTab === 'employer-team' && <EmployerTeam />}
          {activeTab === 'employer-subscription' && (
            <EmployerSubscription onNavigateToTeam={() => setActiveTab('employer-team')} />
          )}
          
          {activeTab === 'hiring-manager' && <HiringManagerDashboard />}
          {activeTab === 'manager-shortlists' && <ManagerShortlists />}
          {activeTab === 'manager-scorecards' && <ManagerScorecards />}
          
          {activeTab === 'end-client' && <EndClientDashboard />}
          {activeTab === 'client-reqs' && <ClientReqs />}
          {activeTab === 'client-vendors' && <ClientVendors />}
          {activeTab === 'client-timesheets' && <ClientTimesheets />}
          
          {activeTab === 'platform-admin' && <PlatformAdminDashboard />}
          {activeTab === 'admin-trust' && <AdminTrust />}
          {activeTab === 'admin-disputes' && <AdminDisputes />}

          {activeTab === 'notifications' && <NotificationsCenter />}
          {activeTab === 'settings' && <SettingsPage />}
          {activeTab === 'analytics' && <AnalyticsReports />}
          {activeTab === 'help' && <HelpSupport />}
          {activeTab === 'documents' && <DocumentsVault />}

        </div>

        {/* Right column sidebar (AI matching system & candidate recommendations) */}
        {activeTab === 'home' && (
          <div 
            className="w-full lg:w-80 shrink-0 lg:sticky lg:top-[76px] lg:h-[calc(100vh-100px)] lg:overflow-hidden lg:hover:overflow-y-auto pr-0 lg:pr-1 transition-all duration-200 lg:[&::-webkit-scrollbar]:w-1 lg:[&::-webkit-scrollbar-thumb]:rounded-full lg:[&::-webkit-scrollbar-thumb]:bg-gray-250 dark:lg:[&::-webkit-scrollbar-thumb]:bg-slate-850 hover:lg:[&::-webkit-scrollbar-thumb]:bg-blue-500/40 lg:[&::-webkit-scrollbar-track]:bg-transparent"
            id="desktop-right-column-container"
          >
            <RightColumn 
              connections={connections} 
              onConnect={handleConnect}
              onPostJobClick={() => setActiveTab(currentRole === 'Bench Sales' ? 'onboard-candidate' : 'post-job')}
              currentRole={currentRole}
            />
          </div>
        )}
          </>
        )}

      </main>

      {/* FOOTER credit lines */}
      <footer className="mt-12 text-center text-[10.5px] text-gray-400 tracking-wide select-none" id="credit-footer">
        <p>© 2026 Kyconnect Corporation. All active candidate bench indexes and hotlist rules secured locally.</p>
      </footer>

      {/* MODALS TRIGGER */}
      {selectedCandidateId && selectedCandidateObject && (
        <CandidateModal 
          candidate={selectedCandidateObject} 
          currentRole={currentRole}
          onClose={() => setSelectedCandidateId(null)}
          onSave={handleToggleSaveCandidate}
          onUpdateNotes={handleUpdateCandidateNotes}
          onInitiateChat={(cand) => {
            setTargetCandidateForRecruiterChat(cand);
            setInitiateChatModalOpen(true);
          }}
          onEditCandidate={(cand) => {
            setSelectedCandidateId(null);
            setEditingCandidate(cand);
            setActiveTab('edit-candidate');
          }}
        />
      )}

      {postJobModalOpen && (
        <PostJobModal 
          onClose={() => setPostJobModalOpen(false)}
          onPostJob={handlePostJob}
        />
      )}
      
      {editingJob && (
        <JobDetailsModal
          job={editingJob}
          onClose={() => setEditingJob(null)}
          onUpdateJob={(updatedJob) => {
            setJobs(prev => prev.map(j => j.id === updatedJob.id ? updatedJob : j));
          }}
          onViewApplicants={(job) => {
            setEditingJob(null);
            setViewingJobApplicants(job);
          }}
        />
      )}

      {/* POP-UP: REQUISITION & CANDIDATE PIPELINE CARD (LINKED FROM MY JOBS) */}
      {viewingJobApplicants && (
        <JobApplicantsModal
          job={viewingJobApplicants}
          initialCandidateNameOrId={targetCandidateForModal}
          onClose={() => {
            setViewingJobApplicants(null);
            setTargetCandidateForModal(undefined);
          }}
          onUpdateJob={(updatedJob) => {
            setJobs(prev => prev.map(j => j.id === updatedJob.id ? updatedJob : j));
            setViewingJobApplicants(updatedJob);
          }}
          onOpenFullApplicantsWorkspace={() => {
            setActiveApplicantJobId(viewingJobApplicants.id);
            setActiveTab('applications');
          }}
        />
      )}

      <ImageCropperModal 
        isOpen={cropModalOpen}
        onClose={() => setCropModalOpen(false)}
        onPublishPost={(newCand) => {
          setCandidates(prev => [newCand, ...prev]);
          setFeedView('cards');
        }}
      />

      {/* Slide Left Hotlist Drawer Overlay replaced with separate recruiter profile screen overlay */}
      {selectedHotlistConnection && (
        <RecruiterProfileModal 
          recruiter={selectedHotlistConnection}
          candidates={candidates}
          jobs={INITIAL_JOBS}
          onClose={() => setSelectedHotlistConnection(null)}
          onViewCandidateProfile={(candidateId) => {
            setSelectedCandidateId(candidateId);
          }}
          onViewCompanyProfile={(companyName) => {
            handleViewCompanyProfile(companyName);
            setSelectedHotlistConnection(null);
          }}
          onStartChat={(name, company) => {
            setDirectChatTarget({
              name: name,
              role: `${company} | Bench Sales Partner`,
              avatarColor: 'bg-indigo-650'
            });
            setSelectedHotlistConnection(null);
          }}
          onToggleSaveCandidate={handleToggleSaveCandidate}
          onOpenEditSettings={() => {
            setAccountSettingsOpen(true);
            setSelectedHotlistConnection(null);
          }}
        />
      )}

      {/* Account Settings & Recruiter / Bench Profile Management Modal */}
      <AccountSettingsModal 
        isOpen={accountSettingsOpen}
        onClose={() => setAccountSettingsOpen(false)}
        currentRole={currentRole}
        profileData={recruiterProfile}
        onSaveProfile={(updated) => {
          setRecruiterProfile(updated);
        }}
        onPreviewProfile={() => {
          setSelectedHotlistConnection({
            id: 'conn-current-user',
            name: recruiterProfile.name,
            company: recruiterProfile.company,
            role: recruiterProfile.role,
            connectionsCount: activeConnectionsCount,
            isActiveHotlist: candidates.filter(c => c.postedBy.toLowerCase() === recruiterProfile.name.toLowerCase()).length || 4,
            avatarColor: 'bg-blue-600',
            status: 'Connected'
          });
          setAccountSettingsOpen(false);
        }}
        candidatesCount={candidates.filter(c => c.postedBy.toLowerCase() === recruiterProfile.name.toLowerCase()).length || 4}
        connectionsCount={activeConnectionsCount}
      />

      {/* Seeker Recruiter Chat Modal (Recruiter Must initialize this conversation) */}
      <SeekerRecruiterChatModal 
        isOpen={seekerChatModalOpen}
        onClose={() => setSeekerChatModalOpen(false)}
        threads={recruiterThreads}
        selectedThreadId={selectedChatThreadId}
        onSelectThread={(id) => setSelectedChatThreadId(id)}
        onSendMessage={handleSeekerSendMessage}
        theme={theme}
      />

      {/* Recruiter Initiate Chat Modal */}
      {initiateChatModalOpen && targetCandidateForRecruiterChat && (
        <InitiateRecruiterChatModal 
          isOpen={initiateChatModalOpen}
          onClose={() => setInitiateChatModalOpen(false)}
          candidate={targetCandidateForRecruiterChat}
          onInitiateChat={handleConfirmInitiateRecruiterChat}
          theme={theme}
        />
      )}



      {/* Floating Bottom-Right Messenger (LinkedIn / Facebook style) */}
      {isLoggedIn && (
        <FloatingChatWidget 
          currentRole={currentRole}
          directChatTarget={directChatTarget}
          onClearDirectChatTarget={() => setDirectChatTarget(null)}
          onOpenFullChats={() => setActiveTab('chats')}
        />
      )}

    </div>
  );
}

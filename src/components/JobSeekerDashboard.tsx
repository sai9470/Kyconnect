import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'motion/react';
import { 
  User, Briefcase, GraduationCap, Award, MapPin, Mail, 
  Phone, Globe, FileText, Upload, CheckCircle, Clock, 
  ExternalLink, Sparkles, LogOut, ArrowRight, ArrowUpRight, 
  ChevronRight, Building, BookOpen, AlertCircle, RefreshCw, PenTool, Check, Info, Heart, Search, X, ArrowLeft,
  Lock, Unlock, ShieldAlert, MessageSquare, ShieldCheck, Users, Send, Filter, CheckCheck, ChevronDown,
  DollarSign, FileSpreadsheet, Calendar, Share2, Copy, Star, CheckCircle2
} from 'lucide-react';
import { ActiveTab, Job, AssessmentTest, SeekerSignupType, RecruiterChatThread } from '../types';
import SeekerAssessmentPage from './SeekerAssessmentPage';
import { REGIONS_DATA } from './SignUpWizard';

interface JobSeekerDashboardProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  theme: 'light' | 'dark';
  seekerVerificationStatus?: 'Submitted' | 'Under Review' | 'Complete' | 'Incomplete';
  setSeekerVerificationStatus?: (status: 'Submitted' | 'Under Review' | 'Complete' | 'Incomplete') => void;
  seekerAssessmentsCompleted?: boolean;
  setSeekerAssessmentsCompleted?: (completed: boolean) => void;
  assessmentTests?: AssessmentTest[];
  setAssessmentTests?: React.Dispatch<React.SetStateAction<AssessmentTest[]>>;
  seekerProfileData?: any;
  seekerSignupType?: SeekerSignupType;
  setSeekerSignupType?: (type: SeekerSignupType) => void;
  recruiterThreads?: RecruiterChatThread[];
  onOpenChatModal?: (threadId?: string) => void;
}

interface AppliedJob {
  id: string;
  title: string;
  company: string;
  location: string;
  appliedDate: string;
  status: 'In Review' | 'Interviewing' | 'Screener Completed' | 'Offer Extended' | 'Declined';
  logoColor: string;
  matchScore: number;
  rate?: string;
  clientName?: string;
  submittingAgency?: string;
  recruiterNote?: string;
  interviewRound?: string;
  chatThreadId?: string;
}

interface EligibleJob {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  matchScore: number;
  tags: string[];
  logoColor: string;
}

export default function JobSeekerDashboard({
  activeTab,
  setActiveTab,
  theme,
  seekerVerificationStatus = 'Under Review',
  setSeekerVerificationStatus,
  seekerAssessmentsCompleted = false,
  setSeekerAssessmentsCompleted,
  assessmentTests,
  setAssessmentTests,
  seekerProfileData,
  seekerSignupType = 'own',
  setSeekerSignupType,
  recruiterThreads = [],
  onOpenChatModal,
}: JobSeekerDashboardProps) {
  // Hardcoded profile stats to fulfill requirements: "Assessment result 80%"
  const [assessmentScore, setAssessmentScore] = useState<number>(80);
  const [hasCompletedNewQuiz, setHasCompletedNewQuiz] = useState<boolean>(false);
  const [newQuizScore, setNewQuizScore] = useState<number | null>(null);
  
  // Tab within Seeker Jobs ('eligible' or 'applied')
  const [jobsSubTab, setJobsSubTab] = useState<'eligible' | 'applied'>('eligible');
  
  // Search state within jobs
  const [jobSearchText, setJobSearchText] = useState('');

  // Local assessment tests fallback
  const [internalTests, setInternalTests] = useState<AssessmentTest[]>([
    {
      id: 'test-domain-core',
      title: 'Instructional Design Core Skills',
      category: 'Role Knowledge',
      passingScore: 75,
      durationMinutes: 45,
      portalName: 'KyConnect Skills Lab',
      status: 'pending',
      attempts: 0,
      skillsCovered: ['Needs Analysis', 'Course Design', 'LMS Platforms', 'Assessment Creation'],
      description: 'Practical questions on instructional design principles, learning models, and course creation best practices.'
    },
    {
      id: 'test-logic-systems',
      title: 'Problem Solving & Critical Thinking',
      category: 'Problem Solving',
      passingScore: 70,
      durationMinutes: 30,
      portalName: 'KyConnect Logic Hub',
      status: 'pending',
      attempts: 0,
      skillsCovered: ['Situation Analysis', 'Decision Making', 'Process Flow', 'Troubleshooting'],
      description: 'Scenario-based questions evaluating how you analyze workplace challenges and find practical solutions.'
    },
    {
      id: 'test-integrity-compliance',
      title: 'Communication & Workplace Standards',
      category: 'Workplace Skills',
      passingScore: 80,
      durationMinutes: 20,
      portalName: 'KyConnect Standards Hub',
      status: 'pending',
      attempts: 0,
      skillsCovered: ['Team Communication', 'Client Privacy', 'Professional Ethics', 'Collaboration'],
      description: 'Questions on clear communication, team collaboration, client data privacy, and workplace ethics.'
    }
  ]);

  const activeTests = assessmentTests || internalTests;
  const handleUpdateTests = (updatedTests: AssessmentTest[]) => {
    if (setAssessmentTests) {
      setAssessmentTests(updatedTests);
    } else {
      setInternalTests(updatedTests);
    }
  };

  const handleAllAssessmentsCompleted = () => {
    if (setSeekerAssessmentsCompleted) {
      setSeekerAssessmentsCompleted(true);
    }
    showToast('All assessments passed successfully! Your profile & dashboards are now active.');
    setActiveTab('seeker-profile');
  };

  // Selected Job for full details page
  const [selectedJob, setSelectedJob] = useState<{
    id: string;
    title: string;
    company: string;
    location: string;
    salary?: string;
    matchScore: number;
    tags: string[];
    logoColor: string;
    status?: string;
    isApplied?: boolean;
  } | null>(null);
  
  // Custom toast notifications helper
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // InMail Subscription & Modal States
  const [showInMailModal, setShowInMailModal] = useState(false);
  const [inMailCredits, setInMailCredits] = useState(5);
  const [isSubscribed, setIsSubscribed] = useState(true);
  const [inMailRecipient, setInMailRecipient] = useState('');
  const [inMailSubject, setInMailSubject] = useState('');
  const [inMailMessage, setInMailMessage] = useState('');

  // Timesheet submission state
  const [timesheetWeek, setTimesheetWeek] = useState('Sep 21 – Sep 27, 2026');
  const [timesheetHours, setTimesheetHours] = useState('40.0');
  const [timesheetOvertime, setTimesheetOvertime] = useState('0.0');
  const [timesheetStatus, setTimesheetStatus] = useState<'Submitted' | 'Approved' | 'Draft'>('Approved');

  // Placement POC switch (Internal Staffing HR vs External Client HR)
  const [placementType, setPlacementType] = useState<'internal-agency' | 'external-client'>('internal-agency');

  // Profile Info
  const [profile, setProfile] = useState({
    name: 'Surendra Kumar',
    title: 'Senior React / TypeScript Frontend Architect',
    location: 'Austin, TX (United States)',
    country: 'United States',
    state: 'Texas',
    city: 'Austin',
    email: 'surendra@kyconnect.com',
    phone: '+1 (415) 555-0143',
    visaStatus: 'US Citizen',
    experienceYears: 6,
    education: 'B.S. in Computer Science — University of San Francisco',
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js', 'Redux', 'Node.js', 'GraphQL', 'Vitest', 'Vite', 'REST APIs', 'WebSockets'],
    bio: 'Pristine Frontend Developer passionate about crafting highly responsive, accessible web software systems. Focused on high-fidelity designs, rapid load times, and custom state managers.',
    preferredWorkStyle: 'Remote',
    seekerRelocate: true,
    targetBasePay: '$130,000 / yr'
  });

  // Sync profile data when signed up
  useEffect(() => {
    if (seekerProfileData) {
      const country = seekerProfileData.seekerCountry || 'United States';
      const state = seekerProfileData.seekerState || 'Texas';
      const city = seekerProfileData.seekerCity || 'Austin';
      const formattedLocation = city && state 
        ? `${city}, ${state}${country ? ` (${country})` : ''}` 
        : (country || 'Austin, TX (United States)');

      const updatedName = seekerProfileData.fullName || 'Surendra Kumar';
      const updatedTitle = seekerProfileData.targetJobTitle || 'Instructional Designer';
      const updatedBio = seekerProfileData.summary || seekerProfileData.seekerObjective || 'Accomplished professional with proven hands-on expertise building enterprise solutions.';
      const updatedEmail = seekerProfileData.email || 'surendra@kyconnect.com';
      const updatedPhone = seekerProfileData.phone || '+1 (415) 555-0143';
      const updatedVisa = seekerProfileData.selectedVisaStatus || 'US Citizen';
      const updatedExp = parseInt(seekerProfileData.targetExperience) || 6;
      const updatedEdu = seekerProfileData.education || 'B.S. in Computer Science • University of Texas';
      const updatedSkills = seekerProfileData.seekerSkills && seekerProfileData.seekerSkills.length > 0 ? seekerProfileData.seekerSkills : ['Instructional Design', 'Articulate Storyline', 'Figma'];
      const updatedPay = seekerProfileData.targetBasePay || '$130,000 / yr';
      const updatedWorkStyle = seekerProfileData.preferredWorkStyle || 'Remote';
      const updatedRelocate = seekerProfileData.seekerRelocate !== undefined ? Boolean(seekerProfileData.seekerRelocate) : true;

      setProfile(prev => ({
        ...prev,
        name: updatedName,
        title: updatedTitle,
        location: formattedLocation,
        country,
        state,
        city,
        email: updatedEmail,
        phone: updatedPhone,
        visaStatus: updatedVisa,
        experienceYears: updatedExp,
        education: updatedEdu,
        skills: updatedSkills,
        bio: updatedBio,
        preferredWorkStyle: updatedWorkStyle,
        seekerRelocate: updatedRelocate,
        targetBasePay: updatedPay,
      }));

      setEditName(updatedName);
      setEditTitle(updatedTitle);
      setEditBio(updatedBio);
      setEditLocation(formattedLocation);
      setEditCountry(country);
      setEditState(state);
      setEditCity(city);
      setEditEmail(updatedEmail);
      setEditPhone(updatedPhone);
      setEditVisaStatus(updatedVisa);
      setEditExperienceYears(updatedExp);
      setEditEducation(updatedEdu);

      setJobParams(prev => ({
        ...prev,
        targetPositions: updatedTitle,
        targetBasePay: updatedPay,
      }));
      setEditTargetPositions(updatedTitle);
      setEditTargetBasePay(updatedPay);

      // Sync attached resume from signup
      if (seekerProfileData.seekerResume) {
        const rName = typeof seekerProfileData.seekerResume === 'string'
          ? seekerProfileData.seekerResume
          : (seekerProfileData.seekerResume.name || 'uploaded_resume.pdf');
        setResumeFile(rName);
      }

      // Sync extracted work history from signup if available
      if (seekerProfileData.seekerExperiences && seekerProfileData.seekerExperiences.length > 0) {
        const mappedExps = seekerProfileData.seekerExperiences.map((e: any, idx: number) => ({
          id: e.id || String(idx + 1),
          role: e.role || 'Software Engineer',
          company: e.company || 'Tech Solutions',
          period: e.period || '2022 – Present',
          description: e.description || 'Led development of enterprise systems and cloud-based architecture.'
        }));
        setExperiences(mappedExps);
        if (mappedExps[0]) {
          setEditRole1(mappedExps[0].role);
          setEditCompany1(mappedExps[0].company);
          setEditPeriod1(mappedExps[0].period);
          setEditDesc1(mappedExps[0].description);
        }
        if (mappedExps[1]) {
          setEditRole2(mappedExps[1].role);
          setEditCompany2(mappedExps[1].company);
          setEditPeriod2(mappedExps[1].period);
          setEditDesc2(mappedExps[1].description);
        }
      }
    }
  }, [seekerProfileData]);

  // Profile editable state managers
  const [isEditingHeader, setIsEditingHeader] = useState(false);
  const [isEditingBio, setIsEditingBio] = useState(false);
  const [isEditingDetails, setIsEditingDetails] = useState(false);
  const [isEditingSkills, setIsEditingSkills] = useState(false);
  const [isEditingResume, setIsEditingResume] = useState(false);

  // Form states initialized with profile content
  const [editName, setEditName] = useState(profile.name);
  const [editTitle, setEditTitle] = useState(profile.title);
  const [editBio, setEditBio] = useState(profile.bio);
  
  const [editLocation, setEditLocation] = useState(profile.location);
  const [editCountry, setEditCountry] = useState(profile.country || 'United States');
  const [editState, setEditState] = useState(profile.state || 'Texas');
  const [editCity, setEditCity] = useState(profile.city || 'Austin');
  const [editEmail, setEditEmail] = useState(profile.email);
  const [editPhone, setEditPhone] = useState(profile.phone);
  const [editVisaStatus, setEditVisaStatus] = useState(profile.visaStatus);
  const [editExperienceYears, setEditExperienceYears] = useState(profile.experienceYears);
  const [editEducation, setEditEducation] = useState(profile.education);

  const [skillInputInput, setSkillInputInput] = useState('');

  // Experience state and edit states
  const [experiences, setExperiences] = useState([
    {
      id: '1',
      role: 'Senior React Engineer / Consultant',
      company: 'Kyconnect Inc.',
      period: '2024 – Present',
      description: 'Constructed responsive, dynamic client modules for agency hotlists and recruiter filters. Re-architected in-memory rendering caching, producing 400ms loading reductions across high-density workflows.'
    },
    {
      id: '2',
      role: 'Frontend UI Software Engineer',
      company: 'Acetech Group Corp',
      period: '2021 – 2024',
      description: 'Administered the frontend lifecycle of enterprise dashboard suites. Configured custom Tailwind CSS modules and implemented deep lazy-loading pathways in Vite, augmenting responsive core scores.'
    }
  ]);
  const [isEditingExperience, setIsEditingExperience] = useState(false);
  const [editRole1, setEditRole1] = useState('Senior React Engineer / Consultant');
  const [editCompany1, setEditCompany1] = useState('Kyconnect Inc.');
  const [editPeriod1, setEditPeriod1] = useState('2024 – Present');
  const [editDesc1, setEditDesc1] = useState('Constructed responsive, dynamic client modules for agency hotlists and recruiter filters. Re-architected in-memory rendering caching, producing 400ms loading reductions across high-density workflows.');
  
  const [editRole2, setEditRole2] = useState('Frontend UI Software Engineer');
  const [editCompany2, setEditCompany2] = useState('Acetech Group Corp');
  const [editPeriod2, setEditPeriod2] = useState('2021 – 2024');
  const [editDesc2, setEditDesc2] = useState('Administered the frontend lifecycle of enterprise dashboard suites. Configured custom Tailwind CSS modules and implemented deep lazy-loading pathways in Vite, augmenting responsive core scores.');

  const handleSaveExperience = () => {
    setExperiences([
      {
        id: '1',
        role: editRole1,
        company: editCompany1,
        period: editPeriod1,
        description: editDesc1
      },
      {
        id: '2',
        role: editRole2,
        company: editCompany2,
        period: editPeriod2,
        description: editDesc2
      }
    ]);
    setIsEditingExperience(false);
    showToast('Experience timeline updated.');
  };

  const handleCancelExperience = () => {
    setEditRole1(experiences[0].role);
    setEditCompany1(experiences[0].company);
    setEditPeriod1(experiences[0].period);
    setEditDesc1(experiences[0].description);
    
    setEditRole2(experiences[1].role);
    setEditCompany2(experiences[1].company);
    setEditPeriod2(experiences[1].period);
    setEditDesc2(experiences[1].description);
    setIsEditingExperience(false);
  };

  // Job matching parameters state and edit states
  const [jobParams, setJobParams] = useState({
    targetPositions: 'Frontend Developer, UI Engineer, React Lead',
    targetBasePay: '$135,000 – $170,000 / Year',
    fullTime: true,
    contract: true
  });
  const [isEditingJobParams, setIsEditingJobParams] = useState(false);
  const [editTargetPositions, setEditTargetPositions] = useState('Frontend Developer, UI Engineer, React Lead');
  const [editTargetBasePay, setEditTargetBasePay] = useState('$135,000 – $170,000 / Year');
  const [editFullTime, setEditFullTime] = useState(true);
  const [editContract, setEditContract] = useState(true);

  const handleSaveJobParams = () => {
    setJobParams({
      targetPositions: editTargetPositions,
      targetBasePay: editTargetBasePay,
      fullTime: editFullTime,
      contract: editContract
    });
    setIsEditingJobParams(false);
    showToast('Job matching parameters updated.');
  };

  const handleCancelJobParams = () => {
    setEditTargetPositions(jobParams.targetPositions);
    setEditTargetBasePay(jobParams.targetBasePay);
    setEditFullTime(jobParams.fullTime);
    setEditContract(jobParams.contract);
    setIsEditingJobParams(false);
  };

  // Save Handlers
  const handleSaveHeader = () => {
    setProfile(prev => ({
      ...prev,
      name: editName,
      title: editTitle
    }));
    setIsEditingHeader(false);
    showToast('Name and professional title updated.');
  };

  const handleCancelHeader = () => {
    setEditName(profile.name);
    setEditTitle(profile.title);
    setIsEditingHeader(false);
  };

  const handleSaveBio = () => {
    setProfile(prev => ({
      ...prev,
      bio: editBio
    }));
    setIsEditingBio(false);
    showToast('Career bio summary saved.');
  };

  const handleCancelBio = () => {
    setEditBio(profile.bio);
    setIsEditingBio(false);
  };

  const handleSaveDetails = () => {
    const formattedLocation = editCity && editState 
      ? `${editCity}, ${editState}${editCountry ? ` (${editCountry})` : ''}` 
      : (editCountry || editLocation);

    setProfile(prev => ({
      ...prev,
      location: formattedLocation,
      country: editCountry,
      state: editState,
      city: editCity,
      email: editEmail,
      phone: editPhone,
      visaStatus: editVisaStatus,
      experienceYears: Number(editExperienceYears),
      education: editEducation
    }));
    setEditLocation(formattedLocation);
    setIsEditingDetails(false);
    showToast('Professional parameters saved.');
  };

  const handleCancelDetails = () => {
    setEditCountry(profile.country || 'United States');
    setEditState(profile.state || 'Texas');
    setEditCity(profile.city || 'Austin');
    setEditLocation(profile.location);
    setEditEmail(profile.email);
    setEditPhone(profile.phone);
    setEditVisaStatus(profile.visaStatus);
    setEditExperienceYears(profile.experienceYears);
    setEditEducation(profile.education);
    setIsEditingDetails(false);
  };

  const handleAddSkill = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const cleanSkill = skillInputInput.trim();
    if (!cleanSkill) return;
    if (profile.skills.some(sk => sk.toLowerCase() === cleanSkill.toLowerCase())) {
      showToast('Skill already exists in your core matrix.');
      return;
    }
    setProfile(prev => ({
      ...prev,
      skills: [...prev.skills, cleanSkill]
    }));
    setSkillInputInput('');
    showToast(`Added skill: ${cleanSkill}`);
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setProfile(prev => ({
      ...prev,
      skills: prev.skills.filter(sk => sk !== skillToRemove)
    }));
    showToast(`Removed skill: ${skillToRemove}`);
  };

  // Filter & Search states for Applied Jobs (bench-sales & own)
  const [appliedFilterStatus, setAppliedFilterStatus] = useState<string>('All');
  const [appliedSearchQuery, setAppliedSearchQuery] = useState<string>('');

  // Mock Applied Jobs (Includes Bench Sales client submissions & recruiter links)
  const [appliedJobs, setAppliedJobs] = useState<AppliedJob[]>([
    {
      id: 'app-01',
      title: 'Senior Frontend Engineer',
      company: 'Techsol Enterprises',
      clientName: 'Global FinTech Banking Core',
      submittingAgency: 'Apex Staffing Bench Team',
      location: 'San Francisco, CA (Hybrid)',
      rate: '$85/hr C2C ($150,000/yr)',
      appliedDate: '3 days ago',
      status: 'Interviewing',
      interviewRound: 'Round 2 Technical Architecture Panel (Thursday 2:00 PM EST)',
      recruiterNote: 'Client reviewed verified 80% proctored test. Moving forward to technical panel.',
      logoColor: 'from-blue-600 to-indigo-600',
      matchScore: 96,
      chatThreadId: 'thread-rec-1'
    },
    {
      id: 'app-02',
      title: 'UI Developer & React Expert',
      company: 'TekSolutions Inc',
      clientName: 'Healthcare Cloud Systems',
      submittingAgency: 'Apex Staffing Bench Team',
      location: 'Remote (USA)',
      rate: '$90/hr C2C ($160,000/yr)',
      appliedDate: '5 days ago',
      status: 'Screener Completed',
      interviewRound: 'Hiring Manager Final Call Scheduled',
      recruiterNote: 'Initial recruiter assessment verified. Hiring manager invited to review candidate GitHub code samples.',
      logoColor: 'from-emerald-500 to-teal-700',
      matchScore: 94,
      chatThreadId: 'thread-rec-2'
    },
    {
      id: 'app-03',
      title: 'React & Next.js Specialization Lead',
      company: 'Acetech Group Corp',
      clientName: 'SaaS Enterprise Infrastructure',
      submittingAgency: 'Apex Staffing Bench Team',
      location: 'New York, NY (Hybrid)',
      rate: '$92/hr C2C',
      appliedDate: '1 week ago',
      status: 'In Review',
      interviewRound: 'Vendor Management System (VMS) Screening',
      recruiterNote: 'Profile submitted to prime vendor tier 1 queue. Awaiting scorecard sign-off.',
      logoColor: 'from-purple-600 to-indigo-600',
      matchScore: 91,
      chatThreadId: 'thread-rec-3'
    },
    {
      id: 'app-04',
      title: 'Staff UI Software Developer',
      company: 'Vanguard IT Partners',
      clientName: 'Omni Retail Analytics',
      submittingAgency: 'Apex Staffing Bench Team',
      location: 'Sunnyvale, CA',
      rate: '$95/hr C2C',
      appliedDate: '2 weeks ago',
      status: 'Offer Extended',
      interviewRound: 'Contract Proposal Under Negotiation',
      recruiterNote: 'Formal client offer released! Reach out to your bench sales partner to finalize MSA & SOW.',
      logoColor: 'from-amber-500 to-orange-600',
      matchScore: 98
    },
    {
      id: 'app-05',
      title: 'Senior TypeScript / Web Architect',
      company: 'CloudFlow Tech Solutions',
      clientName: 'Cloud Workflow Automations',
      submittingAgency: 'Apex Staffing Bench Team',
      location: 'Austin, TX (Remote)',
      rate: '$88/hr C2C',
      appliedDate: '10 days ago',
      status: 'Interviewing',
      interviewRound: 'System Design Interview (Next Tuesday)',
      recruiterNote: 'Candidate passed algorithmic live screener with high praise for clean code.',
      logoColor: 'from-cyan-600 to-blue-600',
      matchScore: 89
    },
    {
      id: 'app-06',
      title: 'Enterprise React Design Systems Engineer',
      company: 'DataWorks Core',
      clientName: 'Autonomous Vehicle Telemetry',
      submittingAgency: 'Apex Staffing Bench Team',
      location: 'Boston, MA (Hybrid)',
      rate: '$82/hr C2C',
      appliedDate: '2 weeks ago',
      status: 'In Review',
      interviewRound: 'Client Technical Director Review',
      recruiterNote: 'Resume with proctored 80% test badge submitted directly to delivery head.',
      logoColor: 'from-rose-500 to-pink-600',
      matchScore: 87
    }
  ]);

  // Mock Eligible Jobs (Jobs list based on profile matching React, TypeScript, etc.)
  const [eligibleJobs, setEligibleJobs] = useState<EligibleJob[]>([
    {
      id: 'elig-01',
      title: 'Senior React Engineer (Next.js)',
      company: 'CloudFlow Tech Solutions',
      location: 'Remote',
      salary: '$135K – $155K',
      matchScore: 98,
      tags: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS'],
      logoColor: 'from-purple-500 to-indigo-600'
    },
    {
      id: 'elig-02',
      title: 'Lead UI Developer (State Management)',
      company: 'Fintech Spark Solutions',
      location: 'San Francisco, CA',
      salary: '$145K – $170K',
      matchScore: 94,
      tags: ['React', 'Redux', 'GraphQL', 'Vite'],
      logoColor: 'from-pink-500 to-rose-600'
    },
    {
      id: 'elig-03',
      title: 'Senior TypeScript Architect',
      company: 'CyberBlock Systems',
      location: 'Remote / Hybrid (CA)',
      salary: '$140K – $165K',
      matchScore: 89,
      tags: ['TypeScript', 'Node.js', 'Vitest', 'Vite'],
      logoColor: 'from-cyan-500 to-blue-700'
    },
    {
      id: 'elig-04',
      title: 'Staff Frontend Infrastructure Engineer',
      company: 'Aura Interactive Inc',
      location: 'Oakland, CA',
      salary: '$160K – $190K',
      matchScore: 85,
      tags: ['React', 'Tailwind CSS', 'REST APIs', 'GraphQL'],
      logoColor: 'from-emerald-500 to-cyan-600'
    }
  ]);

  // Interactive Quiz State
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizQuestionIndex, setQuizQuestionIndex] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<string[]>([]);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const quizQuestions = [
    {
      question: 'Which utility type permits constructing a type representing the return category of an express function type in TypeScript?',
      options: [
        'InstanceType<T>',
        'Parameters<T>',
        'ReturnType<T>',
        'ThisType<T>'
      ],
      correct: 'ReturnType<T>'
    },
    {
      question: 'To stabilize custom function declarations passed to child selectors to prevent unnecessary render loops, which React Hook is best used?',
      options: [
        'useMemo',
        'useCallback',
        'useEffect',
        'useContext'
      ],
      correct: 'useCallback'
    },
    {
      question: 'In Tailwind CSS V4, how are custom global theme configurations imported and compiled directly?',
      options: [
        'Via a separate postcss.config.js mapping schema',
        'By declaring custom properties in the main CSS file under @theme config parameters',
        'Using strict style inline override declarations',
        'Through an in-memory theme selection utility'
      ],
      correct: 'By declaring custom properties in the main CSS file under @theme config parameters'
    }
  ];

  const handleStartQuiz = () => {
    setQuizStarted(true);
    setQuizQuestionIndex(0);
    setQuizAnswers([]);
    setQuizCompleted(false);
  };

  const handleSelectQuizOption = (option: string) => {
    const updated = [...quizAnswers];
    updated[quizQuestionIndex] = option;
    setQuizAnswers(updated);
  };

  const handleNextQuizQuestion = () => {
    if (quizQuestionIndex < quizQuestions.length - 1) {
      setQuizQuestionIndex(prev => prev + 1);
    } else {
      // Calculate final score
      let correctCount = 0;
      quizAnswers.forEach((ans, idx) => {
        if (ans === quizQuestions[idx].correct) correctCount++;
      });
      const score = Math.round((correctCount / quizQuestions.length) * 100);
      setNewQuizScore(score);
      setHasCompletedNewQuiz(true);
      setQuizCompleted(true);
      setQuizStarted(false);
      showToast(`TypeScript Assessment complete! Result: ${score}% Score.`);
    }
  };

  // Resume Upload State
  const [resumeFile, setResumeFile] = useState<string | null>('surendra_kumar_resume.pdf');
  const [isDragging, setIsDragging] = useState(false);
  const [isLinkingKynexus, setIsLinkingKynexus] = useState(false);
  const [kynexusId, setKynexusId] = useState('');

  // Instantly apply to an eligible job
  const handleApplyToJob = (jobId: string, jobTitle: string, company: string, location: string) => {
    const isAlreadyApplied = appliedJobs.some(x => x.title === jobTitle && x.company === company);
    if (isAlreadyApplied) {
      showToast('You have already submitted an application for this vacancy.');
      return;
    }

    const newApplication: AppliedJob = {
      id: `app-new-${Date.now()}`,
      title: jobTitle,
      company: company,
      location: location,
      appliedDate: 'Just now',
      status: 'In Review',
      logoColor: 'from-purple-600 to-indigo-600',
      matchScore: 92
    };

    setAppliedJobs(prev => [newApplication, ...prev]);
    setEligibleJobs(prev => prev.filter(x => x.id !== jobId));
    showToast(`Successfully applied to ${jobTitle} at ${company}!`);
  };

  return (
    <div className="flex flex-col gap-5 w-full select-none" id="job-seeker-dashboard-root">
      
      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="fixed top-24 right-6 bg-slate-900 border-2 border-blue-500/80 text-white rounded-xl shadow-2xl p-3 z-50 animate-bounce flex items-center gap-2 max-w-sm">
          <Sparkles className="h-5 w-5 text-blue-400 shrink-0" />
          <p className="text-xs font-semibold">{toastMessage}</p>
        </div>
      )}

      {/* TAB CONTINUOUS VIEWS ROUTING
          Sidebar marks Public Profile + Post-Placement as unlocked before assessments.
          Only gate the locked workspace tabs; always honor those open tabs. */}
      {!seekerAssessmentsCompleted &&
      activeTab !== 'seeker-public-profile' &&
      activeTab !== 'seeker-placement' ? (
        <div className="flex flex-col gap-4 animate-fade-in">
          {activeTab !== 'seeker-assessment' && (
            <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 rounded-2xl p-4 flex items-center justify-between gap-4 text-left shadow-xs">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-amber-100 dark:bg-amber-900/60 text-amber-700 dark:text-amber-300 flex items-center justify-center shrink-0">
                  <Lock className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-amber-900 dark:text-amber-200">
                    Quick Skills Verification Required
                  </h4>
                  <p className="text-[11px] text-amber-700 dark:text-amber-300/80 mt-0.5">
                    Complete these 3 short skill tests to unlock your dashboard and connect directly with hiring managers.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveTab('seeker-assessment')}
                className="bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold px-3.5 py-2 rounded-xl transition shrink-0 cursor-pointer shadow-xs"
              >
                Go to Tests
              </button>
            </div>
          )}

          <SeekerAssessmentPage
            seekerName={profile.name}
            targetRole={profile.title}
            tests={activeTests}
            onUpdateTests={handleUpdateTests}
            onAllCompleted={handleAllAssessmentsCompleted}
            isUnlocked={seekerAssessmentsCompleted}
            onNavigateToDashboard={() => setActiveTab('seeker-profile')}
            theme={theme}
          />
        </div>
      ) : (
        <>
          {/* ----------------- SEEKER DASHBOARD VIEW ----------------- */}
          {activeTab === 'seeker-dashboard' && (
        <div className="flex flex-col gap-6 animate-fade-in" id="seeker-dashboard-panel">
          
          {/* Top Role Selector & Recruiter Chat Inquiries Action Bar */}
          <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl p-4 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-left" id="seeker-role-control-strip">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-extrabold text-gray-500 dark:text-gray-400 font-mono uppercase tracking-wider">
                  Seeker Role Mode:
                </span>
                <div className="inline-flex bg-slate-100 dark:bg-slate-900 p-0.5 rounded-xl border border-gray-200 dark:border-slate-800 text-xs">
                  <button
                    onClick={() => setSeekerSignupType && setSeekerSignupType('own')}
                    className={`px-3 py-1.5 rounded-lg font-bold transition cursor-pointer flex items-center gap-1.5 ${
                      seekerSignupType === 'own'
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                    }`}
                  >
                    <User className="h-3.5 w-3.5" />
                    <span>Own SignUP</span>
                  </button>
                  <button
                    onClick={() => setSeekerSignupType && setSeekerSignupType('bench-sales')}
                    className={`px-3 py-1.5 rounded-lg font-bold transition cursor-pointer flex items-center gap-1.5 ${
                      seekerSignupType === 'bench-sales'
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                    }`}
                  >
                    <Building className="h-3.5 w-3.5" />
                    <span>Bench Sales Signup</span>
                  </button>
                </div>
              </div>
              <p className="text-[11px] text-gray-500 dark:text-gray-400 font-sans">
                {seekerSignupType === 'own' ? (
                  <span>Full candidate access: <strong>Dashboard, Profile Page, Jobs, Assessments Page</strong></span>
                ) : (
                  <span>Bench-managed candidate: <strong>Dashboard (Only Applied jobs section), Profile Page, Assessments Page</strong></span>
                )}
              </p>
            </div>
          </div>

          {/* -------------------- BENCH SALES SIGNUP EXPERIENCE: ONLY APPLIED JOBS SECTION -------------------- */}
          {seekerSignupType === 'bench-sales' ? (
            <div className="flex flex-col gap-6" id="bench-sales-applied-jobs-view">
              
              {/* Bench Representation Hero Card */}
              <div className="rounded-3xl bg-gradient-to-tr from-slate-900 via-blue-950 to-slate-900 border border-blue-500/20 text-white p-6 shadow-lg relative overflow-hidden text-left">
                <div className="absolute right-[-40px] top-[-45px] h-40 w-40 rounded-full bg-blue-500/15 blur-2xl pointer-events-none" />
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5 relative z-10">
                  <div className="max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="bg-blue-500/20 border border-blue-400/30 text-blue-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1.5">
                        <Building className="h-3 w-3" /> Bench Sales Representation
                      </span>
                      <span className="bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-[10px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1.5">
                        <CheckCheck className="h-3 w-3" /> Core Assessment 80% Verified
                      </span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-black text-white font-display">
                      Candidate Submissions & Applied Jobs
                    </h2>
                    <p className="text-xs text-slate-300 mt-1.5 leading-relaxed font-sans">
                      Represented by <strong className="text-white">Apex Staffing Solutions</strong> (Assigned Bench Lead: <em>Surendra Kumar</em>). Your profile is actively marketed to enterprise vendor pools and client tier-1 requirements. All active submittals, client reviews, and interview stages are monitored live below.
                    </p>
                  </div>

                  <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-4 text-left shrink-0 min-w-[200px]">
                    <div className="text-[10px] text-blue-200 uppercase tracking-wider font-mono font-bold">Proctored Benchmark</div>
                    <div className="text-2xl font-black text-white mt-0.5">80% Verified</div>
                    <div className="text-[11px] text-emerald-300 mt-1 flex items-center gap-1">
                      <CheckCircle className="h-3.5 w-3.5" /> Unlocked Candidate Profile
                    </div>
                  </div>
                </div>
              </div>

              {/* Submittals Metrics Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-left select-none" id="bench-applied-stats">
                <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl p-4 shadow-xs">
                  <span className="text-[10px] uppercase font-bold text-gray-400 block tracking-wider mb-1">Total Submittals</span>
                  <p className="text-xl font-black font-mono text-gray-900 dark:text-white">{appliedJobs.length}</p>
                  <span className="text-[10px] text-gray-500 dark:text-gray-400 mt-0.5 block">Client submissions</span>
                </div>
                <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl p-4 shadow-xs">
                  <span className="text-[10px] uppercase font-bold text-amber-500 block tracking-wider mb-1">Interviewing</span>
                  <p className="text-xl font-black font-mono text-amber-600 dark:text-amber-400">
                    {appliedJobs.filter(j => j.status === 'Interviewing').length}
                  </p>
                  <span className="text-[10px] text-gray-500 dark:text-gray-400 mt-0.5 block">Active client rounds</span>
                </div>
                <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl p-4 shadow-xs">
                  <span className="text-[10px] uppercase font-bold text-purple-500 block tracking-wider mb-1">Screeners Done</span>
                  <p className="text-xl font-black font-mono text-purple-600 dark:text-purple-400">
                    {appliedJobs.filter(j => j.status === 'Screener Completed').length}
                  </p>
                  <span className="text-[10px] text-gray-500 dark:text-gray-400 mt-0.5 block">Pre-screen verified</span>
                </div>
                <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl p-4 shadow-xs">
                  <span className="text-[10px] uppercase font-bold text-blue-500 block tracking-wider mb-1">In Review</span>
                  <p className="text-xl font-black font-mono text-blue-600 dark:text-blue-400">
                    {appliedJobs.filter(j => j.status === 'In Review').length}
                  </p>
                  <span className="text-[10px] text-gray-500 dark:text-gray-400 mt-0.5 block">VMS queue review</span>
                </div>
                <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl p-4 shadow-xs col-span-2 sm:col-span-1">
                  <span className="text-[10px] uppercase font-bold text-emerald-500 block tracking-wider mb-1">Offer Extended</span>
                  <p className="text-xl font-black font-mono text-emerald-600 dark:text-emerald-400">
                    {appliedJobs.filter(j => j.status === 'Offer Extended').length}
                  </p>
                  <span className="text-[10px] text-gray-500 dark:text-gray-400 mt-0.5 block">Pending acceptance</span>
                </div>
              </div>

              {/* Filter Pills & Search Input Toolbar */}
              <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl p-4 shadow-xs flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 text-left">
                <div className="flex flex-wrap items-center gap-1.5">
                  {['All', 'Interviewing', 'Screener Completed', 'In Review', 'Offer Extended'].map((st) => {
                    const count = st === 'All' ? appliedJobs.length : appliedJobs.filter(j => j.status === st).length;
                    const isActive = appliedFilterStatus === st;
                    return (
                      <button
                        key={st}
                        onClick={() => setAppliedFilterStatus(st)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1.5 ${
                          isActive 
                            ? 'bg-blue-600 text-white shadow-xs' 
                            : 'bg-slate-100 dark:bg-slate-800/80 text-gray-600 dark:text-gray-400 hover:bg-slate-200 dark:hover:bg-slate-800'
                        }`}
                      >
                        <span>{st}</span>
                        <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                          isActive ? 'bg-white/20 text-white' : 'bg-gray-200 dark:bg-slate-700 text-gray-600 dark:text-gray-300'
                        }`}>
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="relative min-w-[240px]">
                  <Search className="h-4 w-4 text-gray-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    placeholder="Search applied jobs, client, or agency..."
                    value={appliedSearchQuery}
                    onChange={(e) => setAppliedSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-3 py-1.5 bg-slate-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl text-xs text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-1 focus:ring-blue-500 font-sans"
                  />
                  {appliedSearchQuery && (
                    <button 
                      onClick={() => setAppliedSearchQuery('')}
                      className="absolute right-2.5 top-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Applied Jobs Cards Container */}
              <div className="flex flex-col gap-4 text-left" id="applied-jobs-cards-container">
                {appliedJobs
                  .filter(j => {
                    const matchSt = appliedFilterStatus === 'All' || j.status === appliedFilterStatus;
                    const q = appliedSearchQuery.toLowerCase();
                    const matchQ = !q || j.title.toLowerCase().includes(q) || j.company.toLowerCase().includes(q) || (j.clientName && j.clientName.toLowerCase().includes(q)) || j.location.toLowerCase().includes(q);
                    return matchSt && matchQ;
                  })
                  .map((job) => (
                    <div 
                      key={job.id}
                      className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 hover:border-blue-200 dark:hover:border-slate-700 rounded-3xl p-5 shadow-xs transition flex flex-col gap-4"
                      id={`applied-card-${job.id}`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 dark:border-slate-800/80 pb-3">
                        <div className="flex items-start gap-3.5">
                          <div className={`h-12 w-12 rounded-2xl bg-gradient-to-tr ${job.logoColor} items-center justify-center flex font-black text-white text-base shadow-sm shrink-0`}>
                            {job.company.substring(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="font-sans font-bold text-sm text-gray-900 dark:text-white">
                                {job.title}
                              </h3>
                              <span className="text-[10px] font-bold bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200/50 dark:border-blue-900/60 px-2 py-0.2 rounded-full">
                                {job.matchScore}% Compatibility
                              </span>
                            </div>
                            <p className="text-xs text-gray-600 dark:text-gray-400 font-medium mt-0.5 flex flex-wrap items-center gap-1.5">
                              <span className="font-semibold text-gray-900 dark:text-gray-200">{job.company}</span>
                              {job.clientName && (
                                <>
                                  <span className="text-gray-300 dark:text-gray-700">•</span>
                                  <span className="text-blue-600 dark:text-blue-400 font-sans">Client: {job.clientName}</span>
                                </>
                              )}
                              <span className="text-gray-300 dark:text-gray-700">•</span>
                              <span className="text-gray-500 dark:text-gray-400 flex items-center gap-1 font-sans">
                                <MapPin className="h-3 w-3 text-gray-400" /> {job.location}
                              </span>
                            </p>
                          </div>
                        </div>

                        {/* Status Badge */}
                        <div className="shrink-0 flex items-center gap-2">
                          <span className={`text-[11px] font-bold px-3 py-1 rounded-full flex items-center gap-1.5 ${
                            job.status === 'Interviewing'
                              ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/50 dark:text-amber-400 border border-amber-200 dark:border-amber-900/60'
                              : job.status === 'Screener Completed'
                              ? 'bg-purple-100 text-purple-800 dark:bg-purple-950/50 dark:text-purple-400 border border-purple-200 dark:border-purple-900/60'
                              : job.status === 'Offer Extended'
                              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/60'
                              : 'bg-blue-100 text-blue-800 dark:bg-blue-950/50 dark:text-blue-400 border border-blue-200 dark:border-blue-900/60'
                          }`}>
                            <span className="h-1.5 w-1.5 rounded-full bg-current" />
                            {job.status}
                          </span>
                        </div>
                      </div>

                      {/* Submittal Details & Rate Strip */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-50/70 dark:bg-slate-900/50 p-3 rounded-2xl border border-gray-100 dark:border-slate-800/80 text-xs">
                        <div>
                          <span className="text-[10px] text-gray-400 uppercase font-bold block">Bill Rate / Target Comp</span>
                          <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400 text-xs mt-0.5 block">{job.rate || '$85/hr C2C'}</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-gray-400 uppercase font-bold block">Submission Timeline</span>
                          <span className="text-gray-700 dark:text-gray-300 font-medium text-xs mt-0.5 block">Applied {job.appliedDate}</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-gray-400 uppercase font-bold block">Submitting Partner</span>
                          <span className="text-gray-700 dark:text-gray-300 font-medium text-xs mt-0.5 block">{job.submittingAgency || 'Apex Staffing Solutions'}</span>
                        </div>
                      </div>

                      {/* Interview Stage or Recruiter Notes */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                        <div className="flex items-start gap-2 max-w-xl">
                          <Info className="h-4 w-4 text-blue-500 shrink-0 mt-0.5" />
                          <div>
                            {job.interviewRound && (
                              <p className="font-bold text-gray-800 dark:text-slate-200">
                                {job.interviewRound}
                              </p>
                            )}
                            <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5 leading-relaxed">
                              {job.recruiterNote || 'Proposal is currently under evaluation by the hiring delivery committee.'}
                            </p>
                          </div>
                        </div>

                        {/* Recruiter-Initiated Chat Button - strictly only reply enabled if recruiter reached out */}
                        <div className="shrink-0 flex items-center gap-2">
                          {job.chatThreadId ? (
                            <button 
                              onClick={() => {
                                if (onOpenChatModal) {
                                  onOpenChatModal(job.chatThreadId);
                                }
                              }}
                              className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-2 px-3.5 rounded-xl transition cursor-pointer flex items-center gap-1.5 shadow-xs"
                              title="Recruiter initiated this thread. You can reply."
                            >
                              <MessageSquare className="h-3.5 w-3.5" />
                              <span>Reply to Recruiter</span>
                            </button>
                          ) : (
                            <span 
                              className="text-[11px] text-gray-400 dark:text-gray-500 italic bg-gray-100 dark:bg-slate-800 px-3 py-1.5 rounded-xl border border-gray-200 dark:border-slate-700/60"
                              title="Awaiting recruiter inquiry. Inbound messaging only."
                            >
                              Awaiting recruiter message
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
              </div>

              {/* Recruiter-Initiated Communication Policy Card */}
              <div className="bg-blue-50/60 dark:bg-blue-950/30 border border-blue-200/80 dark:border-blue-800/60 rounded-3xl p-6 text-left" id="recruiter-chat-policy-card">
                <div className="flex items-start gap-4">
                  <div className="h-11 w-11 rounded-2xl bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 flex items-center justify-center shrink-0">
                    <MessageSquare className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="text-sm font-bold text-gray-900 dark:text-white">
                        Recruiter-Initiated Communication Policy
                      </h4>
                      <span className="bg-blue-200/70 dark:bg-blue-900/80 text-blue-800 dark:text-blue-200 text-[10px] font-mono font-bold px-2 py-0.2 rounded-full">
                        Platform Enforced
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-1 leading-relaxed font-sans">
                      In KyConnect, job seekers cannot cold-message recruiters. Conversations must be <strong>initialized by verified recruiters</strong> after reviewing your verified assessment scores (80%) and benchmarked portfolio. Once a recruiter initiates an inquiry, you can reply and collaborate directly in your secure messaging room.
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <button
                        onClick={() => onOpenChatModal && onOpenChatModal()}
                        className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-2 px-4 rounded-xl transition cursor-pointer flex items-center gap-1.5 shadow-xs"
                      >
                        <MessageSquare className="h-3.5 w-3.5" />
                        <span>Open Recruiter Inquiries ({recruiterThreads.length})</span>
                      </button>
                      <span className="text-[11px] text-gray-500 dark:text-gray-400">
                        {recruiterThreads.length} active recruiter threads waiting for candidate response
                      </span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          ) : (
            /* -------------------- OWN SIGNUP EXPERIENCE: FULL DASHBOARD -------------------- */
            <div className="flex flex-col gap-6" id="own-signup-dashboard-view">
              
              {/* Hero Welcome banner */}
              <div className="rounded-3xl bg-gradient-to-tr from-blue-900/90 via-sky-955/80 to-blue-955/70 dark:from-blue-950 dark:via-[#111122] dark:to-[#0D171E] border border-blue-200/20 text-white p-6 shadow-lg relative overflow-hidden" id="match-hero-banner">
                <div className="absolute right-[-40px] top-[-45px] h-36 w-36 rounded-full bg-blue-500/20 blur-2xl pointer-events-none" />
                <div className="absolute left-[30%] bottom-[-50px] h-32 w-32 rounded-full bg-blue-500/10 blur-xl pointer-events-none" />
                
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative z-10">
                  <div className="text-left">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="bg-blue-600/60 text-[9.5px] px-2 py-0.2 rounded-full flex items-center gap-1 font-semibold">
                        <CheckCircle className="h-3 w-3" /> Job Seeker Profile • Own Signup
                      </span>
                    </div>
                    <h1 className="font-sans font-extrabold text-2xl tracking-tight text-white leading-tight">
                      Welcome Back, {profile.name}!
                    </h1>
                    <p className="text-[12px] text-blue-200/90 max-w-lg leading-relaxed mt-1 font-sans">
                      Based on your verified <strong className="text-white">{profile.title} Competency Assessment ({assessmentScore}% Passing Score)</strong>, you qualify for top positions. Keep your profile updated to match with verified agencies!
                    </p>
                  </div>

                  <div className="flex items-center gap-3 bg-white/10 dark:bg-slate-900/60 backdrop-blur-md rounded-2xl border border-white/10 dark:border-slate-800 p-4 shrink-0 transition">
                    <div className="h-10 w-10 bg-blue-650 flex items-center justify-center rounded-xl font-bold text-white shadow-md shadow-blue-500/25">
                      <Award className="h-5 w-5 text-yellow-350" />
                    </div>
                    <div className="text-left font-mono">
                      <p className="text-[10px] text-blue-100 uppercase tracking-wider font-semibold font-sans">Core Skill Score</p>
                      <p className="text-xl font-black text-white">{assessmentScore}%</p>
                      <p className="text-[9.5px] text-emerald-400 font-sans leading-none flex items-center gap-1 mt-0.5">
                        <Check className="h-2.5 w-2.5 stroke-[3]" /> Top 12% Candidate
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Dashboard Grid Stats Block */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-left" id="seeker-stats-grid">
                <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl p-4 shadow-xs">
                  <span className="text-[10px] uppercase font-bold text-gray-400 block tracking-wider mb-1">Assessment Benchmark</span>
                  <p className="text-2xl font-black font-mono text-blue-600 dark:text-blue-400">{assessmentScore}%</p>
                  <span className="text-[10.5px] text-gray-500 dark:text-gray-450 block leading-tight mt-1">Global percentile ranking</span>
                </div>
                
                <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl p-4 shadow-xs">
                  <span className="text-[10px] uppercase font-bold text-gray-400 block tracking-wider mb-1">Active Applications</span>
                  <p className="text-2xl font-black font-mono text-blue-600 dark:text-blue-400">{appliedJobs.length}</p>
                  <span className="text-[10.5px] text-gray-500 dark:text-gray-450 block leading-tight mt-1">Submitted to agencies</span>
                </div>

                <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl p-4 shadow-xs">
                  <span className="text-[10px] uppercase font-bold text-gray-400 block tracking-wider mb-1">Matched Positions</span>
                  <p className="text-2xl font-black font-mono text-amber-500 dark:text-amber-450">{eligibleJobs.length}</p>
                  <span className="text-[10.5px] text-gray-500 dark:text-gray-450 block leading-tight mt-1">Available to apply today</span>
                </div>

                <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl p-4 shadow-xs">
                  <span className="text-[10px] uppercase font-bold text-gray-400 block tracking-wider mb-1">Profile Views</span>
                  <p className="text-2xl font-black font-mono text-blue-500">24</p>
                  <span className="text-[10.5px] text-gray-500 dark:text-gray-450 block leading-tight mt-1">Recruiters reviewing hotlist</span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Main Center content - Recommended positions based on profile */}
                <div className="lg:col-span-2 flex flex-col gap-4">
                  <div className="flex items-center justify-between text-left">
                    <h3 className="font-sans font-bold text-sm text-gray-800 dark:text-slate-100 flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-blue-500" /> Curated Job Recommendations
                    </h3>
                    <button onClick={() => { setActiveTab('seeker-jobs'); setJobsSubTab('eligible'); }} className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 cursor-pointer">
                      View All Matching <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="flex flex-col gap-3.5">
                    {eligibleJobs.slice(0, 2).map((item) => (
                      <div 
                        key={item.id}
                        className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl p-5 hover:border-blue-500/50 dark:hover:border-blue-500/30 shadow-xs transition-all flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-left group"
                      >
                        <div className="flex items-start gap-4">
                          <div className={`h-11 w-11 shrink-0 rounded-xl bg-gradient-to-tr ${item.logoColor} items-center justify-center flex font-bold text-white shadow-sm`}>
                            {item.company.substring(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="font-sans font-bold text-[13.5px] text-gray-800 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                {item.title}
                              </h4>
                              <span className="bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 text-[9.5px] font-bold px-2 py-0.2 rounded-full border border-blue-200/20">
                                {item.matchScore}% Match
                              </span>
                            </div>
                            <p className="text-[12px] font-semibold text-gray-500 dark:text-gray-400 flex items-center gap-1.5 mt-0.5">
                              <Building className="h-3.5 w-3.5" /> {item.company} <span className="opacity-40">•</span> <MapPin className="h-3.5 w-3.5" /> {item.location}
                            </p>
                            
                            <div className="flex flex-wrap gap-1.5 mt-2.5">
                              {item.tags.map((tg, idx) => (
                                <span key={idx} className="bg-slate-100 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 text-[10px] font-medium px-2 py-0.5 rounded-md">
                                  {tg}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-row sm:flex-col items-start sm:items-end justify-between sm:justify-center gap-2.5 w-full sm:w-auto shrink-0 border-t sm:border-t-0 border-gray-100 pt-3 sm:pt-0">
                          <div className="text-left sm:text-right">
                            <span className="text-[12.5px] font-mono font-bold text-emerald-600 dark:text-emerald-400 block">{item.salary}</span>
                            <span className="text-[10px] text-gray-400 dark:text-gray-500 block">estimated base</span>
                          </div>
                          <button 
                            onClick={() => handleApplyToJob(item.id, item.title, item.company, item.location)}
                            className="bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold px-3.5 py-1.5 rounded-lg transition shrink-0 cursor-pointer"
                          >
                            Apply Match
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Status Tracker section of Applied positions */}
                  <div className="flex items-center justify-between mt-4 text-left">
                    <h3 className="font-sans font-bold text-sm text-gray-800 dark:text-slate-100 flex items-center gap-2">
                      <Clock className="h-4 w-4 text-blue-500" /> Active Application Pipeline
                    </h3>
                    <button onClick={() => { setActiveTab('seeker-jobs'); setJobsSubTab('applied'); }} className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 cursor-pointer">
                      Manage Submissions <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl p-5 shadow-xs text-left flex flex-col gap-3.5">
                    {appliedJobs.slice(0, 3).map((job) => (
                      <div key={job.id} className="flex items-center justify-between border-b last:border-b-0 border-gray-100/65 dark:border-slate-800/50 pb-3 last:pb-0">
                        <div className="flex items-center gap-3">
                          <div className="h-2 w-2 rounded-full bg-blue-500" />
                          <div>
                            <p className="text-xs font-bold text-gray-850 dark:text-slate-100 leading-none">{job.title}</p>
                            <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">{job.company} • Applied {job.appliedDate}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            job.status === 'Interviewing' 
                              ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/50 dark:text-amber-400'
                              : job.status === 'In Review'
                              ? 'bg-blue-100 text-blue-800 dark:bg-blue-950/50 dark:text-blue-400'
                              : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-400'
                          }`}>
                            {job.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                </div>

                {/* Right Seeker widgets profile progress and assessment cards */}
                <div className="flex flex-col gap-5">
                   <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl p-5 shadow-xs text-left">
                    <h4 className="font-sans font-bold text-xs text-gray-800 dark:text-slate-100 flex items-center gap-1.5 mb-3">
                      <User className="h-4 w-4 text-blue-500" /> Profile Quality Indicator
                    </h4>
                    
                    <div className="w-full bg-gray-150 dark:bg-slate-800 h-2 rounded-full overflow-hidden mb-2">
                      <div className="bg-blue-600 h-full rounded-full" style={{ width: '85%' }}></div>
                    </div>
                    <div className="flex justify-between items-center text-[11px] text-gray-400 mb-4">
                      <span>Progress: 85% Complete</span>
                      <span className="font-bold text-blue-600 dark:text-blue-400">High Score</span>
                    </div>

                    <div className="flex flex-col gap-2.5">
                      <div className="flex items-center gap-2 text-[11.5px] text-gray-600 dark:text-gray-350">
                        <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />
                        <span>Skills List Synchronized (11 skills)</span>
                      </div>
                      <div className="flex items-center gap-2 text-[11.5px] text-gray-650 dark:text-gray-350">
                        <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />
                        <span>ATS Verified Resume uploaded</span>
                      </div>
                      <div className="flex items-center gap-2 text-[11.5px] text-gray-650 dark:text-gray-350">
                        <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />
                        <span>80% Skill Assessment Passed</span>
                      </div>
                    </div>

                    <button onClick={() => setActiveTab('seeker-profile')} className="w-full mt-4 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800/40 dark:hover:bg-slate-800/85 text-gray-800 dark:text-slate-200 border border-gray-200 dark:border-slate-700/60 font-bold text-xs py-2 rounded-xl transition cursor-pointer text-center">
                      Edit Professional Highlights
                    </button>
                  </div>

                  {/* Assessment Quick Widget */}
                  <div className="bg-gradient-to-tr from-blue-900 to-indigo-950 text-white rounded-2xl p-5 shadow-xs text-left relative overflow-hidden">
                    <div className="absolute right-[-20px] bottom-[-20px] h-20 w-20 bg-white/5 rounded-full blur-xl pointer-events-none" />
                    <h4 className="font-sans font-bold text-xs text-blue-200 uppercase tracking-widest mb-1 leading-none">Assessment Benchmark</h4>
                    <p className="text-xl font-extrabold text-white">80% Verified Score</p>
                    <p className="text-[10px] text-blue-200/90 leading-snug mt-1 mb-4">
                      Your skill ranking is verified as Top-Tier. Recruiters viewing candidates will see your credential as highly qualified.
                    </p>
                    
                    {hasCompletedNewQuiz && newQuizScore !== null && (
                      <div className="bg-white/10 rounded-xl p-2.5 border border-white/10 mb-4 animate-fade-in font-mono">
                        <p className="text-[9.5px] font-sans text-blue-200 leading-none font-semibold">Latest Test: TypeScript</p>
                        <p className="text-sm font-bold text-white mt-1">Score: {newQuizScore}% Passed</p>
                      </div>
                    )}

                    <button 
                      onClick={() => setActiveTab('seeker-assessment')}
                      className="w-full bg-white text-blue-950 hover:bg-blue-50 text-xs font-bold py-2 rounded-xl text-center transition cursor-pointer"
                    >
                      Explore Assessments Room
                    </button>
                  </div>

                </div>

              </div>

            </div>
          )}

        </div>
      )}

      {/* ----------------- SEEKER JOBS & MATCHING VIEW ----------------- */}
      {activeTab === 'seeker-jobs' && (
        seekerSignupType === 'bench-sales' ? (
          <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-3xl p-8 text-center flex flex-col items-center justify-center gap-4 max-w-2xl mx-auto my-6 shadow-sm animate-fade-in" id="bench-sales-jobs-restricted">
            <div className="h-16 w-16 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-100 dark:border-blue-900/50">
              <ShieldCheck className="h-8 w-8" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950 px-2.5 py-0.5 rounded-full">
                Bench Sales Representation Role
              </span>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-2 font-display">
                Jobs Directory Managed by Bench Partner
              </h3>
              <p className="text-xs text-gray-600 dark:text-gray-400 max-w-md mx-auto mt-2 leading-relaxed font-sans">
                As a Bench Sales represented candidate, self-serve job application browsing is disabled. Your assigned bench sales partner (Apex Staffing) manages client requirements, marketing proposals, and submittals directly. You can view all your active submittals on your Dashboard.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 mt-2">
              <button
                onClick={() => setActiveTab('seeker-dashboard')}
                className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4.5 py-2.5 rounded-xl transition cursor-pointer flex items-center gap-2 shadow-xs"
              >
                <span>View Applied Jobs on Dashboard</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              {setSeekerSignupType && (
                <button
                  onClick={() => setSeekerSignupType('own')}
                  className="bg-gray-100 hover:bg-gray-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-gray-700 dark:text-slate-300 text-xs font-bold px-4 py-2.5 rounded-xl transition cursor-pointer"
                >
                  Switch to Own Signup Mode
                </button>
              )}
            </div>
          </div>
        ) : selectedJob ? (
          <div className="flex flex-col gap-6 animate-fade-in text-left" id="seeker-job-details-panel">
            {/* Back button */}
            <div className="flex items-center justify-between border-b border-gray-200 dark:border-slate-800 pb-4">
              <button 
                onClick={() => setSelectedJob(null)} 
                className="flex items-center gap-1.5 text-xs text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-bold transition cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" /> Back to Jobs Directory
              </button>
              <div className="flex items-center gap-2">
                <span className="bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-950 text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                  Active Requirement
                </span>
              </div>
            </div>

            {/* Hero Header Card */}
            <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-3xl p-6 relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className={`h-14 w-14 shrink-0 rounded-2xl bg-gradient-to-tr ${selectedJob.logoColor} items-center justify-center flex font-sans font-black text-white text-lg shadow-sm`}>
                  {selectedJob.company.substring(0, 2).toUpperCase()}
                </div>
                <div className="text-left">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-sans font-extrabold text-lg sm:text-xl text-gray-850 dark:text-slate-100 leading-tight">
                      {selectedJob.title}
                    </h2>
                    <span className="bg-blue-100 dark:bg-blue-950/50 text-blue-850 dark:text-blue-300 text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                      {selectedJob.matchScore}% Compatibility
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300 font-bold mt-1.5 font-sans">
                    {selectedJob.company}
                  </p>
                  <p className="text-xs text-gray-450 dark:text-gray-400 mt-1 flex items-center gap-1 font-sans">
                    <MapPin className="h-3.5 w-3.5 text-gray-400" /> {selectedJob.location} • <Clock className="h-3.5 w-3.5 text-gray-400 ml-1" /> Posted 2 days ago
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto shrink-0">
                {selectedJob.isApplied ? (
                  <div className="bg-slate-50 dark:bg-slate-850/60 border border-gray-200 dark:border-slate-800 px-4 py-3 rounded-2xl text-left sm:text-right min-w-[150px]">
                    <span className="text-[9px] text-gray-400 uppercase tracking-widest block font-extrabold leading-none mb-1 font-sans">Submission Status</span>
                    <span className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full inline-block mt-0.5 ${
                      selectedJob.status === 'Interviewing' 
                        ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                        : selectedJob.status === 'In Review'
                        ? 'bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300'
                        : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                    }`}>
                      {selectedJob.status || 'In Review'}
                    </span>
                  </div>
                ) : (
                  <button 
                    onClick={() => {
                      handleApplyToJob(selectedJob.id, selectedJob.title, selectedJob.company, selectedJob.location);
                      setSelectedJob(prev => prev ? { ...prev, isApplied: true, status: 'In Review' } : null);
                    }}
                    className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-5 py-3 rounded-xl transition cursor-pointer text-center flex items-center justify-center gap-2 shadow-xs"
                  >
                    <Briefcase className="h-4 w-4" /> Apply for this position
                  </button>
                )}
              </div>
            </div>

            {/* Detailed breakdown split columns */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Left Column (2/3 width) - Roles & Responsibilities */}
              <div className="lg:col-span-2 space-y-6">
                
                {/* Job Description section */}
                <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-3xl p-6 text-left">
                  <h3 className="font-sans font-bold text-sm text-gray-800 dark:text-slate-100 flex items-center gap-2 border-b border-gray-100 dark:border-slate-850 pb-3 mb-4">
                    <FileText className="h-4 w-4 text-blue-500" /> Professional Job Description
                  </h3>
                  <p className="text-xs text-gray-650 dark:text-gray-350 leading-relaxed font-sans">
                    {getJobDetails(selectedJob.id, selectedJob.title, selectedJob.company, selectedJob.tags).description}
                  </p>
                </div>

                {/* Roles & Responsibilities section */}
                <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-3xl p-6 text-left">
                  <h3 className="font-sans font-bold text-sm text-gray-800 dark:text-slate-100 flex items-center gap-2 border-b border-gray-100 dark:border-slate-850 pb-3 mb-4">
                    <PenTool className="h-4 w-4 text-blue-500" /> Core Roles & Responsibilities
                  </h3>
                  <ul className="space-y-3.5 font-sans">
                    {getJobDetails(selectedJob.id, selectedJob.title, selectedJob.company, selectedJob.tags).responsibilities.map((resp, idx) => (
                      <li key={idx} className="flex gap-2.5 text-xs text-gray-650 dark:text-gray-350 leading-relaxed items-start">
                        <span className="h-5 w-5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-450 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5 border border-blue-105 dark:border-blue-900/40">
                          {idx + 1}
                        </span>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* About the company */}
                <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-3xl p-6 text-left">
                  <h3 className="font-sans font-bold text-sm text-gray-800 dark:text-slate-100 flex items-center gap-2 border-b border-gray-100 dark:border-slate-800 pb-3 mb-4">
                    <Building className="h-4 w-4 text-blue-500" /> About {selectedJob.company}
                  </h3>
                  <p className="text-xs text-gray-650 dark:text-gray-350 leading-relaxed font-sans">
                    {getJobDetails(selectedJob.id, selectedJob.title, selectedJob.company, selectedJob.tags).companyInfo}
                  </p>
                  <div className="bg-slate-50 dark:bg-slate-900/60 rounded-2xl p-4 border border-gray-200 dark:border-slate-800/80 mt-4 flex items-center gap-3">
                    <Sparkles className="h-5 w-5 text-yellow-500 shrink-0" />
                    <p className="text-[11px] text-gray-600 dark:text-gray-300 leading-relaxed font-semibold font-sans">
                      {selectedJob.company} is a verified Kyconnect corporate agency partner with instantaneous interview booking enabled for top assessment percentiles.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column (1/3 width) - Skill matching comparison engine */}
              <div className="space-y-6 font-sans">
                 {/* Skill Match Matrix Card */}
                <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-3xl p-6 text-left shadow-xs">
                  <div className="border-b border-gray-100 dark:border-slate-800 pb-3 mb-4">
                    <h3 className="font-sans font-bold text-sm text-gray-800 dark:text-slate-100 flex items-center gap-2">
                      <Award className="h-4 w-4 text-blue-500" /> ATS Skill Compatibility
                    </h3>
                    <p className="text-[10px] text-gray-400 mt-1">Real-time matching against your profile matrix</p>
                  </div>

                  <div className="space-y-3">
                    {getJobDetails(selectedJob.id, selectedJob.title, selectedJob.company, selectedJob.tags).skillsRequired.map((skill, idx) => {
                      const hasSkill = profile.skills.some(
                        (sk) => sk.toLowerCase() === skill.toLowerCase()
                      );

                      return (
                        <div 
                          key={idx} 
                          className={`p-3 rounded-xl border flex items-center justify-between transition-all ${
                            hasSkill
                              ? 'bg-emerald-50/50 dark:bg-emerald-950/15 border-emerald-100 dark:border-emerald-900/30'
                              : 'bg-amber-50/30 dark:bg-amber-950/10 border-amber-100/60 dark:border-amber-900/20'
                          }`}
                        >
                          <div className="flex items-center gap-2 text-xs font-bold">
                            {hasSkill ? (
                              <div className="h-5 w-5 rounded-full bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
                                <Check className="h-3 w-3 stroke-[3]" />
                              </div>
                            ) : (
                              <div className="h-5 w-5 rounded-full bg-amber-100 dark:bg-amber-950 flex items-center justify-center text-amber-600 dark:text-amber-400 shrink-0">
                                <X className="h-3 w-3 stroke-[3]" />
                              </div>
                            )}
                            <span className={hasSkill ? 'text-emerald-900 dark:text-emerald-300 font-bold' : 'text-gray-700 dark:text-slate-300 font-semibold'}>
                              {skill}
                            </span>
                          </div>

                          {hasSkill ? (
                            <span className="text-[9.5px] font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider bg-emerald-100/40 dark:bg-emerald-950/40 px-2 py-0.5 rounded">
                              Matched
                            </span>
                          ) : (
                            <button
                              onClick={() => {
                                setProfile((p) => ({ ...p, skills: [...p.skills, skill] }));
                                showToast(`Added '${skill}' skill credential directly to your profile!`);
                              }}
                              className="text-[9.5px] font-black text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 uppercase tracking-widest hover:underline cursor-pointer bg-blue-50 dark:bg-slate-800 px-2.5 py-1 rounded border border-blue-200 dark:border-slate-700"
                            >
                              + Add
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Dynamic score summary */}
                  <div className="mt-4 pt-4 border-t border-gray-100 dark:border-slate-800 text-xs font-semibold leading-relaxed">
                    <div className="flex justify-between text-[11px] mb-1.5 font-sans">
                      <span className="text-gray-400">Total matched skills</span>
                      <span className="text-gray-800 dark:text-slate-200">
                        {getJobDetails(selectedJob.id, selectedJob.title, selectedJob.company, selectedJob.tags).skillsRequired.filter(s => profile.skills.some(sk => sk.toLowerCase() === s.toLowerCase())).length} of {getJobDetails(selectedJob.id, selectedJob.title, selectedJob.company, selectedJob.tags).skillsRequired.length}
                      </span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div 
                        className="bg-emerald-500 h-full transition-all duration-300"
                        style={{
                          width: `${
                            (getJobDetails(selectedJob.id, selectedJob.title, selectedJob.company, selectedJob.tags).skillsRequired.filter(s => profile.skills.some(sk => sk.toLowerCase() === s.toLowerCase())).length /
                              getJobDetails(selectedJob.id, selectedJob.title, selectedJob.company, selectedJob.tags).skillsRequired.length) * 100
                          }%`
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Position Attributes Card */}
                <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-3xl p-6 text-left text-xs font-semibold space-y-4 shadow-xs">
                  <h4 className="font-sans font-bold text-xs text-gray-800 dark:text-slate-100 border-b border-gray-100 dark:border-slate-800 pb-2 mb-3">
                    Position Overview
                  </h4>
                  
                  <div>
                    <span className="text-[10px] text-gray-400 uppercase tracking-wide block mb-0.5">Offered Compensation</span>
                    <span className="text-sm font-mono font-bold text-emerald-600 dark:text-emerald-400">
                      {selectedJob.salary || '$135K – $155K'} / annum
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] text-gray-400 uppercase tracking-wide block mb-0.5 font-sans">Location parameters</span>
                    <span className="text-xs text-gray-750 dark:text-slate-200 font-sans">
                      {selectedJob.location} • {getJobDetails(selectedJob.id, selectedJob.title, selectedJob.company, selectedJob.tags).employmentType}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] text-gray-400 uppercase tracking-wide block mb-0.5 font-sans">Required Experience Level</span>
                    <span className="text-xs text-gray-750 dark:text-slate-200 font-sans">
                      {getJobDetails(selectedJob.id, selectedJob.title, selectedJob.company, selectedJob.tags).experienceLevel}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] text-gray-400 uppercase tracking-wide block mb-0.5 font-sans">Verified Requirements</span>
                    <span className="text-xs text-orange-600 dark:text-orange-400 font-bold font-sans">
                      80% Passing Grade Recommended
                    </span>
                  </div>
                </div>

              </div>

            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-5 animate-fade-in text-left" id="seeker-jobs-panel">
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 p-4 rounded-2xl shadow-xs">
              {/* Sub Tabs Controller */}
              <div className="flex bg-gray-100 dark:bg-slate-800/60 rounded-xl p-1 gap-1 w-fit self-start" id="jobs-segment-nav">
                <button 
                  onClick={() => setJobsSubTab('eligible')}
                  className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                    jobsSubTab === 'eligible' 
                      ? 'bg-blue-600 text-white shadow-xs' 
                      : 'text-gray-550 dark:text-gray-400 hover:text-gray-700 dark:hover:text-white'
                  }`}
                >
                  Eligible Positions ({eligibleJobs.length})
                </button>
                <button 
                  onClick={() => setJobsSubTab('applied')}
                  className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                    jobsSubTab === 'applied' 
                      ? 'bg-blue-600 text-white shadow-xs' 
                      : 'text-gray-550 dark:text-gray-400 hover:text-gray-700 dark:hover:text-white'
                  }`}
                >
                  Applied submissions ({appliedJobs.length})
                </button>
              </div>

              {/* Quick Filter Search inside Seeker Jobs */}
              <div className="relative max-w-sm w-full">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400 dark:text-gray-500" />
                <input 
                  type="text"
                  placeholder="Search jobs, companies or technology..."
                  value={jobSearchText}
                  onChange={(e) => setJobSearchText(e.target.value)}
                  className="w-full pr-4 pl-9 py-2 rounded-xl text-xs bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:text-slate-100 placeholder-gray-400"
                />
              </div>
            </div>

            {/* RENDERING SUBTAB: ELIGIBLE MATCHING JOBS */}
            {jobsSubTab === 'eligible' && (
              <div className="flex flex-col gap-4 mt-1">
                <h3 className="font-sans font-bold text-xs text-gray-500 dark:text-gray-400 block px-1">
                  AVAILABLE POSITIONS BASED ON YOUR RESUME AND ASSESSMENT RESULT (80%)
                </h3>

                {eligibleJobs.filter(job => 
                  job.title.toLowerCase().includes(jobSearchText.toLowerCase()) ||
                  job.company.toLowerCase().includes(jobSearchText.toLowerCase()) ||
                  job.tags.some(tag => tag.toLowerCase().includes(jobSearchText.toLowerCase()))
                ).length === 0 ? (
                  <div className="bg-white dark:bg-[#0E171B] border border-dashed border-gray-200 dark:border-slate-800 rounded-2xl p-10 text-center text-gray-400 dark:text-gray-500">
                    <Briefcase className="h-10 w-10 text-gray-300 dark:text-gray-700 mx-auto mb-3" />
                    <p className="text-xs font-semibold">No matching jobs found matching filters.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {eligibleJobs.filter(job => 
                      job.title.toLowerCase().includes(jobSearchText.toLowerCase()) ||
                      job.company.toLowerCase().includes(jobSearchText.toLowerCase()) ||
                      job.tags.some(tag => tag.toLowerCase().includes(jobSearchText.toLowerCase()))
                    ).map((item) => (
                      <div 
                        key={item.id}
                        onClick={() => setSelectedJob({ ...item, isApplied: false })}
                        className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl p-5 hover:border-blue-500/50 dark:hover:border-blue-500/30 hover:shadow-md shadow-xs transition-all flex flex-col justify-between gap-4 text-left group cursor-pointer"
                      >
                        <div className="flex items-start gap-3">
                          <div className={`h-11 w-11 shrink-0 rounded-xl bg-gradient-to-tr ${item.logoColor} items-center justify-center flex font-bold text-white shadow-sm`}>
                            {item.company.substring(0, 2).toUpperCase()}
                          </div>
                          <div className="w-full">
                            <div className="flex flex-wrap items-center gap-1.5 justify-between">
                              <h4 className="font-sans font-bold text-sm text-gray-800 dark:text-slate-100 leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                {item.title}
                              </h4>
                              <span className="bg-blue-100 dark:bg-blue-950/50 hover:bg-blue-200/50 text-blue-800 dark:text-blue-300 text-[9px] font-bold px-2 py-0.2 rounded-full shrink-0">
                                {item.matchScore}% Match
                              </span>
                            </div>
                            <p className="text-[11.5px] text-gray-500 dark:text-gray-400 font-semibold flex items-center gap-1.5 mt-1">
                              <span>{item.company}</span> • <span>{item.location}</span>
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-1.5 mt-1">
                          {item.tags.map((tg, idx) => (
                            <span key={idx} className="bg-slate-100 dark:bg-slate-800/60 text-slate-700 dark:text-slate-350 text-[10px] font-medium px-2 py-0.5 rounded-md">
                              {tg}
                            </span>
                          ))}
                        </div>

                        <div className="border-t border-gray-100 dark:border-slate-800/40 pt-3.5 flex items-center justify-between">
                          <div>
                            <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 block">{item.salary}</span>
                            <span className="text-[9.5px] text-blue-600 dark:text-blue-400 font-extrabold group-hover:underline">View details & match criteria →</span>
                          </div>
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              handleApplyToJob(item.id, item.title, item.company, item.location);
                            }}
                            className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition shrink-0 cursor-pointer"
                          >
                            Submit Application
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* RENDERING SUBTAB: APPLIED JOBS STATUS PIPELINE */}
            {jobsSubTab === 'applied' && (
              <div className="flex flex-col gap-4 mt-1">
                <h3 className="font-sans font-bold text-xs text-gray-500 dark:text-gray-400 block px-1">
                  YOUR SUBMITTED JOB APPLICATIONS & MATCH STATUSES
                </h3>

                <div className="flex flex-col gap-3">
                  {appliedJobs.filter(job => 
                    job.title.toLowerCase().includes(jobSearchText.toLowerCase()) ||
                    job.company.toLowerCase().includes(jobSearchText.toLowerCase())
                  ).map((job) => (
                    <div 
                      key={job.id} 
                      onClick={() => {
                        const matchingEligRating = eligibleJobs.find(x => x.title === job.title) || { tags: ['React', 'TypeScript'] };
                        setSelectedJob({
                          id: job.id,
                          title: job.title,
                          company: job.company,
                          location: job.location,
                          matchScore: job.matchScore,
                          logoColor: job.logoColor,
                          tags: matchingEligRating.tags,
                          status: job.status,
                          isApplied: true
                        });
                      }}
                      className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl p-5 hover:border-blue-500/40 hover:shadow-md shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4 transition cursor-pointer group"
                    >
                      <div className="flex items-start gap-3">
                        <div className={`h-10 w-10 shrink-0 bg-gradient-to-tr ${job.logoColor} rounded-xl items-center justify-center flex font-bold text-white shadow-xs`}>
                          {job.company.substring(0, 2).toUpperCase()}
                        </div>
                        <div className="text-left">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <p className="text-sm font-bold text-gray-800 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{job.title}</p>
                            <span className="bg-slate-100 dark:bg-slate-900 text-slate-705 dark:text-slate-300 text-[9px] font-bold px-1.5 py-0.2 rounded-full">
                              Match accuracy: {job.matchScore || 90}%
                            </span>
                          </div>
                          <p className="text-xs text-gray-400 dark:text-gray-400 mt-1 flex items-center gap-1.5 font-semibold">
                            <span>{job.company}</span> • <span>{job.location}</span> • <span>Submitted {job.appliedDate}</span>
                          </p>
                          <span className="text-[9.5px] text-blue-600 dark:text-blue-400 font-bold block mt-1.5 group-hover:underline">View detail requirements and matching score analysis →</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 border-t md:border-t-0 md:pt-0 pt-3 border-gray-150 w-full md:w-auto shrink-0 justify-between self-stretch md:self-auto">
                        <div className="text-left md:text-right font-mono">
                          <span className="text-[10px] text-gray-400 uppercase font-sans tracking-wide block">Review Progress</span>
                          <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full inline-block mt-1 ${
                            job.status === 'Interviewing' 
                              ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                              : job.status === 'In Review'
                              ? 'bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300'
                              : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                          }`}>
                            {job.status}
                          </span>
                        </div>

                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            showToast("Launching interview transcript notes chat...");
                          }}
                          className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-800/80 text-gray-700 dark:text-slate-300 text-[10.5px] font-bold px-3 py-1.5 rounded-xl cursor-pointer transition"
                        >
                          View Chat Logs
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        )
      )}

      {/* ----------------- SEEKER PROFILE VIEW ----------------- */}
      {activeTab === 'seeker-profile' && (
        <div className="flex flex-col gap-5 animate-fade-in text-left w-full" id="seeker-profile-panel">
          
          {/* Candidate Core Identity Card */}
          <div id="sec-identity" className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-3xl p-6 shadow-xs relative overflow-hidden transition-all duration-200">
                <div className="absolute right-[-25px] top-[-25px] h-24 w-24 bg-blue-500/5 rounded-full blur-xl pointer-events-none" />
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="h-16 w-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white text-xl font-bold uppercase select-none shadow shrink-0">
                      {profile.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      {isEditingHeader ? (
                        <div className="space-y-2 mt-1 min-w-[220px] sm:min-w-[320px]">
                          <div>
                            <label className="block text-[9px] uppercase tracking-wider text-gray-400 font-bold mb-0.5">Edit Name</label>
                            <input 
                              type="text"
                              value={editName}
                              onChange={(e) => setEditName(e.target.value)}
                              className="bg-slate-50 border border-gray-200 text-gray-900 dark:bg-slate-900/60 dark:border-slate-800 dark:text-gray-100 rounded-lg px-3 py-1.5 text-xs focus:ring-2 focus:ring-blue-500 outline-none w-full font-semibold"
                              placeholder="Full Name"
                            />
                          </div>
                          <div>
                            <label className="block text-[9px] uppercase tracking-wider text-gray-400 font-bold mb-0.5">Edit Title Headings</label>
                            <input 
                              type="text"
                              value={editTitle}
                              onChange={(e) => setEditTitle(e.target.value)}
                              className="bg-slate-50 border border-gray-200 text-gray-900 dark:bg-slate-900/60 dark:border-slate-800 dark:text-gray-100 rounded-lg px-3 py-1.5 text-xs focus:ring-2 focus:ring-blue-500 outline-none w-full font-medium"
                              placeholder="Professional headline title"
                            />
                          </div>
                        </div>
                      ) : (
                        <div>
                          <div className="flex items-center gap-2">
                            <h2 className="font-sans font-bold text-base text-gray-900 dark:text-slate-100 leading-tight">
                              {profile.name}
                            </h2>
                            <span className="bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 text-[9px] font-bold px-2 py-0.5 rounded-full shrink-0">
                              Verified Account
                            </span>
                          </div>
                          <p className="text-xs text-blue-600 dark:text-blue-400 font-bold mt-1">
                            {profile.title}
                          </p>
                          <p className="text-[10px] text-gray-400 dark:text-gray-500 mt-0.5">
                            Status: Active Profile & Verified Partner • {profile.location}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="shrink-0 flex items-center gap-1.5 self-end sm:self-center">
                    {isEditingHeader ? (
                      <>
                        <button 
                          onClick={handleCancelHeader}
                          className="px-2.5 py-1.5 rounded-lg border border-gray-200 dark:border-slate-800 text-gray-600 dark:text-gray-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-[10px] font-bold transition cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button 
                          onClick={handleSaveHeader}
                          className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-bold shadow-xs transition cursor-pointer"
                        >
                          Save
                        </button>
                      </>
                    ) : (
                      <button 
                        onClick={() => {
                          setEditName(profile.name);
                          setEditTitle(profile.title);
                          setIsEditingHeader(true);
                        }}
                        className="flex items-center gap-1 px-3 py-1.5 rounded-xl border border-gray-200 dark:border-slate-800 text-gray-650 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/50 text-xs font-bold transition cursor-pointer"
                      >
                        <PenTool className="h-3 w-3 text-blue-500" /> Edit
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Profile Readiness & Assessment Quality Box (Single Column) */}
              <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xs relative overflow-hidden transition-all duration-200">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-3.5">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-sans font-bold text-sm text-gray-850 dark:text-slate-100">
                        Profile Quality & Verification Score
                      </h3>
                      <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2 py-0.5 rounded-md text-[11px] flex items-center gap-1">
                        <Award className="h-3.5 w-3.5 text-yellow-500" /> {assessmentScore}% Verified
                      </span>
                    </div>
                    <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                      Synchronized with ATS resume parsing, verified legal eligibility, and external proctored benchmarks.
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div className="text-left sm:text-right">
                      <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider block">Completeness</span>
                      <span className="text-base font-extrabold text-blue-600 dark:text-blue-400 font-mono leading-none">92%</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab('seeker-assessment')}
                      className="py-2 px-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-1.5 transition cursor-pointer shadow-xs shrink-0"
                    >
                      <Award className="h-4 w-4" /> Skill Assessment Room
                    </button>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-gray-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden mb-3.5">
                  <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-emerald-500 h-full w-[92%] rounded-full transition-all duration-500" />
                </div>

                {/* 3 Verification Badges Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 text-xs">
                  <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-gray-100 dark:border-slate-800/80 text-emerald-700 dark:text-emerald-400 font-semibold">
                    <Check className="h-4 w-4 shrink-0 text-emerald-500" />
                    <span className="truncate">Legal Status: {profile.visaStatus}</span>
                  </div>
                  <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-gray-100 dark:border-slate-800/80 text-emerald-700 dark:text-emerald-400 font-semibold">
                    <Check className="h-4 w-4 shrink-0 text-emerald-500" />
                    <span className="truncate">Benchmark: {assessmentScore}% Passed</span>
                  </div>
                  <div className={`flex items-center gap-2 p-2.5 rounded-xl border font-semibold ${
                    resumeFile 
                      ? 'bg-slate-50 dark:bg-slate-900/50 border-gray-100 dark:border-slate-800/80 text-emerald-700 dark:text-emerald-400' 
                      : 'bg-amber-50/60 dark:bg-amber-950/20 border-amber-200/60 dark:border-amber-900/40 text-amber-700 dark:text-amber-400'
                  }`}>
                    {resumeFile ? <Check className="h-4 w-4 shrink-0 text-emerald-500" /> : <AlertCircle className="h-4 w-4 shrink-0 text-amber-500" />}
                    <span className="truncate">{resumeFile ? 'Resume Attached & Parsed' : 'Upload Resume / Sync CV'}</span>
                  </div>
                </div>
              </div>

              {/* DETAIL ROW 2: Career Summary & Bio Narrative Card */}
              <div id="sec-bio" className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-3xl p-6 shadow-xs relative overflow-hidden transition-all duration-200">
                <div className="absolute right-[-45px] top-[-45px] h-32 w-32 bg-blue-500/5 rounded-full blur-xl pointer-events-none" />
                
                <div className="flex items-center justify-between border-b border-gray-100 dark:border-slate-800 pb-3 mb-4">
                  <h3 className="font-sans font-bold text-sm text-gray-800 dark:text-slate-100 flex items-center gap-2">
                    <FileText className="h-4 w-4 text-blue-500" /> Career Profile Summary & Bio
                  </h3>
                  
                  {isEditingBio ? (
                    <div className="flex items-center gap-1.5">
                      <button 
                        onClick={handleCancelBio}
                        className="px-2.5 py-1.5 rounded-lg border border-gray-200 dark:border-slate-800 text-gray-600 dark:text-gray-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-[10px] font-bold transition cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button 
                        onClick={handleSaveBio}
                        className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-bold transition cursor-pointer"
                      >
                        Save
                      </button>
                    </div>
                  ) : (
                    <button 
                      onClick={() => {
                        setEditBio(profile.bio);
                        setIsEditingBio(true);
                      }}
                      className="text-xs text-blue-600 dark:text-blue-400 font-bold hover:underline cursor-pointer flex items-center gap-1"
                    >
                      <PenTool className="h-3 w-3" /> Edit Bio
                    </button>
                  )}
                </div>

                {isEditingBio ? (
                  <div>
                    <textarea 
                      rows={4}
                      value={editBio}
                      onChange={(e) => setEditBio(e.target.value)}
                      className="bg-slate-50 border border-gray-200 text-gray-950 dark:bg-slate-900/60 dark:border-slate-800 dark:text-gray-100 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-blue-500 outline-none w-full font-medium font-sans leading-relaxed"
                      placeholder="Write your professional bio tagline and executive summary..."
                    />
                  </div>
                ) : (
                  <p className="text-[12.5px] text-gray-650 dark:text-gray-350 leading-relaxed font-sans">
                    {profile.bio}
                  </p>
                )}
              </div>

              {/* DETAIL ROW 3: Professional Parameters & Contact Card */}
              <div id="sec-parameters" className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-3xl p-6 shadow-xs relative overflow-hidden transition-all duration-200">
                <div className="flex items-center justify-between border-b border-gray-100 dark:border-slate-800 pb-3 mb-4">
                  <h3 className="font-sans font-bold text-sm text-gray-800 dark:text-slate-100 flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-blue-500" /> Professional Parameters & Contact Info
                  </h3>

                  {isEditingDetails ? (
                    <div className="flex items-center gap-1.5">
                      <button 
                        onClick={handleCancelDetails}
                        className="px-2.5 py-1.5 rounded-lg border border-gray-200 dark:border-slate-800 text-gray-600 dark:text-gray-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-[10px] font-bold transition cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button 
                        onClick={handleSaveDetails}
                        className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-bold transition cursor-pointer"
                      >
                        Save
                      </button>
                    </div>
                  ) : (
                    <button 
                      onClick={() => {
                        setEditCountry(profile.country || 'United States');
                        setEditState(profile.state || 'Texas');
                        setEditCity(profile.city || 'Austin');
                        setEditLocation(profile.location);
                        setEditEmail(profile.email);
                        setEditPhone(profile.phone);
                        setEditVisaStatus(profile.visaStatus);
                        setEditExperienceYears(profile.experienceYears);
                        setEditEducation(profile.education);
                        setIsEditingDetails(true);
                      }}
                      className="text-xs text-blue-600 dark:text-blue-400 font-bold hover:underline cursor-pointer flex items-center gap-1"
                    >
                      <PenTool className="h-3 w-3" /> Edit Parameters
                    </button>
                  )}
                </div>

                {isEditingDetails ? (
                  <div className="space-y-4 text-xs">
                    {/* Country, State, City Cascading Dropdowns */}
                    <div className="p-3.5 rounded-2xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/40 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] uppercase font-extrabold tracking-wider text-blue-700 dark:text-blue-300 flex items-center gap-1.5">
                          <Globe className="h-3.5 w-3.5" /> Geographic Location & Regional Market
                        </span>
                        <span className="text-[10px] text-gray-500 font-medium">Auto-formats to global profile</span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {/* Country Dropdown */}
                        <div>
                          <label className="block text-[9px] uppercase tracking-wider text-gray-500 dark:text-gray-400 font-bold mb-1">
                            Country
                          </label>
                          <div className="relative">
                            <select
                              value={editCountry}
                              onChange={(e) => {
                                const newCountry = e.target.value;
                                setEditCountry(newCountry);
                                const states = Object.keys(REGIONS_DATA[newCountry]?.states || {});
                                const firstState = states[0] || '';
                                setEditState(firstState);
                                const cities = REGIONS_DATA[newCountry]?.states[firstState] || [];
                                const firstCity = cities[0] || '';
                                setEditCity(firstCity);
                                const defaultVisa = REGIONS_DATA[newCountry]?.visaOptions?.[0] || `Authorized in ${newCountry} (Domestic)`;
                                setEditVisaStatus(defaultVisa);
                              }}
                              className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white rounded-xl px-2.5 py-2 text-xs font-semibold focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer appearance-none pr-7 shadow-2xs"
                            >
                              {Object.keys(REGIONS_DATA).map((countryKey) => {
                                const c = REGIONS_DATA[countryKey];
                                return (
                                  <option key={countryKey} value={countryKey}>
                                    {c.flag} {c.name}
                                  </option>
                                );
                              })}
                            </select>
                            <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400 pointer-events-none" />
                          </div>
                        </div>

                        {/* State / Province Dropdown */}
                        <div>
                          <label className="block text-[9px] uppercase tracking-wider text-gray-500 dark:text-gray-400 font-bold mb-1">
                            State / Province
                          </label>
                          <div className="relative">
                            <select
                              value={editState}
                              onChange={(e) => {
                                const newState = e.target.value;
                                setEditState(newState);
                                const cities = REGIONS_DATA[editCountry]?.states[newState] || [];
                                setEditCity(cities[0] || '');
                              }}
                              className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white rounded-xl px-2.5 py-2 text-xs font-semibold focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer appearance-none pr-7 shadow-2xs"
                            >
                              {Object.keys(REGIONS_DATA[editCountry]?.states || {}).map((st) => (
                                <option key={st} value={st}>
                                  {st}
                                </option>
                              ))}
                            </select>
                            <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400 pointer-events-none" />
                          </div>
                        </div>

                        {/* City Dropdown */}
                        <div>
                          <label className="block text-[9px] uppercase tracking-wider text-gray-500 dark:text-gray-400 font-bold mb-1">
                            City / Metro
                          </label>
                          <div className="relative">
                            <select
                              value={editCity}
                              onChange={(e) => setEditCity(e.target.value)}
                              className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white rounded-xl px-2.5 py-2 text-xs font-semibold focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer appearance-none pr-7 shadow-2xs"
                            >
                              {(REGIONS_DATA[editCountry]?.states[editState] || []).map((ct) => (
                                <option key={ct} value={ct}>
                                  {ct}
                                </option>
                              ))}
                            </select>
                            <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400 pointer-events-none" />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <div>
                          <label className="block text-[9px] uppercase tracking-wider text-gray-400 dark:text-gray-500 font-bold mb-1">Work Visa / Legal Status</label>
                          {REGIONS_DATA[editCountry]?.visaOptions && REGIONS_DATA[editCountry].visaOptions.length > 0 ? (
                            <div className="relative">
                              <select
                                value={editVisaStatus}
                                onChange={(e) => setEditVisaStatus(e.target.value)}
                                className="w-full bg-slate-50 border border-gray-200 text-gray-900 dark:bg-slate-900/60 dark:border-slate-800 dark:text-gray-100 rounded-lg px-2.5 py-1.5 text-xs focus:ring-2 focus:ring-blue-500 outline-none font-semibold cursor-pointer appearance-none pr-7"
                              >
                                {REGIONS_DATA[editCountry].visaOptions.map((opt) => (
                                  <option key={opt} value={opt} className="bg-white dark:bg-slate-900 text-gray-900 dark:text-white">
                                    {opt}
                                  </option>
                                ))}
                              </select>
                              <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400 pointer-events-none" />
                            </div>
                          ) : (
                            <input 
                              type="text"
                              value={editVisaStatus}
                              onChange={(e) => setEditVisaStatus(e.target.value)}
                              className="bg-slate-50 border border-gray-200 text-gray-900 dark:bg-slate-900/60 dark:border-slate-800 dark:text-gray-100 rounded-lg px-2.5 py-1.5 text-xs focus:ring-2 focus:ring-blue-500 outline-none w-full font-semibold"
                              placeholder={`Authorized in ${editCountry} (Domestic)`}
                            />
                          )}
                        </div>
                        <div>
                          <label className="block text-[9px] uppercase tracking-wider text-gray-400 dark:text-gray-500 font-bold mb-1">Email Address</label>
                          <input 
                            type="email"
                            value={editEmail}
                            onChange={(e) => setEditEmail(e.target.value)}
                            className="bg-slate-50 border border-gray-200 text-gray-900 dark:bg-slate-900/60 dark:border-slate-800 dark:text-gray-100 rounded-lg px-2.5 py-1.5 text-xs focus:ring-2 focus:ring-blue-500 outline-none w-full font-mono font-semibold"
                          />
                        </div>
                        <div>
                          <label className="block text-[9px] uppercase tracking-wider text-gray-400 dark:text-gray-500 font-bold mb-1">Contact Phone</label>
                          <input 
                            type="text"
                            value={editPhone}
                            onChange={(e) => setEditPhone(e.target.value)}
                            className="bg-slate-50 border border-gray-200 text-gray-900 dark:bg-slate-900/60 dark:border-slate-800 dark:text-gray-100 rounded-lg px-2.5 py-1.5 text-xs focus:ring-2 focus:ring-blue-500 outline-none w-full font-mono font-semibold"
                          />
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div>
                          <label className="block text-[9px] uppercase tracking-wider text-gray-400 dark:text-gray-500 font-bold mb-1">Years of Exp</label>
                          <input 
                            type="number"
                            min={0}
                            max={45}
                            value={editExperienceYears}
                            onChange={(e) => setEditExperienceYears(Number(e.target.value))}
                            className="bg-slate-50 border border-gray-200 text-gray-900 dark:bg-slate-900/60 dark:border-slate-800 dark:text-gray-100 rounded-lg px-2.5 py-1.5 text-xs focus:ring-2 focus:ring-blue-500 outline-none w-full font-mono font-semibold"
                          />
                        </div>
                        <div>
                          <label className="block text-[9px] uppercase tracking-wider text-gray-400 dark:text-gray-500 font-bold mb-1">Highest Degree obtained</label>
                          <input 
                            type="text"
                            value={editEducation}
                            onChange={(e) => setEditEducation(e.target.value)}
                            className="bg-slate-50 border border-gray-200 text-gray-900 dark:bg-slate-900/60 dark:border-slate-800 dark:text-gray-100 rounded-lg px-2.5 py-1.5 text-xs focus:ring-2 focus:ring-blue-500 outline-none w-full font-semibold"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold">
                    <div className="space-y-3">
                      <p className="flex items-center gap-2">
                        <span className="text-gray-400 dark:text-gray-500 font-sans uppercase text-[10px] tracking-wider block w-24 shrink-0">Location</span>
                        <span className="text-gray-800 dark:text-slate-100 select-all font-sans truncate flex items-center gap-1.5">
                          {REGIONS_DATA[profile.country]?.flag && <span>{REGIONS_DATA[profile.country]?.flag}</span>}
                          <span>{profile.location}</span>
                        </span>
                      </p>
                      <p className="flex items-center gap-2">
                        <span className="text-gray-400 dark:text-gray-500 font-sans uppercase text-[10px] tracking-wider block w-24 shrink-0">Work Style</span>
                        <span className="text-gray-800 dark:text-slate-100 font-sans">
                          {profile.preferredWorkStyle || 'Remote'}
                          {profile.seekerRelocate ? ' • Open to Relocate' : ''}
                        </span>
                      </p>
                      <p className="flex items-center gap-2">
                        <span className="text-gray-400 dark:text-gray-500 font-sans uppercase text-[10px] tracking-wider block w-24 shrink-0">Email</span>
                        <span className="text-gray-800 dark:text-slate-100 select-all font-mono truncate">{profile.email}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <span className="text-gray-400 dark:text-gray-500 font-sans uppercase text-[10px] tracking-wider block w-24 shrink-0">Phone</span>
                        <span className="text-gray-800 dark:text-slate-100 select-all font-mono truncate">{profile.phone}</span>
                      </p>
                    </div>
                    
                    <div className="space-y-3">
                      <p className="flex items-center gap-2">
                        <span className="text-gray-400 dark:text-gray-500 font-sans uppercase text-[10px] tracking-wider block w-24 shrink-0">Legal Status</span>
                        <span className="bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 font-sans rounded px-2 py-0.5 font-extrabold">{profile.visaStatus}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <span className="text-gray-400 dark:text-gray-500 font-sans uppercase text-[10px] tracking-wider block w-24 shrink-0">Target Pay</span>
                        <span className="text-emerald-700 dark:text-emerald-400 font-bold font-mono">{profile.targetBasePay || jobParams.targetBasePay}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <span className="text-gray-400 dark:text-gray-500 font-sans uppercase text-[10px] tracking-wider block w-24 shrink-0">Yrs of Exp</span>
                        <span className="text-gray-800 dark:text-slate-100 select-all font-bold font-mono">{profile.experienceYears} Years</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <span className="text-gray-400 dark:text-gray-500 font-sans uppercase text-[10px] tracking-wider block w-[100px] shrink-0">Education</span>
                        <span className="text-gray-800 dark:text-slate-100 select-all font-sans truncate">{profile.education}</span>
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* DETAIL ROW 4: Core Skill Matrix Card */}
              <div id="sec-skills" className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-3xl p-6 shadow-xs transition-all duration-200">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-100 dark:border-slate-800 pb-3 mb-4 gap-2">
                  <h3 className="font-sans font-bold text-sm text-gray-800 dark:text-slate-100 flex items-center gap-2">
                    <Award className="h-4 w-4 text-blue-500" /> Core Skill Matrix & Endorsements
                  </h3>
                  
                  <div className="flex items-center gap-2">
                    {isEditingSkills ? (
                      <>
                        <form 
                          onSubmit={handleAddSkill} 
                          className="flex items-center gap-1.5"
                        >
                          <input 
                            type="text"
                            placeholder="Add custom skill"
                            value={skillInputInput}
                            onChange={(e) => setSkillInputInput(e.target.value)}
                            className="bg-slate-50 border border-gray-200 text-gray-900 dark:bg-slate-900/60 dark:border-slate-800 dark:text-gray-100 rounded-lg px-2.5 py-1 text-[11px] focus:ring-1 focus:ring-blue-500 outline-none w-32 sm:w-36 font-sans font-semibold"
                          />
                          <button 
                            type="submit"
                            className="bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold px-2 py-1 rounded-lg transition shrink-0 cursor-pointer"
                          >
                            + Add
                          </button>
                        </form>
                        <button 
                          onClick={() => setIsEditingSkills(false)}
                          className="px-2.5 py-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-bold shadow-xs transition cursor-pointer"
                        >
                          Done
                        </button>
                      </>
                    ) : (
                      <button 
                        onClick={() => setIsEditingSkills(true)}
                        className="text-xs text-blue-600 dark:text-blue-400 font-bold hover:underline cursor-pointer flex items-center gap-1"
                      >
                        <PenTool className="h-3 w-3" /> Edit Skills
                      </button>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {profile.skills.map((sk, idx) => (
                    <div 
                      key={idx}
                      className="bg-blue-50 dark:bg-blue-950/30 border border-blue-100/70 dark:border-blue-800/30 text-blue-800 dark:text-blue-300 text-xs font-bold px-2.5 py-1 rounded-xl flex items-center gap-1.5 transition select-none"
                    >
                      <span>{sk}</span>
                      {isEditingSkills && (
                        <button 
                          type="button"
                          onClick={() => handleRemoveSkill(sk)}
                          title={`Remove ${sk}`}
                          className="p-1 rounded-full hover:bg-blue-200/50 dark:hover:bg-blue-900/50 text-blue-600 dark:text-blue-400 cursor-pointer transition flex items-center justify-center shrink-0"
                        >
                          <X className="h-2.5 w-2.5 stroke-[3]" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>

                <div className="bg-slate-50 dark:bg-slate-900 rounded-2xl p-4 border border-gray-100 dark:border-slate-800 mt-5 flex items-start gap-3">
                  <Sparkles className="h-5 w-5 text-yellow-500 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-sans font-bold text-xs text-gray-800 dark:text-slate-100">Verified Credentials Matching Enabled</h5>
                    <p className="text-[11px] text-gray-600 dark:text-gray-400 mt-1 max-w-xl leading-relaxed">
                      Agencies on Kyconnect can filter for candidates who surpassed the standard {assessmentScore}% Assessment benchmarks. Your matching tags are verified against our automated sandbox engine.
                    </p>
                  </div>
                </div>
              </div>

              {/* DETAIL ROW 5: Professional Experience Timeline Card */}
              <div id="sec-experience" className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-3xl p-6 shadow-xs transition-all duration-200">
                <div className="flex items-center justify-between border-b border-gray-100 dark:border-slate-800 pb-3 mb-4">
                  <h3 className="font-sans font-bold text-sm text-gray-800 dark:text-slate-100 flex items-center gap-2">
                    <Briefcase className="h-4 w-4 text-blue-500" /> Professional Experience Timeline
                  </h3>
                  
                  <div>
                    {isEditingExperience ? (
                      <div className="flex items-center gap-1.5">
                        <button 
                          onClick={handleCancelExperience}
                          className="px-2.5 py-1.5 rounded-lg border border-gray-200 dark:border-slate-800 text-gray-600 dark:text-gray-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-[10px] font-bold transition cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button 
                          onClick={handleSaveExperience}
                          className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-bold shadow-xs transition cursor-pointer"
                        >
                          Save
                        </button>
                      </div>
                    ) : (
                      <button 
                        onClick={() => {
                          setEditRole1(experiences[0].role);
                          setEditCompany1(experiences[0].company);
                          setEditPeriod1(experiences[0].period);
                          setEditDesc1(experiences[0].description);
                          
                          setEditRole2(experiences[1].role);
                          setEditCompany2(experiences[1].company);
                          setEditPeriod2(experiences[1].period);
                          setEditDesc2(experiences[1].description);
                          setIsEditingExperience(true);
                        }}
                        className="text-xs text-blue-600 dark:text-blue-400 font-bold hover:underline cursor-pointer flex items-center gap-1"
                      >
                        <PenTool className="h-3 w-3" /> Edit Experience
                      </button>
                    )}
                  </div>
                </div>

                {isEditingExperience ? (
                  <div className="space-y-4">
                    {/* Item 1 */}
                    <div className="bg-slate-50 dark:bg-slate-900/40 p-4 rounded-2xl border border-gray-200 dark:border-slate-800 space-y-2 text-left">
                      <h4 className="text-xs font-extrabold uppercase text-blue-500">Experience #1</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <input 
                          type="text" 
                          value={editRole1}
                          onChange={(e) => setEditRole1(e.target.value)}
                          placeholder="Role Title"
                          className="col-span-2 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 text-gray-800 dark:text-white rounded-lg px-2.5 py-1.5 text-xs outline-none"
                        />
                        <input 
                          type="text" 
                          value={editPeriod1}
                          onChange={(e) => setEditPeriod1(e.target.value)}
                          placeholder="Period"
                          className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 text-gray-800 dark:text-white rounded-lg px-2.5 py-1.5 text-xs outline-none"
                        />
                      </div>
                      <input 
                        type="text" 
                        value={editCompany1}
                        onChange={(e) => setEditCompany1(e.target.value)}
                        placeholder="Company"
                        className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 text-gray-800 dark:text-white rounded-lg px-2.5 py-1.5 text-xs outline-none"
                      />
                      <textarea 
                        value={editDesc1}
                        onChange={(e) => setEditDesc1(e.target.value)}
                        placeholder="Job Description"
                        rows={3}
                        className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 text-gray-800 dark:text-white rounded-lg px-2.5 py-1.5 text-xs outline-none"
                      />
                    </div>

                    {/* Item 2 */}
                    <div className="bg-slate-50 dark:bg-slate-900/40 p-4 rounded-2xl border border-gray-200 dark:border-slate-800 space-y-2 text-left">
                      <h4 className="text-xs font-extrabold uppercase text-blue-500">Experience #2</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <input 
                          type="text" 
                          value={editRole2}
                          onChange={(e) => setEditRole2(e.target.value)}
                          placeholder="Role Title"
                          className="col-span-2 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 text-gray-800 dark:text-white rounded-lg px-2.5 py-1.5 text-xs outline-none"
                        />
                        <input 
                          type="text" 
                          value={editPeriod2}
                          onChange={(e) => setEditPeriod2(e.target.value)}
                          placeholder="Period"
                          className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 text-gray-800 dark:text-white rounded-lg px-2.5 py-1.5 text-xs outline-none"
                        />
                      </div>
                      <input 
                        type="text" 
                        value={editCompany2}
                        onChange={(e) => setEditCompany2(e.target.value)}
                        placeholder="Company"
                        className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 text-gray-800 dark:text-white rounded-lg px-2.5 py-1.5 text-xs outline-none"
                      />
                      <textarea 
                        value={editDesc2}
                        onChange={(e) => setEditDesc2(e.target.value)}
                        placeholder="Job Description"
                        rows={3}
                        className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 text-gray-800 dark:text-white rounded-lg px-2.5 py-1.5 text-xs outline-none"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6 relative before:absolute before:left-[17px] before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-100 dark:before:bg-slate-800/80">
                    {experiences.map((exp) => (
                      <div key={exp.id} className="flex gap-4 relative">
                        <div className="h-9 w-9 rounded-full bg-blue-100 dark:bg-blue-950 flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold text-xs shrink-0 z-10 border border-blue-200 dark:border-blue-900">
                          {exp.company.substring(0, 1).toUpperCase()}
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-gray-850 dark:text-slate-100">{exp.role}</h4>
                          <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5 font-semibold">{exp.company} • {exp.period}</p>
                          <p className="text-[12px] text-gray-500 dark:text-gray-400 mt-2 max-w-xl leading-relaxed">
                            {exp.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* DETAIL ROW 6: Resume & CV Documents Card */}
              <div id="sec-resume" className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-3xl p-6 shadow-xs text-left transition-all duration-200">
                <div className="flex items-center justify-between mb-4 border-b border-gray-100 dark:border-slate-800 pb-3">
                  <h4 className="font-sans font-bold text-sm text-gray-800 dark:text-slate-100 flex items-center gap-2">
                    <FileText className="h-4 w-4 text-blue-500" /> Resume / CV Credentials & ATS Verification
                  </h4>
                  <button 
                    onClick={() => setIsEditingResume(!isEditingResume)}
                    className="text-xs text-blue-600 dark:text-blue-400 font-bold hover:underline cursor-pointer flex items-center gap-1"
                  >
                    {isEditingResume ? 'Done' : (
                      <>
                        <PenTool className="h-3 w-3" /> Edit Resume
                      </>
                    )}
                  </button>
                </div>

                {isEditingResume && (
                  <div className="mb-4">
                    {isLinkingKynexus ? (
                      <div className="border-2 border-dashed border-gray-200 dark:border-slate-800 rounded-2xl p-5 flex flex-col items-center justify-center bg-gray-50/50 dark:bg-slate-900/40 text-center animate-fade-in">
                        <Sparkles className="h-8 w-8 text-blue-500 mb-2 mt-1 animate-pulse" />
                        <p className="text-xs font-bold text-gray-800 dark:text-slate-200">Connect Kynexus Credentials</p>
                        <p className="text-[10px] text-gray-400 mt-0.5 mb-3 leading-snug">Sync your verified, live candidate ledger profile</p>
                        
                        <div className="w-full max-w-[240px] mb-3">
                          <input 
                            type="text" 
                            placeholder="e.g. surendra-kumar" 
                            value={kynexusId}
                            onChange={(e) => setKynexusId(e.target.value)}
                            className="w-full text-center px-2.5 py-1.5 border border-gray-200 dark:border-slate-700 rounded-lg text-xs bg-white dark:bg-slate-900 text-gray-800 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 font-semibold"
                          />
                        </div>

                        <div className="flex gap-2 w-full justify-center max-w-[240px]">
                          <button
                            onClick={() => {
                              const handle = kynexusId.trim() || 'surendrak';
                              setResumeFile(`kynexus:${handle}`);
                              setIsLinkingKynexus(false);
                              showToast(`Successfully linked Kynexus profile: kynexus.ai/cv/${handle}`);
                            }}
                            className="bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-bold px-3 py-1.5 rounded-lg cursor-pointer transition flex-1"
                          >
                            Sync Profile
                          </button>
                          <button
                            onClick={() => setIsLinkingKynexus(false)}
                            className="bg-gray-100 hover:bg-gray-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-gray-750 dark:text-slate-300 text-[10px] font-bold px-3 py-1.5 rounded-lg cursor-pointer transition flex-1 border border-gray-200 dark:border-slate-700"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div 
                        className={`border-2 border-dashed rounded-2xl p-6 flex flex-col items-center justify-center transition-all ${
                          isDragging ? 'border-blue-500 bg-blue-50/20' : 'border-gray-200 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-900/10'
                        }`}
                        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                        onDragLeave={() => setIsDragging(false)}
                        onDrop={(e) => {
                          e.preventDefault();
                          setIsDragging(false);
                          if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                            const file = e.dataTransfer.files[0];
                            setResumeFile(file.name);
                            showToast(`Resume uploaded successfully: ${file.name}`);
                          }
                        }}
                      >
                        <Upload className="h-8 w-8 text-blue-500 mb-2 mt-1" />
                        <p className="text-xs font-bold text-gray-800 dark:text-slate-200">Drag & Drop Resume File</p>
                        <p className="text-[10px] text-gray-400 mt-0.5">Supports PDF, DOCX or JSON profile digests</p>
                        
                        <div className="flex flex-col sm:flex-row gap-2 mt-4 items-center justify-center w-full max-w-[280px]">
                          <label className="bg-blue-600 hover:bg-blue-700 text-white text-[10.5px] font-bold px-3 py-1.5 rounded-lg cursor-pointer transition flex-1 text-center w-full shadow-xs">
                            Choose Local File
                            <input 
                              type="file" 
                              className="hidden" 
                              onChange={(e) => {
                                if (e.target.files && e.target.files[0]) {
                                  const file = e.target.files[0];
                                  setResumeFile(file.name);
                                  showToast(`Resume uploaded successfully: ${file.name}`);
                                }
                              }}
                            />
                          </label>

                          <button
                            onClick={() => setIsLinkingKynexus(true)}
                            className="bg-white border border-gray-200 dark:border-slate-800 hover:bg-slate-50 dark:bg-slate-800 dark:hover:bg-slate-700 text-gray-750 dark:text-slate-300 text-[10.5px] font-bold px-3 py-1.5 rounded-lg transition cursor-pointer flex-1 text-center flex items-center justify-center gap-1 w-full"
                          >
                            <Sparkles className="h-3.5 w-3.5 text-blue-500" /> Link Kynexus
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {resumeFile ? (
                  <div className={`rounded-2xl p-4 border text-left flex items-center justify-between animate-fade-in ${
                    resumeFile.startsWith('kynexus:') 
                      ? 'bg-blue-50/40 dark:bg-blue-950/20 border-blue-200/50 dark:border-blue-900/30' 
                      : 'bg-blue-50/30 dark:bg-blue-950/20 border-blue-100/40 dark:border-blue-800/30'
                  }`}>
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-blue-100 dark:bg-blue-950 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                        {resumeFile.startsWith('kynexus:') ? (
                          <Sparkles className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                        ) : (
                          <FileText className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-gray-800 dark:text-slate-200 truncate">
                          {resumeFile.startsWith('kynexus:') ? `kynexus.ai/cv/${resumeFile.split(':')[1]}` : resumeFile}
                        </p>
                        <p className="text-[10.5px] text-gray-400 mt-0.5">
                          {resumeFile.startsWith('kynexus:') ? 'Verified Kynexus dynamic CV synced' : 'Verified ATS document parsed and indexed'}
                        </p>
                      </div>
                    </div>
                    {isEditingResume && (
                      <button 
                        onClick={() => { setResumeFile(null); showToast('Resume removed.'); }}
                        className="text-xs font-bold text-red-600 dark:text-red-400 hover:underline cursor-pointer ml-3 shrink-0"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="bg-amber-50 dark:bg-amber-950/20 rounded-2xl p-4 border border-amber-200/50 dark:border-amber-900/30 text-left flex items-start gap-2.5 animate-fade-in text-xs">
                    <AlertCircle className="h-4.5 w-4.5 text-amber-500 shrink-0 mt-0.5" />
                    <p className="text-amber-800 dark:text-amber-400 leading-snug">
                       No resume uploaded yet. Recruiters prioritize applicants who supply verified CV documents. Please click &ldquo;Edit Resume&rdquo; above to upload a file.
                    </p>
                  </div>
                )}
              </div>

              {/* DETAIL ROW 7: Job Matching Parameters & Work Preferences Card */}
              <div id="sec-preferences" className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-3xl p-6 shadow-xs text-left transition-all duration-200">
                <div className="flex items-center justify-between border-b border-gray-100 dark:border-slate-800 pb-3 mb-4">
                  <h4 className="font-sans font-bold text-sm text-gray-800 dark:text-slate-100 flex items-center gap-2">
                    <Globe className="h-4 w-4 text-blue-500" /> Job Matching Parameters & Work Preferences
                  </h4>
                  <div>
                    {isEditingJobParams ? (
                      <div className="flex items-center gap-1.5">
                        <button 
                          onClick={handleCancelJobParams}
                          className="px-2.5 py-1.5 rounded-lg border border-gray-200 dark:border-slate-800 text-gray-600 dark:text-gray-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-[10px] font-bold transition cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button 
                          onClick={handleSaveJobParams}
                          className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-bold shadow-xs transition cursor-pointer"
                        >
                          Save
                        </button>
                      </div>
                    ) : (
                      <button 
                        onClick={() => {
                          setEditTargetPositions(jobParams.targetPositions);
                          setEditTargetBasePay(jobParams.targetBasePay);
                          setEditFullTime(jobParams.fullTime);
                          setEditContract(jobParams.contract);
                          setIsEditingJobParams(true);
                        }}
                        className="text-xs text-blue-600 dark:text-blue-400 font-bold hover:underline cursor-pointer flex items-center gap-1"
                      >
                        <PenTool className="h-3 w-3" /> Edit Preferences
                      </button>
                    )}
                  </div>
                </div>

                {isEditingJobParams ? (
                  <div className="space-y-4 text-xs font-semibold">
                    <div>
                      <label className="text-[10px] text-gray-400 dark:text-gray-500 uppercase tracking-wide block mb-1">Target Positions</label>
                      <input 
                        type="text" 
                        value={editTargetPositions}
                        onChange={(e) => setEditTargetPositions(e.target.value)}
                        className="w-full bg-slate-50 border border-gray-200 dark:bg-slate-900/60 dark:border-slate-800 text-gray-800 dark:text-white rounded-lg px-2.5 py-1.5 text-xs outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] text-gray-400 dark:text-gray-500 uppercase tracking-wide block mb-1">Target Base Pay</label>
                      <input 
                        type="text" 
                        value={editTargetBasePay}
                        onChange={(e) => setEditTargetBasePay(e.target.value)}
                        className="w-full bg-slate-50 border border-gray-200 dark:bg-slate-900/60 dark:border-slate-800 text-gray-800 dark:text-white rounded-lg px-2.5 py-1.5 text-xs font-mono outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] text-gray-400 dark:text-gray-500 uppercase tracking-wide block mb-1">Engagement Type</label>
                      <div className="flex gap-4 mt-2">
                        <label className="flex items-center gap-2 cursor-pointer select-none">
                          <input 
                            type="checkbox" 
                            checked={editFullTime}
                            onChange={(e) => setEditFullTime(e.target.checked)}
                            className="rounded text-blue-600 h-4 w-4 focus:ring-blue-500"
                          />
                          <span className="text-gray-800 dark:text-gray-300 text-xs">Full Time</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer select-none">
                          <input 
                            type="checkbox" 
                            checked={editContract}
                            onChange={(e) => setEditContract(e.target.checked)}
                            className="rounded text-blue-600 h-4 w-4 focus:ring-blue-500"
                          />
                          <span className="text-gray-800 dark:text-gray-300 text-xs">Contract (W2)</span>
                        </label>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold">
                    <div className="space-y-3">
                      <div>
                        <label className="text-[10px] text-gray-400 dark:text-gray-500 uppercase tracking-wide block mb-1">Target Positions</label>
                        <span className="bg-slate-100 dark:bg-slate-800/80 px-2.5 py-1 rounded-md text-gray-800 dark:text-gray-300 inline-block font-sans">
                          {jobParams.targetPositions}
                        </span>
                      </div>

                      <div>
                        <label className="text-[10px] text-gray-400 dark:text-gray-500 uppercase tracking-wide block mb-1">Target Base Pay</label>
                        <span className="text-gray-800 dark:text-slate-100 font-mono font-bold">{jobParams.targetBasePay}</span>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <label className="text-[10px] text-gray-400 dark:text-gray-500 uppercase tracking-wide block mb-1">Work Arrangement & Relocation</label>
                        <div className="flex gap-2 mt-1">
                          <span className="bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 text-[10px] px-2 py-0.5 rounded-full font-bold">
                            {profile.preferredWorkStyle || 'Remote'}
                          </span>
                          {profile.seekerRelocate && (
                            <span className="bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 text-[10px] px-2 py-0.5 rounded-full font-bold">
                              Open to Relocate
                            </span>
                          )}
                        </div>
                      </div>

                      <div>
                        <label className="text-[10px] text-gray-400 dark:text-gray-500 uppercase tracking-wide block mb-1">Engagement Type</label>
                        <div className="flex gap-2 mt-1">
                          {jobParams.fullTime && (
                            <span className="bg-emerald-100 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 text-[10px] px-2 py-0.5 rounded-full font-bold">Full Time</span>
                          )}
                          {jobParams.contract && (
                            <span className="bg-blue-100 dark:bg-blue-950/40 text-blue-800 dark:text-blue-300 text-[10px] px-2 py-0.5 rounded-full font-bold">Contract (W2)</span>
                          )}
                          {!jobParams.fullTime && !jobParams.contract && (
                            <span className="text-gray-400 italic text-[10px]">None selected</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

        </div>
      )}

          {/* ----------------- SEEKER SKILL ASSESSMENT ROOM ----------------- */}
          {activeTab === 'seeker-assessment' && (
            <SeekerAssessmentPage
              seekerName={profile.name}
              targetRole={profile.title}
              tests={activeTests}
              onUpdateTests={handleUpdateTests}
              onAllCompleted={handleAllAssessmentsCompleted}
              isUnlocked={seekerAssessmentsCompleted}
              onNavigateToDashboard={() => setActiveTab('seeker-profile')}
              theme={theme}
            />
          )}

          {/* ----------------- LINKEDIN-STYLE PUBLIC PROFILE VIEW (Open to Internet) ----------------- */}
          {activeTab === 'seeker-public-profile' && (
            <div className="flex flex-col gap-6 animate-fade-in text-left w-full" id="seeker-public-profile-panel">
              {/* Public Notice Banner */}
              <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-2xl p-4 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-xl bg-white/20 flex items-center justify-center font-bold text-white shrink-0">
                    <Globe className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-xs font-bold font-sans">Public Candidate Profile • Open to the Internet</h4>
                      <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-400 text-emerald-950">
                        Live & Indexable
                      </span>
                    </div>
                    <p className="text-[11px] text-blue-100 mt-0.5">
                      https://kyconnect.me/in/{profile.name.toLowerCase().replace(/\s+/g, '-')}-7b9
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  <button
                    onClick={() => {
                      if (navigator.clipboard) {
                        navigator.clipboard.writeText(`https://kyconnect.me/in/${profile.name.toLowerCase().replace(/\s+/g, '-')}-7b9`);
                      }
                      showToast('Public profile link copied to clipboard!');
                    }}
                    className="px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Link</span>
                  </button>
                  <button
                    onClick={() => {
                      setInMailRecipient('Recruiters & Hiring Partners');
                      setShowInMailModal(true);
                    }}
                    className="px-4 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold transition flex items-center gap-1.5 cursor-pointer shadow-sm"
                  >
                    <Star className="h-3.5 w-3.5 fill-slate-950" />
                    <span>InMail (Premium)</span>
                  </button>
                </div>
              </div>

              {/* LinkedIn Style Profile Header */}
              <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-3xl overflow-hidden shadow-xs">
                {/* Hero Cover Banner */}
                <div className="h-36 sm:h-44 w-full bg-gradient-to-r from-slate-800 via-blue-900 to-indigo-950 relative p-4 flex justify-end items-start">
                  <span className="bg-black/30 backdrop-blur-md text-white text-[10px] font-mono font-bold px-2.5 py-1 rounded-full border border-white/10">
                    KyConnect Verified Professional
                  </span>
                </div>

                {/* Profile Details Bar */}
                <div className="px-6 pb-6 pt-0 relative">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-16 sm:-mt-20 mb-4">
                    {/* Big Avatar */}
                    <div className="h-28 w-28 sm:h-32 sm:w-32 rounded-3xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-teal-500 border-4 border-white dark:border-[#0E171B] flex items-center justify-center text-white text-3xl font-black shadow-lg">
                      {profile.name.split(' ').map(n => n[0]).join('')}
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        onClick={() => {
                          setInMailRecipient('External Recruiter Network');
                          setShowInMailModal(true);
                        }}
                        className="px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-black text-xs rounded-xl shadow-xs transition flex items-center gap-2 cursor-pointer"
                      >
                        <Sparkles className="h-4 w-4 fill-slate-950" />
                        <span>Send InMail</span>
                        <span className="text-[10px] bg-slate-950/20 px-1.5 py-0.2 rounded-md font-mono">{inMailCredits} Left</span>
                      </button>

                      <button
                        onClick={() => showToast('Connecting via public contact form')}
                        className="px-4 py-2 border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-gray-50 dark:hover:bg-slate-850 text-gray-800 dark:text-gray-200 text-xs font-bold rounded-xl transition cursor-pointer"
                      >
                        Contact Candidate
                      </button>
                    </div>
                  </div>

                  {/* Headline Info */}
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-xl sm:text-2xl font-black text-gray-900 dark:text-white font-display">
                        {profile.name}
                      </h2>
                      <CheckCircle2 className="h-5 w-5 text-blue-500 fill-blue-500 text-white" />
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                        {profile.visaStatus}
                      </span>
                    </div>

                    <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mt-1">
                      {profile.title}
                    </p>

                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 flex items-center gap-1 font-sans">
                      <MapPin className="h-3.5 w-3.5 text-gray-400" />
                      <span>{profile.location}</span> • <span>{profile.experienceYears}+ Years Experience</span> • <span className="text-blue-600 dark:text-blue-400 font-bold">500+ Connections</span>
                    </p>
                  </div>

                  {/* Bio Narrative */}
                  <div className="mt-5 pt-5 border-t border-gray-100 dark:border-slate-800">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 font-mono mb-2">About</h3>
                    <p className="text-xs text-gray-650 dark:text-gray-350 leading-relaxed font-sans">
                      {profile.bio}
                    </p>
                  </div>

                  {/* Verified Skills */}
                  <div className="mt-5 pt-5 border-t border-gray-100 dark:border-slate-800">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 font-mono mb-2.5">
                      Verified Technical Skills
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {profile.skills.map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-3 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/50 text-blue-700 dark:text-blue-300 text-xs font-bold flex items-center gap-1.5"
                        >
                          <Check className="h-3 w-3 text-blue-500" />
                          <span>{skill}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Experience Timeline */}
                  <div className="mt-5 pt-5 border-t border-gray-100 dark:border-slate-800">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 font-mono mb-3">
                      Experience
                    </h3>
                    <div className="space-y-4">
                      {experiences.map((exp) => (
                        <div key={exp.id} className="flex gap-3">
                          <div className="h-9 w-9 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center font-bold text-xs shrink-0">
                            <Briefcase className="h-4 w-4" />
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-gray-900 dark:text-white">{exp.role}</h4>
                            <p className="text-[11px] text-gray-500 dark:text-gray-400 font-medium">{exp.company} • {exp.period}</p>
                            <p className="text-xs text-gray-600 dark:text-gray-300 mt-1 leading-relaxed">{exp.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ----------------- POST-PLACEMENT PORTAL (TIMESHEET, PAYROLL, POC & SNAPSHOT) ----------------- */}
          {activeTab === 'seeker-placement' && (
            <div className="flex flex-col gap-6 animate-fade-in text-left w-full" id="seeker-placement-panel">
              {/* Top Placement Status Bar & POC Selector */}
              <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-3xl p-6 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
                <div className="flex items-start gap-4">
                  <div className="h-14 w-14 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center border border-emerald-200 dark:border-emerald-800/80 font-bold shrink-0">
                    <FileSpreadsheet className="h-7 w-7" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono uppercase tracking-wider font-extrabold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300">
                        Active Contract Placed
                      </span>
                      <span className="text-[11px] text-gray-400 font-medium">SOW #KYC-2026-8812</span>
                    </div>
                    <h2 className="text-lg font-bold text-gray-900 dark:text-white mt-1">
                      Lead Cloud React Architect @ FinTech Global UK
                    </h2>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                      Client Billable Rate: <strong>$95.00/hr C2C</strong> • Start Date: Sep 01, 2026 • Contract Duration: 12 Months
                    </p>
                  </div>
                </div>

                {/* Switch between Internal Staffing HR POC vs Client HR POC */}
                <div className="flex flex-col gap-1.5 self-stretch md:self-auto min-w-[240px]">
                  <span className="text-[10px] uppercase font-bold text-gray-400 font-mono">Assigned Point of Contact:</span>
                  <div className="flex p-1 bg-gray-100 dark:bg-slate-900 rounded-xl text-xs font-bold border border-gray-200 dark:border-slate-800">
                    <button
                      onClick={() => setPlacementType('internal-agency')}
                      className={`flex-1 py-1.5 px-2 rounded-lg transition cursor-pointer text-center ${
                        placementType === 'internal-agency'
                          ? 'bg-blue-600 text-white shadow-xs'
                          : 'text-gray-600 dark:text-gray-400'
                      }`}
                    >
                      Staffing HR
                    </button>
                    <button
                      onClick={() => setPlacementType('external-client')}
                      className={`flex-1 py-1.5 px-2 rounded-lg transition cursor-pointer text-center ${
                        placementType === 'external-client'
                          ? 'bg-blue-600 text-white shadow-xs'
                          : 'text-gray-600 dark:text-gray-400'
                      }`}
                    >
                      Client HR
                    </button>
                  </div>
                </div>
              </div>

              {/* Point of Contact (POC) Card */}
              <div className="bg-gradient-to-br from-blue-50/70 to-indigo-50/40 dark:from-slate-900/60 dark:to-slate-850/60 border border-blue-100 dark:border-slate-800 rounded-3xl p-5 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="h-12 w-12 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm shadow-xs shrink-0">
                    {placementType === 'internal-agency' ? 'SK' : 'CR'}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-gray-900 dark:text-white">
                        {placementType === 'internal-agency' ? 'Surendra K (Staffing Company HR Manager)' : 'Claire Richardson (Client HR Manager)'}
                      </h4>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300">
                        {placementType === 'internal-agency' ? 'Staffing Agency POC' : 'External Client HR POC'}
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-300 mt-0.5">
                      {placementType === 'internal-agency' 
                        ? 'AstroLite Partners HR & Compliance Desk • hr@astrolitepartners.com' 
                        : 'FinTech Global Corporate HR (External Vendor Mgmt) • claire.r@fintechglobal.com'}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => showToast(`Opening HR support ticket with ${placementType === 'internal-agency' ? 'Staffing HR Manager' : 'Client HR Manager'}`)}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-xs transition cursor-pointer flex items-center gap-1.5 shrink-0"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Contact HR POC</span>
                </button>
              </div>

              {/* Grid 2 Columns: Timesheet Compliance + Payroll Summary */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* 1. Timesheet Compliance Card */}
                <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-3xl p-6 shadow-xs flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-slate-800">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-blue-500" />
                        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-white font-mono">
                          Weekly Timesheet
                        </h3>
                      </div>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        timesheetStatus === 'Approved'
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                          : 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                      }`}>
                        Status: {timesheetStatus}
                      </span>
                    </div>

                    <div className="mt-4 space-y-3">
                      <div>
                        <label className="text-[10px] font-bold uppercase text-gray-400 block mb-1">Current Period</label>
                        <p className="text-xs font-bold text-gray-800 dark:text-gray-200">{timesheetWeek}</p>
                      </div>

                      <div className="grid grid-cols-2 gap-3 pt-2">
                        <div className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-gray-200 dark:border-slate-800">
                          <span className="text-[10px] text-gray-400 uppercase font-mono block">Regular Hours</span>
                          <input
                            type="text"
                            value={timesheetHours}
                            onChange={(e) => setTimesheetHours(e.target.value)}
                            className="text-base font-black text-blue-600 dark:text-blue-400 bg-transparent outline-none w-full font-mono mt-0.5"
                          />
                        </div>
                        <div className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-gray-200 dark:border-slate-800">
                          <span className="text-[10px] text-gray-400 uppercase font-mono block">Overtime (OT)</span>
                          <input
                            type="text"
                            value={timesheetOvertime}
                            onChange={(e) => setTimesheetOvertime(e.target.value)}
                            className="text-base font-black text-gray-700 dark:text-gray-300 bg-transparent outline-none w-full font-mono mt-0.5"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setTimesheetStatus('Submitted');
                      showToast('Timesheet submitted to HR Manager for weekly payroll approval!');
                    }}
                    className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition cursor-pointer shadow-xs text-center"
                  >
                    Submit Timesheet for Approval
                  </button>
                </div>

                {/* 2. Payroll & Tax Stubs Card */}
                <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-3xl p-6 shadow-xs flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-slate-800">
                      <div className="flex items-center gap-2">
                        <DollarSign className="h-4 w-4 text-emerald-500" />
                        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-white font-mono">
                          Payroll & Tax Summary
                        </h3>
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300">
                        Direct Deposit Active
                      </span>
                    </div>

                    <div className="mt-4 space-y-3 text-xs">
                      <div className="flex justify-between py-1.5 border-b border-gray-100 dark:border-slate-850">
                        <span className="text-gray-400">YTD Gross Compensation</span>
                        <span className="font-mono font-bold text-gray-900 dark:text-white">$30,400.00</span>
                      </div>
                      <div className="flex justify-between py-1.5 border-b border-gray-100 dark:border-slate-850">
                        <span className="text-gray-400">Last Pay Date</span>
                        <span className="font-bold text-gray-800 dark:text-gray-200">Sep 25, 2026 ($3,800.00)</span>
                      </div>
                      <div className="flex justify-between py-1.5 border-b border-gray-100 dark:border-slate-850">
                        <span className="text-gray-400">Tax Withholding</span>
                        <span className="font-mono font-bold text-blue-600 dark:text-blue-400">W-2 Form Filed (Active)</span>
                      </div>
                      <div className="flex justify-between py-1.5">
                        <span className="text-gray-400">Pay Frequency</span>
                        <span className="font-bold text-gray-800 dark:text-gray-200">Bi-Weekly Friday ACH</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => showToast('Downloading latest Pay Stub PDF statement...')}
                    className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-850 dark:hover:bg-slate-800 text-gray-800 dark:text-gray-200 text-xs font-bold rounded-xl transition cursor-pointer border border-gray-200 dark:border-slate-750 text-center"
                  >
                    Download Latest Pay Stub (PDF)
                  </button>
                </div>
              </div>

              {/* 3. Performance & Snapshot Card */}
              <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-3xl p-6 shadow-xs">
                <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-slate-800 mb-4">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-amber-500" />
                    <h3 className="text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-white font-mono">
                      Placement Performance Snapshot
                    </h3>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300">
                    Quarterly Rating: 4.9 / 5.0
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 bg-slate-50 dark:bg-slate-900/60 rounded-2xl border border-gray-100 dark:border-slate-800">
                    <span className="text-[10px] text-gray-400 uppercase font-mono block">Timesheet Compliance</span>
                    <p className="text-lg font-black text-emerald-600 dark:text-emerald-400 mt-1">100% On-Time</p>
                    <p className="text-[10.5px] text-gray-500 mt-0.5">4 of 4 cycles approved</p>
                  </div>
                  <div className="p-4 bg-slate-50 dark:bg-slate-900/60 rounded-2xl border border-gray-100 dark:border-slate-800">
                    <span className="text-[10px] text-gray-400 uppercase font-mono block">Client Feedback</span>
                    <p className="text-lg font-black text-blue-600 dark:text-blue-400 mt-1">Exceptional</p>
                    <p className="text-[10.5px] text-gray-500 mt-0.5">Sprint velocity exceeded</p>
                  </div>
                  <div className="p-4 bg-slate-50 dark:bg-slate-900/60 rounded-2xl border border-gray-100 dark:border-slate-800">
                    <span className="text-[10px] text-gray-400 uppercase font-mono block">Contract Extension</span>
                    <p className="text-lg font-black text-purple-600 dark:text-purple-400 mt-1">Eligible (+6 Mo)</p>
                    <p className="text-[10.5px] text-gray-500 mt-0.5">Review window opens Nov 2026</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* INMAIL COMPOSER MODAL (React Portal z-[99999] for Subscription Job Seekers) */}
          {/* ========================================================================= */}
          {showInMailModal && typeof document !== 'undefined' && createPortal(
            <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs select-none animate-fade-in">
              <div className="relative w-full max-w-lg bg-white dark:bg-[#0E171B] border border-gray-200 dark:border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col gap-4 text-left">
                <div className="flex items-start justify-between pb-3 border-b border-gray-100 dark:border-slate-800">
                  <div className="flex items-center gap-2.5">
                    <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-600 text-slate-950 flex items-center justify-center font-bold">
                      <Star className="h-4 w-4 fill-slate-950" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-gray-900 dark:text-white font-sans">
                        KyConnect InMail (Premium Subscription)
                      </h3>
                      <p className="text-[11px] text-gray-500 dark:text-gray-400">
                        Direct outreach to recruiters and hiring managers
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowInMailModal(false)}
                    className="p-1 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/40 p-3 rounded-2xl flex items-center justify-between text-xs">
                  <span className="text-amber-900 dark:text-amber-300 font-semibold">
                    Remaining Monthly Credits: <strong>{inMailCredits}</strong>
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-200/60 dark:bg-amber-900/60 text-amber-950 dark:text-amber-200 px-2 py-0.5 rounded-full">
                    {isSubscribed ? 'Active Pro Subscription' : 'Free Tier'}
                  </span>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-1 font-mono">
                      To:
                    </label>
                    <input
                      type="text"
                      value={inMailRecipient}
                      onChange={(e) => setInMailRecipient(e.target.value)}
                      placeholder="Recruiter Name or Company Recruiting Desk..."
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl text-xs text-gray-900 dark:text-white outline-none focus:border-blue-500 font-semibold"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-1 font-mono">
                      Subject:
                    </label>
                    <input
                      type="text"
                      value={inMailSubject}
                      onChange={(e) => setInMailSubject(e.target.value)}
                      placeholder="e.g. InMail: Senior React Architect Profile & SOW Availability"
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl text-xs text-gray-900 dark:text-white outline-none focus:border-blue-500 font-medium"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-1 font-mono">
                      Message Content:
                    </label>
                    <textarea
                      rows={4}
                      value={inMailMessage}
                      onChange={(e) => setInMailMessage(e.target.value)}
                      placeholder="Highlight your target rate, availability, and specific project relevance..."
                      className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl text-xs text-gray-900 dark:text-white outline-none focus:border-blue-500 font-sans"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-slate-800">
                  <button
                    onClick={() => setShowInMailModal(false)}
                    className="px-4 py-2 border border-gray-200 dark:border-slate-800 text-gray-700 dark:text-gray-300 text-xs font-bold rounded-xl hover:bg-gray-50 dark:hover:bg-slate-850 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      if (!inMailSubject.trim() || !inMailMessage.trim()) {
                        showToast('Please provide a subject and message.');
                        return;
                      }
                      if (inMailCredits <= 0) {
                        showToast('You have used all InMail credits for this billing cycle.');
                        return;
                      }
                      setInMailCredits(prev => Math.max(0, prev - 1));
                      setShowInMailModal(false);
                      setInMailSubject('');
                      setInMailMessage('');
                      showToast(`InMail successfully sent! 1 InMail credit deducted.`);
                    }}
                    className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-xs transition cursor-pointer flex items-center gap-1.5"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Send InMail (1 Credit)</span>
                  </button>
                </div>
              </div>
            </div>,
            document.body
          )}
        </>
      )}

    </div>
  );
}

interface JobDetailData {
  description: string;
  responsibilities: string[];
  skillsRequired: string[];
  companyInfo: string;
  experienceLevel: string;
  employmentType: string;
}

const JOB_DETAILS_DATA: Record<string, JobDetailData> = {
  'elig-01': {
    description: "We are seeking a Senior React/Next.js Engineer to join our high-performing core client-side platform team. You will lead the next phase of our consumer-facing SaaS dashboard modernization, driving key performance enhancements and server-side rendering strategies.",
    responsibilities: [
      "Architect resilient Next.js features utilizing App Router and Server Components.",
      "Optimize core layout shift metrics, reducing first input delay below 50ms.",
      "Collaborate with backend architects to streamline GraphQL data synchronization streams.",
      "Conduct strict code reviews focusing on callback preservation, rendering safety, and memory management."
    ],
    skillsRequired: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'GraphQL'],
    companyInfo: "CloudFlow Tech Solutions is an enterprise cloud integration provider helping over 5,000 businesses automate multi-cloud workflows.",
    experienceLevel: "Senior (5+ Years)",
    employmentType: "Full Time / Permanent"
  },
  'elig-02': {
    description: "As Fintech Spark's Lead UI Developer, you will champion state management excellence and architectural modularity. We build blazing-fast live ledger interfaces for real-time asset flows; your job is ensuring clean, deterministic state machines.",
    responsibilities: [
      "Design robust, highly scalable global state architectures using Redux Toolkit/Zustand.",
      "Profile rendering bottlenecks in intense real-time WebSocket dashboard canvas charts.",
      "Implement high-fidelity responsive styling systems with custom CSS transitions.",
      "Bridge gaps between fintech security standard protocols and UI client layers."
    ],
    skillsRequired: ['React', 'Redux', 'Vite', 'GraphQL', 'WebSockets'],
    companyInfo: "Fintech Spark Solutions is a licensed decentralized-finance ledger provider based in San Francisco, CA.",
    experienceLevel: "Lead / Principal",
    employmentType: "Full Time"
  },
  'elig-03': {
    description: "CyberBlock is sourcing a Senior TypeScript Architect to ensure ultimate safety and rigorous type checking across our enterprise web clients and Node.js gateway microservices.",
    responsibilities: [
      "Establish codebase-wide type systems, strict generic utility structures, and lint layers.",
      "Migrate legacy JavaScript systems into pristine, fully verified TypeScript representations.",
      "Author integration test suites using Vitest, Vite, and automated user mock configurations.",
      "Coordinate with engineering executives to form API schema-contract validators."
    ],
    skillsRequired: ['TypeScript', 'Node.js', 'Vitest', 'Vite'],
    companyInfo: "CyberBlock Systems is a next-generation cybersecurity advisory firm protecting critical IoT and municipal network backbones.",
    experienceLevel: "Senior (6+ Years)",
    employmentType: "Remote / Hybrid (CA)"
  },
  'elig-04': {
    description: "Join Aura Interactive to direct UI deployment speed, custom design frameworks, and frontend build processes. You will configure and support standard shared UI component registries used by dozens of frontend contributors.",
    responsibilities: [
      "Standardize build tools and custom development server configurations based on Vite, Tailwind, and Radix.",
      "Optimize CSS injection layers and performance budgets for mobile-web view constraints.",
      "Establish design component tokens, ensuring pixel-perfect contrast ratios for accessibility.",
      "Maintain developer tooling docs, CI/CD deploy nodes, and UI component schema guidelines."
    ],
    skillsRequired: ['React', 'Tailwind CSS', 'REST APIs', 'GraphQL'],
    companyInfo: "Aura Interactive Inc is an award-winning digital creative platform powering high-fidelity animations and web design assets.",
    experienceLevel: "Staff (7+ Years)",
    employmentType: "Full Time / Permanent"
  },
  'app-01': {
    description: "Techsol is seeking a Senior Frontend Engineer who loves deep performance optimizations, web accessibility, and crafting beautiful user interfaces using React and modern styled layouts.",
    responsibilities: [
      "Develop custom React Hooks for heavy dynamic states and reactive web-worker threads.",
      "Implement accessibility markers (WAI-ARIA) ensuring AAA-rating compliance.",
      "Interface directly with design mockups to render responsive fluid layouts."
    ],
    skillsRequired: ['React', 'TypeScript', 'Tailwind CSS', 'REST APIs'],
    companyInfo: "Techsol Enterprises is a global business process outsource partner specializing in AI-driven support interfaces.",
    experienceLevel: "Senior (5+ Years)",
    employmentType: "Full Time"
  },
  'app-02': {
    description: "Looking for an enthusiastic UI Developer & React Expert skilled in modern single-page-application layout flows, state preservation, and crisp transitions.",
    responsibilities: [
      "Refactor bloated page views into modular, reusable components with minimal dependencies.",
      "Draft interactive UI elements using custom CSS/Tailwind motion states.",
      "Integrate RESTful microservices with local storage caching strategies."
    ],
    skillsRequired: ['React', 'Tailwind CSS', 'Vite', 'REST APIs'],
    companyInfo: "Acetech Group Corp is a boutique digital consultancy based in Boston, delivering clean consumer applications.",
    experienceLevel: "Mid-Senior (4+ Years)",
    employmentType: "Remote (USA)"
  },
  'app-03': {
    description: "Vanguard IT is hiring a Staff UI Developer who understands full-cycle product delivery, optimized bundlers, and type-safe schema communication.",
    responsibilities: [
      "Guide architecture guidelines for consumer web dashboards.",
      "Enforce rigorous lint policies and test strategies in the continuous delivery pipeline.",
      "Coordinate with API developers to deploy robust real-time communication modules."
    ],
    skillsRequired: ['React', 'TypeScript', 'Vite', 'GraphQL'],
    companyInfo: "Vanguard IT Partners is an executive software staffing and technology integration leader.",
    experienceLevel: "Staff (6+ Years)",
    employmentType: "Full Time"
  }
};

const getJobDetails = (id: string, title: string, company: string, tags: string[] = []): JobDetailData => {
  if (JOB_DETAILS_DATA[id]) {
    return JOB_DETAILS_DATA[id];
  }
  return {
    description: `Exciting opportunity for a dedicated specialist at ${company}. We are seeking a qualified professional to join our expanding team to build next-generation web applications and improve user-facing features.`,
    responsibilities: [
      `Design, construct, and maintain efficient, reusable frontend features under the ${title} workflow.`,
      `Collaborate directly with cross-functional teams to resolve complicated development bottlenecks.`,
      `Enforce elegant, responsive visual rules to achieve top accessibility benchmarks.`
    ],
    skillsRequired: tags.length > 0 ? tags : ['React', 'TypeScript', 'Tailwind CSS'],
    companyInfo: `${company} is a leading innovator dedicated to providing top-quality solutions in modern software systems.`,
    experienceLevel: "Mid-Senior Level",
    employmentType: "Full Time"
  };
};

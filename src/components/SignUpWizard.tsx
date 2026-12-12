import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { 
  Sparkles, 
  User, 
  Briefcase, 
  Users, 
  Check, 
  ChevronRight, 
  ChevronLeft, 
  X, 
  Upload, 
  FileText, 
  Plus, 
  Building, 
  CheckCircle, 
  Globe, 
  Award,
  ArrowRight,
  Info,
  ShieldCheck,
  Lock,
  Mail,
  Zap,
  MapPin,
  FileCheck,
  ChevronDown,
  DollarSign,
  Eye,
  Download,
  ExternalLink,
  Wand2,
  RefreshCw,
  Sliders,
  CheckCheck,
  Trash2,
  Printer,
  ZoomIn,
  ZoomOut,
  RotateCw,
  Maximize2,
  Minimize2,
  Edit3,
  Phone,
  GraduationCap,
  Clock,
  FileSpreadsheet,
  Table,
  CheckCircle2
} from 'lucide-react';

import { UserRole, SeekerSignupType } from '../types';

interface SignUpWizardProps {
  isOpen: boolean;
  onClose: () => void;
  onSignUpComplete: (role: UserRole, data: any) => void;
  theme: 'light' | 'dark';
  isInline?: boolean;
}

export interface RegionConfig {
  name: string;
  flag: string;
  requiresWorkVisa: boolean;
  currencySymbol: string;
  defaultComp: string;
  compPlaceholder: string;
  visaBadgeText: string;
  visaPromptText?: string;
  visaOptions?: string[];
  states: Record<string, string[]>;
}

export const REGIONS_DATA: Record<string, RegionConfig> = {
  'United States': {
    name: 'United States',
    flag: '🇺🇸',
    requiresWorkVisa: true,
    currencySymbol: '$',
    defaultComp: '$130,000 / yr',
    compPlaceholder: 'e.g. $130,000 / yr or $70/hr',
    visaBadgeText: 'US Work Eligibility Required',
    visaPromptText: 'Employment in the United States requires legal work authorization. Select your current visa or immigration status:',
    visaOptions: ['US Citizen', 'Green Card', 'GC-EAD', 'H-1B', 'CPT / OPT', 'H-4 EAD', 'TN Visa', 'L-2 EAD', 'O-1'],
    states: {
      'Texas': ['Austin', 'Dallas', 'Houston', 'Plano', 'Irving', 'San Antonio'],
      'California': ['San Francisco', 'San Jose', 'Los Angeles', 'San Diego', 'Palo Alto'],
      'Virginia': ['Reston', 'Richmond', 'Arlington', 'McLean', 'Fairfax'],
      'New York': ['New York City', 'Albany', 'Buffalo', 'Rochester', 'Syracuse'],
      'Washington': ['Seattle', 'Bellevue', 'Redmond', 'Tacoma'],
      'Illinois': ['Chicago', 'Naperville', 'Schaumburg', 'Evanston', 'Springfield'],
      'New Jersey': ['Jersey City', 'Princeton', 'Newark', 'Edison'],
      'Georgia': ['Atlanta', 'Alpharetta', 'Savannah'],
      'Pennsylvania': ['Philadelphia', 'Pittsburgh', 'Allentown', 'Erie'],
      'Massachusetts': ['Boston', 'Cambridge', 'Waltham'],
      'North Carolina': ['Raleigh', 'Charlotte', 'Durham'],
      'Florida': ['Miami', 'Orlando', 'Tampa', 'Jacksonville'],
    }
  },
  'India': {
    name: 'India',
    flag: '🇮🇳',
    requiresWorkVisa: false,
    currencySymbol: '₹',
    defaultComp: '₹18,00,000 / yr',
    compPlaceholder: 'e.g. ₹18,00,000 / yr (or ₹18 LPA)',
    visaBadgeText: 'India Talent Setup',
    states: {
      'Karnataka': ['Bengaluru', 'Mysuru', 'Mangaluru', 'Hubli'],
      'Telangana': ['Hyderabad', 'Warangal', 'Secunderabad'],
      'Maharashtra': ['Mumbai', 'Pune', 'Nagpur', 'Navi Mumbai'],
      'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai'],
      'Delhi NCR': ['New Delhi', 'Gurugram', 'Noida', 'Faridabad'],
      'Andhra Pradesh': ['Visakhapatnam', 'Vijayawada', 'Tirupati'],
      'Gujarat': ['Ahmedabad', 'Surat', 'Vadodara'],
      'Kerala': ['Kochi', 'Thiruvananthapuram', 'Kozhikode'],
      'West Bengal': ['Kolkata', 'Siliguri', 'Durgapur'],
      'Uttar Pradesh': ['Noida', 'Lucknow', 'Kanpur'],
      'Punjab / Chandigarh': ['Chandigarh', 'Mohali', 'Ludhiana']
    }
  },
  'Canada': {
    name: 'Canada',
    flag: '🇨🇦',
    requiresWorkVisa: true,
    currencySymbol: 'CA$',
    defaultComp: 'CA$115,000 / yr',
    compPlaceholder: 'e.g. CA$115,000 / yr or CA$65/hr',
    visaBadgeText: 'Canada Work Eligibility Required',
    visaPromptText: 'Employment in Canada requires legal work authorization or valid work permit. Select your current status:',
    visaOptions: ['Canadian Citizen', 'Permanent Resident (PR)', 'Post-Grad WP (PGWP)', 'Open Work Permit', 'Employer-Specific (LMIA)', 'Visitor / LMIA-Exempt'],
    states: {
      'Ontario': ['Toronto', 'Ottawa', 'Waterloo', 'Mississauga', 'Markham'],
      'British Columbia': ['Vancouver', 'Victoria', 'Burnaby', 'Richmond'],
      'Quebec': ['Montreal', 'Quebec City', 'Laval'],
      'Alberta': ['Calgary', 'Edmonton'],
      'Nova Scotia': ['Halifax']
    }
  },
  'United Kingdom': {
    name: 'United Kingdom',
    flag: '🇬🇧',
    requiresWorkVisa: true,
    currencySymbol: '£',
    defaultComp: '£75,000 / yr',
    compPlaceholder: 'e.g. £75,000 / yr or £450/day',
    visaBadgeText: 'UK Right to Work Required',
    visaPromptText: 'Employment in the UK requires verified Right to Work status. Select your current immigration status:',
    visaOptions: ['British Citizen / ILR', 'Skilled Worker Visa', 'Graduate Visa', 'Global Talent Visa', 'Youth Mobility', 'Requires Visa Sponsorship'],
    states: {
      'England (London)': ['Central London', 'Canary Wharf', 'City of London'],
      'England (Greater)': ['Manchester', 'Birmingham', 'Leeds', 'Cambridge', 'Bristol'],
      'Scotland': ['Edinburgh', 'Glasgow', 'Aberdeen'],
      'Northern Ireland': ['Belfast'],
      'Wales': ['Cardiff', 'Swansea']
    }
  },
  'United Arab Emirates': {
    name: 'United Arab Emirates',
    flag: '🇦🇪',
    requiresWorkVisa: true,
    currencySymbol: 'AED',
    defaultComp: 'AED 240,000 / yr',
    compPlaceholder: 'e.g. AED 20,000 / mo or AED 240,000 / yr',
    visaBadgeText: 'UAE Residency & Work Rights',
    visaPromptText: 'Employment in the UAE requires active residency or employer visa sponsorship. Select your status:',
    visaOptions: ['UAE National', 'Golden Visa (10-Yr)', 'Green Visa', 'Employment Residence Visa', 'Tourist / Visit Visa (Seeking Sponsor)'],
    states: {
      'Dubai': ['Downtown Dubai', 'Dubai Internet City', 'Business Bay', 'DIFC', 'Dubai Silicon Oasis'],
      'Abu Dhabi': ['Abu Dhabi City', 'Al Maryah Island', 'Al Ain'],
      'Sharjah': ['Sharjah City']
    }
  },
  'Australia': {
    name: 'Australia',
    flag: '🇦🇺',
    requiresWorkVisa: true,
    currencySymbol: 'A$',
    defaultComp: 'A$130,000 / yr',
    compPlaceholder: 'e.g. A$130,000 / yr or A$80/hr',
    visaBadgeText: 'Australia Work Rights Required',
    visaPromptText: 'Employment in Australia requires Australian work rights or active visa status. Select your status:',
    visaOptions: ['Australian Citizen / PR', 'TSS 482 Visa', 'Graduate 485 Visa', 'Working Holiday Visa', 'Requires Sponsorship'],
    states: {
      'New South Wales': ['Sydney', 'Newcastle', 'Wollongong'],
      'Victoria': ['Melbourne', 'Geelong'],
      'Queensland': ['Brisbane', 'Gold Coast'],
      'Western Australia': ['Perth']
    }
  },
  'Singapore': {
    name: 'Singapore',
    flag: '🇸🇬',
    requiresWorkVisa: true,
    currencySymbol: 'S$',
    defaultComp: 'S$110,000 / yr',
    compPlaceholder: 'e.g. S$110,000 / yr or S$9,000/mo',
    visaBadgeText: 'Singapore Work Pass Required',
    visaPromptText: 'Employment in Singapore requires legal residency or MOM work pass. Select your status:',
    visaOptions: ['Singapore Citizen / PR', 'Employment Pass (EP)', 'S Pass', 'ONE Pass', 'DP / PLOC'],
    states: {
      'Central Region': ['Downtown Core', 'Marina Bay', 'Tanjong Pagar'],
      'East Region': ['Changi Business Park', 'Tampines'],
      'West Region': ['Jurong East', 'one-north', 'Buona Vista']
    }
  },
  'Germany': {
    name: 'Germany',
    flag: '🇩🇪',
    requiresWorkVisa: true,
    currencySymbol: '€',
    defaultComp: '€78,000 / yr',
    compPlaceholder: 'e.g. €78,000 / yr',
    visaBadgeText: 'EU / Germany Work Authorization',
    visaPromptText: 'Employment in Germany requires EU right to work or work residence title. Select your status:',
    visaOptions: ['EU Citizen / PR', 'EU Blue Card', 'Chancenkarte (Opportunity Card)', 'Specialist Work Visa', 'Needs Sponsorship'],
    states: {
      'Berlin': ['Berlin'],
      'Bavaria': ['Munich', 'Nuremberg'],
      'Hesse': ['Frankfurt', 'Wiesbaden'],
      'North Rhine-Westphalia': ['Cologne', 'Düsseldorf']
    }
  },
  'Other Global / Remote': {
    name: 'Other Global / Remote',
    flag: '🌐',
    requiresWorkVisa: false,
    currencySymbol: '$',
    defaultComp: '$90,000 / yr',
    compPlaceholder: 'e.g. $90,000 / yr or $50/hr',
    visaBadgeText: 'Global Remote / Offshore',
    states: {
      'Global Remote': ['Worldwide Remote', 'Contract / Freelance', 'Offshore Talent Hub']
    }
  }
};

export default function SignUpWizard({ isOpen, onClose, onSignUpComplete, theme, isInline }: SignUpWizardProps) {
  // Navigation & Role states
  const [step, setStep] = useState<number>(0); // 0 = Login/Auth (LinkedIn & Manual), 1 = Role Selection, 2+ = Profile-specific steps
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  
  // Auth state
  const [authMethod, setAuthMethod] = useState<'linkedin' | 'manual' | null>(null);
  const [isConnectingLinkedin, setIsConnectingLinkedin] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [fullNameInput, setFullNameInput] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);

  // Common terms review state
  const [termsAgreed, setTermsAgreed] = useState(false);

  // Job Seeker Onboarding States
  const [seekerSignupType, setSeekerSignupType] = useState<SeekerSignupType>('own');
  const [seekerResume, setSeekerResume] = useState<{ 
    name: string; 
    size: string; 
    source?: 'upload' | 'builder';
    fileUrl?: string;
    preview?: {
      targetPositions: string[];
      basePay: string;
      experienceYears: string;
      location: string;
      visaStatus: string;
      topSkills: string[];
      education: string;
      contact: string;
      summary: string;
    };
  } | null>(null);
  const [isDraggingResume, setIsDraggingResume] = useState(false);
  const [showResumeBuilderModal, setShowResumeBuilderModal] = useState(false);
  const [showResumePreviewModal, setShowResumePreviewModal] = useState(false);
  const [showWorkHistoryPreview, setShowWorkHistoryPreview] = useState(false);
  const [isPdfFullscreen, setIsPdfFullscreen] = useState<boolean>(false);
  const [pdfZoom, setPdfZoom] = useState<number>(100);
  const [pdfPage, setPdfPage] = useState<number>(1);
  const [pdfRotation, setPdfRotation] = useState<number>(0);

  // Close modals on Escape key and prevent background body scrolling when open
  useEffect(() => {
    if (!showResumePreviewModal && !showResumeBuilderModal) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowResumePreviewModal(false);
        setShowResumeBuilderModal(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [showResumePreviewModal, showResumeBuilderModal]);
  const [targetJobTitle, setTargetJobTitle] = useState('');
  const [targetExperience, setTargetExperience] = useState<string>('6');
  const [targetBasePay, setTargetBasePay] = useState<string>('$130,000 / yr');
  const [preferredWorkStyle, setPreferredWorkStyle] = useState<'Remote' | 'Hybrid' | 'Onsite'>('Remote');
  const [seekerSkills, setSeekerSkills] = useState<string[]>(['Figma', 'UI/UX Design', 'eLearning', 'Articulate Storyline', 'Adobe CC']);
  const [skillInput, setSkillInput] = useState('');
  const [expandedVisaGroup, setExpandedVisaGroup] = useState<string | null>('Student Visa');
  const [seekerCountry, setSeekerCountry] = useState<string>('United States');
  const [selectedVisaStatus, setSelectedVisaStatus] = useState<string>('US Citizen');
  const [seekerState, setSeekerState] = useState('Texas');
  const [seekerCity, setSeekerCity] = useState('Austin');
  const [indiaVisaHolding, setIndiaVisaHolding] = useState<'domestic' | 'has_visa' | 'passport_ready'>('domestic');
  const [indiaVisaType, setIndiaVisaType] = useState('US B1/B2 (Business Travel)');
  const [seekerRelocate, setSeekerRelocate] = useState(true);
  const [seekerObjective, setSeekerObjective] = useState('');
  const [seekerCompanies, setSeekerCompanies] = useState('');
  const [seekerPhone, setSeekerPhone] = useState('');

  const handleCountryChange = (newCountry: string) => {
    setSeekerCountry(newCountry);
    const config = REGIONS_DATA[newCountry];
    if (!config) return;
    const firstState = Object.keys(config.states)[0] || '';
    setSeekerState(firstState);
    const cities = (firstState && config.states[firstState]) ? config.states[firstState] : [];
    setSeekerCity(cities[0] || '');

    // Synchronize compensation to country's currency and market
    setTargetBasePay(config.defaultComp);

    if (config.requiresWorkVisa) {
      const defaultVisa = config.visaOptions?.[0] || 'Citizen / Authorized';
      setSelectedVisaStatus(defaultVisa);
    } else {
      setSelectedVisaStatus(newCountry === 'India' ? 'Authorized in India (Domestic)' : `Authorized in ${newCountry} (Domestic)`);
      setIndiaVisaHolding('domestic');
    }
  };

  // Extracted Detailed Experiences & Education from Resume
  const [seekerExperiences, setSeekerExperiences] = useState<Array<{
    id: string;
    company: string;
    role: string;
    from: string;
    to: string;
    projects: string;
    techSkills: string[];
  }>>([
    {
      id: 'exp-1',
      company: 'Global Learning Systems Inc.',
      role: 'Lead Instructional Designer & Architect',
      from: 'Jan 2021',
      to: 'Present',
      projects: 'Architected enterprise-grade LMS modules and compliance curriculum used across 45,000+ corporate learners. Spearheaded migration from legacy SCORM 1.2 to xAPI/cmi5 standards. Managed storyboard reviews and UX evaluations with executive stakeholders.',
      techSkills: ['Articulate Storyline 360', 'Figma', 'LMS Platforms', 'SCORM / xAPI', 'Adobe Creative Cloud', 'Moodle']
    },
    {
      id: 'exp-2',
      company: 'Apex Digital Solutions',
      role: 'Senior Curriculum Specialist',
      from: 'Aug 2018',
      to: 'Dec 2020',
      projects: 'Designed 30+ interactive technical training courses for enterprise SaaS client onboarding. Built custom branching scenario modules that reduced learner ramp-up time by 35%.',
      techSkills: ['Adobe Captivate', 'Camtasia', 'HTML5/CSS3', 'Jira', 'Curriculum Architecture']
    }
  ]);

  const [seekerEducation, setSeekerEducation] = useState({
    degree: 'M.S. in Instructional Systems & Design',
    institution: 'University of Texas at Austin',
    year: '2018'
  });

  const [isEditingExtractedDetails, setIsEditingExtractedDetails] = useState(false);

  // Recruiter Onboarding States
  const [recruiterCompanyName, setRecruiterCompanyName] = useState('');
  const [enterpriseOrgName, setEnterpriseOrgName] = useState('');
  const [enterpriseTitle, setEnterpriseTitle] = useState('');
  const [recruiterCompanySize, setRecruiterCompanySize] = useState('');
  const [recruiterWebsite, setRecruiterWebsite] = useState('');
  const [recruiterIndustry, setRecruiterIndustry] = useState('');
  const [recruiterRoles, setRecruiterRoles] = useState<string[]>(['Fullstack Developer', 'AWS DevOps Architect']);
  const [recruiterRoleInput, setRecruiterRoleInput] = useState('');
  const [recruiterVolume, setRecruiterVolume] = useState('');
  const [atsPreference, setAtsPreference] = useState('');

  // Bench Sales Onboarding States
  const [benchCompanyName, setBenchCompanyName] = useState('');
  const [benchSize, setBenchSize] = useState('');
  const [benchTechs, setBenchTechs] = useState<string[]>(['Java', 'Spring Boot', 'AWS Cloud']);
  const [benchTechInput, setBenchTechInput] = useState('');
  const [benchMinRate, setBenchMinRate] = useState('');
  const [benchMaxRate, setBenchMaxRate] = useState('');
  const [benchTermsAgreed, setBenchTermsAgreed] = useState(false);
  const [benchHotlistText, setBenchHotlistText] = useState('');
  const [benchUploadedFile, setBenchUploadedFile] = useState<{
    name: string;
    size: string;
    uploadedAt: string;
    recordCount: number;
  } | null>(null);
  const [benchCandidatesList, setBenchCandidatesList] = useState<Array<{
    id: string;
    name: string;
    title: string;
    experience: string;
    visa: string;
    rate: string;
    location: string;
    skills: string[];
    status: 'Available' | 'On Project';
  }>>([]);

  // Mock initial template hotlist candidates
  const sampleHotlistCandidates = [
    {
      id: 'bnch-1',
      name: 'Rohan Sharma',
      title: 'Senior Java / Spring Cloud Architect',
      experience: '9 yrs',
      visa: 'H-1B',
      rate: '$85/hr',
      location: 'Dallas, TX (Remote)',
      skills: ['Java 17', 'Spring Boot', 'Microservices', 'AWS', 'Kafka'],
      status: 'Available' as const
    },
    {
      id: 'bnch-2',
      name: 'Priya Venkatesh',
      title: 'AWS Cloud DevOps & Kubernetes Lead',
      experience: '7 yrs',
      visa: 'US Citizen',
      rate: '$90/hr',
      location: 'Atlanta, GA (Hybrid)',
      skills: ['AWS', 'Kubernetes', 'Terraform', 'CI/CD', 'Docker', 'Python'],
      status: 'Available' as const
    },
    {
      id: 'bnch-3',
      name: 'Amit Patel',
      title: 'Full Stack React & Node.js Engineer',
      experience: '6 yrs',
      visa: 'Green Card',
      rate: '$75/hr',
      location: 'Jersey City, NJ (Remote)',
      skills: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'GraphQL'],
      status: 'Available' as const
    },
    {
      id: 'bnch-4',
      name: 'Neha Chawla',
      title: 'Data Engineer / Snowflake Specialist',
      experience: '8 yrs',
      visa: 'H-1B',
      rate: '$80/hr',
      location: 'Chicago, IL (Hybrid)',
      skills: ['Snowflake', 'dbt', 'Python', 'Apache Spark', 'Airflow'],
      status: 'Available' as const
    },
    {
      id: 'bnch-5',
      name: 'Karthik Raman',
      title: 'Salesforce Solutions Architect',
      experience: '10 yrs',
      visa: 'H-1B',
      rate: '$95/hr',
      location: 'San Jose, CA (Remote)',
      skills: ['Apex', 'Lightning Web Components', 'Sales Cloud', 'Integrations'],
      status: 'Available' as const
    },
    {
      id: 'bnch-6',
      name: 'Sunita Reddy',
      title: 'SDET & Automation Lead',
      experience: '7 yrs',
      visa: 'H4 EAD',
      rate: '$70/hr',
      location: 'Austin, TX (Remote)',
      skills: ['Selenium', 'Cypress', 'Java', 'RestAssured', 'Jenkins'],
      status: 'Available' as const
    }
  ];

  const handleSimulateUploadHotlist = (fileName = 'KyConnect_Bench_Hotlist_Q3.xlsx', size = '48.2 KB') => {
    setBenchUploadedFile({
      name: fileName,
      size: size,
      uploadedAt: 'Just now',
      recordCount: sampleHotlistCandidates.length
    });
    setBenchCandidatesList(sampleHotlistCandidates);
  };

  const handleRemoveHotlistFile = () => {
    setBenchUploadedFile(null);
    setBenchCandidatesList([]);
  };

  // General Notification Toasts
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isOpen && !isInline) return null;

  // Handle fake LinkedIn Login flow
  const handleLinkedinLogin = () => {
    setIsConnectingLinkedin(true);
    setAuthError(null);
    setTimeout(() => {
      setIsConnectingLinkedin(false);
      setAuthMethod('linkedin');
      setFullNameInput('Surendra Kumar');
      setEmailInput('surendra.kumar@corporate-domain.com');
      // Go to Step 1 (Role Selection) in the signup flow
      setStep(1);
    }, 1500);
  };

  const handleManualNext = () => {
    if (!emailInput.trim() || !passwordInput.trim() || !fullNameInput.trim()) {
      setAuthError('Please fill in all details to proceed.');
      return;
    }

    setAuthError(null);
    setAuthMethod('manual');
    setStep(1); // Move to Step 1 (Role Selection)
  };

  const addSeekerSkill = () => {
    if (skillInput.trim() && !seekerSkills.includes(skillInput.trim())) {
      setSeekerSkills([...seekerSkills, skillInput.trim()]);
      setSkillInput('');
    }
  };

  const removeSeekerSkill = (sk: string) => {
    setSeekerSkills(seekerSkills.filter(s => s !== sk));
  };

  const addRecruiterRole = () => {
    if (recruiterRoleInput.trim() && !recruiterRoles.includes(recruiterRoleInput.trim())) {
      setRecruiterRoles([...recruiterRoles, recruiterRoleInput.trim()]);
      setRecruiterRoleInput('');
    }
  };

  const removeRecruiterRole = (role: string) => {
    setRecruiterRoles(recruiterRoles.filter(r => r !== role));
  };

  const addBenchTech = () => {
    if (benchTechInput.trim() && !benchTechs.includes(benchTechInput.trim())) {
      setBenchTechs([...benchTechs, benchTechInput.trim()]);
      setBenchTechInput('');
    }
  };

  const removeBenchTech = (tech: string) => {
    setBenchTechs(benchTechs.filter(t => t !== tech));
  };

  const generatePdfBlobUrl = (
    title: string,
    author: string,
    experiences: Array<{
      company: string;
      role: string;
      from: string;
      to: string;
      projects: string;
      techSkills: string[];
    }>,
    skills: string[]
  ) => {
    try {
      const lines: string[] = [
        `CANDIDATE: ${author}`,
        `TITLE: ${title}`,
        `LOCATION: Austin, TX  |  STATUS: US Citizen  |  EXP: 6+ Years`,
        "",
        "PROFESSIONAL SUMMARY:",
        "Accomplished professional with proven expertise in designing enterprise-grade",
        "systems, architectures, and scalable interactive modules.",
        "",
        "WORK EXPERIENCES:",
      ];
      experiences.forEach((exp) => {
        lines.push(`${exp.company}  --  ${exp.role}`);
        lines.push(`Period: ${exp.from} - ${exp.to}`);
        lines.push(`Projects: ${exp.projects.substring(0, 75)}...`);
        lines.push(`Tech Skills: ${exp.techSkills.join(', ')}`);
        lines.push("");
      });
      lines.push("TECHNICAL COMPETENCIES:");
      lines.push(skills.join(', '));

      const streamLines = [
        "BT",
        "/F1 18 Tf",
        "50 740 Td",
        `(${author.toUpperCase()} - RESUME) Tj`,
        "/F2 11 Tf",
        "0 -22 Td",
        `(${title}  |  Verified ATS Candidate Document) Tj`,
        "/F2 10 Tf",
        "0 -18 Td",
        "(-----------------------------------------------------------------------------------------------------) Tj",
        "0 -18 Td"
      ];

      lines.forEach(l => {
        const clean = l.replace(/[\(\)\\]/g, "");
        streamLines.push(`(${clean}) Tj`);
        streamLines.push("0 -15 Td");
      });

      streamLines.push("ET");
      const streamContent = streamLines.join("\n");
      const streamLength = new TextEncoder().encode(streamContent).length;

      const pdfContent = `%PDF-1.4
1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj
2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj
3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >> endobj
4 0 obj << /Length ${streamLength} >> stream
${streamContent}
endstream endobj
5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >> endobj
6 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj
xref
0 7
0000000000 65535 f 
trailer << /Size 7 /Root 1 0 R >>
startxref
500
%%EOF`;

      const blob = new Blob([pdfContent], { type: 'application/pdf' });
      return URL.createObjectURL(blob);
    } catch (err) {
      console.error("PDF generation fallback", err);
      return '';
    }
  };

  const handleFileSelection = (file: File) => {
    const fileName = file.name;
    const fileSize = (file.size / (1024 * 1024)).toFixed(1) + ' MB';
    let fileUrl = '';
    try {
      fileUrl = URL.createObjectURL(file);
    } catch (e) {
      console.error(e);
    }
    
    // Auto-parse mock data for preview
    const parsedData = {
      targetPositions: ['Instructional Designer', 'Learning Experience Architect', 'Curriculum Developer'],
      basePay: '$125,000 – $145,000 / yr ($65 - $75/hr)',
      experienceYears: targetExperience || '6',
      location: `${seekerCity || 'Austin'}, ${seekerState || 'TX'}`,
      visaStatus: selectedVisaStatus || 'US Citizen',
      topSkills: ['Instructional Design', 'Articulate Storyline', 'Figma', 'LMS Platforms', 'SCORM / xAPI', 'Curriculum Design', 'Adobe CC'],
      education: 'M.S. in Instructional Systems & Design • Univ. of Texas',
      contact: emailInput || 'alex.morgan@domain.com',
      summary: 'Instructional Designer and Learning Architect with 6+ years designing enterprise digital learning platforms, interactive courses, and compliance curricula.'
    };

    setSeekerResume({
      name: fileName,
      size: fileSize,
      source: 'upload',
      fileUrl: fileUrl || generatePdfBlobUrl('Instructional Designer', fullNameInput || 'Surendra Kumar', seekerExperiences, parsedData.topSkills),
      preview: parsedData
    });
    setTargetJobTitle('Instructional Designer');
    if (!targetExperience) setTargetExperience('6');
    setTargetBasePay('$130,000 / yr');
    setSeekerState('Texas');
    setSeekerCity('Austin');
    setSelectedVisaStatus('US Citizen');
    setSeekerSkills(parsedData.topSkills);
    if (!seekerObjective) {
      setSeekerObjective(parsedData.summary);
    }
  };

  const handleCreateFromResumeBuilder = (templateName?: string, customTitle?: string, customExp?: string, customPay?: string) => {
    const jobTitle = customTitle || templateName || 'Instructional Designer';
    const expYears = customExp || targetExperience || '6';
    const payRate = customPay || '$135,000 / yr';
    
    const parsedData = {
      targetPositions: [jobTitle, 'Senior Curriculum Specialist', 'Digital Learning Consultant'],
      basePay: payRate,
      experienceYears: expYears,
      location: `${seekerCity || 'Austin'}, ${seekerState || 'TX'}`,
      visaStatus: selectedVisaStatus || 'US Citizen',
      topSkills: ['Instructional Design', 'Articulate Storyline', 'Figma', 'LMS Platforms', 'SCORM / xAPI', 'Adobe Creative Cloud', 'Curriculum Architecture'],
      education: 'B.S. in Education & Learning Design • University of Texas',
      contact: emailInput || 'alex.morgan@domain.com',
      summary: `Accomplished ${jobTitle} with ${expYears}+ years of hands-on expertise building enterprise-grade learning modules, interactive media, and learner analytics.`
    };

    const generatedPdfUrl = generatePdfBlobUrl(jobTitle, fullNameInput || 'Surendra Kumar', seekerExperiences, parsedData.topSkills);

    setSeekerResume({
      name: `${jobTitle.replace(/\s+/g, '_')}_ATS_ResumeStudio.pdf`,
      size: '1.4 MB',
      source: 'builder',
      fileUrl: generatedPdfUrl,
      preview: parsedData
    });
    setTargetJobTitle(jobTitle);
    setTargetExperience(expYears);
    setTargetBasePay(payRate);
    setSeekerState('Texas');
    setSeekerCity('Austin');
    setSelectedVisaStatus('US Citizen');
    setSeekerSkills(parsedData.topSkills);
    if (!seekerObjective) {
      setSeekerObjective(parsedData.summary);
    }
    setShowResumeBuilderModal(false);
  };

  const triggerProfileFinished = () => {
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      if (selectedRole) {
        onSignUpComplete(selectedRole, {
          fullName: fullNameInput || 'Alex Morgan',
          email: emailInput || 'alex.morgan@domain.com',
          phone: seekerPhone || '',
          targetJobTitle: targetJobTitle || 'Instructional Designer',
          targetExperience: targetExperience || '6',
          targetBasePay: targetBasePay || '$130,000 / yr',
          preferredWorkStyle,
          seekerSkills,
          selectedVisaStatus: selectedVisaStatus || (REGIONS_DATA[seekerCountry]?.requiresWorkVisa ? (REGIONS_DATA[seekerCountry]?.visaOptions?.[0] || 'Work Authorized') : `Authorized in ${seekerCountry} (Domestic)`),
          seekerCountry,
          seekerState: seekerState || (Object.keys(REGIONS_DATA[seekerCountry]?.states || {})[0] || 'Texas'),
          seekerCity: seekerCity || (seekerState && REGIONS_DATA[seekerCountry]?.states[seekerState]?.[0] || 'Austin'),
          seekerRelocate,
          summary: seekerObjective || seekerResume?.preview?.summary || '',
          education: seekerEducation?.degree ? `${seekerEducation.degree} • ${seekerEducation.institution}` : '',
          resumeName: seekerResume?.name || 'Resume.pdf',
          resumeSource: seekerResume?.source || 'upload',
          companyName:
            selectedRole === 'Recruiter'
              ? recruiterCompanyName
              : selectedRole === 'Bench Sales'
                ? benchCompanyName
                : enterpriseOrgName || 'KyConnect Workspace',
          jobTitle: enterpriseTitle || undefined,
          companySize: selectedRole === 'Recruiter' ? recruiterCompanySize : benchSize,
          website: recruiterWebsite,
          hotlistCount: selectedRole === 'Bench Sales' ? (benchCandidatesList.length || 12) : 0,
          seekerSignupType: selectedRole === 'Job Seeker' ? seekerSignupType : undefined,
        });
      }
      onClose();
    }, 1500);
  };

  const renderRoleSelection = () => (
    <div className="text-center py-4 animate-fade-in">
      <div className="mx-auto h-12 w-12 bg-blue-100 dark:bg-blue-950/50 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-400 mb-4 shadow-sm">
        <Sparkles className="h-6 w-6" />
      </div>
      <h3 className="text-xl font-extrabold text-gray-900 dark:text-white font-display">Complete Signup</h3>
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 max-w-sm mx-auto">
        Select your workspace role to begin matching active candidate hotlists and project requirements on Kyconnect.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8 text-left">
        {/* Job Seeker */}
        <button
          onClick={() => setSelectedRole('Job Seeker')}
          className={`p-4 rounded-2xl border text-left cursor-pointer transition-all duration-200 group relative ${
            selectedRole === 'Job Seeker'
              ? 'border-purple-500 dark:border-purple-400 bg-purple-50/40 dark:bg-purple-950/15 shadow-md shadow-purple-500/5'
              : 'border-gray-150 dark:border-slate-800 bg-white dark:bg-[#12181C] hover:border-purple-200 dark:hover:border-purple-900/40'
          }`}
        >
          <div className="flex justify-between items-start mb-3">
            <div className={`p-2.5 rounded-xl ${
              selectedRole === 'Job Seeker' 
                ? 'bg-purple-500 text-white' 
                : 'bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400'
            }`}>
              <User className="h-5 w-5" />
            </div>
            {selectedRole === 'Job Seeker' && (
              <span className="h-5 w-5 rounded-full bg-purple-500 text-white flex items-center justify-center text-[10px] font-bold">
                ✓
              </span>
            )}
          </div>
          <h4 className="font-bold text-sm text-gray-950 dark:text-white font-display">Job Seeker</h4>
        </button>

        {/* Recruiter */}
        <button
          onClick={() => setSelectedRole('Recruiter')}
          className={`p-4 rounded-2xl border text-left cursor-pointer transition-all duration-200 group relative ${
            selectedRole === 'Recruiter'
              ? 'border-blue-500 dark:border-blue-400 bg-blue-50/40 dark:bg-blue-950/15 shadow-md shadow-blue-500/5'
              : 'border-gray-150 dark:border-slate-800 bg-white dark:bg-[#12181C] hover:border-blue-200 dark:hover:border-blue-900/40'
          }`}
        >
          <div className="flex justify-between items-start mb-3">
            <div className={`p-2.5 rounded-xl ${
              selectedRole === 'Recruiter' 
                ? 'bg-blue-500 text-white' 
                : 'bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400'
            }`}>
              <Briefcase className="h-5 w-5" />
            </div>
            {selectedRole === 'Recruiter' && (
              <span className="h-5 w-5 rounded-full bg-blue-500 text-white flex items-center justify-center text-[10px] font-bold">
                ✓
              </span>
            )}
          </div>
          <h4 className="font-bold text-sm text-gray-950 dark:text-white font-display">Recruiter</h4>
        </button>

        {/* Bench Sales */}
        <button
          onClick={() => setSelectedRole('Bench Sales')}
          className={`p-4 rounded-2xl border text-left cursor-pointer transition-all duration-200 group relative ${
            selectedRole === 'Bench Sales'
              ? 'border-amber-500 dark:border-amber-400 bg-amber-50/40 dark:bg-amber-950/15 shadow-md shadow-amber-500/5'
              : 'border-gray-150 dark:border-slate-800 bg-white dark:bg-[#12181C] hover:border-amber-200 dark:hover:border-amber-900/40'
          }`}
        >
          <div className="flex justify-between items-start mb-3">
            <div className={`p-2.5 rounded-xl ${
              selectedRole === 'Bench Sales' 
                ? 'bg-amber-500 text-white' 
                : 'bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400'
            }`}>
              <Users className="h-5 w-5" />
            </div>
            {selectedRole === 'Bench Sales' && (
              <span className="h-5 w-5 rounded-full bg-amber-500 text-white flex items-center justify-center text-[10px] font-bold">
                ✓
              </span>
            )}
          </div>
          <h4 className="font-bold text-sm text-gray-950 dark:text-white font-display">Bench Sales</h4>
        </button>

        {/* Employer Admin */}
        <button
          onClick={() => setSelectedRole('Employer Admin')}
          className={`p-4 rounded-2xl border text-left cursor-pointer transition-all duration-200 group relative ${
            selectedRole === 'Employer Admin'
              ? 'border-emerald-500 dark:border-emerald-400 bg-emerald-50/40 dark:bg-emerald-950/15 shadow-md shadow-emerald-500/5'
              : 'border-gray-150 dark:border-slate-800 bg-white dark:bg-[#12181C] hover:border-emerald-200 dark:hover:border-emerald-900/40'
          }`}
        >
          <div className="flex justify-between items-start mb-3">
            <div className={`p-2.5 rounded-xl ${
              selectedRole === 'Employer Admin' 
                ? 'bg-emerald-500 text-white' 
                : 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400'
            }`}>
              <ShieldCheck className="h-5 w-5" />
            </div>
            {selectedRole === 'Employer Admin' && (
              <span className="h-5 w-5 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px] font-bold">
                ✓
              </span>
            )}
          </div>
          <h4 className="font-bold text-sm text-gray-950 dark:text-white font-display">Employer Admin</h4>
        </button>

        {/* Hiring Manager */}
        <button
          onClick={() => setSelectedRole('Hiring Manager')}
          className={`p-4 rounded-2xl border text-left cursor-pointer transition-all duration-200 group relative ${
            selectedRole === 'Hiring Manager'
              ? 'border-rose-500 dark:border-rose-400 bg-rose-50/40 dark:bg-rose-950/15 shadow-md shadow-rose-500/5'
              : 'border-gray-150 dark:border-slate-800 bg-white dark:bg-[#12181C] hover:border-rose-200 dark:hover:border-rose-900/40'
          }`}
        >
          <div className="flex justify-between items-start mb-3">
            <div className={`p-2.5 rounded-xl ${
              selectedRole === 'Hiring Manager' 
                ? 'bg-rose-500 text-white' 
                : 'bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400'
            }`}>
              <User className="h-5 w-5" />
            </div>
            {selectedRole === 'Hiring Manager' && (
              <span className="h-5 w-5 rounded-full bg-rose-500 text-white flex items-center justify-center text-[10px] font-bold">
                ✓
              </span>
            )}
          </div>
          <h4 className="font-bold text-sm text-gray-950 dark:text-white font-display">Hiring Manager</h4>
        </button>

        {/* Platform Admin */}
        <button
          onClick={() => setSelectedRole('Platform Admin')}
          className={`p-4 rounded-2xl border text-left cursor-pointer transition-all duration-200 group relative md:col-span-3 ${
            selectedRole === 'Platform Admin'
              ? 'border-cyan-500 dark:border-cyan-400 bg-cyan-50/40 dark:bg-cyan-950/15 shadow-md shadow-cyan-500/5'
              : 'border-gray-150 dark:border-slate-800 bg-white dark:bg-[#12181C] hover:border-cyan-200 dark:hover:border-cyan-900/40'
          }`}
        >
          <div className="flex justify-between items-start mb-3">
            <div className={`p-2.5 rounded-xl ${
              selectedRole === 'Platform Admin' 
                ? 'bg-cyan-500 text-white' 
                : 'bg-cyan-50 dark:bg-cyan-950/40 text-cyan-600 dark:text-cyan-400'
            }`}>
              <ShieldCheck className="h-5 w-5" />
            </div>
            {selectedRole === 'Platform Admin' && (
              <span className="h-5 w-5 rounded-full bg-cyan-500 text-white flex items-center justify-center text-[10px] font-bold">
                ✓
              </span>
            )}
          </div>
          <h4 className="font-bold text-sm text-gray-950 dark:text-white font-display">Platform Admin</h4>
        </button>
      </div>

      {/* Conditional Job Seeker Type Selection */}
      {selectedRole === 'Job Seeker' && (
        <div className="mt-6 p-4 rounded-2xl bg-purple-50/60 dark:bg-purple-950/25 border border-purple-200/80 dark:border-purple-900/40 animate-fade-in text-left">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-xs font-bold text-purple-950 dark:text-purple-200 flex items-center gap-1.5 font-display">
              <User className="h-3.5 w-3.5 text-purple-600 dark:text-purple-400" />
              Select Job Seeker Representation Type
            </span>
            <span className="text-[10px] bg-purple-200/70 dark:bg-purple-900/60 text-purple-900 dark:text-purple-200 px-2 py-0.5 rounded-full font-semibold font-sans">
              2 Distinct Experiences
            </span>
          </div>
          <p className="text-[11px] text-purple-900/80 dark:text-purple-300/80 mb-3">
            Choose whether you are registering independently or being managed under a Bench Sales agency team.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Own Signup */}
            <button
              type="button"
              onClick={() => setSeekerSignupType('own')}
              className={`p-3.5 rounded-xl border text-left cursor-pointer transition ${
                seekerSignupType === 'own'
                  ? 'border-purple-600 bg-white dark:bg-slate-900 shadow-md ring-2 ring-purple-500/20'
                  : 'border-purple-200/70 dark:border-purple-900/40 bg-white/60 dark:bg-slate-900/40 hover:bg-white dark:hover:bg-slate-900'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-bold text-gray-900 dark:text-white flex items-center gap-1.5">
                  <User className="h-3.5 w-3.5 text-purple-600 dark:text-purple-400" />
                  Own Sign Up
                </span>
                {seekerSignupType === 'own' && (
                  <span className="h-4 w-4 rounded-full bg-purple-600 text-white flex items-center justify-center text-[9px] font-bold">✓</span>
                )}
              </div>
              <p className="text-[11px] text-gray-600 dark:text-gray-350 leading-relaxed">
                Full candidate access: <strong>Dashboard</strong>, <strong>Profile Page</strong>, <strong>Jobs</strong>, and <strong>Assessments Page</strong>.
              </p>
            </button>

            {/* Bench Sales Signup */}
            <button
              type="button"
              onClick={() => setSeekerSignupType('bench-sales')}
              className={`p-3.5 rounded-xl border text-left cursor-pointer transition ${
                seekerSignupType === 'bench-sales'
                  ? 'border-purple-600 bg-white dark:bg-slate-900 shadow-md ring-2 ring-purple-500/20'
                  : 'border-purple-200/70 dark:border-purple-900/40 bg-white/60 dark:bg-slate-900/40 hover:bg-white dark:hover:bg-slate-900'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-bold text-gray-900 dark:text-white flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5 text-purple-600 dark:text-purple-400" />
                  Bench Sales Signup
                </span>
                {seekerSignupType === 'bench-sales' && (
                  <span className="h-4 w-4 rounded-full bg-purple-600 text-white flex items-center justify-center text-[9px] font-bold">✓</span>
                )}
              </div>
              <p className="text-[11px] text-gray-600 dark:text-gray-350 leading-relaxed">
                Bench-managed candidate: <strong>Dashboard (Only Applied jobs section)</strong>, <strong>Profile Page</strong>, and <strong>Assessments Page</strong>.
              </p>
            </button>
          </div>
        </div>
      )}

      <div className="mt-8 flex justify-between">
        <button
          onClick={() => setStep(0)}
          className="px-4 py-2.5 rounded-xl font-bold font-sans text-xs flex items-center gap-1.5 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-250 hover:bg-gray-50 dark:hover:bg-slate-800/50 transition cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" />
          Back to Auth
        </button>

        <button
          onClick={() => {
            if (selectedRole) {
              const isPersonalEmail = /@(gmail|yahoo|hotmail|outlook|live|aol|msn|icloud)\.com$/i.test(emailInput);
              if (isPersonalEmail && (selectedRole !== 'Job Seeker')) {
                setAuthError('KyConnect warning: Personal email accounts are strictly prohibited for B2B operators. A valid company-issued corporate email address is required.');
                setStep(0); // Take back to step 0 to change email
                return;
              }
              setStep(2);
            }
          }}
          disabled={!selectedRole}
          className={`px-6 py-3 rounded-xl font-bold font-sans text-xs flex items-center gap-1.5 transition ${
            selectedRole 
              ? 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer' 
              : 'bg-gray-100 dark:bg-slate-800 text-gray-450 dark:text-slate-500 cursor-not-allowed'
          }`}
        >
          Continue
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );

  const renderAuthentication = () => (
    <div className="w-full py-3 animate-fade-in">
      <h3 className="text-lg font-extrabold text-gray-900 dark:text-white text-center font-display flex items-center justify-center gap-2">
        <span>Verify Account Profile</span>
        <span className="text-[10px] bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-400 px-2.5 py-1 rounded-full uppercase tracking-wide">
          Step 1/2
        </span>
      </h3>
      <p className="text-xs text-gray-500 dark:text-gray-455 text-center mt-1">
        Begin matching on Kyconnect with verified credentials. Select your registration preference.
      </p>

      {authError && (
        <div className="mt-4 p-3 bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/30 rounded-xl flex items-start gap-2 text-left">
          <Info className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
          <p className="text-[11px] text-red-800 dark:text-red-300 font-sans leading-relaxed">
            {authError}
          </p>
        </div>
      )}

      {/* General Corporate Verification Banner */}
      <div className="mt-4 p-3.5 bg-amber-50/55 dark:bg-amber-950/15 border border-amber-100/60 dark:border-amber-900/30 rounded-xl text-left select-none">
        <div className="flex gap-2">
          <ShieldCheck className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <p className="text-[10.5px] font-bold text-amber-900 dark:text-amber-400">Strict Identity Verification</p>
            <p className="text-[10px] text-amber-850 dark:text-amber-300/80 mt-0.5 leading-relaxed">
              Kyconnect uses automatic LinkedIn & corporate registry checks to verify platform members. Manual accounts must provide real company emails.
            </p>
          </div>
        </div>
      </div>

      {/* LinkedIn login button */}
      <div className="mt-6 flex flex-col gap-3">
        <button
          onClick={handleLinkedinLogin}
          disabled={isConnectingLinkedin}
          className="w-full flex items-center justify-center gap-3 bg-[#0A66C2] hover:bg-[#004182] text-white text-xs font-bold py-3 px-4 rounded-xl cursor-pointer transition shadow-sm select-none"
        >
          {isConnectingLinkedin ? (
            <div className="flex items-center gap-2">
              <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Connecting LinkedIn Profile...</span>
            </div>
          ) : (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
              <span>Verify instantly with LinkedIn</span>
            </>
          )}
        </button>

        <div className="relative flex py-2 items-center">
          <div className="flex-grow border-t border-gray-100 dark:border-slate-800" />
          <span className="flex-shrink mx-3 text-[10px] text-gray-400 dark:text-gray-550 uppercase tracking-widest font-bold">Or Register Manually</span>
          <div className="flex-grow border-t border-gray-100 dark:border-slate-800" />
        </div>

        {/* Manual registration fields */}
        <div className="space-y-3.5 text-left">
          <div>
            <label className="block text-[11px] font-bold text-gray-550 dark:text-gray-400 uppercase tracking-wide mb-1">Full Name</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-3.5 flex items-center text-gray-400">
                <User className="h-4 w-4" />
              </span>
              <input
                type="text"
                placeholder="Surendra Kumar"
                value={fullNameInput}
                onChange={(e) => setFullNameInput(e.target.value)}
                className="w-full text-xs pl-10 pr-3 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-900/50 text-gray-900 dark:text-white outline-none focus:bg-white dark:focus:bg-slate-900 focus:border-blue-600 focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-gray-550 dark:text-gray-400 uppercase tracking-wide mb-1">Company / Personal Email</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-3.5 flex items-center text-gray-400">
                <Mail className="h-4 w-4" />
              </span>
              <input
                type="email"
                placeholder="surendra@company.com or personal"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                className="w-full text-xs pl-10 pr-3 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-900/50 text-gray-900 dark:text-white outline-none focus:bg-white dark:focus:bg-slate-900 focus:border-blue-600 focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-gray-550 dark:text-gray-400 uppercase tracking-wide mb-1">Secure Password</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-3.5 flex items-center text-gray-400">
                <Lock className="h-4 w-4" />
              </span>
              <input
                type="password"
                placeholder="••••••••••••"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="w-full text-xs pl-10 pr-3 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-900/50 text-gray-900 dark:text-white outline-none focus:bg-white dark:focus:bg-slate-900 focus:border-blue-600 focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 flex justify-between">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2.5 rounded-xl font-bold font-sans text-xs flex items-center gap-1.5 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-250 hover:bg-gray-55 dark:hover:bg-slate-800/50 transition cursor-pointer"
        >
          <X className="h-4 w-4" />
          Cancel
        </button>

        <button
          type="button"
          onClick={handleManualNext}
          className="px-5 py-2.5 rounded-xl font-bold font-sans text-xs flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white cursor-pointer transition shadow-sm"
        >
          Continue Setup
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );

  // ==========================================
  // JOB SEEKER STEPPED ONBOARDING FLOW
  // ==========================================
  const renderJobSeekerFlow = () => {
    // Seeker steps (3 streamlined steps):
    // Step 2 = Agreements & Resume Upload (with 2-col Upload / Resume Builder + Parsed Details Preview)
    // Step 3 = Job Details & Location (with Number Entry for YOE, Base Pay, Location, and Visa in same instance)
    // Step 4 = Skills & Finish Onboarding

    const activeStepIndex = step - 2 + 1; // Step 2 is Seeker Sub-step 1, Step 3 is Sub-step 2, Step 4 is Sub-step 3

    return (
      <div className="animate-fade-in text-left flex flex-col md:flex-row gap-6 md:gap-8 w-full">
        {/* Vertical Progress Steps Sidebar */}
        <div className="w-full md:w-48 shrink-0 select-none md:sticky top-28 self-start z-10">
          <div className="flex flex-col gap-4">
            {[
              { id: 1, label: 'Resume & Profile' },
              { id: 2, label: 'Preferences & Visa' },
              { id: 3, label: 'Skills & Review' },
            ].map((item) => {
              const isCompleted = activeStepIndex > item.id;
              const isActive = activeStepIndex === item.id;
              return (
                <div key={item.id} className="flex items-center gap-3">
                  <div
                    className={`h-8 w-8 shrink-0 rounded-full flex items-center justify-center text-xs font-bold z-10 transition duration-300 ${
                      isCompleted 
                        ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/10' 
                        : isActive 
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20' 
                        : 'bg-gray-100 dark:bg-slate-800 text-gray-400 dark:text-slate-500'
                    }`}
                  >
                    {isCompleted ? <Check className="h-4 w-4 stroke-[3]" /> : item.id}
                  </div>
                  <span className={`text-xs font-bold font-sans transition ${
                    isActive ? 'text-blue-600 dark:text-blue-400' : 'text-gray-400 dark:text-gray-550'
                  }`}>
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
        
        {/* Main Content Area */}
        <div className="flex-1 w-full min-w-0">

        {/* ==================== SUB-STEP 1: TERMS & RESUME UPLOAD ==================== */}
        {step === 2 && (
          <div className="space-y-6">
            {/* Agreement Box Panel matching Screenshot 2 */}
            {!termsAgreed ? (
              <div className="border border-gray-150 dark:border-slate-800 rounded-2xl p-5 bg-white dark:bg-[#12161A] shadow-xs w-full animate-slide-in">
                <div className="text-center mb-5">
                  <span className="font-mono text-[9px] font-bold tracking-widest text-blue-600 uppercase bg-blue-50 dark:bg-blue-950/40 px-3 py-1 rounded-full">TECHOTLIST CONNECTS LLP</span>
                  <h4 className="text-base font-extrabold text-gray-900 dark:text-white mt-2 font-display">Before You Enter — Please Review & Agree</h4>
                </div>

                <div className="max-h-56 overflow-y-auto border border-gray-100 dark:border-slate-800/80 rounded-xl p-3.5 space-y-4 bg-gray-50/30 dark:bg-slate-900/30 text-xs text-gray-600 dark:text-gray-400 leading-relaxed font-sans pr-2">
                  <div className="flex gap-2.5 items-start">
                    <div className="h-6 w-6 rounded-md bg-blue-50 dark:bg-blue-950/40 flex items-center justify-center shrink-0">
                      <Mail className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-850 dark:text-slate-100">Domain Authorized Email Needed</p>
                      <p className="text-[11px] mt-0.5 text-gray-500">You confirm that any agency account is tied to your verified corporate or marketing portal. Falsified representation triggers account closures.</p>
                    </div>
                  </div>

                  <div className="flex gap-2.5 items-start border-t border-gray-100 dark:border-slate-800/40 pt-3">
                    <div className="h-6 w-6 rounded-md bg-purple-50 dark:bg-purple-950/40 flex items-center justify-center shrink-0">
                      <FileCheck className="h-3.5 w-3.5 text-purple-600 dark:text-purple-400" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-850 dark:text-slate-100">Active Talent Representation Only</p>
                      <p className="text-[11px] mt-0.5 text-gray-500">All uploaded hotlists and consultant profiles must reflect genuine, qualified professionals with direct work authority checks established.</p>
                    </div>
                  </div>

                  <div className="flex gap-2.5 items-start border-t border-gray-100 dark:border-slate-800/40 pt-3">
                    <div className="h-6 w-6 rounded-md bg-emerald-50 dark:bg-emerald-950/40 flex items-center justify-center shrink-0">
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-850 dark:text-slate-100">Authorized Use Only</p>
                      <p className="text-[11px] mt-0.5 text-gray-500">By continuing, you confirm compliance with the terms of our User License Agreement. Infringement on security protocols yields immediate account termination.</p>
                    </div>
                  </div>

                  <div className="flex gap-2.5 items-start border-t border-gray-100 dark:border-slate-800/40 pt-3">
                    <div className="h-6 w-6 rounded-md bg-red-50 dark:bg-red-950/40 flex items-center justify-center shrink-0">
                      <Info className="h-3.5 w-3.5 text-red-600 dark:text-red-400" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-850 dark:text-slate-100">No Falsified Visa Status</p>
                      <p className="text-[11px] mt-0.5 text-gray-500">Kyconnect requires precise and verifiable work-authorization information. Submitting false data exposes companies to mutual platform bans.</p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 border-t border-gray-100 dark:border-slate-800 pt-4 text-center">
                  <p className="text-[10px] text-gray-450 dark:text-gray-500 mb-3 block select-none">↓ Scroll to review all agreements above</p>
                  
                  <button
                    onClick={() => setTermsAgreed(true)}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-5 rounded-xl cursor-pointer transition flex items-center justify-center gap-1.5 text-xs font-sans shadow-sm"
                  >
                    Accept & Continue
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="w-full animate-fade-in">
                {!seekerResume && (
                <div className="text-center mb-5">
                  <h4 className="text-lg font-extrabold text-gray-900 dark:text-white font-display">Upload or Build Your Resume</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-normal max-w-lg mx-auto">
                    Upload your resume or build one with AI. We'll automatically extract your work history, skills, experience, and contact details.
                  </p>
                </div>
                )}

                {/* TWO-COLUMN BUTTONS/CARDS: Upload Existing Resume vs Upload/Create from Resume Builder */}
                {!seekerResume && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Column 1: Direct File Upload Zone */}
                  <div 
                    onDragOver={(e) => { e.preventDefault(); setIsDraggingResume(true); }}
                    onDragLeave={() => setIsDraggingResume(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setIsDraggingResume(false);
                      if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
                        handleFileSelection(e.dataTransfer.files[0]);
                      }
                    }}
                    onClick={() => {
                      const el = document.getElementById('seeker-resume-upload-input');
                      if (el) el.click();
                    }}
                    className={`border-2 border-dashed rounded-2xl p-6 text-center transition flex flex-col items-center justify-center cursor-pointer relative min-h-[210px] ${
                      isDraggingResume
                        ? 'border-blue-500 bg-blue-50/30 dark:bg-blue-950/20'
                        : seekerResume && seekerResume.source !== 'builder'
                        ? 'border-emerald-400 bg-emerald-50/15 dark:bg-emerald-950/10'
                        : 'border-gray-200 dark:border-slate-850 hover:border-blue-400 bg-white dark:bg-[#12161A]'
                    }`}
                  >
                    <input 
                      type="file" 
                      id="seeker-resume-upload-input" 
                      className="hidden" 
                      accept=".pdf,.doc,.docx"
                      onChange={(e) => {
                        if (e.target.files && e.target.files.length > 0) {
                          handleFileSelection(e.target.files[0]);
                        }
                      }}
                    />

                    <div className="h-11 w-11 bg-blue-50 dark:bg-slate-850 text-blue-600 dark:text-blue-450 rounded-full flex items-center justify-center mb-3">
                      <Upload className="h-5 w-5" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 px-2 py-0.5 rounded-full mb-1.5">File Upload</span>
                    <p className="text-xs font-bold text-gray-900 dark:text-white font-sans">Upload Existing Resume</p>
                    <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-1">Drag & drop or browse files</p>
                    <p className="text-[9px] text-gray-400 dark:text-gray-550 mt-2">PDF, DOC, DOCX • Max 5 MB</p>
                    
                    <button
                      type="button"
                      className="mt-3 text-[11px] font-bold text-blue-600 hover:text-blue-700 bg-blue-50 dark:bg-blue-950/40 hover:bg-blue-100 px-3.5 py-1.5 rounded-lg transition"
                    >
                      Browse Local Files
                    </button>
                  </div>

                  {/* Column 2: Resume Studio / Builder Button */}
                  <div 
                    onClick={() => setShowResumeBuilderModal(true)}
                    className={`border-2 border-dashed rounded-2xl p-6 text-center transition flex flex-col items-center justify-center cursor-pointer relative min-h-[210px] group ${
                      seekerResume && seekerResume.source === 'builder'
                        ? 'border-indigo-400 bg-indigo-50/20 dark:bg-indigo-950/15'
                        : 'border-indigo-200 dark:border-indigo-900/50 hover:border-indigo-500 bg-indigo-50/20 dark:bg-indigo-950/10'
                    }`}
                  >
                    <div className="h-11 w-11 bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 rounded-full flex items-center justify-center mb-3 group-hover:scale-105 transition">
                      <Sparkles className="h-5 w-5" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 bg-indigo-100/60 dark:bg-indigo-900/40 px-2 py-0.5 rounded-full mb-1.5">Resume Studio</span>
                    <p className="text-xs font-extrabold text-gray-900 dark:text-white font-sans">Resume Studio AI</p>
                    <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-1">Don't have a file ready?</p>
                    <p className="text-[9px] text-indigo-500 dark:text-indigo-400 mt-2">ATS-Optimized Profiles • 1-Click</p>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowResumeBuilderModal(true);
                      }}
                      className="mt-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-[11px] px-4 py-1.5 rounded-lg shadow-xs flex items-center gap-1.5 transition cursor-pointer"
                    >
                      <Sparkles className="h-3 w-3" />
                      Upload / Create from Resume Builder
                    </button>
                  </div>
                </div>
                )}

                {/* PROFILE DETAILS PREVIEW AFTER RESUME UPLOAD */}
                {seekerResume && (
                  <div className="w-full overflow-hidden box-border border border-emerald-200 dark:border-emerald-800/40 bg-emerald-50/20 dark:bg-emerald-950/10 rounded-2xl p-4 sm:p-5 animate-fade-in shadow-xs text-left">
                    {/* Header with Title and Action Buttons that always remain within the bounding box */}
                    <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between pb-3.5 border-b border-emerald-100 dark:border-emerald-900/30 gap-3">
                      <div className="flex items-center gap-2.5 min-w-0 flex-1 pr-2">
                        <div className="h-9 w-9 rounded-xl bg-emerald-500 text-white flex items-center justify-center shadow-xs shrink-0">
                          <FileCheck className="h-5 w-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h5 className="text-xs sm:text-sm font-bold text-emerald-950 dark:text-emerald-200 font-sans truncate">Profile Details Preview</h5>
                            <span className="text-[9px] font-extrabold bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 px-2 py-0.5 rounded-full shrink-0">
                              ✓ Parsed & Ready
                            </span>
                          </div>
                          <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5 truncate max-w-full" title={`${seekerResume.name} • ${seekerResume.size}`}>
                            {seekerResume.name} • {seekerResume.size} • {seekerResume.source === 'builder' ? 'Created via Resume Studio' : 'Direct Upload'}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0 self-start sm:self-center">
                        <button
                          type="button"
                          onClick={() => setShowResumePreviewModal(true)}
                          className="text-[11px] font-bold text-blue-600 hover:text-blue-700 dark:text-blue-400 flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-blue-200 dark:border-blue-900/40 bg-white dark:bg-[#12161A] hover:bg-blue-50 cursor-pointer shadow-2xs whitespace-nowrap shrink-0 transition"
                        >
                          <Eye className="h-3.5 w-3.5 shrink-0" />
                          <span>View Document</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setSeekerResume(null)}
                          className="text-[11px] font-bold text-red-500 hover:text-red-650 px-2.5 py-1.5 rounded-lg border border-red-200 dark:border-red-900/40 bg-white dark:bg-[#12161A] hover:bg-red-50 cursor-pointer shadow-2xs whitespace-nowrap shrink-0 transition"
                        >
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>

                    {/* TOGGLE BETWEEN CLEAN SCANNABLE PROFILE SNAPSHOT AND EDIT MODE */}
                    {!isEditingExtractedDetails ? (
                      /* CLEAN SCANNABLE PROFILE SNAPSHOT (Default View - No Form Clutter) */
                      <div className="mt-4 bg-white dark:bg-[#12161A] border border-gray-200/90 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-4 shadow-2xs">
                        
                        {/* Top Candidate Identity Bar */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3.5 border-b border-gray-100 dark:border-slate-800/80 gap-3">
                          <div className="flex items-center gap-3.5">
                            <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white font-extrabold text-sm flex items-center justify-center shadow-xs shrink-0">
                              {(fullNameInput || 'Candidate').split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                            </div>
                            <div>
                              <div className="flex items-center gap-2 flex-wrap">
                                <h4 className="text-sm sm:text-base font-bold text-gray-950 dark:text-white font-sans">
                                  {fullNameInput || 'Surendra Kumar'}
                                </h4>
                                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border border-blue-200/60 dark:border-blue-900/40">
                                  {targetJobTitle || 'Full Stack Engineer'}
                                </span>
                              </div>
                              {/* Contact & Location Metadata */}
                              <div className="flex items-center gap-3 mt-1 text-[11px] text-gray-550 dark:text-gray-450 flex-wrap">
                                <span className="flex items-center gap-1">
                                  <Mail className="h-3 w-3 text-gray-400" />
                                  {emailInput || 'surendra.kumar@corporate-domain.com'}
                                </span>
                                {(seekerPhone || '(555) 123-4567') && (
                                  <span className="flex items-center gap-1">
                                    <Phone className="h-3 w-3 text-gray-400" />
                                    {seekerPhone || '(555) 123-4567'}
                                  </span>
                                )}
                                <span className="flex items-center gap-1">
                                  <MapPin className="h-3 w-3 text-gray-400" />
                                  {seekerCity || 'Austin'}, {seekerState || 'Texas'} ({REGIONS_DATA[seekerCountry]?.flag || ''} {seekerCountry})
                                </span>
                              </div>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => setIsEditingExtractedDetails(true)}
                            className="text-xs font-bold text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-slate-700 bg-gray-50/80 dark:bg-slate-850 hover:bg-gray-100 dark:hover:bg-slate-800 transition cursor-pointer self-start sm:self-center shrink-0"
                          >
                            <Edit3 className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                            <span>Edit Details</span>
                          </button>
                        </div>

                        {/* Professional Summary */}
                        {seekerObjective && (
                          <div className="bg-gray-50/80 dark:bg-slate-900/60 rounded-xl p-3.5 border-l-2 border-blue-500 text-left">
                            <p className="text-xs text-gray-700 dark:text-gray-300 leading-relaxed font-normal">
                              "{seekerObjective}"
                            </p>
                          </div>
                        )}

                        {/* 3 Compact Metric Badges */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          <div className="p-3 rounded-xl bg-gray-50/70 dark:bg-slate-900/40 border border-gray-150 dark:border-slate-800">
                            <div className="flex items-center gap-1.5 text-gray-400 dark:text-gray-500 mb-1">
                              <Clock className="h-3.5 w-3.5 text-blue-500" />
                              <span className="text-[10px] font-bold uppercase tracking-wider">Experience</span>
                            </div>
                            <span className="text-xs font-bold text-gray-900 dark:text-white">
                              {targetExperience || '7'} Years Calculated
                            </span>
                          </div>

                          <div className="p-3 rounded-xl bg-gray-50/70 dark:bg-slate-900/40 border border-gray-150 dark:border-slate-800">
                            <div className="flex items-center gap-1.5 text-gray-400 dark:text-gray-500 mb-1">
                              <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                              <span className="text-[10px] font-bold uppercase tracking-wider">Work Status</span>
                            </div>
                            <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                              {selectedVisaStatus || (REGIONS_DATA[seekerCountry]?.requiresWorkVisa ? 'Work Authorized' : `Authorized in ${seekerCountry}`)}
                            </span>
                          </div>

                          <div className="p-3 rounded-xl bg-gray-50/70 dark:bg-slate-900/40 border border-gray-150 dark:border-slate-800">
                            <div className="flex items-center gap-1.5 text-gray-400 dark:text-gray-500 mb-1">
                              <GraduationCap className="h-3.5 w-3.5 text-indigo-500" />
                              <span className="text-[10px] font-bold uppercase tracking-wider">Education</span>
                            </div>
                            <span className="text-xs font-bold text-gray-900 dark:text-white truncate block" title={`${seekerEducation.degree} - ${seekerEducation.institution}`}>
                              {seekerEducation.degree}
                            </span>
                          </div>
                        </div>

                        {/* Extracted Work History (Collapsible / Concise) */}
                        {seekerExperiences.length > 0 && (
                          <div className="pt-2 border-t border-gray-100 dark:border-slate-800/80">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold text-gray-800 dark:text-gray-200 flex items-center gap-1.5">
                                <Briefcase className="h-3.5 w-3.5 text-blue-600" />
                                Work History ({seekerExperiences.length} Roles Parsed)
                              </span>
                              <button
                                type="button"
                                onClick={() => setShowWorkHistoryPreview(!showWorkHistoryPreview)}
                                className="text-[11px] font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 cursor-pointer"
                              >
                                {showWorkHistoryPreview ? 'Hide Details' : 'View Positions'}
                                <ChevronDown className={`h-3.5 w-3.5 transition-transform ${showWorkHistoryPreview ? 'rotate-180' : ''}`} />
                              </button>
                            </div>

                            {showWorkHistoryPreview ? (
                              <div className="mt-2.5 space-y-2 animate-fade-in">
                                {seekerExperiences.map((exp, expIdx) => (
                                  <div 
                                    key={exp.id || expIdx}
                                    className="p-2.5 rounded-xl border border-gray-150 dark:border-slate-800/80 bg-gray-50/50 dark:bg-slate-900/30 text-left"
                                  >
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                                      <div className="flex items-center gap-2 flex-wrap">
                                        <span className="h-2 w-2 rounded-full bg-blue-500 shrink-0"></span>
                                        <span className="text-xs font-bold text-gray-950 dark:text-white">
                                          {exp.role}
                                        </span>
                                        <span className="text-xs text-gray-400 dark:text-gray-500">•</span>
                                        <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                                          {exp.company}
                                        </span>
                                      </div>
                                      <span className="text-[10px] font-semibold text-gray-500 dark:text-gray-400 bg-white dark:bg-slate-800 px-2 py-0.5 rounded-md border border-gray-200/60 dark:border-slate-700/60 self-start sm:self-auto">
                                        {exp.from} – {exp.to}
                                      </span>
                                    </div>
                                    <p className="text-[11px] text-gray-600 dark:text-gray-400 line-clamp-2 leading-relaxed">
                                      {exp.projects}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <div className="mt-1.5 flex items-center gap-2 flex-wrap text-[11px] text-gray-500 dark:text-gray-400">
                                <span className="font-semibold text-gray-700 dark:text-gray-300">{seekerExperiences[0]?.role}</span>
                                <span>at {seekerExperiences[0]?.company}</span>
                                {seekerExperiences.length > 1 && (
                                  <span className="text-gray-400">• plus {seekerExperiences.length - 1} prior {seekerExperiences.length - 1 === 1 ? 'position' : 'positions'}</span>
                                )}
                              </div>
                            )}
                          </div>
                        )}

                        {/* Core Skills Chips */}
                        {seekerSkills.length > 0 && (
                          <div className="pt-2 border-t border-gray-100 dark:border-slate-800/80">
                            <span className="text-[10px] font-bold text-gray-450 uppercase tracking-wider block mb-2">
                              Extracted Core Skills ({seekerSkills.length})
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {seekerSkills.map((sk, idx) => (
                                <span key={idx} className="text-[10.5px] font-semibold bg-blue-50/80 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 px-2.5 py-1 rounded-lg border border-blue-100 dark:border-blue-900/30">
                                  {sk}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      /* EDIT MODE - STREAMLINED EDITOR FOR CORRECTIONS */
                      <div className="mt-4 flex flex-col gap-4 p-4 sm:p-5 bg-white dark:bg-[#12161A] border border-blue-200 dark:border-blue-900/50 rounded-xl animate-fade-in shadow-sm">
                        <div className="flex items-center justify-between pb-3 border-b border-gray-150 dark:border-slate-800">
                          <div className="flex items-center gap-2">
                            <Edit3 className="h-4 w-4 text-blue-600" />
                            <span className="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-wider">
                              Edit Extracted Resume Details
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => setIsEditingExtractedDetails(false)}
                            className="text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 px-3 py-1.5 rounded-lg flex items-center gap-1.5 cursor-pointer shadow-xs transition"
                          >
                            <Check className="h-3.5 w-3.5" />
                            <span>Done Editing</span>
                          </button>
                        </div>

                        {/* Name & Target Role Row */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                          <div>
                            <label className="text-[10px] font-bold text-gray-450 uppercase tracking-wide block mb-1">Full Name</label>
                            <input 
                              type="text" 
                              value={fullNameInput} 
                              onChange={(e) => setFullNameInput(e.target.value)} 
                              placeholder="e.g. Surendra Kumar"
                              className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-lg p-2.5 text-xs font-semibold text-gray-900 dark:text-white outline-none focus:border-blue-500 transition-colors"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] font-bold text-gray-450 uppercase tracking-wide block mb-1">Target Job Title</label>
                            <input 
                              type="text" 
                              value={targetJobTitle} 
                              onChange={(e) => setTargetJobTitle(e.target.value)} 
                              placeholder="e.g. Instructional Designer & Architect"
                              className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-lg p-2.5 text-xs font-semibold text-gray-900 dark:text-white outline-none focus:border-blue-500 transition-colors"
                            />
                          </div>
                        </div>

                        {/* Contact Info Row */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                          <div>
                            <label className="text-[10px] font-bold text-gray-450 uppercase tracking-wide block mb-1">Email Address</label>
                            <input 
                              type="email" 
                              value={emailInput} 
                              onChange={(e) => setEmailInput(e.target.value)} 
                              placeholder="alex@domain.com"
                              className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-lg p-2.5 text-xs font-semibold text-gray-900 dark:text-white outline-none focus:border-blue-500 transition-colors"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] font-bold text-gray-450 uppercase tracking-wide block mb-1">Phone Number</label>
                            <input 
                              type="tel" 
                              value={seekerPhone} 
                              onChange={(e) => setSeekerPhone(e.target.value)} 
                              placeholder="(555) 123-4567"
                              className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-lg p-2.5 text-xs font-semibold text-gray-900 dark:text-white outline-none focus:border-blue-500 transition-colors"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] font-bold text-gray-450 uppercase tracking-wide block mb-1">Location</label>
                            <div className="flex gap-2">
                              <input 
                                type="text" 
                                value={seekerCity} 
                                onChange={(e) => setSeekerCity(e.target.value)} 
                                placeholder="City"
                                className="w-1/2 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-lg p-2.5 text-xs font-semibold text-gray-900 dark:text-white outline-none focus:border-blue-500 transition-colors"
                              />
                              <input 
                                type="text" 
                                value={seekerState} 
                                onChange={(e) => setSeekerState(e.target.value)} 
                                placeholder="State"
                                className="w-1/2 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-lg p-2.5 text-xs font-semibold text-gray-900 dark:text-white outline-none focus:border-blue-500 transition-colors"
                              />
                            </div>
                          </div>
                        </div>

                        {/* Objective */}
                        <div>
                          <label className="text-[10px] font-bold text-gray-450 uppercase tracking-wide block mb-1">Professional Objective / Summary</label>
                          <textarea 
                            value={seekerObjective} 
                            onChange={(e) => setSeekerObjective(e.target.value)} 
                            rows={3} 
                            className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-lg p-3 text-xs font-semibold text-gray-900 dark:text-white outline-none focus:border-blue-500 transition-colors resize-none" 
                            placeholder="e.g. Accomplished professional with 6+ years of experience in designing enterprise digital platforms..."
                          />
                        </div>

                        {/* Extracted Career Parameters */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                          <div>
                            <label className="text-[10px] font-bold text-gray-450 uppercase tracking-wide block mb-1">
                              Calculated Experience (YOE)
                            </label>
                            <input 
                              type="text" 
                              value={targetExperience} 
                              onChange={(e) => setTargetExperience(e.target.value)} 
                              placeholder="7"
                              className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-lg p-2.5 text-xs font-semibold text-gray-900 dark:text-white outline-none focus:border-blue-500 transition-colors"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] font-bold text-gray-450 uppercase tracking-wide block mb-1">
                              Work Authorization
                            </label>
                            <select 
                              value={selectedVisaStatus} 
                              onChange={(e) => setSelectedVisaStatus(e.target.value)}
                              className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-lg p-2.5 text-xs font-semibold text-gray-900 dark:text-white outline-none focus:border-blue-500 transition-colors cursor-pointer"
                            >
                              <option value="US Citizen">US Citizen</option>
                              <option value="Green Card">Green Card</option>
                              <option value="H1B">H1B</option>
                              <option value="OPT/CPT">OPT/CPT</option>
                              <option value="Need Sponsorship">Need Sponsorship</option>
                            </select>
                          </div>
                        </div>

                        {/* EXTRACTED EXPERIENCES SECTION */}
                        <div className="pt-3 border-t border-gray-150 dark:border-slate-800">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-2.5 gap-2">
                            <div>
                              <label className="text-[11px] font-extrabold text-gray-900 dark:text-gray-100 uppercase tracking-wide flex items-center gap-1.5 font-sans">
                                <Briefcase className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                                Extracted Work History ({seekerExperiences.length})
                              </label>
                              <p className="text-[10.5px] text-gray-500 dark:text-gray-400 mt-0.5">
                                Modify parsed company names, roles, dates, and deliverables
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                setSeekerExperiences([
                                  ...seekerExperiences,
                                  {
                                    id: `exp-${Date.now()}`,
                                    company: '',
                                    role: '',
                                    from: '',
                                    to: '',
                                    projects: '',
                                    techSkills: []
                                  }
                                ]);
                              }}
                              className="text-[11px] font-bold text-blue-600 hover:text-blue-700 dark:text-blue-400 flex items-center gap-1 px-2.5 py-1 rounded-lg border border-blue-200 dark:border-blue-900/40 bg-blue-50/50 dark:bg-blue-950/20 hover:bg-blue-100 dark:hover:bg-blue-950/40 cursor-pointer transition shadow-2xs self-start sm:self-auto shrink-0"
                            >
                              <Plus className="h-3 w-3" />
                              <span>Add Position</span>
                            </button>
                          </div>

                          <div className="space-y-3.5 mt-2">
                            {seekerExperiences.map((exp, expIdx) => (
                              <div 
                                key={exp.id || expIdx} 
                                className="p-3.5 sm:p-4 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50/60 dark:bg-slate-900/40 space-y-3"
                              >
                                <div className="flex items-center justify-between pb-2 border-b border-gray-200/80 dark:border-slate-800">
                                  <span className="text-[11px] font-bold text-gray-800 dark:text-gray-200 flex items-center gap-2">
                                    <span className="h-2 w-2 rounded-full bg-blue-500"></span>
                                    Position #{expIdx + 1}
                                  </span>
                                  {seekerExperiences.length > 1 && (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setSeekerExperiences(seekerExperiences.filter((_, i) => i !== expIdx));
                                      }}
                                      className="text-[10px] font-bold text-red-500 hover:text-red-700 flex items-center gap-1 cursor-pointer transition"
                                    >
                                      <Trash2 className="h-3 w-3" />
                                      <span>Remove</span>
                                    </button>
                                  )}
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                  <div>
                                    <label className="text-[9.5px] font-bold text-gray-450 uppercase tracking-wide block mb-1">Company Name</label>
                                    <input
                                      type="text"
                                      value={exp.company}
                                      onChange={(e) => {
                                        const updated = [...seekerExperiences];
                                        updated[expIdx].company = e.target.value;
                                        setSeekerExperiences(updated);
                                      }}
                                      placeholder="e.g. Global Learning Systems Inc."
                                      className="w-full bg-white dark:bg-slate-850 border border-gray-200 dark:border-slate-700 rounded-lg p-2 text-xs font-semibold text-gray-900 dark:text-white outline-none focus:border-blue-500"
                                    />
                                  </div>
                                  <div>
                                    <label className="text-[9.5px] font-bold text-gray-450 uppercase tracking-wide block mb-1">Role / Job Title</label>
                                    <input
                                      type="text"
                                      value={exp.role}
                                      onChange={(e) => {
                                        const updated = [...seekerExperiences];
                                        updated[expIdx].role = e.target.value;
                                        setSeekerExperiences(updated);
                                      }}
                                      placeholder="e.g. Lead Instructional Designer & Architect"
                                      className="w-full bg-white dark:bg-slate-850 border border-gray-200 dark:border-slate-700 rounded-lg p-2 text-xs font-semibold text-gray-900 dark:text-white outline-none focus:border-blue-500"
                                    />
                                  </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                  <div>
                                    <label className="text-[9.5px] font-bold text-gray-450 uppercase tracking-wide block mb-1">From (Start Date)</label>
                                    <input
                                      type="text"
                                      value={exp.from}
                                      onChange={(e) => {
                                        const updated = [...seekerExperiences];
                                        updated[expIdx].from = e.target.value;
                                        setSeekerExperiences(updated);
                                      }}
                                      placeholder="e.g. Jan 2021"
                                      className="w-full bg-white dark:bg-slate-850 border border-gray-200 dark:border-slate-700 rounded-lg p-2 text-xs font-semibold text-gray-900 dark:text-white outline-none focus:border-blue-500"
                                    />
                                  </div>
                                  <div>
                                    <label className="text-[9.5px] font-bold text-gray-450 uppercase tracking-wide block mb-1">To (End Date / Present)</label>
                                    <input
                                      type="text"
                                      value={exp.to}
                                      onChange={(e) => {
                                        const updated = [...seekerExperiences];
                                        updated[expIdx].to = e.target.value;
                                        setSeekerExperiences(updated);
                                      }}
                                      placeholder="e.g. Present"
                                      className="w-full bg-white dark:bg-slate-850 border border-gray-200 dark:border-slate-700 rounded-lg p-2 text-xs font-semibold text-gray-900 dark:text-white outline-none focus:border-blue-500"
                                    />
                                  </div>
                                </div>

                                <div>
                                  <label className="text-[9.5px] font-bold text-gray-450 uppercase tracking-wide block mb-1">Projects & Responsibilities</label>
                                  <textarea
                                    rows={2}
                                    value={exp.projects}
                                    onChange={(e) => {
                                      const updated = [...seekerExperiences];
                                      updated[expIdx].projects = e.target.value;
                                      setSeekerExperiences(updated);
                                    }}
                                    placeholder="Key deliverables, architected systems, outcomes, and metrics..."
                                    className="w-full bg-white dark:bg-slate-850 border border-gray-200 dark:border-slate-700 rounded-lg p-2 text-xs font-semibold text-gray-900 dark:text-white outline-none focus:border-blue-500 resize-none"
                                  />
                                </div>

                                <div>
                                  <label className="text-[9.5px] font-bold text-gray-450 uppercase tracking-wide block mb-1">Tech Skills & Tools Used (comma separated)</label>
                                  <input
                                    type="text"
                                    value={exp.techSkills.join(', ')}
                                    onChange={(e) => {
                                      const updated = [...seekerExperiences];
                                      updated[expIdx].techSkills = e.target.value.split(',').map(s => s.trim()).filter(Boolean);
                                      setSeekerExperiences(updated);
                                    }}
                                    placeholder="e.g. Articulate Storyline, Figma, LMS, SCORM / xAPI, Adobe Creative Cloud"
                                    className="w-full bg-white dark:bg-slate-850 border border-gray-200 dark:border-slate-700 rounded-lg p-2 text-xs font-semibold text-gray-900 dark:text-white outline-none focus:border-blue-500"
                                  />
                                  {exp.techSkills.length > 0 && (
                                    <div className="flex flex-wrap gap-1 mt-2">
                                      {exp.techSkills.map((ts, tidx) => (
                                        <span key={tidx} className="text-[9.5px] font-bold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 px-2 py-0.5 rounded-md border border-emerald-200 dark:border-emerald-900/30">
                                          {ts}
                                        </span>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Education Row */}
                        <div className="pt-3 border-t border-gray-150 dark:border-slate-800">
                          <label className="text-[10px] font-bold text-gray-450 uppercase tracking-wide block mb-1">Extracted Education & Degree</label>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <div className="sm:col-span-2">
                              <input 
                                type="text" 
                                value={seekerEducation.degree} 
                                onChange={(e) => setSeekerEducation({ ...seekerEducation, degree: e.target.value })} 
                                placeholder="e.g. M.S. in Instructional Systems & Design"
                                className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-lg p-2.5 text-xs font-semibold text-gray-900 dark:text-white outline-none focus:border-blue-500 transition-colors"
                              />
                            </div>
                            <div>
                              <input 
                                type="text" 
                                value={seekerEducation.institution} 
                                onChange={(e) => setSeekerEducation({ ...seekerEducation, institution: e.target.value })} 
                                placeholder="e.g. Univ. of Texas at Austin"
                                className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-lg p-2.5 text-xs font-semibold text-gray-900 dark:text-white outline-none focus:border-blue-500 transition-colors"
                              />
                            </div>
                          </div>
                        </div>

                        {/* Core Skills */}
                        <div className="pt-3 border-t border-gray-150 dark:border-slate-800">
                          <label className="text-[10px] font-bold text-gray-450 uppercase tracking-wide block mb-1">Detected Core Skills (comma separated)</label>
                          <input 
                            type="text" 
                            value={seekerSkills.join(', ')} 
                            onChange={(e) => setSeekerSkills(e.target.value.split(',').map(s => s.trim()).filter(Boolean))} 
                            className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-lg p-2.5 text-xs font-semibold text-gray-900 dark:text-white outline-none focus:border-blue-500 transition-colors"
                            placeholder="e.g. Instructional Design, Articulate Storyline, Figma, LMS Platforms"
                          />
                          {seekerSkills.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 mt-2.5">
                              {seekerSkills.map((sk, idx) => (
                                <span key={idx} className="text-[10px] font-semibold bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 px-2 py-0.5 rounded-md border border-blue-100 dark:border-blue-900/30">
                                  {sk}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Save / Done button at bottom of edit mode */}
                        <div className="pt-3 border-t border-gray-150 dark:border-slate-800 flex justify-end">
                          <button
                            type="button"
                            onClick={() => setIsEditingExtractedDetails(false)}
                            className="text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-xl flex items-center gap-1.5 cursor-pointer shadow-sm transition"
                          >
                            <Check className="h-4 w-4" />
                            <span>Save & Close Editor</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                <div className="mt-8 flex justify-between">
                  <button
                    type="button"
                    onClick={() => setTermsAgreed(false)}
                    className="px-4 py-2.5 rounded-xl font-bold font-sans text-xs flex items-center gap-1.5 text-gray-500 dark:text-gray-400 hover:text-gray-700 cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Terms
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      if (seekerResume) {
                        setStep(3);
                      }
                    }}
                    disabled={!seekerResume}
                    className={`px-5 py-2.5 rounded-xl font-bold font-sans text-xs flex items-center gap-1.5 transition duration-150 shadow-sm ${
                      seekerResume 
                        ? 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer' 
                        : 'bg-gray-100 dark:bg-slate-800 text-gray-400 dark:text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    Next: Preferences & Visa
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================== SUB-STEP 2: PREFERENCES, COMPENSATION, LOCATION & VISA ==================== */}
        {step === 3 && (
          <div className="w-full animate-fade-in space-y-5">
            <div className="text-center">
              <h4 className="text-lg font-extrabold text-gray-900 dark:text-white font-display">Target Preferences & Work Authorization</h4>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 max-w-lg mx-auto">
                We've pre-filled details from your resume. Specify your desired compensation, work setting, and legal work authorization.
              </p>
            </div>

            <div className="space-y-4">
              {/* Card 1: Target Role & Compensation */}
              <div className="border border-gray-200 dark:border-slate-800 rounded-2xl p-4 bg-white dark:bg-[#12161A] shadow-xs space-y-3.5">
                <div className="flex items-center justify-between border-b border-gray-100 dark:border-slate-800/80 pb-2.5">
                  <div className="flex items-center gap-2">
                    <div className="h-6 w-6 rounded-lg bg-blue-50 dark:bg-blue-950/40 flex items-center justify-center text-blue-600 dark:text-blue-400">
                      <Briefcase className="h-3.5 w-3.5" />
                    </div>
                    <span className="text-xs font-bold text-gray-900 dark:text-white font-sans">Role & Compensation</span>
                  </div>
                  <span className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                    <Check className="h-3 w-3" /> Auto-extracted
                  </span>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wide mb-1">
                    Target Job Title *
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-3.5 flex items-center text-gray-400">
                      <Briefcase className="h-4 w-4" />
                    </span>
                    <input
                      type="text"
                      placeholder="e.g. Instructional Designer or Full Stack Engineer"
                      value={targetJobTitle}
                      onChange={(e) => setTargetJobTitle(e.target.value)}
                      className="w-full text-xs pl-10 pr-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 text-gray-900 dark:text-white outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-500 font-sans font-medium"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-0.5">
                  {/* Years of Experience */}
                  <div>
                    <label className="block text-[11px] font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wide mb-1">
                      Years of Experience (YOE) *
                    </label>
                    <div className="relative flex items-center">
                      <button
                        type="button"
                        onClick={() => {
                          const val = Math.max(0, (parseInt(targetExperience) || 0) - 1);
                          setTargetExperience(val.toString());
                        }}
                        className="absolute left-1.5 h-7 w-7 rounded-lg bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 text-gray-700 dark:text-gray-300 font-bold flex items-center justify-center cursor-pointer text-sm select-none"
                      >
                        -
                      </button>
                      <input
                        type="number"
                        min="0"
                        max="50"
                        placeholder="e.g. 6"
                        value={targetExperience}
                        onChange={(e) => setTargetExperience(e.target.value)}
                        className="w-full text-center text-xs font-bold py-2.5 px-10 rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 text-gray-900 dark:text-white outline-none focus:border-blue-600 font-mono"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const val = Math.min(50, (parseInt(targetExperience) || 0) + 1);
                          setTargetExperience(val.toString());
                        }}
                        className="absolute right-1.5 h-7 w-7 rounded-lg bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 text-gray-700 dark:text-gray-300 font-bold flex items-center justify-center cursor-pointer text-sm select-none"
                      >
                        +
                      </button>
                    </div>
                    <div className="flex items-center justify-between gap-1 mt-1.5 select-none">
                      {['1', '3', '5', '8', '10+'].map((preset) => {
                        const isPresetActive = preset === '10+' 
                          ? (parseInt(targetExperience, 10) || 0) >= 10 
                          : targetExperience === preset;
                        return (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => setTargetExperience(preset.replace('+', ''))}
                            className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-md border transition cursor-pointer ${
                              isPresetActive
                                ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                                : 'bg-gray-50 dark:bg-slate-900 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-slate-800 hover:border-blue-400'
                            }`}
                          >
                            {preset === '1' ? '1 yr' : `${preset} yrs`}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Desired Compensation */}
                  <div>
                    <label className="block text-[11px] font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wide mb-1">
                      Desired Compensation (Candidate Preference)
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-3.5 flex items-center justify-center font-bold text-xs text-emerald-600 dark:text-emerald-400 select-none">
                        {REGIONS_DATA[seekerCountry]?.currencySymbol || '$'}
                      </span>
                      <input
                        type="text"
                        placeholder={REGIONS_DATA[seekerCountry]?.compPlaceholder || "e.g. $130,000 / yr or $70/hr"}
                        value={targetBasePay}
                        onChange={(e) => setTargetBasePay(e.target.value)}
                        className="w-full text-xs pl-11 pr-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 text-gray-900 dark:text-white outline-none focus:border-blue-600 font-sans font-medium"
                      />
                    </div>
                    <p className="text-[10px] text-gray-400 dark:text-gray-500 mt-1.5 px-0.5">
                      Target annual base compensation or contract billing rate ({REGIONS_DATA[seekerCountry]?.currencySymbol})
                    </p>
                  </div>
                </div>
              </div>

              {/* Card 2: Location & Work Setting */}
              <div className="border border-gray-200 dark:border-slate-800 rounded-2xl p-4 bg-white dark:bg-[#12161A] shadow-xs space-y-3.5">
                <div className="flex items-center justify-between border-b border-gray-100 dark:border-slate-800/80 pb-2.5">
                  <div className="flex items-center gap-2">
                    <div className="h-6 w-6 rounded-lg bg-blue-50 dark:bg-blue-950/40 flex items-center justify-center text-blue-600 dark:text-blue-400">
                      <MapPin className="h-3.5 w-3.5" />
                    </div>
                    <span className="text-xs font-bold text-gray-900 dark:text-white font-sans">Location & Work Mobility</span>
                  </div>
                  <span className="text-[10px] font-semibold text-gray-500 dark:text-gray-400 flex items-center gap-1">
                    <span className="text-xs">{REGIONS_DATA[seekerCountry]?.flag}</span>
                    {seekerCity && seekerState ? `${seekerCity}, ${seekerState} (${seekerCountry})` : seekerCountry}
                  </span>
                </div>

                {/* Location Cascading Selectors: Country, State, City */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-[11px] font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wide">
                      Talent Location & Market *
                    </label>
                    <span className="text-[10px] font-medium text-gray-400 dark:text-gray-500">
                      {REGIONS_DATA[seekerCountry]?.requiresWorkVisa 
                        ? 'Requires Work Authorization' 
                        : 'Domestic Market (No Work Visa Required)'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-left">
                    {/* Country Selector Dropdown */}
                    <div>
                      <label className="block text-[10.5px] font-bold text-gray-500 dark:text-gray-400 mb-1">
                        Country *
                      </label>
                      <div className="relative">
                        <select
                          value={seekerCountry}
                          onChange={(e) => handleCountryChange(e.target.value)}
                          className="w-full text-xs pl-3 pr-8 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 text-gray-950 dark:text-white font-semibold outline-none focus:border-blue-600 cursor-pointer appearance-none shadow-2xs transition"
                        >
                          {Object.keys(REGIONS_DATA).map((countryKey) => {
                            const config = REGIONS_DATA[countryKey];
                            return (
                              <option key={countryKey} value={countryKey} className="bg-white dark:bg-slate-900 text-gray-900 dark:text-white">
                                {config.flag}  {config.name}
                              </option>
                            );
                          })}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400 pointer-events-none" />
                      </div>
                    </div>

                    {/* State / Province Selector */}
                    <div>
                      <label className="block text-[10.5px] font-bold text-gray-500 dark:text-gray-400 mb-1">
                        State / Province *
                      </label>
                      <div className="relative">
                        <select
                          value={seekerState}
                          onChange={(e) => {
                            const newState = e.target.value;
                            setSeekerState(newState);
                            const cities = REGIONS_DATA[seekerCountry]?.states[newState] || [];
                            setSeekerCity(cities[0] || '');
                          }}
                          className="w-full text-xs pl-3 pr-8 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 text-gray-950 dark:text-white font-medium outline-none focus:border-blue-600 cursor-pointer appearance-none shadow-2xs transition"
                        >
                          <option value="">Select State / Region</option>
                          {Object.keys(REGIONS_DATA[seekerCountry]?.states || {}).map((st) => (
                            <option key={st} value={st} className="bg-white dark:bg-slate-900 text-gray-900 dark:text-white">{st}</option>
                          ))}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400 pointer-events-none" />
                      </div>
                    </div>

                    {/* City Selector */}
                    <div>
                      <label className="block text-[10.5px] font-bold text-gray-500 dark:text-gray-400 mb-1">
                        City *
                      </label>
                      <div className="relative">
                        <select
                          value={seekerCity}
                          onChange={(e) => setSeekerCity(e.target.value)}
                          disabled={!seekerState}
                          className="w-full text-xs pl-3 pr-8 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 text-gray-950 dark:text-white font-medium outline-none focus:border-blue-600 disabled:opacity-50 cursor-pointer appearance-none shadow-2xs transition"
                        >
                          <option value="">Select City</option>
                          {seekerState && (REGIONS_DATA[seekerCountry]?.states[seekerState] || []).map((cty) => (
                            <option key={cty} value={cty} className="bg-white dark:bg-slate-900 text-gray-900 dark:text-white">{cty}</option>
                          ))}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400 pointer-events-none" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Unified Work Arrangement & Relocation Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-0.5">
                  {/* Work Arrangement */}
                  <div className="flex items-center justify-between p-2.5 bg-gray-50 dark:bg-slate-900/40 border border-gray-150 dark:border-slate-800 rounded-xl">
                    <span className="text-[11px] font-bold text-gray-700 dark:text-gray-300">Arrangement</span>
                    <div className="flex gap-1">
                      {(['Remote', 'Hybrid', 'Onsite'] as const).map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setPreferredWorkStyle(mode)}
                          className={`text-[10px] font-bold px-2.5 py-1 rounded-lg transition cursor-pointer ${
                            preferredWorkStyle === mode
                              ? 'bg-blue-600 text-white shadow-xs'
                              : 'bg-white dark:bg-slate-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100'
                          }`}
                        >
                          {mode}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Relocation Toggle */}
                  <div className="flex items-center justify-between p-2.5 bg-gray-50 dark:bg-slate-900/40 border border-gray-150 dark:border-slate-800 rounded-xl">
                    <div>
                      <span className="text-[11px] font-bold text-gray-700 dark:text-gray-300 block leading-tight">Willing to Relocate</span>
                      <span className="text-[9.5px] text-gray-400 dark:text-gray-500">Open to new cities</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSeekerRelocate(!seekerRelocate)}
                      className={`relative inline-flex h-5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                        seekerRelocate ? 'bg-blue-600' : 'bg-gray-300 dark:bg-slate-700'
                      }`}
                    >
                      <span className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-xs ring-0 transition duration-200 ease-in-out ${
                        seekerRelocate ? 'translate-x-5' : 'translate-x-0'
                      }`} />
                    </button>
                  </div>
                </div>
              </div>

              {/* ==================== CARD 3: DYNAMIC WORK AUTHORIZATION VS VISA CHECK ==================== */}
              {REGIONS_DATA[seekerCountry]?.requiresWorkVisa ? (
                /* COUNTRY / REGION REQUIRES WORK VISA */
                <div className="border border-gray-200 dark:border-slate-800 rounded-2xl p-4 bg-white dark:bg-[#12161A] shadow-xs space-y-3">
                  <div className="flex items-center justify-between border-b border-gray-100 dark:border-slate-800/80 pb-2.5">
                    <div className="flex items-center gap-2">
                      <div className="h-6 w-6 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                        <ShieldCheck className="h-3.5 w-3.5" />
                      </div>
                      <span className="text-xs font-bold text-gray-900 dark:text-white font-sans">Work Authorization & Visa Status *</span>
                    </div>
                    <span className="text-[10px] font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-full flex items-center gap-1">
                      <span>{REGIONS_DATA[seekerCountry]?.flag}</span>
                      <span>{REGIONS_DATA[seekerCountry]?.visaBadgeText || `${seekerCountry} Work Eligibility Required`}</span>
                    </span>
                  </div>

                  <p className="text-[11px] text-gray-500 dark:text-gray-400 leading-normal">
                    {REGIONS_DATA[seekerCountry]?.visaPromptText || `Employment in ${seekerState ? `${seekerState}, ${seekerCountry}` : seekerCountry} requires legal work authorization. Select your current status:`}
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 pt-0.5 select-none">
                    {(REGIONS_DATA[seekerCountry]?.visaOptions || ['Citizen', 'Permanent Resident', 'Work Visa', 'Sponsorship Needed']).map((subtag) => {
                      const isSelected = selectedVisaStatus === subtag;
                      return (
                        <button
                          key={subtag}
                          type="button"
                          onClick={() => setSelectedVisaStatus(subtag)}
                          className={`px-3 py-2 rounded-xl text-xs font-bold transition duration-150 border cursor-pointer text-center ${
                            isSelected
                              ? 'bg-blue-600 border-blue-600 text-white shadow-xs'
                              : 'bg-white dark:bg-slate-900/60 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-slate-800 hover:border-blue-400'
                          }`}
                        >
                          {isSelected && <span className="mr-1 text-[10px]">✓</span>}
                          {subtag}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                /* DOMESTIC SETUP (INDIA / GLOBAL REMOTE): DOES NOT REQUIRE VISA -> CHECK IF THEY HAVE A VISA FOR TRAVEL/SPONSORSHIP */
                <div className="border border-gray-200 dark:border-slate-800 rounded-2xl p-4 bg-white dark:bg-[#12161A] shadow-xs space-y-3.5">
                  <div className="flex items-center justify-between border-b border-gray-100 dark:border-slate-800/80 pb-2.5">
                    <div className="flex items-center gap-2">
                      <div className="h-6 w-6 rounded-lg bg-blue-50 dark:bg-blue-950/40 flex items-center justify-center text-blue-600 dark:text-blue-400">
                        <Globe className="h-3.5 w-3.5" />
                      </div>
                      <span className="text-xs font-bold text-gray-900 dark:text-white font-sans">
                        Work Visa & International Travel Status
                      </span>
                    </div>
                    <span className="text-[10px] font-semibold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/40 px-2 py-0.5 rounded-full flex items-center gap-1">
                      <span>{REGIONS_DATA[seekerCountry]?.flag}</span>
                      <span>{REGIONS_DATA[seekerCountry]?.visaBadgeText || `${seekerCountry} Domestic Setup`}</span>
                    </span>
                  </div>

                  <div className="bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200/60 dark:border-emerald-900/30 rounded-xl p-3 flex items-start gap-2.5 text-left">
                    <CheckCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <div className="text-[11px] text-emerald-900 dark:text-emerald-200 leading-relaxed">
                      <strong>Authorized for Domestic Employment:</strong> In {seekerState ? `${seekerState}, ${seekerCountry}` : seekerCountry}, local employment does not require a work visa for domestic citizens. Check below if you hold a valid international visa or travel passport for cross-border / onsite opportunities:
                    </div>
                  </div>

                  <div className="space-y-2.5 pt-0.5 select-none">
                    {/* Option 1: Domestic only (No visa needed) */}
                    <div
                      onClick={() => {
                        setIndiaVisaHolding('domestic');
                        setSelectedVisaStatus(`Authorized in ${seekerCountry} (Domestic)`);
                      }}
                      className={`p-3 rounded-xl border text-left cursor-pointer transition flex items-start gap-3 ${
                        indiaVisaHolding === 'domestic'
                          ? 'border-blue-600 bg-blue-50/40 dark:bg-blue-950/30 ring-1 ring-blue-500'
                          : 'border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 hover:border-gray-300'
                      }`}
                    >
                      <div className={`mt-0.5 h-4 w-4 rounded-full border flex items-center justify-center shrink-0 ${
                        indiaVisaHolding === 'domestic'
                          ? 'border-blue-600 bg-blue-600 text-white text-[9px] font-bold'
                          : 'border-gray-300 dark:border-slate-700'
                      }`}>
                        {indiaVisaHolding === 'domestic' && '✓'}
                      </div>
                      <div>
                        <h5 className="text-xs font-bold text-gray-900 dark:text-white">
                          Authorized to Work in {seekerCountry} (Domestic Only)
                        </h5>
                        <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5 leading-normal">
                          No international visa held. Fully authorized for all domestic and offshore remote positions within {seekerCountry}.
                        </p>
                      </div>
                    </div>

                    {/* Option 2: Yes, hold a valid international visa */}
                    <div
                      onClick={() => {
                        setIndiaVisaHolding('has_visa');
                        setSelectedVisaStatus(indiaVisaType);
                      }}
                      className={`p-3 rounded-xl border text-left cursor-pointer transition flex flex-col gap-2.5 ${
                        indiaVisaHolding === 'has_visa'
                          ? 'border-blue-600 bg-blue-50/40 dark:bg-blue-950/30 ring-1 ring-blue-500'
                          : 'border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`mt-0.5 h-4 w-4 rounded-full border flex items-center justify-center shrink-0 ${
                          indiaVisaHolding === 'has_visa'
                            ? 'border-blue-600 bg-blue-600 text-white text-[9px] font-bold'
                            : 'border-gray-300 dark:border-slate-700'
                        }`}>
                          {indiaVisaHolding === 'has_visa' && '✓'}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h5 className="text-xs font-bold text-gray-900 dark:text-white">
                              Yes — I Hold a Valid International Work / Travel Visa
                            </h5>
                            <span className="text-[9.5px] font-bold px-2 py-0.5 rounded-md bg-purple-100 dark:bg-purple-950/50 text-purple-700 dark:text-purple-300">
                              Global Ready
                            </span>
                          </div>
                          <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5 leading-normal">
                            Possess a stamped/active visa allowing onsite travel, business conferences, or international client deputation.
                          </p>
                        </div>
                      </div>

                      {/* Sub-selector for International Visa Type when active */}
                      {indiaVisaHolding === 'has_visa' && (
                        <div className="pt-2 pl-7 border-t border-blue-150/80 dark:border-slate-800/80">
                          <span className="text-[10.5px] font-bold text-gray-600 dark:text-gray-300 block mb-1.5">
                            Select Your Valid International Visa:
                          </span>
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                            {[
                              'US B1/B2 (Business Travel)',
                              'US H-1B (Valid Stamp)',
                              'US L-1 (Intracompany)',
                              'Canada Work Permit',
                              'UK / EU Work Visa',
                              'Other Global Visa'
                            ].map((vType) => {
                              const isSelected = indiaVisaType === vType;
                              return (
                                <button
                                  key={vType}
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setIndiaVisaType(vType);
                                    setSelectedVisaStatus(vType);
                                  }}
                                  className={`text-[10px] font-bold py-1.5 px-2 rounded-lg border transition text-center cursor-pointer ${
                                    isSelected
                                      ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                                      : 'bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-slate-700 hover:border-blue-400'
                                  }`}
                                >
                                  {isSelected && <span className="mr-1">✓</span>}
                                  {vType}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Option 3: Valid passport only (sponsorship ready) */}
                    <div
                      onClick={() => {
                        setIndiaVisaHolding('passport_ready');
                        setSelectedVisaStatus('Valid Passport (Travel & Sponsorship Ready)');
                      }}
                      className={`p-3 rounded-xl border text-left cursor-pointer transition flex items-start gap-3 ${
                        indiaVisaHolding === 'passport_ready'
                          ? 'border-blue-600 bg-blue-50/40 dark:bg-blue-950/30 ring-1 ring-blue-500'
                          : 'border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 hover:border-gray-300'
                      }`}
                    >
                      <div className={`mt-0.5 h-4 w-4 rounded-full border flex items-center justify-center shrink-0 ${
                        indiaVisaHolding === 'passport_ready'
                          ? 'border-blue-600 bg-blue-600 text-white text-[9px] font-bold'
                          : 'border-gray-300 dark:border-slate-700'
                      }`}>
                        {indiaVisaHolding === 'passport_ready' && '✓'}
                      </div>
                      <div>
                        <h5 className="text-xs font-bold text-gray-900 dark:text-white">
                          Valid Passport Only (Ready for Sponsorship & Deputation)
                        </h5>
                        <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5 leading-normal">
                          No active foreign visa currently, but have a valid passport and am open to international travel or employer sponsorship.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Navigation Buttons */}
            <div className="mt-8 flex justify-between pt-4 border-t border-gray-100 dark:border-slate-800/80">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="px-4 py-2.5 rounded-xl font-bold font-sans text-xs flex items-center gap-1.5 text-gray-500 hover:text-gray-700 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </button>

              <button
                type="button"
                onClick={() => {
                  if (targetJobTitle && targetExperience && seekerState && seekerCity && selectedVisaStatus) {
                    setStep(4);
                  }
                }}
                disabled={!targetJobTitle || !targetExperience || !seekerState || !seekerCity || !selectedVisaStatus}
                className={`px-5 py-2.5 rounded-xl font-bold font-sans text-xs flex items-center gap-1.5 transition duration-150 shadow-sm ${
                  targetJobTitle && targetExperience && seekerState && seekerCity && selectedVisaStatus
                    ? 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer'
                    : 'bg-gray-100 dark:bg-slate-800 text-gray-400 dark:text-slate-500 cursor-not-allowed'
                }`}
              >
                Next: Skills & Review
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* ==================== SUB-STEP 3: SKILLS & EXECUTIVE PROFILE REVIEW ==================== */}
        {step === 4 && (
          <div className="w-full animate-fade-in space-y-5">
            <div className="text-center">
              <h4 className="text-lg font-extrabold text-gray-900 dark:text-white font-display">Skills & Executive Profile Review</h4>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 max-w-lg mx-auto">
                Review your core skills and preview how recruiters and hiring managers will see your candidate profile.
              </p>
            </div>

            <div className="space-y-4">
              {/* Skills Tag Cloud */}
              <div className="border border-gray-200 dark:border-slate-800 rounded-2xl p-4 bg-white dark:bg-[#12161A] shadow-xs space-y-3">
                <div className="flex items-center justify-between border-b border-gray-100 dark:border-slate-800/80 pb-2.5">
                  <div className="flex items-center gap-2">
                    <div className="h-6 w-6 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                      <Sparkles className="h-3.5 w-3.5" />
                    </div>
                    <span className="text-xs font-bold text-gray-900 dark:text-white font-sans">Core Skills & Tags</span>
                  </div>
                  <span className="text-[10.5px] font-mono font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 px-2 py-0.5 rounded-full">
                    {seekerSkills.length} Skills Listed
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto pr-1">
                  {seekerSkills.map((sk) => (
                    <span 
                      key={sk} 
                      className="inline-flex items-center gap-1.5 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold px-3 py-1 rounded-full border border-emerald-100/60 dark:border-emerald-900/20"
                    >
                      {sk}
                      <button 
                        type="button" 
                        onClick={() => removeSeekerSkill(sk)}
                        className="text-emerald-500 hover:text-emerald-700 cursor-pointer font-bold shrink-0 text-xs"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                  {seekerSkills.length === 0 && (
                    <span className="text-xs text-gray-400 dark:text-gray-500">No skills added yet. Add at least one skill to proceed.</span>
                  )}
                </div>

                {/* Add More Skills Input */}
                <div className="pt-1">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Type a skill (e.g. Figma, Articulate, Java) and press Enter"
                      value={skillInput}
                      onChange={(e) => setSkillInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          addSeekerSkill();
                        }
                      }}
                      className="flex-1 text-xs px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 text-gray-900 dark:text-white outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-500"
                    />
                    <button
                      onClick={addSeekerSkill}
                      type="button"
                      className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl cursor-pointer flex items-center gap-1 transition shrink-0"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Add
                    </button>
                  </div>
                </div>

                {/* Suggested Chips */}
                <div className="pt-1 border-t border-gray-100 dark:border-slate-800/80">
                  <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500 block mb-1.5 font-sans select-none">
                    Suggested for {targetJobTitle || 'your role'}:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {['Figma', 'UI/UX Design', 'eLearning', 'Articulate Storyline', 'Adobe CC', 'HTML5', 'Curriculum Design', 'Instructional Systems', 'SCORM / xAPI', 'LMS Architecture'].map((item) => {
                      const isAdded = seekerSkills.includes(item);
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => {
                            if (!isAdded) {
                              setSeekerSkills([...seekerSkills, item]);
                            }
                          }}
                          disabled={isAdded}
                          className={`text-[10px] font-semibold px-2.5 py-1 rounded-full border transition select-none cursor-pointer ${
                            isAdded
                              ? 'bg-gray-100 dark:bg-slate-800 text-gray-400 border-transparent cursor-default'
                              : 'bg-gray-50 dark:bg-slate-900 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-slate-800 hover:border-blue-400'
                          }`}
                        >
                          + {item}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Simplified Profile Publishing Summary */}
              <div className="border border-gray-200 dark:border-slate-800 rounded-2xl p-4 bg-gray-50/50 dark:bg-slate-900/40 text-left shadow-2xs">
                <div className="flex items-center justify-between border-b border-gray-200/70 dark:border-slate-800/80 pb-2.5 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    <span className="text-xs font-bold text-gray-800 dark:text-gray-200 uppercase tracking-wide font-sans">
                      Profile Publishing Summary
                    </span>
                  </div>
                  <span className="text-[10px] font-semibold text-gray-500 dark:text-gray-400">
                    Ready to Launch
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="h-10 w-10 rounded-xl bg-blue-600 text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-2xs">
                      {fullNameInput ? fullNameInput.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() : 'SK'}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h5 className="font-bold text-sm text-gray-950 dark:text-white truncate">
                          {fullNameInput || 'Surendra Kumar'}
                        </h5>
                        <span className="text-[10px] font-semibold bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 px-2 py-0.5 rounded-md border border-blue-200/50 dark:border-blue-900/40">
                          {targetJobTitle || 'Instructional Designer'}
                        </span>
                      </div>
                      <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5 flex items-center gap-2 flex-wrap">
                        <span>
                          {seekerCity && seekerState 
                            ? `${seekerCity}, ${seekerState}` 
                            : (REGIONS_DATA[seekerCountry]?.name || seekerCountry)}
                        </span>
                        <span>•</span>
                        <span className="inline-flex items-center gap-1 font-medium text-gray-700 dark:text-gray-300">
                          <span>{REGIONS_DATA[seekerCountry]?.flag}</span>
                          <span>{seekerCountry}</span>
                        </span>
                        <span>•</span>
                        <span className="font-semibold text-blue-600 dark:text-blue-400">{preferredWorkStyle}</span>
                        {seekerRelocate && (
                          <>
                            <span>•</span>
                            <span className="text-purple-600 dark:text-purple-400 font-semibold">Open to Relocate</span>
                          </>
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 shrink-0 self-start sm:self-center">
                    <span className="text-[10.5px] font-bold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 px-2.5 py-1 rounded-lg border border-emerald-200/60 dark:border-emerald-900/30">
                      ✓ {selectedVisaStatus || (REGIONS_DATA[seekerCountry]?.requiresWorkVisa ? (REGIONS_DATA[seekerCountry]?.visaOptions?.[0] || 'Work Authorized') : `Authorized in ${seekerCountry} (Domestic)`)}
                    </span>
                    <span className="text-[10.5px] font-bold bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-300 px-2.5 py-1 rounded-lg border border-gray-200 dark:border-slate-700">
                      {targetExperience || '6'} Yrs Exp
                    </span>
                    <span className="text-[10.5px] font-bold bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-300 px-2.5 py-1 rounded-lg border border-gray-200 dark:border-slate-700">
                      {targetBasePay || REGIONS_DATA[seekerCountry]?.defaultComp || '$130,000 / yr'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex justify-between pt-4 border-t border-gray-100 dark:border-slate-800/80">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="px-4 py-2.5 rounded-xl font-bold font-sans text-xs flex items-center gap-1.5 text-gray-500 hover:text-gray-700 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </button>

              <button
                type="button"
                onClick={triggerProfileFinished}
                disabled={seekerSkills.length === 0}
                className={`px-6 py-2.5 rounded-xl font-bold font-sans text-xs flex items-center gap-1.5 transition duration-150 shadow-sm ${
                  seekerSkills.length > 0
                    ? 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer'
                    : 'bg-gray-100 dark:bg-slate-800 text-gray-400 dark:text-slate-500 cursor-not-allowed'
                }`}
              >
                Complete & Launch Profile
                <Check className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
        </div>
      </div>
    );
  };

  // ==========================================
  // RECRUITER STEPPED ONBOARDING FLOW
  // ==========================================
  const renderRecruiterFlow = () => {
    // Step 2 = Company Core
    // Step 3 = Sourcing Profile
    // Step 4 = OTP Verification

    const activeStepIndex = step - 2 + 1;

    return (
      <div className="animate-fade-in text-left flex flex-col md:flex-row gap-6 md:gap-8 w-full">
        {/* Vertical Progress Steps Sidebar */}
        <div className="w-full md:w-48 shrink-0 select-none md:sticky top-28 self-start z-10">
          <div className="flex flex-col gap-4">
            {[
              { id: 1, label: 'Company Core' },
              { id: 2, label: 'Sourcing' },
              { id: 3, label: 'Verification' },
            ].map((item) => {
              const isCompleted = activeStepIndex > item.id;
              const isActive = activeStepIndex === item.id;
              return (
                <div key={item.id} className="flex items-center gap-3">
                  <div className={`h-8 w-8 shrink-0 rounded-full flex items-center justify-center text-xs font-bold z-10 transition duration-300 ${
                    isCompleted 
                      ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/10' 
                      : isActive 
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20' 
                      : 'bg-gray-100 dark:bg-slate-800 text-gray-400 dark:text-slate-500'
                  }`}>
                    {isCompleted ? <Check className="h-4 w-4 stroke-[3]" /> : item.id}
                  </div>
                  <span className={`text-xs font-bold font-sans transition ${
                    isActive ? 'text-blue-600 dark:text-blue-400' : 'text-gray-400 dark:text-gray-550'
                  }`}>
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
        
        {/* Main Content Area */}
        <div className="flex-1 w-full min-w-0">

        {/* ==================== SUB-STEP 1: CORPORATE REQUISITE AGREEMENT & CO. INFO ==================== */}
        {step === 2 && (
          <div className="w-full space-y-5">
            <div className="text-center">
              <h4 className="text-lg font-extrabold text-gray-900 dark:text-white font-display">Corporate Sourcing Validation</h4>
              <p className="text-xs text-gray-500 dark:text-gray-450 mt-1">
                We synchronize direct talent hotlists. Confirm your company size and profile credentials to establish verified employer badges.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold text-gray-550 dark:text-gray-450 uppercase tracking-wide mb-1.5">Company Name *</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-3.5 flex items-center text-gray-400">
                    <Building className="h-4 w-4" />
                  </span>
                  <input
                    type="text"
                    placeholder="e.g. Acetech Group Corp"
                    value={recruiterCompanyName}
                    onChange={(e) => setRecruiterCompanyName(e.target.value)}
                    className="w-full text-xs pl-10 pr-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#12161A] text-gray-900 dark:text-white outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-gray-550 dark:text-gray-450 uppercase tracking-wide mb-1.5">Company Size *</label>
                  <select
                    value={recruiterCompanySize}
                    onChange={(e) => setRecruiterCompanySize(e.target.value)}
                    className="w-full text-xs px-3 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#12161A] text-gray-950 dark:text-white outline-none focus:border-blue-600"
                  >
                    <option value="">Select Size</option>
                    <option value="1-10 employees">1-10 employees</option>
                    <option value="11-50 employees">11-50 employees</option>
                    <option value="51-200 employees">51-200 employees</option>
                    <option value="201-500 employees">201-500 employees</option>
                    <option value="501-1000 employees">501-1000 employees</option>
                    <option value="1000+ employees">1000+ employees</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-550 dark:text-gray-450 uppercase tracking-wide mb-1.5">Company Industry *</label>
                  <select
                    value={recruiterIndustry}
                    onChange={(e) => setRecruiterIndustry(e.target.value)}
                    className="w-full text-xs px-3 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#12161A] text-gray-950 dark:text-white outline-none focus:border-blue-600"
                  >
                    <option value="">Select Industry</option>
                    <option value="Staffing & Recruiting">Staffing & Recruiting</option>
                    <option value="Information Technology">Information Technology</option>
                    <option value="Financial Services">Financial Services</option>
                    <option value="Healthcare">Healthcare</option>
                    <option value="Telecommunications">Telecommunications</option>
                    <option value="Retail">Retail</option>
                    <option value="Manufacturing">Manufacturing</option>
                    <option value="Consulting">Consulting</option>
                    <option value="Automotive">Automotive</option>
                    <option value="E-Learning">E-Learning</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-550 dark:text-gray-450 uppercase tracking-wide mb-1.5">Company Website *</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-3.5 flex items-center text-gray-400">
                    <Globe className="h-4 w-4" />
                  </span>
                  <input
                    type="text"
                    placeholder="e.g. www.acetechgroup.com"
                    value={recruiterWebsite}
                    onChange={(e) => setRecruiterWebsite(e.target.value)}
                    className="w-full text-xs pl-10 pr-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#12161A] text-gray-900 dark:text-white outline-none focus:border-blue-600"
                  />
                </div>
              </div>
            </div>

            <div className="mt-8 flex justify-between pt-4">
              <button
                onClick={() => setStep(1)}
                className="px-4 py-2.5 rounded-xl font-bold font-sans text-xs flex items-center gap-1.5 text-gray-500 hover:text-gray-700"
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </button>

              <button
                onClick={() => {
                  if (recruiterCompanyName && recruiterCompanySize && recruiterWebsite && recruiterIndustry) {
                    setStep(3);
                  }
                }}
                disabled={!recruiterCompanyName || !recruiterCompanySize || !recruiterWebsite || !recruiterIndustry}
                className={`px-5 py-2.5 rounded-xl font-bold font-sans text-xs flex items-center gap-1.5 transition duration-150 shadow-sm ${
                  recruiterCompanyName && recruiterCompanySize && recruiterWebsite && recruiterIndustry
                    ? 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer'
                    : 'bg-gray-100 dark:bg-slate-800 text-gray-400 dark:text-slate-500 cursor-not-allowed'
                }`}
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* ==================== SUB-STEP 2: SOURCING PREFERENCES ==================== */}
        {step === 3 && (
          <div className="w-full space-y-5">
            <div className="text-center">
              <h4 className="text-lg font-extrabold text-gray-900 dark:text-white font-display">Candidate Profile Requirements</h4>
              <p className="text-xs text-gray-500 dark:text-gray-450 mt-1">
                Tell us which roles you hire for frequently. Kyconnect AI will construct real-time matches on your feed.
              </p>
            </div>

            <div className="space-y-4">
              <div className="border border-gray-150 dark:border-slate-800 rounded-xl p-3.5 bg-white dark:bg-[#12161A]">
                <span className="text-[10px] font-bold text-gray-400 dark:text-gray-550 block mb-2 font-mono uppercase tracking-wide">Frequent Job Requirements</span>
                <div className="flex flex-wrap gap-1.5">
                  {recruiterRoles.map((role) => (
                    <span 
                      key={role} 
                      className="inline-flex items-center gap-1.5 bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 text-[11px] font-bold px-3 py-1 rounded-full border border-blue-100/60 dark:border-blue-900/20"
                    >
                      {role}
                      <button 
                        type="button" 
                        onClick={() => removeRecruiterRole(role)}
                        className="text-blue-500 hover:text-blue-700 cursor-pointer font-bold shrink-0 text-xs"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. Senior Java Dev"
                  value={recruiterRoleInput}
                  onChange={(e) => setRecruiterRoleInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addRecruiterRole();
                    }
                  }}
                  className="flex-1 text-xs px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#12161A] text-gray-900 dark:text-white outline-none focus:border-blue-600"
                />
                <button
                  type="button"
                  onClick={addRecruiterRole}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl cursor-pointer transition shrink-0"
                >
                  Add Req
                </button>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-550 dark:text-gray-450 uppercase tracking-wide mb-1.5">Expected Monthly Placements Volume</label>
                <select
                  value={recruiterVolume}
                  onChange={(e) => setRecruiterVolume(e.target.value)}
                  className="w-full text-xs px-3 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#12161A] text-gray-950 dark:text-white outline-none focus:border-blue-600"
                >
                  <option value="">Select Volume</option>
                  <option value="1-5 profiles / mo">1-5 profiles / mo</option>
                  <option value="6-20 profiles / mo">6-20 profiles / mo</option>
                  <option value="20+ profiles / mo">20+ profiles / mo</option>
                </select>
              </div>
            </div>

            <div className="mt-8 flex justify-between pt-4">
              <button
                onClick={() => setStep(2)}
                className="px-4 py-2.5 rounded-xl font-bold font-sans text-xs flex items-center gap-1.5 text-gray-500 hover:text-gray-700"
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </button>

              <button
                onClick={() => setStep(4)}
                disabled={!recruiterVolume || recruiterRoles.length === 0}
                className={`px-5 py-2.5 rounded-xl font-bold font-sans text-xs flex items-center gap-1.5 transition duration-150 shadow-sm ${
                  recruiterVolume && recruiterRoles.length > 0
                    ? 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer'
                    : 'bg-gray-100 dark:bg-slate-800 text-gray-400 dark:text-slate-500 cursor-not-allowed'
                }`}
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* ==================== SUB-STEP 3: OTP VERIFICATION ==================== */}
        {step === 4 && (
          <div className="w-full space-y-5 animate-fade-in">
            <div className="text-center">
              <h4 className="text-lg font-extrabold text-gray-900 dark:text-white font-display">Verify Company Email</h4>
              <p className="text-xs text-gray-500 dark:text-gray-450 mt-1">
                A one-time password has been sent to <strong className="text-gray-800 dark:text-gray-300">{emailInput || 'your corporate email'}</strong>. Please enter the OTP to activate your recruiter account.
              </p>
            </div>

            <div className="space-y-4 text-left">
              <div>
                <label className="block text-[11px] font-bold text-gray-550 dark:text-gray-450 uppercase tracking-wide mb-1.5 text-center">Enter 6-digit OTP</label>
                <div className="flex justify-center gap-2">
                  {[1, 2, 3, 4, 5, 6].map((digit, idx) => (
                    <input
                      key={idx}
                      type="text"
                      maxLength={1}
                      className="w-10 h-12 text-center text-lg font-bold rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#12161A] text-gray-900 dark:text-white outline-none focus:border-blue-600"
                    />
                  ))}
                </div>
              </div>
              <p className="text-center text-[11px] text-gray-500 mt-2">
                Didn't receive the code? <button type="button" className="text-blue-600 font-bold hover:underline cursor-pointer">Resend OTP</button>
              </p>
            </div>

            <div className="mt-8 flex justify-between pt-4">
              <button
                onClick={() => setStep(3)}
                className="px-4 py-2.5 rounded-xl font-bold font-sans text-xs flex items-center gap-1.5 text-gray-500 hover:text-gray-700 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </button>

              <button
                onClick={triggerProfileFinished}
                className="px-6 py-2.5 rounded-xl font-bold font-sans text-xs flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white cursor-pointer transition shadow-sm"
              >
                Verify & Activate
                <Check className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
        </div>
      </div>
    );
  };

  // ==========================================
  // ENTERPRISE ROLES (Employer Admin / HM / Platform Admin)
  // ==========================================
  const renderEnterpriseOrgFlow = () => {
    const roleLabel = selectedRole || 'Workspace';
    const canFinish = Boolean(enterpriseOrgName.trim() && (fullNameInput.trim() || emailInput.trim()));
    return (
      <div className="animate-fade-in text-left w-full max-w-xl mx-auto space-y-5" id="signup-enterprise-org-flow">
        <div>
          <h4 className="text-lg font-extrabold text-gray-900 dark:text-white font-display">
            {roleLabel} workspace setup
          </h4>
          <p className="text-xs text-gray-500 dark:text-gray-450 mt-1">
            Confirm your organization so we can provision the correct seats and permissions.
          </p>
        </div>
        <div className="space-y-3">
          <div>
            <label className="block text-[11px] font-bold text-gray-550 dark:text-gray-450 uppercase tracking-wide mb-1.5">
              Organization / company
            </label>
            <input
              id="signup-enterprise-org"
              value={enterpriseOrgName}
              onChange={(e) => setEnterpriseOrgName(e.target.value)}
              placeholder="e.g. Techsol Enterprises"
              className="w-full rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#12161A] px-3 py-2.5 text-sm outline-none focus:border-blue-600"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-gray-550 dark:text-gray-450 uppercase tracking-wide mb-1.5">
              Your title
            </label>
            <input
              id="signup-enterprise-title"
              value={enterpriseTitle}
              onChange={(e) => setEnterpriseTitle(e.target.value)}
              placeholder={
                selectedRole === 'Hiring Manager'
                  ? 'e.g. Engineering Manager'
                  : selectedRole === 'Platform Admin'
                    ? 'e.g. Trust Operations Lead'
                    : 'e.g. Account Admin'
              }
              className="w-full rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#12161A] px-3 py-2.5 text-sm outline-none focus:border-blue-600"
            />
          </div>
        </div>
        <div className="mt-6 flex justify-between pt-2">
          <button
            type="button"
            onClick={() => setStep(1)}
            className="px-4 py-2.5 rounded-xl font-bold font-sans text-xs flex items-center gap-1.5 text-gray-500 hover:text-gray-700 cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </button>
          <button
            type="button"
            id="signup-enterprise-finish"
            disabled={!canFinish}
            onClick={() => {
              if (canFinish) triggerProfileFinished();
            }}
            className={`px-6 py-2.5 rounded-xl font-bold font-sans text-xs flex items-center gap-1.5 transition shadow-sm ${
              canFinish
                ? 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer'
                : 'bg-gray-100 dark:bg-slate-800 text-gray-400 cursor-not-allowed'
            }`}
          >
            Activate {roleLabel}
            <Check className="h-4 w-4" />
          </button>
        </div>
      </div>
    );
  };

  // ==========================================
  // BENCH SALES RECRUITER STEPPED ONBOARDING FLOW
  // ==========================================
  const renderBenchSalesFlow = () => {
    // Step 2 = Agency Identity
    // Step 3 = Technology Focus
    // Step 4 = Hotlist Marketing Integration

    const activeStepIndex = step - 2 + 1;

    return (
      <div className="animate-fade-in text-left flex flex-col md:flex-row gap-6 md:gap-8 w-full">
        {/* Vertical Progress Steps Sidebar */}
        <div className="w-full md:w-48 shrink-0 select-none md:sticky top-28 self-start z-10">
          <div className="flex flex-col gap-4">
            {[
              { id: 1, label: 'Agency Identity' },
              { id: 2, label: 'Tech Domains' },
              { id: 3, label: 'Hotlist Upload' },
            ].map((item) => {
              const isCompleted = activeStepIndex > item.id;
              const isActive = activeStepIndex === item.id;
              return (
                <div key={item.id} className="flex items-center gap-3">
                  <div className={`h-8 w-8 shrink-0 rounded-full flex items-center justify-center text-xs font-bold z-10 transition duration-300 ${
                    isCompleted 
                      ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/10' 
                      : isActive 
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20' 
                      : 'bg-gray-100 dark:bg-slate-800 text-gray-400 dark:text-slate-500'
                  }`}>
                    {isCompleted ? <Check className="h-4 w-4 stroke-[3]" /> : item.id}
                  </div>
                  <span className={`text-xs font-bold font-sans transition ${
                    isActive ? 'text-blue-600 dark:text-blue-400' : 'text-gray-400 dark:text-gray-550'
                  }`}>
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 w-full min-w-0">

        {/* ==================== SUB-STEP 1: BENCH AGREEMENTS & REQUISITE INFO ==================== */}
        {step === 2 && (
          <div className="w-full space-y-5">
            <div className="text-center">
              <h4 className="text-lg font-extrabold text-gray-900 dark:text-white font-display">Consulting Firm Verification</h4>
              <p className="text-xs text-gray-500 dark:text-gray-450 mt-1">
                Establish direct alignment with vendor management lists. Verify your total payroll consultants volume to finalize setup.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold text-gray-550 dark:text-gray-450 uppercase tracking-wide mb-1.5">Consulting Firm / Employer Name *</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-3.5 flex items-center text-gray-400">
                    <Building className="h-4 w-4" />
                  </span>
                  <input
                    type="text"
                    placeholder="e.g. Vanguard IT Partners"
                    value={benchCompanyName}
                    onChange={(e) => setBenchCompanyName(e.target.value)}
                    className="w-full text-xs pl-10 pr-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#12161A] text-gray-900 dark:text-white outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-550 dark:text-gray-450 uppercase tracking-wide mb-1.5">Active Payroll Consultants Size (On Bench) *</label>
                <select
                  value={benchSize}
                  onChange={(e) => setBenchSize(e.target.value)}
                  className="w-full text-xs px-3 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#12161A] text-gray-950 dark:text-white outline-none focus:border-blue-600"
                >
                  <option value="">Select Bench Size</option>
                  <option value="1-10 consultants">1-10 consultants</option>
                  <option value="11-49 consultants">11-49 consultants</option>
                  <option value="50-199 consultants">50-199 consultants</option>
                  <option value="200+ consultants">200+ consultants</option>
                </select>
              </div>

              <div className="bg-amber-50/40 dark:bg-amber-950/10 border border-amber-100 dark:border-amber-900/30 rounded-2xl p-4 text-xs leading-relaxed text-gray-650 dark:text-gray-400 select-none">
                <div className="flex gap-2">
                  <ShieldCheck className="h-4.5 w-4.5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-amber-900 dark:text-amber-400">Compliance & representation guidelines</span>
                    <p className="text-[10.5px] mt-0.5 text-gray-500 dark:text-gray-400">You confirm that any candidate marketed through your hotlist is legally authorized to work, and direct representation terms are signed between candidate and agency.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex justify-between pt-4">
              <button
                onClick={() => setStep(1)}
                className="px-4 py-2.5 rounded-xl font-bold font-sans text-xs flex items-center gap-1.5 text-gray-500 hover:text-gray-700"
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </button>

              <button
                onClick={() => {
                  if (benchCompanyName && benchSize) {
                    setStep(3);
                  }
                }}
                disabled={!benchCompanyName || !benchSize}
                className={`px-5 py-2.5 rounded-xl font-bold font-sans text-xs flex items-center gap-1.5 transition duration-150 shadow-sm ${
                  benchCompanyName && benchSize
                    ? 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer'
                    : 'bg-gray-100 dark:bg-slate-800 text-gray-400 dark:text-slate-500 cursor-not-allowed'
                }`}
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* ==================== SUB-STEP 2: TECH DOMAINS & RATES ==================== */}
        {step === 3 && (
          <div className="w-full space-y-5">
            <div className="text-center">
              <h4 className="text-lg font-extrabold text-gray-900 dark:text-white font-display">Bench Tech Focus & Billing</h4>
              <p className="text-xs text-gray-500 dark:text-gray-450 mt-1">
                Let us know what domains your consultants specialize in. Kyconnect matches open client requirement logs with these profiles.
              </p>
            </div>

            <div className="space-y-4">
              <div className="border border-gray-150 dark:border-slate-800 rounded-xl p-3 bg-white dark:bg-[#12161A]">
                <span className="text-[10px] font-bold text-gray-400 dark:text-gray-550 block mb-2 font-mono uppercase tracking-wide">Key Bench Technology Focus</span>
                <div className="flex flex-wrap gap-1.5">
                  {benchTechs.map((t) => (
                    <span 
                      key={t} 
                      className="inline-flex items-center gap-1.5 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 text-[11px] font-bold px-3 py-1 rounded-full border border-amber-100/60 dark:border-amber-900/20"
                    >
                      {t}
                      <button 
                        type="button" 
                        onClick={() => removeBenchTech(t)}
                        className="text-amber-500 hover:text-amber-750 cursor-pointer font-bold shrink-0 text-xs"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. Salesforce Architecture, Java"
                  value={benchTechInput}
                  onChange={(e) => setBenchTechInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addBenchTech();
                    }
                  }}
                  className="flex-1 text-xs px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#12161A] text-gray-900 dark:text-white outline-none focus:border-blue-600"
                />
                <button
                  type="button"
                  onClick={addBenchTech}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl cursor-pointer transition shrink-0"
                >
                  Add Tech
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-gray-550 dark:text-gray-450 uppercase tracking-wide mb-1.5">Min Rate ($/hr)</label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-gray-400 text-xs font-bold">$</span>
                    <input
                      type="number"
                      placeholder="e.g. 45"
                      value={benchMinRate}
                      onChange={(e) => setBenchMinRate(e.target.value)}
                      className="w-full pl-6 pr-3 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#12161A] text-gray-955 dark:text-white outline-none focus:border-blue-600 text-xs"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-gray-550 dark:text-gray-450 uppercase tracking-wide mb-1.5">Max Rate ($/hr)</label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-gray-400 text-xs font-bold">$</span>
                    <input
                      type="number"
                      placeholder="e.g. 85"
                      value={benchMaxRate}
                      onChange={(e) => setBenchMaxRate(e.target.value)}
                      className="w-full pl-6 pr-3 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#12161A] text-gray-955 dark:text-white outline-none focus:border-blue-600 text-xs"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex justify-between pt-4">
              <button
                onClick={() => setStep(2)}
                className="px-4 py-2.5 rounded-xl font-bold font-sans text-xs flex items-center gap-1.5 text-gray-500 hover:text-gray-700"
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </button>

              <button
                onClick={() => {
                  if (benchMinRate && benchMaxRate && benchTechs.length > 0) {
                    setStep(4);
                  }
                }}
                disabled={!benchMinRate || !benchMaxRate || benchTechs.length === 0}
                className={`px-5 py-2.5 rounded-xl font-bold font-sans text-xs flex items-center gap-1.5 transition duration-150 shadow-sm ${
                  benchMinRate && benchMaxRate && benchTechs.length > 0
                    ? 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer'
                    : 'bg-gray-100 dark:bg-slate-800 text-gray-400 dark:text-slate-500 cursor-not-allowed'
                }`}
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* ==================== SUB-STEP 3: MARKETING HOTLIST INTEGRATION ==================== */}
        {step === 4 && (
          <div className="w-full space-y-5 animate-fade-in">
            <div className="text-center">
              <h4 className="text-lg font-extrabold text-gray-900 dark:text-white font-display">Onboard Your Bench Hotlist</h4>
              <p className="text-xs text-gray-500 dark:text-gray-450 mt-1">
                Upload your active roster. Kyconnect parses skills, experience, and rates dynamically into live talent cards.
              </p>
            </div>

            <div className="space-y-4">
              {/* Header with Template Download & Auto-fill demo button */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold text-gray-500 dark:text-gray-400">Bench Roster File:</span>
                  {!benchUploadedFile && (
                    <button 
                      type="button"
                      onClick={() => handleSimulateUploadHotlist('KyConnect_Bench_Hotlist_Sample.xlsx', '54.6 KB')}
                      className="text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 border border-amber-200/60 dark:border-amber-800/40 hover:bg-amber-100 dark:hover:bg-amber-900/50 px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 transition cursor-pointer"
                    >
                      <Sparkles className="h-3 w-3" /> Load Sample Roster (6 Profiles)
                    </button>
                  )}
                </div>

                <button 
                  type="button"
                  onClick={() => {
                    // Create and trigger download of a sample CSV template
                    const csvContent = "data:text/csv;charset=utf-8," + 
                      "Candidate Name,Job Title,Experience,Visa Status,Billing Rate ($/hr),Location,Key Skills\n" +
                      "Rohan Sharma,Senior Java / Spring Cloud Architect,9 yrs,H-1B,$85,Dallas TX,Java; Spring Boot; AWS; Kafka\n" +
                      "Priya Venkatesh,AWS Cloud DevOps & Kubernetes Lead,7 yrs,US Citizen,$90,Atlanta GA,AWS; Kubernetes; Terraform; Docker\n" +
                      "Amit Patel,Full Stack React & Node.js Engineer,6 yrs,Green Card,$75,Jersey City NJ,React; TypeScript; Node.js; PostgreSQL\n" +
                      "Neha Chawla,Data Engineer / Snowflake Specialist,8 yrs,H-1B,$80,Chicago IL,Snowflake; dbt; Python; Apache Spark\n" +
                      "Karthik Raman,Salesforce Solutions Architect,10 yrs,H-1B,$95,San Jose CA,Apex; LWC; Sales Cloud; Integrations\n" +
                      "Sunita Reddy,SDET & Automation Lead,7 yrs,H4 EAD,$70,Austin TX,Selenium; Cypress; Java; RestAssured";
                    const encodedUri = encodeURI(csvContent);
                    const link = document.createElement("a");
                    link.setAttribute("href", encodedUri);
                    link.setAttribute("download", "KyConnect_Hotlist_Template.csv");
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                  }}
                  className="text-blue-600 dark:text-blue-400 hover:underline text-[11px] font-bold flex items-center gap-1 cursor-pointer ml-auto"
                >
                  <Download className="h-3.5 w-3.5" /> Download Template (.csv / .xlsx)
                </button>
              </div>

              {/* State 1: Dropdown / Upload Box (shown ONLY when NO file is uploaded) */}
              {!benchUploadedFile ? (
                <div 
                  onClick={() => handleSimulateUploadHotlist()}
                  className="border-2 border-dashed border-gray-200 dark:border-slate-700 hover:border-amber-500 dark:hover:border-amber-500 rounded-2xl p-8 text-center bg-gray-50/50 dark:bg-slate-900/40 cursor-pointer select-none transition-all group"
                >
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200/50 dark:border-amber-800/40 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                      <FileSpreadsheet className="h-6 w-6 text-amber-500" />
                    </div>
                    <p className="text-sm font-bold text-gray-800 dark:text-gray-200">
                      Upload active hotlist spreadsheet
                    </p>
                    <p className="text-[11px] text-gray-500 dark:text-gray-450 mt-1 mb-4 font-medium">
                      Drag & drop your roster or browse files • Supported: .xlsx, .csv, .xls
                    </p>
                    <div className="px-5 py-2.5 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-xs font-bold text-gray-700 dark:text-gray-300 shadow-xs transition group-hover:bg-amber-50 group-hover:text-amber-700 dark:group-hover:bg-slate-700 flex items-center gap-2">
                      <Upload className="h-3.5 w-3.5" /> Browse Spreadsheet
                    </div>
                  </div>
                </div>
              ) : (
                /* State 2: Uploaded File Badge with Delete Icon (Replaces the big upload box) */
                <div className="p-3.5 bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-800/60 rounded-2xl flex items-center justify-between shadow-xs transition animate-fade-in">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="h-10 w-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                      <FileSpreadsheet className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-gray-900 dark:text-white truncate max-w-[280px] sm:max-w-md">
                          {benchUploadedFile.name}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300">
                          <CheckCircle2 className="h-3 w-3" /> Parsed
                        </span>
                      </div>
                      <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
                        {benchUploadedFile.size} • {benchCandidatesList.length} candidate profiles parsed dynamically
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 ml-3">
                    <button
                      type="button"
                      onClick={handleRemoveHotlistFile}
                      className="h-8 w-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 border border-transparent hover:border-red-200/60 transition cursor-pointer"
                      title="Remove file & upload another"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Candidates List Container filling the area with scroll region */}
              <div className="border border-gray-150 dark:border-slate-800 rounded-2xl overflow-hidden bg-white dark:bg-[#12161A] shadow-xs flex flex-col">
                {/* List Header */}
                <div className="bg-gray-50 dark:bg-slate-800/60 px-4 py-3 border-b border-gray-150 dark:border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Table className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                    <span className="text-[11px] font-extrabold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                      Parsed Bench Hotlist Profiles
                    </span>
                  </div>
                  <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold border ${
                    benchCandidatesList.length > 0 
                      ? 'bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 border-blue-200/60 dark:border-blue-800/60'
                      : 'bg-gray-100 dark:bg-slate-800 text-gray-400 dark:text-slate-500 border-gray-200 dark:border-slate-700'
                  }`}>
                    {benchCandidatesList.length} Candidates
                  </span>
                </div>

                {/* Scrollable list area */}
                <div className="max-h-[320px] overflow-y-auto divide-y divide-gray-100 dark:divide-slate-800/80">
                  {benchCandidatesList.length > 0 ? (
                    benchCandidatesList.map((c, idx) => (
                      <div 
                        key={c.id} 
                        className="p-3.5 hover:bg-gray-50/80 dark:hover:bg-slate-850/40 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="flex items-start gap-3 min-w-0">
                          <div className="w-7 h-7 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 text-xs font-black flex items-center justify-center shrink-0 border border-blue-100 dark:border-blue-900/40 mt-0.5">
                            {idx + 1}
                          </div>
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <h5 className="text-xs font-bold text-gray-900 dark:text-white">
                                {c.name}
                              </h5>
                              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 border border-purple-200/50 dark:border-purple-800/40">
                                {c.visa}
                              </span>
                              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200/50 dark:border-emerald-800/40">
                                {c.rate}
                              </span>
                            </div>
                            <p className="text-[11px] font-medium text-gray-600 dark:text-gray-300 mt-0.5">
                              {c.title} • <span className="text-gray-400 dark:text-gray-500">{c.experience} exp • {c.location}</span>
                            </p>
                            <div className="flex flex-wrap gap-1 mt-1.5">
                              {c.skills.map((sk) => (
                                <span 
                                  key={sk} 
                                  className="text-[10px] bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 px-1.5 py-0.5 rounded-md font-mono"
                                >
                                  {sk}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="shrink-0 self-start sm:self-center">
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30 px-2 py-1 rounded-md border border-emerald-200/50 dark:border-emerald-900/30">
                            <Check className="h-3 w-3" /> Ready
                          </span>
                        </div>
                      </div>
                    ))
                  ) : (
                    /* Empty State */
                    <div className="p-8 text-center">
                      <div className="w-12 h-12 bg-gray-50 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-2.5 border border-gray-150 dark:border-slate-700">
                        <Users className="h-5 w-5 text-gray-400" />
                      </div>
                      <p className="text-xs font-bold text-gray-700 dark:text-gray-300">
                        No Hotlist Uploaded Yet
                      </p>
                      <p className="text-[11px] text-gray-400 dark:text-gray-500 font-medium max-w-xs mx-auto mt-1 leading-relaxed">
                        Upload your roster spreadsheet above or click "Load Sample Roster" to view candidate profiles parsed into the scroll area.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Step Navigation Actions - "Publish Bench Hotlist" remains clearly visible */}
            <div className="mt-8 flex items-center justify-between pt-4 border-t border-gray-100 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="px-4 py-2.5 rounded-xl font-bold font-sans text-xs flex items-center gap-1.5 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </button>

              <button
                type="button"
                onClick={triggerProfileFinished}
                className="px-6 py-2.5 rounded-xl font-bold font-sans text-xs flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white cursor-pointer transition shadow-sm"
              >
                Publish Bench Hotlist
                <Check className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
        </div>
      </div>
    );
  };

  // ==========================================
  // RESUME BUILDER MODAL
  // ==========================================
  const renderResumeBuilderModal = () => {
    if (!showResumeBuilderModal) return null;

    const templates = [
      {
        id: 'id-designer',
        title: 'Instructional Designer',
        subtitle: 'Learning Experience & Curriculum Design',
        exp: '6',
        pay: '$130,000 / yr ($70/hr)',
        tags: ['Instructional Design', 'Articulate 360', 'Figma', 'SCORM', 'LMS Platforms', 'Adobe CC'],
        badge: 'Recommended'
      },
      {
        id: 'fullstack-eng',
        title: 'Full Stack Engineer',
        subtitle: 'Web Application & Distributed Systems',
        exp: '7',
        pay: '$145,000 / yr ($75/hr)',
        tags: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind', 'Docker'],
        badge: 'Popular'
      },
      {
        id: 'cloud-devops',
        title: 'Cloud DevOps Architect',
        subtitle: 'CI/CD, Cloud Security & Kubernetes',
        exp: '8',
        pay: '$155,000 / yr ($85/hr)',
        tags: ['AWS', 'Kubernetes', 'Terraform', 'CI/CD Pipelines', 'Python', 'Linux'],
        badge: 'High Demand'
      }
    ];

    const modalJsx = (
      <div 
        className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs select-none animate-fade-in"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          width: '100vw',
          height: '100vh',
          zIndex: 99999
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            setShowResumeBuilderModal(false);
          }
        }}
      >
        <div className="relative w-full max-w-xl bg-white dark:bg-[#0E171B] border border-gray-150 dark:border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-slate-800">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-xs">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-extrabold text-gray-900 dark:text-white font-display">Resume Studio AI</h4>
                <p className="text-[11px] text-gray-500 dark:text-gray-400">Build an ATS-optimized professional resume in 1-click</p>
              </div>
            </div>
            <button
              onClick={() => setShowResumeBuilderModal(false)}
              className="h-8 w-8 rounded-full bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 flex items-center justify-center text-gray-500 transition cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Body */}
          <div className="py-4 space-y-3.5">
            <p className="text-xs text-gray-600 dark:text-gray-400">
              Select a specialized role blueprint below to generate your ATS-compliant resume and auto-fill your profile details:
            </p>

            <div className="space-y-2.5">
              {templates.map((tpl) => (
                <div
                  key={tpl.id}
                  onClick={() => handleCreateFromResumeBuilder(tpl.title, tpl.title, tpl.exp, tpl.pay)}
                  className="group p-3.5 rounded-2xl border border-gray-200 dark:border-slate-850 hover:border-indigo-500 bg-white dark:bg-[#12161A] hover:bg-indigo-50/20 dark:hover:bg-indigo-950/20 transition cursor-pointer flex flex-col gap-2 relative"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-gray-900 dark:text-white font-sans">{tpl.title}</span>
                      <span className="text-[9px] font-extrabold bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 px-2 py-0.5 rounded-full">
                        {tpl.badge}
                      </span>
                    </div>
                    <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 font-mono">{tpl.pay}</span>
                  </div>

                  <p className="text-[11px] text-gray-500 dark:text-gray-400">{tpl.subtitle} • {tpl.exp} Years Experience</p>

                  <div className="flex flex-wrap gap-1 mt-1">
                    {tpl.tags.map((tg) => (
                      <span key={tg} className="text-[9.5px] font-medium bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 px-2 py-0.5 rounded-md">
                        {tg}
                      </span>
                    ))}
                  </div>

                  <div className="mt-1 flex items-center justify-end text-[11px] font-bold text-indigo-600 dark:text-indigo-400 group-hover:translate-x-1 transition">
                    Use This Template →
                  </div>
                </div>
              ))}
            </div>

            {/* Custom Option */}
            <div className="mt-4 pt-3 border-t border-gray-100 dark:border-slate-800 text-center">
              <button
                type="button"
                onClick={() => handleCreateFromResumeBuilder(targetJobTitle || 'Instructional Designer', targetJobTitle || 'Instructional Designer', targetExperience || '6', targetBasePay || '$130,000 / yr')}
                className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <Sparkles className="h-4 w-4" />
                Generate for Custom Role: "{targetJobTitle || 'Instructional Designer'}"
              </button>
            </div>
          </div>
        </div>
      </div>
    );

    return typeof document !== 'undefined' ? createPortal(modalJsx, document.body) : modalJsx;
  };

  // ==========================================
  // RESUME PREVIEW MODAL (PDF VIEWER)
  // ==========================================
  const renderResumePreviewModal = () => {
    if (!showResumePreviewModal || !seekerResume) return null;

    const resolvedPdfUrl = seekerResume.fileUrl || generatePdfBlobUrl(
      targetJobTitle || 'Instructional Designer',
      fullNameInput || 'Surendra Kumar',
      seekerExperiences,
      seekerSkills
    );

    const modalJsx = (
      <div 
        className="fixed inset-0 z-[99999] flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/85 backdrop-blur-sm select-none animate-fade-in"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          width: '100vw',
          height: '100vh',
          zIndex: 99999
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            setShowResumePreviewModal(false);
          }
        }}
      >
        <div className={`relative w-full bg-[#202124] border border-[#3c4043] rounded-2xl shadow-2xl flex flex-col overflow-hidden transition-all duration-200 ${
          isPdfFullscreen ? 'h-full max-h-none rounded-none' : 'max-w-5xl h-[92vh] max-h-[920px]'
        }`}>
          {/* PDF Viewer Top Toolbar */}
          <div className="flex items-center justify-between px-3 sm:px-4 py-2.5 bg-[#2b2d30] border-b border-[#3c4043] text-gray-200 gap-2 shrink-0">
            {/* Left: Document details */}
            <div className="flex items-center gap-2.5 min-w-0 flex-1 sm:flex-initial">
              <div className="h-7 w-7 rounded bg-red-600 text-white flex items-center justify-center font-bold text-[10px] shadow-xs shrink-0">
                PDF
              </div>
              <div className="min-w-0">
                <h4 className="text-xs font-bold text-white truncate max-w-[180px] sm:max-w-xs md:max-w-sm" title={seekerResume.name}>
                  {seekerResume.name}
                </h4>
                <p className="text-[10px] text-gray-400 truncate">{seekerResume.size} • PDF Document Viewer</p>
              </div>
            </div>

            {/* Center: PDF Controls (Page & Zoom & Rotate) */}
            <div className="hidden sm:flex items-center gap-2 bg-[#1e1f22] px-3 py-1 rounded-lg border border-[#3c4043] text-xs">
              <span className="text-[11px] text-gray-300 whitespace-nowrap">Page {pdfPage} / 1</span>
              <span className="text-gray-600">|</span>
              <button
                type="button"
                onClick={() => setPdfZoom(prev => Math.max(50, prev - 15))}
                className="p-1 hover:text-white text-gray-400 cursor-pointer transition"
                title="Zoom Out"
              >
                <ZoomOut className="h-3.5 w-3.5" />
              </button>
              <span className="text-[11px] font-mono font-medium text-gray-300 w-10 text-center">
                {pdfZoom}%
              </span>
              <button
                type="button"
                onClick={() => setPdfZoom(prev => Math.min(200, prev + 15))}
                className="p-1 hover:text-white text-gray-400 cursor-pointer transition"
                title="Zoom In"
              >
                <ZoomIn className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setPdfZoom(100)}
                className="text-[10px] text-gray-400 hover:text-white px-1.5 py-0.5 rounded cursor-pointer transition"
                title="Fit to 100%"
              >
                Reset
              </button>
              <span className="text-gray-600">|</span>
              <button
                type="button"
                onClick={() => setPdfRotation(prev => (prev + 90) % 360)}
                className="p-1 hover:text-white text-gray-400 cursor-pointer transition"
                title="Rotate Clockwise"
              >
                <RotateCw className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Right: Action Buttons */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setIsPdfFullscreen(!isPdfFullscreen)}
                className="text-[11px] font-bold text-gray-200 hover:text-white hover:bg-[#3c4043] px-2.5 py-1.5 rounded-lg border border-[#4d5156] flex items-center gap-1.5 transition cursor-pointer"
                title={isPdfFullscreen ? "Exit Fullscreen" : "Fullscreen View"}
              >
                {isPdfFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
                <span className="hidden md:inline">{isPdfFullscreen ? 'Exit Full' : 'Fullscreen'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (resolvedPdfUrl) {
                    const a = document.createElement('a');
                    a.href = resolvedPdfUrl;
                    a.download = seekerResume.name.endsWith('.pdf') ? seekerResume.name : `${seekerResume.name}.pdf`;
                    a.click();
                  }
                }}
                className="text-[11px] font-bold text-gray-200 hover:text-white hover:bg-[#3c4043] px-2.5 py-1.5 rounded-lg border border-[#4d5156] flex items-center gap-1.5 transition cursor-pointer"
                title="Download Original PDF"
              >
                <Download className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Download</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  window.print();
                }}
                className="text-[11px] font-bold text-gray-200 hover:text-white hover:bg-[#3c4043] px-2.5 py-1.5 rounded-lg border border-[#4d5156] flex items-center gap-1.5 transition cursor-pointer hidden md:flex"
                title="Print Document"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Print</span>
              </button>
              <button
                type="button"
                onClick={() => setShowResumePreviewModal(false)}
                className="h-7 w-7 rounded-lg hover:bg-red-500/20 hover:text-red-400 flex items-center justify-center text-gray-400 transition cursor-pointer ml-1"
                title="Close PDF Viewer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* PDF Viewer Body with Iframe */}
          <div className="flex-1 bg-[#525659] p-2 sm:p-4 overflow-auto flex items-center justify-center">
            <div 
              className="w-full h-full flex flex-col items-center justify-center transition-transform duration-150"
              style={{
                transform: `scale(${pdfZoom / 100}) rotate(${pdfRotation}deg)`,
                transformOrigin: 'center center'
              }}
            >
              {resolvedPdfUrl ? (
                <iframe
                  src={`${resolvedPdfUrl}#toolbar=1&navpanes=0`}
                  className="w-full h-full rounded shadow-2xl bg-white border border-[#3c4043]"
                  title={seekerResume.name}
                />
              ) : (
                <div className="w-full max-w-3xl h-[80vh] bg-white rounded shadow-2xl p-8 flex flex-col items-center justify-center text-gray-500">
                  <FileText className="h-12 w-12 text-gray-400 mb-3" />
                  <p className="text-sm font-bold text-gray-700">PDF Preview Document</p>
                  <p className="text-xs text-gray-400 mt-1">{seekerResume.name}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );

    return typeof document !== 'undefined' ? createPortal(modalJsx, document.body) : modalJsx;
  };

  if (isInline) {
    return (
      <div className="relative w-full max-w-5xl mx-auto p-2 sm:p-4 flex flex-col select-none">
        {/* Modals for Resume Studio and Document Viewer */}
        {renderResumeBuilderModal()}
        {renderResumePreviewModal()}
        
        {/* Global Success Overlay checkmark */}
        {savedSuccess && (
          <div className="absolute inset-0 bg-white/95 dark:bg-[#0E171B]/95 rounded-2xl flex flex-col items-center justify-center p-6 text-center animate-fade-in z-55">
            <div className="h-16 w-16 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mb-4 shadow-md shadow-emerald-500/10 animate-bounce">
              <CheckCircle className="h-10 w-10 stroke-[2.5]" />
            </div>
            <h4 className="text-xl font-extrabold text-gray-900 dark:text-white font-display">Saved</h4>
            <p className="text-sm text-gray-500 dark:text-gray-405 mt-1.5 max-w-sm">
              Profile submitted successfully. Redirecting you to your workspace...
            </p>
          </div>
        )}

        {/* Dynamic Wizard Steps switch rendering */}
        <div className="flex-1">
          {step === 0 && renderAuthentication()}
          {step === 1 && renderRoleSelection()}
          {step >= 2 && selectedRole === 'Job Seeker' && renderJobSeekerFlow()}
          {step >= 2 && selectedRole === 'Recruiter' && renderRecruiterFlow()}
          {step >= 2 && selectedRole === 'Bench Sales' && renderBenchSalesFlow()}
          {step >= 2 &&
            (selectedRole === 'Employer Admin' ||
              selectedRole === 'Hiring Manager' ||
              selectedRole === 'Platform Admin') &&
            renderEnterpriseOrgFlow()}
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs select-none">
      {/* Modals for Resume Studio and Document Viewer */}
      {renderResumeBuilderModal()}
      {renderResumePreviewModal()}

      {/* Container main modal card */}
      <div className="relative w-full max-w-5xl bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800/80 rounded-3xl p-6 sm:p-8 shadow-2xl transition duration-250 flex flex-col max-h-[90vh] overflow-y-auto">
        
        {/* Close Button element */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 h-9 w-9 flex items-center justify-center rounded-full bg-gray-50 dark:bg-slate-850 hover:bg-gray-100 dark:hover:bg-slate-800 transition cursor-pointer select-none"
          title="Close"
          id="signup-close-btn"
        >
          <X className="h-4.5 w-4.5 text-gray-500 dark:text-gray-400" />
        </button>

        {/* Global Success Overlay checkmark */}
        {savedSuccess && (
          <div className="absolute inset-0 bg-white/95 dark:bg-[#0E171B]/95 rounded-3xl flex flex-col items-center justify-center p-6 text-center animate-fade-in z-55">
            <div className="h-16 w-16 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mb-4 shadow-md shadow-emerald-500/10 animate-bounce">
              <CheckCircle className="h-10 w-10 stroke-[2.5]" />
            </div>
            <h4 className="text-xl font-extrabold text-gray-900 dark:text-white font-display">Saved</h4>
            <p className="text-sm text-gray-500 dark:text-gray-405 mt-1.5 max-w-sm">
              Profile submitted successfully. Redirecting you to your workspace...
            </p>
          </div>
        )}

        {/* Dynamic Wizard Steps switch rendering */}
        <div className="flex-1">
          {step === 0 && renderAuthentication()}
          {step === 1 && renderRoleSelection()}
          {step >= 2 && selectedRole === 'Job Seeker' && renderJobSeekerFlow()}
          {step >= 2 && selectedRole === 'Recruiter' && renderRecruiterFlow()}
          {step >= 2 && selectedRole === 'Bench Sales' && renderBenchSalesFlow()}
          {step >= 2 &&
            (selectedRole === 'Employer Admin' ||
              selectedRole === 'Hiring Manager' ||
              selectedRole === 'Platform Admin') &&
            renderEnterpriseOrgFlow()}
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { 
  ShieldCheck, 
  ShieldAlert, 
  Users, 
  Activity, 
  Check, 
  X, 
  AlertTriangle, 
  Building2, 
  FileText, 
  Scale, 
  Search, 
  Filter, 
  Ban, 
  CheckCircle2, 
  Clock, 
  Award, 
  AlertOctagon, 
  ChevronRight, 
  Lock, 
  ExternalLink,
  PhoneCall,
  DollarSign,
  Briefcase
} from 'lucide-react';

interface AgencyKYCRecord {
  id: string;
  agencyName: string;
  einNumber: string;
  contactName: string;
  contactEmail: string;
  domain: string;
  location: string;
  coiStatus: 'Uploaded - Valid' | 'Missing Policy #' | 'Pending Re-upload';
  coiExpiry: string;
  recruiterSeatsRequested: number;
  submittedAt: string;
  status: 'Pending Verification' | 'Approved' | 'Rejected' | 'Needs Clarification';
  notes?: string;
}

interface RTRDisputeRecord {
  id: string;
  candidateName: string;
  jobRole: string;
  clientTarget: string;
  agencyA: {
    name: string;
    recruiter: string;
    submittalTime: string;
    rateProposed: string;
    signedRTRDoc: boolean;
  };
  agencyB: {
    name: string;
    recruiter: string;
    submittalTime: string;
    rateProposed: string;
    signedRTRDoc: boolean;
  };
  clientRecruiterFeedback: string;
  status: 'Pending Arbitration' | 'Resolved (Agency A Awarded)' | 'Resolved (Agency B Awarded)' | 'Voided (Both Penalized)';
  resolutionNotes?: string;
}

interface FraudEscalationRecord {
  id: string;
  type: 'Proxy Interview Detected' | 'Fabricated Experience' | 'Identity Misrepresentation' | 'Rate Poaching Violation';
  targetCandidate: string;
  reportedBy: string;
  agencyAssociated: string;
  reportedAt: string;
  severity: 'Critical' | 'High' | 'Medium';
  status: 'Investigation Pending' | 'Account Suspended' | 'Candidate Blacklisted' | 'Cleared False Alarm';
  details: string;
  evidenceProvided: string;
}

interface StaffingAgencyDirectoryItem {
  id: string;
  name: string;
  legalEntity: string;
  tier: 'Tier-1 Elite' | 'Verified Partner' | 'Standard Agency' | 'Probation';
  activeRecruiters: number;
  maxSeats: number;
  benchCount: number;
  trustScore: number; // 0-100
  disputeCount: number;
  status: 'Active' | 'Suspended' | 'Billing Hold';
  monthlyVolume: string;
}

export default function PlatformAdminDashboard() {
  const [activeSubTab, setActiveSubTab] = useState<'overview' | 'agency_kyc' | 'rtr_arbitration' | 'fraud_sanctions' | 'agency_directory'>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Mock Agency KYC Records
  const [kycRecords, setKycRecords] = useState<AgencyKYCRecord[]>([
    {
      id: 'KYC-2091',
      agencyName: 'Apex Cloud Staffing LLC',
      einNumber: 'XX-XXX4192',
      contactName: 'Sanjay Deshmukh',
      contactEmail: 'sanjay@apexcloudstaffing.com',
      domain: 'apexcloudstaffing.com (Corporate Verified)',
      location: 'Plano, TX',
      coiStatus: 'Uploaded - Valid',
      coiExpiry: 'Oct 2027 ($2M General Liability)',
      recruiterSeatsRequested: 12,
      submittedAt: 'Today, 09:15 AM',
      status: 'Pending Verification',
      notes: 'State registry checked: Good standing in Texas. COI verified with Hartford.'
    },
    {
      id: 'KYC-2092',
      agencyName: 'CyberVelocity Talent Inc.',
      einNumber: 'XX-XXX7801',
      contactName: 'Mark Kowalski',
      contactEmail: 'mark@cybervelocity.io',
      domain: 'cybervelocity.io (Domain Age: 3 months)',
      location: 'Chicago, IL',
      coiStatus: 'Missing Policy #',
      coiExpiry: 'Not specified',
      recruiterSeatsRequested: 5,
      submittedAt: 'Yesterday, 04:20 PM',
      status: 'Needs Clarification',
      notes: 'Requires updated COI showing minimum $1M errors & omissions coverage.'
    },
    {
      id: 'KYC-2093',
      agencyName: 'Vanguard Technical Group',
      einNumber: 'XX-XXX9012',
      contactName: 'Elena Rostova',
      contactEmail: 'elena@vanguardtech.com',
      domain: 'vanguardtech.com (Domain Age: 6 years)',
      location: 'New York, NY',
      coiStatus: 'Uploaded - Valid',
      coiExpiry: 'Jan 2027',
      recruiterSeatsRequested: 25,
      submittedAt: '2 days ago',
      status: 'Approved',
      notes: 'Fully vetted. Fast-track Tier-1 partner approved.'
    },
    {
      id: 'KYC-2094',
      agencyName: 'QuickHires Offshore Solutions',
      einNumber: 'XX-XXX1120',
      contactName: 'John Phantom',
      contactEmail: 'quickhires2026@gmail.com',
      domain: 'Free Mailbox / No Verified Domain',
      location: 'Remote / Virtual Mailbox',
      coiStatus: 'Missing Policy #',
      coiExpiry: 'None',
      recruiterSeatsRequested: 2,
      submittedAt: '3 days ago',
      status: 'Rejected',
      notes: 'Failed domain authentication. Virtual mailbox address with no physical EIN match.'
    }
  ]);

  // Mock RTR Disputes
  const [rtrDisputes, setRtrDisputes] = useState<RTRDisputeRecord[]>([
    {
      id: 'RTR-401',
      candidateName: 'Pradeep Chawla (DevOps Architect)',
      jobRole: 'Lead Cloud Infrastructure Architect (Req #JOB-9921)',
      clientTarget: 'Capital Financial Corp (via Apex Recruiting)',
      agencyA: {
        name: 'TechForce Solutions (Bench Sales)',
        recruiter: 'Rohan Sharma',
        submittalTime: 'Oct 02, 10:14:02 AM',
        rateProposed: '$85/hr',
        signedRTRDoc: true
      },
      agencyB: {
        name: 'Nexus Staffing Partners',
        recruiter: 'Anita Patel',
        submittalTime: 'Oct 02, 10:41:18 AM',
        rateProposed: '$92/hr',
        signedRTRDoc: false
      },
      clientRecruiterFeedback: 'Client Hiring Manager received 2 duplicate submittals for Pradeep. Requisition on hold pending KyConnect binding arbitration.',
      status: 'Pending Arbitration'
    },
    {
      id: 'RTR-402',
      candidateName: 'Meera Sundaram (Snowflake Specialist)',
      jobRole: 'Senior Data Platform Engineer (Req #JOB-8840)',
      clientTarget: 'HealthTech Enterprise Hub',
      agencyA: {
        name: 'Global Cloud Systems',
        recruiter: 'Vikram Nair',
        submittalTime: 'Sep 29, 02:10:00 PM',
        rateProposed: '$80/hr',
        signedRTRDoc: true
      },
      agencyB: {
        name: 'Elite Talent Group',
        recruiter: 'David Miller',
        submittalTime: 'Sep 29, 04:30:12 PM',
        rateProposed: '$78/hr',
        signedRTRDoc: true
      },
      clientRecruiterFeedback: 'Candidate confirmed she only signed email authorization with Global Cloud Systems.',
      status: 'Resolved (Agency A Awarded)',
      resolutionNotes: 'Awarded to Global Cloud Systems based on verified candidate email timestamp and digital signature.'
    }
  ]);

  // Mock Fraud & Escalations
  const [fraudRecords, setFraudRecords] = useState<FraudEscalationRecord[]>([
    {
      id: 'FRD-101',
      type: 'Proxy Interview Detected',
      targetCandidate: 'Sunil K. (Submittal ID: SUB-994)',
      reportedBy: 'Amanda Smith (Hiring Manager, FinTech Core)',
      agencyAssociated: 'RapidTalent Corp',
      reportedAt: 'Today, 11:30 AM',
      severity: 'Critical',
      status: 'Investigation Pending',
      details: 'Hiring Manager noticed audio desynchronization and vocal pitch differences during Round 2 technical coding screen. Candidate camera was obscured.',
      evidenceProvided: 'Interview video recording timestamp 14:20 & IP geolocation mismatch (reported NY, connection came from overseas VPN).'
    },
    {
      id: 'FRD-102',
      type: 'Fabricated Experience',
      targetCandidate: 'Alex Rodriguez (Profile #CAND-812)',
      reportedBy: 'Surendra K (Corporate Recruiter)',
      agencyAssociated: 'BrightPath IT',
      reportedAt: 'Yesterday',
      severity: 'High',
      status: 'Candidate Blacklisted',
      details: 'Candidate claimed 6 years at Fortune 500 employer; automated employment background check confirmed company has no W2 record of candidate.',
      evidenceProvided: 'Verified background verification report from Sterling.'
    },
    {
      id: 'FRD-103',
      type: 'Rate Poaching Violation',
      targetCandidate: 'Hotlist Consultant #HL-412',
      reportedBy: 'Elena Rostova (Bench Sales Lead)',
      agencyAssociated: 'OmniRecruit Group',
      reportedAt: '3 days ago',
      severity: 'Medium',
      status: 'Account Suspended',
      details: 'OmniRecruit recruiter bypassed KyConnect non-circumvention terms to solicit bench consultant directly on LinkedIn after downloading unmasked contact info.',
      evidenceProvided: 'Screenshots of recruiter outreach citing KyConnect hotlist timestamp.'
    }
  ]);

  // Mock Staffing Agency Directory (100s of Registered Staffing Companies)
  const [agencyDirectory, setAgencyDirectory] = useState<StaffingAgencyDirectoryItem[]>([
    {
      id: 'AG-101',
      name: 'Vanguard Technical Group',
      legalEntity: 'Vanguard Technical LLC (EIN: 27-8910412)',
      tier: 'Tier-1 Elite',
      activeRecruiters: 22,
      maxSeats: 25,
      benchCount: 68,
      trustScore: 98,
      disputeCount: 0,
      status: 'Active',
      monthlyVolume: '$145,000'
    },
    {
      id: 'AG-102',
      name: 'Apex Cloud Staffing',
      legalEntity: 'Apex Cloud Staffing LLC (EIN: 45-9921041)',
      tier: 'Verified Partner',
      activeRecruiters: 11,
      maxSeats: 12,
      benchCount: 34,
      trustScore: 92,
      disputeCount: 1,
      status: 'Active',
      monthlyVolume: '$78,000'
    },
    {
      id: 'AG-103',
      name: 'TechForce Solutions',
      legalEntity: 'TechForce Partners Inc (EIN: 81-3349120)',
      tier: 'Standard Agency',
      activeRecruiters: 8,
      maxSeats: 10,
      benchCount: 22,
      trustScore: 84,
      disputeCount: 2,
      status: 'Active',
      monthlyVolume: '$42,500'
    },
    {
      id: 'AG-104',
      name: 'RapidTalent Corp',
      legalEntity: 'RapidTalent US Inc (EIN: 62-4410928)',
      tier: 'Probation',
      activeRecruiters: 4,
      maxSeats: 6,
      benchCount: 12,
      trustScore: 61,
      disputeCount: 4,
      status: 'Suspended',
      monthlyVolume: '$12,000'
    },
    {
      id: 'AG-105',
      name: 'OmniRecruit Group',
      legalEntity: 'Omni Global Resources LLC (EIN: 90-1123498)',
      tier: 'Probation',
      activeRecruiters: 6,
      maxSeats: 8,
      benchCount: 19,
      trustScore: 68,
      disputeCount: 3,
      status: 'Billing Hold',
      monthlyVolume: '$29,000'
    }
  ]);

  // Handlers for manual intervention
  const handleUpdateKYC = (id: string, status: AgencyKYCRecord['status']) => {
    setKycRecords(prev => prev.map(rec => rec.id === id ? { ...rec, status } : rec));
    showToast(`Agency verification record ${id} marked as ${status}.`);
  };

  const handleArbitrateRTR = (disputeId: string, winner: 'Agency A' | 'Agency B' | 'Void') => {
    const outcome = winner === 'Agency A' 
      ? 'Resolved (Agency A Awarded)' 
      : winner === 'Agency B' 
      ? 'Resolved (Agency B Awarded)' 
      : 'Voided (Both Penalized)';
    
    setRtrDisputes(prev => prev.map(d => d.id === disputeId ? {
      ...d,
      status: outcome,
      resolutionNotes: `Platform Admin arbitrated on ${new Date().toLocaleDateString()}. Decision: ${outcome}. Non-prevailing agency notified and submittal unlocked for client.`
    } : d));

    showToast(`RTR Dispute ${disputeId} arbitrated successfully (${winner}).`);
  };

  const handleSanctionAction = (fraudId: string, action: FraudEscalationRecord['status']) => {
    setFraudRecords(prev => prev.map(f => f.id === fraudId ? { ...f, status: action } : f));
    showToast(`Fraud escalation ${fraudId} updated: ${action}.`);
  };

  const handleToggleAgencyStatus = (agencyId: string) => {
    setAgencyDirectory(prev => prev.map(a => {
      if (a.id === agencyId) {
        const nextStatus = a.status === 'Active' ? 'Suspended' : 'Active';
        showToast(`${a.name} is now ${nextStatus}.`);
        return { ...a, status: nextStatus };
      }
      return a;
    }));
  };

  return (
    <div className="w-full flex flex-col gap-5 animate-fade-in text-left" id="platform-admin-operations-hub">
      {/* Top Banner & Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl sm:text-2xl font-bold font-sans tracking-tight text-slate-900 dark:text-white">
              Platform Admin Operations & Governance
            </h2>
            <span className="text-[10px] bg-cyan-500/10 text-cyan-600 dark:text-cyan-300 font-bold px-2 py-0.5 rounded-md border border-cyan-500/20 font-mono">
              MULTI-TENANT GOVERNANCE (100+ AGENCIES)
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-sans">
            Centralized intervention desk to review staffing agency EIN credentials, arbitrate duplicate candidate RTR submittals, penalize proxy interviews, and oversee 100+ registered staffing firms.
          </p>
        </div>

        {/* Global Action Status */}
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-1 rounded-lg border border-emerald-200 dark:border-emerald-800 font-bold flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            Marketplace Live: 148 Staffing Agencies
          </span>
        </div>
      </div>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs px-4 py-2.5 rounded-xl flex items-center justify-between animate-fade-in font-medium">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>{toastMessage}</span>
          </div>
          <button onClick={() => setToastMessage(null)} className="text-emerald-600 hover:text-emerald-900 text-[11px] font-bold">Dismiss</button>
        </div>
      )}

      {/* Primary Navigation Tabs */}
      <div className="bg-white dark:bg-[#0A1630] border border-slate-200 dark:border-[#1A2C4E] rounded-xl p-1.5 flex items-center gap-1 overflow-x-auto scrollbar-none shadow-xs">
        <button
          onClick={() => setActiveSubTab('overview')}
          className={`px-3.5 py-2 rounded-lg text-xs font-bold transition flex items-center gap-2 whitespace-nowrap cursor-pointer ${
            activeSubTab === 'overview'
              ? 'bg-[#2445A6] text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-[#1A2C4E]'
          }`}
        >
          <Activity className="h-3.5 w-3.5" />
          <span>Operations Health</span>
        </button>

        <button
          onClick={() => setActiveSubTab('agency_kyc')}
          className={`px-3.5 py-2 rounded-lg text-xs font-bold transition flex items-center gap-2 whitespace-nowrap cursor-pointer ${
            activeSubTab === 'agency_kyc'
              ? 'bg-[#2445A6] text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-[#1A2C4E]'
          }`}
        >
          <Building2 className="h-3.5 w-3.5" />
          <span>Agency Onboarding & KYB</span>
          <span className="text-[10px] font-mono px-1.5 py-0.2 rounded-full bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-200 font-bold">
            {kycRecords.filter(r => r.status === 'Pending Verification').length} pending
          </span>
        </button>

        <button
          onClick={() => setActiveSubTab('rtr_disputes')}
          className={`px-3.5 py-2 rounded-lg text-xs font-bold transition flex items-center gap-2 whitespace-nowrap cursor-pointer ${
            activeSubTab === 'rtr_disputes'
              ? 'bg-[#2445A6] text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-[#1A2C4E]'
          }`}
        >
          <Scale className="h-3.5 w-3.5" />
          <span>RTR & Duplicate Disputes</span>
          <span className="text-[10px] font-mono px-1.5 py-0.2 rounded-full bg-rose-100 dark:bg-rose-900/60 text-rose-800 dark:text-rose-200 font-bold">
            {rtrDisputes.filter(r => r.status === 'Pending Arbitration').length} open
          </span>
        </button>

        <button
          onClick={() => setActiveSubTab('fraud_sanctions')}
          className={`px-3.5 py-2 rounded-lg text-xs font-bold transition flex items-center gap-2 whitespace-nowrap cursor-pointer ${
            activeSubTab === 'fraud_sanctions'
              ? 'bg-[#2445A6] text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-[#1A2C4E]'
          }`}
        >
          <AlertOctagon className="h-3.5 w-3.5" />
          <span>Proxy / Fraud Sentinel</span>
          <span className="text-[10px] font-mono px-1.5 py-0.2 rounded-full bg-purple-100 dark:bg-purple-900/60 text-purple-800 dark:text-purple-200 font-bold">
            {fraudRecords.filter(r => r.status === 'Investigation Pending').length} flagged
          </span>
        </button>

        <button
          onClick={() => setActiveSubTab('agency_directory')}
          className={`px-3.5 py-2 rounded-lg text-xs font-bold transition flex items-center gap-2 whitespace-nowrap cursor-pointer ${
            activeSubTab === 'agency_directory'
              ? 'bg-[#2445A6] text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-[#1A2C4E]'
          }`}
        >
          <Users className="h-3.5 w-3.5" />
          <span>Agency Directory & Seats (148)</span>
        </button>
      </div>

      {/* ========================================================================= */}
      {/* SUB-VIEW 1: OVERVIEW & SYSTEM METRICS                                     */}
      {/* ========================================================================= */}
      {activeSubTab === 'overview' && (
        <div className="flex flex-col gap-5">
          {/* Key Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white dark:bg-[#0A1630] border border-slate-200 dark:border-[#1A2C4E] rounded-xl p-4 shadow-xs">
              <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-bold">
                <span>Registered Staffing Agencies</span>
                <Building2 className="h-4 w-4 text-blue-600 dark:text-cyan-400" />
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-2xl font-bold font-mono text-slate-900 dark:text-white">148</span>
                <span className="text-[11px] text-emerald-600 font-bold">+8 this week</span>
              </div>
              <p className="text-[10.5px] text-slate-500 dark:text-slate-400 mt-1">
                Across IT Staffing, Bench Sales, & MSP Suppliers
              </p>
            </div>

            <div className="bg-white dark:bg-[#0A1630] border border-slate-200 dark:border-[#1A2C4E] rounded-xl p-4 shadow-xs">
              <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-bold">
                <span>Pending Manual Verifications</span>
                <ShieldCheck className="h-4 w-4 text-amber-500" />
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-2xl font-bold font-mono text-amber-600 dark:text-amber-400">
                  {kycRecords.filter(r => r.status === 'Pending Verification').length + rtrDisputes.filter(r => r.status === 'Pending Arbitration').length}
                </span>
                <span className="text-[11px] text-amber-700 dark:text-amber-300 font-mono font-bold">Requires Action</span>
              </div>
              <p className="text-[10.5px] text-slate-500 dark:text-slate-400 mt-1">
                EIN documents, COI policies & RTR claims
              </p>
            </div>

            <div className="bg-white dark:bg-[#0A1630] border border-slate-200 dark:border-[#1A2C4E] rounded-xl p-4 shadow-xs">
              <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-bold">
                <span>Active Bench Hotlist Consultants</span>
                <Users className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-2xl font-bold font-mono text-slate-900 dark:text-white">1,840</span>
                <span className="text-[11px] text-emerald-600 font-bold">96% Verified</span>
              </div>
              <p className="text-[10.5px] text-slate-500 dark:text-slate-400 mt-1">
                With Tier-1 Portal Onboarding Eligibility
              </p>
            </div>

            <div className="bg-white dark:bg-[#0A1630] border border-slate-200 dark:border-[#1A2C4E] rounded-xl p-4 shadow-xs">
              <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-bold">
                <span>Dispute Resolution Rate</span>
                <Scale className="h-4 w-4 text-purple-600 dark:text-purple-400" />
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-2xl font-bold font-mono text-slate-900 dark:text-white">&lt; 4 Hours</span>
                <span className="text-[11px] text-blue-600 font-bold">SLA Compliant</span>
              </div>
              <p className="text-[10.5px] text-slate-500 dark:text-slate-400 mt-1">
                Average binding decision arbitration speed
              </p>
            </div>
          </div>

          {/* Core Manual Intervention Architecture Breakdown */}
          <div className="bg-white dark:bg-[#0A1630] border border-slate-200 dark:border-[#1A2C4E] rounded-2xl p-5 shadow-xs">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white font-sans flex items-center gap-2">
              <ShieldAlert className="h-4 w-4 text-[#2445A6] dark:text-[#1DCBF2]" />
              <span>KyConnect Manual Intervention Matrix (Scale Architecture for 100s of Staffing Firms)</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              When hundreds of agency recruiters, corporate employers, and bench sales reps operate at scale, these 6 operations strictly require manual human review from the KyConnect Platform Admin to preserve marketplace integrity:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 mt-4">
              <div className="p-3.5 rounded-xl border border-blue-100 dark:border-blue-900/30 bg-blue-50/40 dark:bg-blue-950/20">
                <div className="flex items-center gap-2 text-xs font-bold text-blue-900 dark:text-blue-200 mb-1">
                  <Building2 className="h-4 w-4 text-blue-600" />
                  <span>1. Agency KYB & EIN Verification</span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  Checking Secretary of State business registration, corporate domain ownership, and $1M+ Certificate of Insurance before granting submittal rights.
                </p>
              </div>

              <div className="p-3.5 rounded-xl border border-purple-100 dark:border-purple-900/30 bg-purple-50/40 dark:bg-purple-950/20">
                <div className="flex items-center gap-2 text-xs font-bold text-purple-900 dark:text-purple-200 mb-1">
                  <Scale className="h-4 w-4 text-purple-600" />
                  <span>2. RTR Dispute Binding Arbitration</span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  Resolving duplicate candidate submittals between 2 agencies for the same requisition. Admin reviews timestamped email proof and issues a binding award.
                </p>
              </div>

              <div className="p-3.5 rounded-xl border border-rose-100 dark:border-rose-900/30 bg-rose-50/40 dark:bg-rose-950/20">
                <div className="flex items-center gap-2 text-xs font-bold text-rose-900 dark:text-rose-200 mb-1">
                  <AlertOctagon className="h-4 w-4 text-rose-600" />
                  <span>3. Proxy Interview & Fraud Sanctions</span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  Investigating reports from Hiring Managers about lip-syncing/proxy interviewers, fake employment claims, and issuing marketplace blacklists.
                </p>
              </div>

              <div className="p-3.5 rounded-xl border border-emerald-100 dark:border-emerald-900/30 bg-emerald-50/40 dark:bg-emerald-950/20">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-900 dark:text-emerald-200 mb-1">
                  <Award className="h-4 w-4 text-emerald-600" />
                  <span>4. Agency Tiering & Trust Scoring</span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  Promoting top-performing agencies to "Tier-1 Preferred Vendor" status or demoting abusive vendors to "Probation" based on dispute frequency.
                </p>
              </div>

              <div className="p-3.5 rounded-xl border border-amber-100 dark:border-amber-900/30 bg-amber-50/40 dark:bg-amber-950/20">
                <div className="flex items-center gap-2 text-xs font-bold text-amber-900 dark:text-amber-200 mb-1">
                  <Lock className="h-4 w-4 text-amber-600" />
                  <span>5. Non-Circumvention Enforcement</span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  Reviewing claims where a corporate recruiter attempted to poach a bench candidate directly off-platform to avoid standard submittal fee agreements.
                </p>
              </div>

              <div className="p-3.5 rounded-xl border border-cyan-100 dark:border-cyan-900/30 bg-cyan-50/40 dark:bg-cyan-950/20">
                <div className="flex items-center gap-2 text-xs font-bold text-cyan-900 dark:text-cyan-200 mb-1">
                  <Users className="h-4 w-4 text-cyan-600" />
                  <span>6. Seat Quotas & Enterprise Billing</span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  Approving customized seat expansions (e.g. 50+ recruiter seats), invoicing terms (Net-30/45), and unfreezing accounts on billing holds.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* SUB-VIEW 2: AGENCY ONBOARDING & KYB (MANUAL INTERVENTION 1)               */}
      {/* ========================================================================= */}
      {activeSubTab === 'agency_kyc' && (
        <div className="flex flex-col gap-4">
          <div className="bg-white dark:bg-[#0A1630] border border-slate-200 dark:border-[#1A2C4E] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Staffing Agency KYB & License Verification Queue
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Manual review of corporate filings, Certificate of Insurance (COI), and corporate domain checks before granting marketplace posting rights.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 px-2.5 py-1 rounded-lg border border-amber-200 dark:border-amber-800">
                {kycRecords.filter(r => r.status === 'Pending Verification').length} Pending Human Review
              </span>
            </div>
          </div>

          <div className="space-y-3">
            {kycRecords.map(rec => (
              <div 
                key={rec.id}
                className="bg-white dark:bg-[#0A1630] border border-slate-200 dark:border-[#1A2C4E] rounded-xl p-4.5 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white font-sans">
                      {rec.agencyName}
                    </h4>
                    <span className="text-[10.5px] font-mono font-bold bg-slate-100 dark:bg-[#1A2C4E] text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded">
                      EIN: {rec.einNumber}
                    </span>
                    <span className="text-[10.5px] font-mono text-slate-500 dark:text-slate-400">
                      • {rec.location}
                    </span>
                    <span className={`text-[10.5px] font-bold font-mono px-2 py-0.5 rounded-full ${
                      rec.status === 'Approved' ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800' :
                      rec.status === 'Needs Clarification' ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800' :
                      rec.status === 'Rejected' ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800' :
                      'bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800'
                    }`}>
                      {rec.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-sans text-slate-600 dark:text-slate-300">
                    <div>
                      <span className="text-[10.5px] text-slate-400 block font-mono">Primary Contact & Domain</span>
                      <strong>{rec.contactName}</strong> ({rec.contactEmail})
                      <div className="text-[11px] text-blue-600 dark:text-cyan-400">{rec.domain}</div>
                    </div>
                    <div>
                      <span className="text-[10.5px] text-slate-400 block font-mono">Insurance COI Policy</span>
                      <strong className={rec.coiStatus.includes('Valid') ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}>
                        {rec.coiStatus}
                      </strong>
                      <div className="text-[11px] text-slate-500">{rec.coiExpiry}</div>
                    </div>
                    <div>
                      <span className="text-[10.5px] text-slate-400 block font-mono">Requested Seats & Submission Time</span>
                      <strong>{rec.recruiterSeatsRequested} Recruiter Licenses</strong>
                      <div className="text-[11px] text-slate-500">{rec.submittedAt}</div>
                    </div>
                  </div>

                  {rec.notes && (
                    <div className="text-[11px] p-2 bg-slate-50 dark:bg-[#070B19] border border-slate-200 dark:border-[#1A2C4E] rounded-lg text-slate-600 dark:text-slate-300">
                      <strong>Admin Notes:</strong> {rec.notes}
                    </div>
                  )}
                </div>

                {/* Manual Review Actions */}
                <div className="flex items-center gap-2 shrink-0 self-end lg:self-center flex-wrap">
                  {rec.status !== 'Approved' && (
                    <button
                      onClick={() => handleUpdateKYC(rec.id, 'Approved')}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition flex items-center gap-1 cursor-pointer shadow-xs"
                    >
                      <Check className="h-3.5 w-3.5" />
                      Approve Agency
                    </button>
                  )}
                  {rec.status !== 'Needs Clarification' && (
                    <button
                      onClick={() => handleUpdateKYC(rec.id, 'Needs Clarification')}
                      className="px-3 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-700 dark:text-amber-300 text-xs font-bold transition flex items-center gap-1 cursor-pointer"
                    >
                      Request Docs
                    </button>
                  )}
                  {rec.status !== 'Rejected' && (
                    <button
                      onClick={() => handleUpdateKYC(rec.id, 'Rejected')}
                      className="px-3 py-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 text-rose-700 dark:text-rose-300 text-xs font-bold transition flex items-center gap-1 cursor-pointer border border-rose-200 dark:border-rose-800"
                    >
                      <X className="h-3.5 w-3.5" />
                      Reject
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* SUB-VIEW 3: RTR & DUPLICATE SUBMITTAL ARBITRATION (MANUAL INTERVENTION 2) */}
      {/* ========================================================================= */}
      {activeSubTab === 'rtr_disputes' && (
        <div className="flex flex-col gap-4">
          <div className="bg-white dark:bg-[#0A1630] border border-slate-200 dark:border-[#1A2C4E] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                RTR (Right to Represent) & Duplicate Submittal Arbitration Desk
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                When 2 staffing agencies submit the same bench candidate to the same client requirement, the Platform Admin reviews digital signatures and timestamps to issue a legally binding award.
              </p>
            </div>
            <span className="text-xs font-mono font-bold bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 px-2.5 py-1 rounded-lg border border-rose-200 dark:border-rose-800">
              Binding Arbitration Desk
            </span>
          </div>

          <div className="space-y-4">
            {rtrDisputes.map(disp => (
              <div 
                key={disp.id}
                className="bg-white dark:bg-[#0A1630] border border-slate-200 dark:border-[#1A2C4E] rounded-xl p-4.5 shadow-xs flex flex-col gap-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 dark:border-[#1A2C4E] pb-3">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase text-slate-400">{disp.id}</span>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      {disp.candidateName}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Target Role: <strong className="text-slate-800 dark:text-slate-200">{disp.jobRole}</strong> • Client: {disp.clientTarget}
                    </p>
                  </div>

                  <span className={`text-[10.5px] font-mono font-bold px-2.5 py-1 rounded-full ${
                    disp.status.includes('Resolved') 
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                      : 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
                  }`}>
                    {disp.status}
                  </span>
                </div>

                {/* Competing Agencies Evidence Side-by-Side */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Agency A */}
                  <div className="p-3.5 rounded-xl border border-slate-200 dark:border-[#1A2C4E] bg-slate-50/70 dark:bg-[#070B19] space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-blue-900 dark:text-blue-300 font-sans">
                        Agency A: {disp.agencyA.name}
                      </span>
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-900/60 text-blue-800 dark:text-cyan-200">
                        Proposed: {disp.agencyA.rateProposed}
                      </span>
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-300 space-y-1">
                      <div>Recruiter: <strong>{disp.agencyA.recruiter}</strong></div>
                      <div>Timestamp: <strong className="font-mono text-slate-800 dark:text-slate-200">{disp.agencyA.submittalTime}</strong></div>
                      <div className="flex items-center gap-1.5 pt-1">
                        <span className="text-[11px] font-medium">Signed Digital RTR Proof:</span>
                        {disp.agencyA.signedRTRDoc ? (
                          <span className="text-emerald-600 dark:text-emerald-400 font-bold text-[11px] flex items-center gap-0.5">
                            <Check className="h-3 w-3" /> Verified (PDF Attached)
                          </span>
                        ) : (
                          <span className="text-rose-600 dark:text-rose-400 font-bold text-[11px] flex items-center gap-0.5">
                            <X className="h-3 w-3" /> Missing Signed Document
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Agency B */}
                  <div className="p-3.5 rounded-xl border border-slate-200 dark:border-[#1A2C4E] bg-slate-50/70 dark:bg-[#070B19] space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-purple-900 dark:text-purple-300 font-sans">
                        Agency B: {disp.agencyB.name}
                      </span>
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-purple-100 dark:bg-purple-900/60 text-purple-800 dark:text-purple-200">
                        Proposed: {disp.agencyB.rateProposed}
                      </span>
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-300 space-y-1">
                      <div>Recruiter: <strong>{disp.agencyB.recruiter}</strong></div>
                      <div>Timestamp: <strong className="font-mono text-slate-800 dark:text-slate-200">{disp.agencyB.submittalTime}</strong></div>
                      <div className="flex items-center gap-1.5 pt-1">
                        <span className="text-[11px] font-medium">Signed Digital RTR Proof:</span>
                        {disp.agencyB.signedRTRDoc ? (
                          <span className="text-emerald-600 dark:text-emerald-400 font-bold text-[11px] flex items-center gap-0.5">
                            <Check className="h-3 w-3" /> Verified (PDF Attached)
                          </span>
                        ) : (
                          <span className="text-rose-600 dark:text-rose-400 font-bold text-[11px] flex items-center gap-0.5">
                            <X className="h-3 w-3" /> Missing Signed Document
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-[11px] p-2.5 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50 rounded-lg text-amber-900 dark:text-amber-200">
                  <strong>Client Stakeholder Feedback:</strong> {disp.clientRecruiterFeedback}
                </div>

                {disp.resolutionNotes && (
                  <div className="text-[11px] p-2.5 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50 rounded-lg text-emerald-900 dark:text-emerald-200">
                    <strong>Admin Binding Verdict:</strong> {disp.resolutionNotes}
                  </div>
                )}

                {/* Binding Ruling Action Bar */}
                {disp.status === 'Pending Arbitration' && (
                  <div className="flex items-center justify-between border-t border-slate-200 dark:border-[#1A2C4E] pt-3 flex-wrap gap-2">
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      Platform Admin Binding Ruling:
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleArbitrateRTR(disp.id, 'Agency A')}
                        className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg transition cursor-pointer shadow-xs"
                      >
                        Award to {disp.agencyA.name}
                      </button>
                      <button
                        onClick={() => handleArbitrateRTR(disp.id, 'Agency B')}
                        className="px-3 py-1.5 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold rounded-lg transition cursor-pointer shadow-xs"
                      >
                        Award to {disp.agencyB.name}
                      </button>
                      <button
                        onClick={() => handleArbitrateRTR(disp.id, 'Void')}
                        className="px-3 py-1.5 bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 hover:bg-rose-100 border border-rose-200 dark:border-rose-800 text-xs font-bold rounded-lg transition cursor-pointer"
                      >
                        Void Both (Sanction Conflict)
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* SUB-VIEW 4: FRAUD, PROXY INTERVIEW & SANCTIONS (MANUAL INTERVENTION 3)    */}
      {/* ========================================================================= */}
      {activeSubTab === 'fraud_sanctions' && (
        <div className="flex flex-col gap-4">
          <div className="bg-white dark:bg-[#0A1630] border border-slate-200 dark:border-[#1A2C4E] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Proxy Interview, Profile Fraud & Market Sanctions Sentinel
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Direct escalation desk handling reports of proxy interviewers, fabricated candidate experience, and unauthorized rate poaching attempts.
              </p>
            </div>
            <span className="text-xs font-mono font-bold bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 px-2.5 py-1 rounded-lg border border-rose-200 dark:border-rose-800">
              Zero-Tolerance Anti-Fraud Desk
            </span>
          </div>

          <div className="space-y-3.5">
            {fraudRecords.map(item => (
              <div 
                key={item.id}
                className="bg-white dark:bg-[#0A1630] border border-slate-200 dark:border-[#1A2C4E] rounded-xl p-4.5 shadow-xs flex flex-col gap-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 dark:border-[#1A2C4E] pb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-lg bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 shrink-0">
                      <AlertOctagon className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-900 dark:text-white font-sans">{item.type}</span>
                        <span className={`text-[10px] font-mono font-bold px-2 py-0.2 rounded ${
                          item.severity === 'Critical' ? 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300' :
                          'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                        }`}>
                          {item.severity} Severity
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        Target: <strong className="text-slate-800 dark:text-slate-200">{item.targetCandidate}</strong> • Agency: {item.agencyAssociated}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className={`text-[10.5px] font-mono font-bold px-2.5 py-1 rounded-full ${
                      item.status === 'Candidate Blacklisted' || item.status === 'Account Suspended'
                        ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800'
                        : item.status === 'Investigation Pending'
                        ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
                        : 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                </div>

                <div className="text-xs text-slate-700 dark:text-slate-300 space-y-1.5 font-sans">
                  <div><strong>Incident Report:</strong> {item.details}</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    <strong>Evidence Provided:</strong> {item.evidenceProvided} • Reported by: <strong>{item.reportedBy}</strong> ({item.reportedAt})
                  </div>
                </div>

                {/* Sanction Actions */}
                <div className="flex items-center justify-between border-t border-slate-200 dark:border-[#1A2C4E] pt-3 flex-wrap gap-2">
                  <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    Immediate Action Controls:
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleSanctionAction(item.id, 'Candidate Blacklisted')}
                      className="px-2.5 py-1.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-lg transition cursor-pointer flex items-center gap-1 shadow-xs"
                    >
                      <Ban className="h-3.5 w-3.5" />
                      Blacklist Candidate
                    </button>
                    <button
                      onClick={() => handleSanctionAction(item.id, 'Account Suspended')}
                      className="px-2.5 py-1.5 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-lg transition cursor-pointer flex items-center gap-1 shadow-xs"
                    >
                      <Lock className="h-3.5 w-3.5" />
                      Suspend Agency Seat
                    </button>
                    <button
                      onClick={() => handleSanctionAction(item.id, 'Cleared False Alarm')}
                      className="px-2.5 py-1.5 bg-slate-100 dark:bg-[#1A2C4E] text-slate-700 dark:text-slate-300 hover:bg-slate-200 text-xs font-bold rounded-lg transition cursor-pointer"
                    >
                      Clear Report
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* SUB-VIEW 5: MULTI-TENANT AGENCY DIRECTORY & SEATS (MANUAL INTERVENTION 4) */}
      {/* ========================================================================= */}
      {activeSubTab === 'agency_directory' && (
        <div className="flex flex-col gap-4">
          <div className="bg-white dark:bg-[#0A1630] border border-slate-200 dark:border-[#1A2C4E] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Multi-Tenant Staffing Agency Registry (148 Enrolled Firms)
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Manage staffing firm seat tiers, adjust license quotas, view trust scores, and manually freeze/unfreeze agencies.
              </p>
            </div>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search 148 agencies or EIN..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-8.5 pr-3 py-1.5 bg-slate-50 dark:bg-[#070B19] border border-slate-200 dark:border-[#1A2C4E] rounded-lg text-xs text-slate-900 dark:text-white focus:outline-hidden font-sans"
              />
            </div>
          </div>

          <div className="bg-white dark:bg-[#0A1630] border border-slate-200 dark:border-[#1A2C4E] rounded-xl overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans">
                <thead className="bg-slate-50 dark:bg-[#070B19] text-slate-500 dark:text-slate-400 text-[10.5px] font-mono font-bold uppercase border-b border-slate-200 dark:border-[#1A2C4E]">
                  <tr>
                    <th className="p-3.5">Agency & Legal Entity</th>
                    <th className="p-3.5">Tier & Trust</th>
                    <th className="p-3.5">Recruiter Seats</th>
                    <th className="p-3.5">Bench Size</th>
                    <th className="p-3.5">Monthly Vol</th>
                    <th className="p-3.5">Status</th>
                    <th className="p-3.5 text-right">Intervention</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-[#1A2C4E]/60 text-slate-700 dark:text-slate-300">
                  {agencyDirectory
                    .filter(a => a.name.toLowerCase().includes(searchQuery.toLowerCase()) || a.legalEntity.toLowerCase().includes(searchQuery.toLowerCase()))
                    .map(agency => (
                      <tr key={agency.id} className="hover:bg-slate-50/50 dark:hover:bg-[#1A2C4E]/30 transition">
                        <td className="p-3.5">
                          <strong className="text-slate-900 dark:text-white text-xs block font-sans">
                            {agency.name}
                          </strong>
                          <span className="text-[10px] text-slate-400 font-mono">
                            {agency.legalEntity}
                          </span>
                        </td>
                        <td className="p-3.5">
                          <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full block w-fit ${
                            agency.tier === 'Tier-1 Elite' ? 'bg-purple-100 dark:bg-purple-900/60 text-purple-700 dark:text-purple-300' :
                            agency.tier === 'Verified Partner' ? 'bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-cyan-300' :
                            agency.tier === 'Probation' ? 'bg-rose-100 dark:bg-rose-900/60 text-rose-700 dark:text-rose-300' :
                            'bg-slate-100 dark:bg-[#1A2C4E] text-slate-700 dark:text-slate-300'
                          }`}>
                            {agency.tier}
                          </span>
                          <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 mt-0.5 block font-bold">
                            Score: {agency.trustScore}%
                          </span>
                        </td>
                        <td className="p-3.5 font-mono text-xs">
                          <strong>{agency.activeRecruiters}</strong> / {agency.maxSeats} Seats
                        </td>
                        <td className="p-3.5 font-mono text-xs font-bold text-slate-900 dark:text-white">
                          {agency.benchCount} Consultants
                        </td>
                        <td className="p-3.5 font-mono text-xs font-bold text-slate-700 dark:text-slate-300">
                          {agency.monthlyVolume}
                        </td>
                        <td className="p-3.5">
                          <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                            agency.status === 'Active' ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800' :
                            agency.status === 'Suspended' ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800' :
                            'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
                          }`}>
                            {agency.status}
                          </span>
                        </td>
                        <td className="p-3.5 text-right">
                          <button
                            onClick={() => handleToggleAgencyStatus(agency.id)}
                            className={`px-2.5 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                              agency.status === 'Active'
                                ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-300 hover:bg-rose-100 border border-rose-200 dark:border-rose-800'
                                : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                            }`}
                          >
                            {agency.status === 'Active' ? 'Suspend Agency' : 'Reactivate'}
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

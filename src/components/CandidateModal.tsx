import { useState, FormEvent } from 'react';
import { createPortal } from 'react-dom';
import { Candidate, UserRole } from '../types';
import CandidateTrackModal from './CandidateTrackModal';
import { 
  ArrowLeft, Building2, Bookmark, Check, ShieldCheck, 
  MapPin, Award, FileText, MessageSquare, ExternalLink,
  Github, Globe, CheckCircle, Cpu, Network, Briefcase,
  Share2, Copy, Sliders, Edit3, Clock
} from 'lucide-react';

interface CandidateModalProps {
  candidate: Candidate;
  currentRole?: UserRole;
  onClose: () => void;
  onSave: (id: string) => void;
  onUpdateNotes: (id: string, notes: string) => void;
  onInitiateChat?: (candidate: Candidate) => void;
  onEditCandidate?: (candidate: Candidate) => void;
  onTrackCandidate?: (candidate: Candidate) => void;
}

interface PortfolioProject {
  id: string;
  title: string;
  description: string;
  role: string;
  impact: string;
  starsCount: number;
  githubUrl: string;
  demoUrl: string;
  keyFeatures: string[];
  techStack: string[];
  architectureType: string;
}

export default function CandidateModal({
  candidate,
  currentRole = 'Recruiter',
  onClose,
  onSave,
  onUpdateNotes,
  onInitiateChat,
  onEditCandidate,
  onTrackCandidate
}: CandidateModalProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'skills' | 'projects' | 'notes'>('overview');
  const [notesText, setNotesText] = useState<string>(candidate.notes || '');
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [showTrackModal, setShowTrackModal] = useState<boolean>(false);
  const [trackInitialTab, setTrackInitialTab] = useState<'all' | 'interviews' | 'placements'>('all');

  const showNotification = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2500);
  };

  const handleNotesSubmit = (e: FormEvent) => {
    e.preventDefault();
    onUpdateNotes(candidate.id, notesText);
    showNotification('Recruiter notes saved to candidate profile.');
  };

  const handleCopyShareLink = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  // Determine technical archetype
  const titleLower = candidate.jobTitle.toLowerCase();
  const isData = titleLower.includes('tableau') || titleLower.includes('data') || titleLower.includes('sql') || titleLower.includes('bi');
  const isCloud = titleLower.includes('aws') || titleLower.includes('cloud') || titleLower.includes('devops');

  // Realistic verified career trajectory
  const experienceHistory = isData
    ? [
        { id: 1, title: 'Fortune 500 Financial Group', role: candidate.jobTitle, date: '2022 - Present', loc: 'Dallas, TX', active: true },
        { id: 2, title: 'HealthTech Analytics Solutions', role: 'Senior Enterprise BI Systems Analyst', date: '2019 - 2022', loc: 'Reston, VA', active: false },
        { id: 3, title: 'Omni Retail E-Commerce', role: 'Data Systems Engineer & Warehouse Specialist', date: '2016 - 2019', loc: 'Austin, TX', active: false }
      ]
    : isCloud
    ? [
        { id: 1, title: 'Enterprise Cloud Systems Inc.', role: candidate.jobTitle, date: '2022 - Present', loc: 'San Jose, CA', active: true },
        { id: 2, title: 'Fintech Infrastructure Labs', role: 'DevOps & Distributed Systems Architect', date: '2019 - 2022', loc: 'Jersey City, NJ', active: false },
        { id: 3, title: 'NextGen SaaS Solutions', role: 'Systems Engineer & Container Specialist', date: '2016 - 2019', loc: 'Chicago, IL', active: false }
      ]
    : [
        { id: 1, title: 'Apex Global Technologies', role: candidate.jobTitle, date: '2022 - Present', loc: 'Charlotte, NC', active: true },
        { id: 2, title: 'Mortgage Solutions & Banking', role: 'Senior Software Engineer (Spring / Cloud)', date: '2019 - 2022', loc: 'McLean, VA', active: false },
        { id: 3, title: 'Logistics Core Software', role: 'Core Software Developer & Microservices', date: '2016 - 2019', loc: 'Atlanta, GA', active: false }
      ];

  const domainExpertise = isData
    ? [
        { label: 'Financial Services & Risk', icon: Building2, duration: '6+ yrs', percentage: 94 },
        { label: 'Cloud Data Warehousing', icon: Cpu, duration: '4+ yrs', percentage: 88 },
        { label: 'Enterprise Reporting & BI', icon: Network, duration: '5+ yrs', percentage: 92 },
        { label: 'Compliance & Governance', icon: Briefcase, duration: '3+ yrs', percentage: 85 }
      ]
    : [
        { label: 'High-Availability Architecture', icon: Cpu, duration: '6+ yrs', percentage: 95 },
        { label: 'Distributed Microservices', icon: Network, duration: '5+ yrs', percentage: 90 },
        { label: 'Enterprise Security & Auth', icon: Building2, duration: '4+ yrs', percentage: 88 },
        { label: 'CI/CD & Cloud Orchestration', icon: Briefcase, duration: '4+ yrs', percentage: 86 }
      ];

  const mockProjects: PortfolioProject[] = [
    {
      id: 'proj-1',
      title: isData ? 'Spectra Enterprise Data Lakehouse' : 'Aether Distributed Cloud PolyMesh',
      description: isData 
        ? 'Designed and deployed an enterprise zero-latency data lakehouse engine synchronizing transactional streams into analytical dashboards.'
        : 'Engineered a highly available distributed service mesh providing zero-downtime microservices upgrades, traffic throttling, and mTLS encryption.',
      role: 'Lead Systems Architect',
      impact: 'Accelerated query response rates by 45% across 15M records while lowering operational latency.',
      starsCount: 142,
      githubUrl: 'https://github.com',
      demoUrl: 'https://kyconnect.com',
      keyFeatures: ['Automated Pipeline Orchestration', 'Real-Time Health Monitoring', 'Sub-second Latency SLA'],
      techStack: candidate.skills.slice(0, 4),
      architectureType: 'Enterprise Cloud'
    },
    {
      id: 'proj-2',
      title: isData ? 'Vortex Automated Analytics Engine' : 'Spectra Native API Gateway',
      description: isData
        ? 'A high-throughput forecasting engine auditing credit liability metrics through automated statistical modeling.'
        : 'A high-performance edge ingress router equipped with real-time statistics and hot-reloading authentication filters.',
      role: 'Principal Engineer',
      impact: 'Reduced container cold-start delay by 30% and improved audit throughput.',
      starsCount: 88,
      githubUrl: 'https://github.com',
      demoUrl: 'https://kyconnect.com',
      keyFeatures: ['Audit Traceability Matrix', 'Interactive Management Metrics', 'Automated Daily Reports'],
      techStack: candidate.skills.slice(2, 6).length ? candidate.skills.slice(2, 6) : ['Docker', 'AWS', 'PostgreSQL'],
      architectureType: 'Microservices Framework'
    }
  ];

  return createPortal(
    <div 
      className="fixed inset-0 z-[99999] flex flex-col md:flex-row bg-[#FAFBFD] dark:bg-[#0A1630] text-gray-900 dark:text-gray-100 font-sans select-none overflow-hidden animate-fade-in"
      id="candidate-profile-overlay"
    >
      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed top-5 right-5 z-[99999] bg-gray-900 dark:bg-slate-800 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-xl flex items-center gap-2 border border-gray-700 animate-fade-in">
          <CheckCircle className="h-4 w-4 text-emerald-400" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* LEFT SIDEBAR: Executive Candidate Summary */}
      <div 
        className="w-full md:w-80 lg:w-[350px] shrink-0 bg-white dark:bg-[#0A1630] border-r border-gray-200 dark:border-slate-800 flex flex-col overflow-y-auto px-5 py-6 text-left shadow-xs"
        id="candidate-sidebar-profile"
      >
        {/* Top Controls */}
        <div className="flex items-center justify-between mb-5">
          <button 
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-50 hover:bg-gray-100 dark:bg-slate-850 dark:hover:bg-slate-800 border border-gray-200 dark:border-slate-700 transition cursor-pointer text-gray-600 dark:text-gray-300"
            id="candidate-modal-back-btn"
            title="Go Back"
          >
            <ArrowLeft className="h-4.5 w-4.5" />
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onSave(candidate.id)}
              className={`p-2 rounded-lg border transition cursor-pointer ${
                candidate.isSaved 
                  ? 'bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-900 text-blue-600' 
                  : 'bg-gray-50 hover:bg-gray-100 dark:bg-slate-850 dark:hover:bg-slate-800 border-gray-200 dark:border-slate-800 text-gray-400 hover:text-gray-600'
              }`}
              title="Save candidate"
            >
              <Bookmark className={`h-4 w-4 ${candidate.isSaved ? 'fill-current' : ''}`} />
            </button>

            <button
              onClick={handleCopyShareLink}
              className="p-2 rounded-lg bg-gray-50 hover:bg-gray-100 dark:bg-slate-850 dark:hover:bg-slate-800 border border-gray-200 dark:border-slate-800 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-white transition cursor-pointer"
              title="Share profile link"
            >
              {copiedLink ? <Check className="h-4 w-4 text-emerald-500" /> : <Share2 className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Candidate Identifier & Title */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 px-2.5 py-1 rounded-md border border-blue-200 dark:border-blue-900/50">
              ID: {candidate.id}
            </span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900/40">
              {candidate.visaStatus}
            </span>
          </div>

          <div>
            <h2 className="text-base font-bold text-gray-900 dark:text-white leading-snug">
              {candidate.jobTitle}
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 flex items-center gap-1.5 font-medium">
              <MapPin className="h-3.5 w-3.5 text-blue-500 shrink-0" />
              <span>{candidate.location}</span>
              <span>•</span>
              <span>{candidate.experienceYears} Yrs Experience</span>
            </p>
          </div>
        </div>

        {/* 4-Stat Metric Strip */}
        <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-gray-100 dark:border-slate-800/60">
          <div className="p-2.5 rounded-xl bg-gray-50/80 dark:bg-slate-900/60 border border-gray-100 dark:border-slate-800/60 text-center">
            <span className="text-base font-bold text-blue-600 dark:text-blue-400 block leading-tight">
              {candidate.experienceYears} Yrs
            </span>
            <span className="text-[9.5px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider block mt-0.5">
              Experience
            </span>
          </div>

          <div className="p-2.5 rounded-xl bg-gray-50/80 dark:bg-slate-900/60 border border-gray-100 dark:border-slate-800/60 text-center">
            <span className="text-base font-bold text-emerald-600 dark:text-emerald-400 block leading-tight">
              100%
            </span>
            <span className="text-[9.5px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider block mt-0.5">
              ATS Verified
            </span>
          </div>
        </div>

        {/* Primary Action CTA */}
        <div className="mt-4 space-y-2">
          {onInitiateChat && currentRole !== 'Job Seeker' && (
            <button
              onClick={() => onInitiateChat(candidate)}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-2.5 px-4 rounded-xl transition cursor-pointer flex items-center justify-center gap-2 shadow-xs"
              id="candidate-contact-recruiter-btn"
            >
              <MessageSquare className="h-4 w-4" />
              <span>Contact Bench Partner</span>
            </button>
          )}

          <button
            onClick={() => showNotification(`Requested sanitized PDF resume for candidate ${candidate.id}. Dispatching to your email.`)}
            className="w-full bg-white dark:bg-slate-850 hover:bg-gray-50 dark:hover:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-slate-200 text-xs font-bold py-2 px-4 rounded-xl transition cursor-pointer flex items-center justify-center gap-2"
          >
            <FileText className="h-4 w-4 text-blue-500" />
            <span>Request PDF Resume</span>
          </button>

          <button
            onClick={() => {
              if (onTrackCandidate) {
                onTrackCandidate(candidate);
              } else {
                setTrackInitialTab('all');
                setShowTrackModal(true);
              }
            }}
            className="w-full bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:hover:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/60 text-emerald-800 dark:text-emerald-300 text-xs font-bold py-2 px-4 rounded-xl transition cursor-pointer flex items-center justify-center gap-2"
            id="candidate-track-cycle-btn"
          >
            <Clock className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            <span>Track Interviews & Placements</span>
          </button>

          {onEditCandidate && (
            <button
              onClick={() => {
                onClose();
                onEditCandidate(candidate);
              }}
              className="w-full bg-blue-50 hover:bg-blue-100 dark:bg-blue-950/40 dark:hover:bg-blue-950/60 border border-blue-200 dark:border-blue-800/60 text-blue-700 dark:text-blue-300 text-xs font-bold py-2 px-4 rounded-xl transition cursor-pointer flex items-center justify-center gap-2"
              id="candidate-edit-details-btn"
            >
              <Edit3 className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span>Edit Candidate Profile</span>
            </button>
          )}
        </div>

        {/* Bench Representation Box */}
        <div className="mt-5 p-3.5 rounded-xl bg-gray-50/70 dark:bg-slate-900/50 border border-gray-100 dark:border-slate-800/60 space-y-2 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
              Bench Representation
            </span>
            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
              <ShieldCheck className="h-3 w-3" /> Direct Agency
            </span>
          </div>

          <div className="pt-1">
            <p className="font-bold text-gray-800 dark:text-gray-200">{candidate.postedBy}</p>
            <p className="text-[11px] text-blue-600 dark:text-blue-400 font-medium">{candidate.company}</p>
          </div>
        </div>

        {/* Recruiter Private Notes */}
        <div className="mt-4 pt-4 border-t border-gray-100 dark:border-slate-800/60 flex-1 flex flex-col">
          <h4 className="text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">
            Internal Recruiter Notes
          </h4>

          <form onSubmit={handleNotesSubmit} className="flex-1 flex flex-col gap-2">
            <textarea
              rows={3}
              value={notesText}
              onChange={(e) => setNotesText(e.target.value)}
              placeholder="Add private evaluation notes, client feedback, or rate card targets..."
              className="w-full p-2.5 text-xs rounded-lg border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none font-medium"
            />
            <button
              type="submit"
              className="self-end px-3 py-1.5 text-xs font-bold rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition cursor-pointer shadow-2xs"
            >
              Save Notes
            </button>
          </form>
        </div>

      </div>

      {/* RIGHT WORKSPACE: Detailed Profile Views */}
      <div 
        className="flex-1 overflow-y-auto px-4 py-6 md:px-7 bg-[#FAFBFD] dark:bg-[#080E12] flex flex-col gap-5 text-left"
        id="candidate-workspace-pane"
      >
        {/* Navigation Tabs */}
        <div className="flex items-center justify-between border-b border-gray-200 dark:border-slate-800 pb-3">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'overview', label: 'Executive Overview' },
              { id: 'skills', label: 'Technical Skills' },
              { id: 'projects', label: 'Featured Projects' },
            ].map((t) => {
              const isActive = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setActiveTab(t.id as any)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                    isActive 
                      ? 'bg-blue-600 text-white shadow-xs' 
                      : 'bg-white dark:bg-[#0A1630] text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800 border border-gray-200 dark:border-slate-800'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>

          <span className="text-xs text-gray-500 dark:text-gray-400 hidden sm:inline font-medium">
            Candidate #{candidate.id}
          </span>
        </div>

        {/* TAB 1: EXECUTIVE OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-5" id="candidate-overview-tab">
            
            {/* Professional Summary */}
            <div className="p-5 rounded-xl bg-white dark:bg-[#0A1630] border border-gray-200 dark:border-slate-800 space-y-2 shadow-2xs">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Professional Trajectory & Overview
              </h3>
              <p className="text-xs text-gray-700 dark:text-slate-300 leading-relaxed font-sans">
                Senior {candidate.jobTitle} with {candidate.experienceYears}+ years of hands-on delivery experience across enterprise architectures. Demonstrates proven mastery across {candidate.skills.slice(0, 3).join(', ')}, coupled with robust architectural understanding, automated CI/CD pipelines, and high-throughput production support. Verified legal work authorization under {candidate.visaStatus} status.
              </p>
            </div>

            {/* Career Timeline */}
            <div className="p-5 rounded-xl bg-white dark:bg-[#0A1630] border border-gray-200 dark:border-slate-800 space-y-4 shadow-2xs">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-blue-500" />
                Verified Experience Timeline
              </h3>

              <div className="space-y-3">
                {experienceHistory.map((item) => (
                  <div 
                    key={item.id}
                    className="p-3.5 rounded-xl bg-gray-50/70 dark:bg-slate-900/50 border border-gray-100 dark:border-slate-800/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2"
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <h4 className="text-xs font-bold text-gray-900 dark:text-white">{item.title}</h4>
                        {item.active && (
                          <span className="text-[9px] font-bold px-2 py-0.2 rounded-full bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-900">
                            Current
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-blue-600 dark:text-blue-400 font-semibold">{item.role}</p>
                    </div>

                    <div className="text-left sm:text-right text-[11px] text-gray-500 dark:text-gray-400 font-mono">
                      <span>{item.date}</span>
                      <span className="mx-1.5">•</span>
                      <span>{item.loc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Domain Competencies */}
            <div className="p-5 rounded-xl bg-white dark:bg-[#0A1630] border border-gray-200 dark:border-slate-800 space-y-4 shadow-2xs">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 flex items-center gap-2">
                <Award className="h-4 w-4 text-blue-500" />
                Domain Competencies & Knowledge Index
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {domainExpertise.map((domain, dIdx) => {
                  const Icon = domain.icon;
                  return (
                    <div 
                      key={dIdx}
                      className="p-3 rounded-lg bg-gray-50/60 dark:bg-slate-900/40 border border-gray-100 dark:border-slate-800/60 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Icon className="h-4 w-4 text-blue-500" />
                          <span className="text-xs font-bold text-gray-800 dark:text-gray-200">{domain.label}</span>
                        </div>
                        <span className="text-xs font-bold text-blue-600 dark:text-blue-400 font-mono">{domain.duration}</span>
                      </div>

                      <div className="w-full bg-gray-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                        <div 
                          className="bg-blue-600 h-full rounded-full"
                          style={{ width: `${domain.percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: TECHNICAL SKILLS */}
        {activeTab === 'skills' && (
          <div className="space-y-5" id="candidate-skills-tab">
            <div className="p-5 rounded-xl bg-white dark:bg-[#0A1630] border border-gray-200 dark:border-slate-800 space-y-4 shadow-2xs">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Primary Technical Stack ({candidate.skills.length} skills)
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Verified through resume parsing, code repository audits, and screening interviews.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                {candidate.skills.map((skill, idx) => (
                  <div 
                    key={idx}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 text-xs font-semibold text-gray-800 dark:text-slate-200 shadow-2xs"
                  >
                    <CheckCircle className="h-3.5 w-3.5 text-emerald-500" />
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Education & Credentials */}
            <div className="p-5 rounded-xl bg-white dark:bg-[#0A1630] border border-gray-200 dark:border-slate-800 space-y-3 shadow-2xs">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Education & Verification Status
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-lg bg-gray-50/70 dark:bg-slate-900/40 border border-gray-100 dark:border-slate-800/60">
                  <span className="text-[10px] uppercase font-bold text-gray-400 block mb-1">Degree Conferred</span>
                  <span className="font-bold text-gray-800 dark:text-gray-200">{candidate.education || 'Master of Science in Computer Engineering'}</span>
                </div>

                <div className="p-3 rounded-lg bg-gray-50/70 dark:bg-slate-900/40 border border-gray-100 dark:border-slate-800/60">
                  <span className="text-[10px] uppercase font-bold text-gray-400 block mb-1">Background Verification</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                    <ShieldCheck className="h-3.5 w-3.5" /> Cleared & Ready for Placement
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: FEATURED PROJECTS */}
        {activeTab === 'projects' && (
          <div className="space-y-4" id="candidate-projects-tab">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Verified Production Projects ({mockProjects.length})
            </h3>

            <div className="space-y-4">
              {mockProjects.map((proj) => (
                <div 
                  key={proj.id}
                  className="p-5 rounded-xl bg-white dark:bg-[#0A1630] border border-gray-200 dark:border-slate-800 space-y-3 shadow-2xs"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-100 dark:border-slate-800 pb-3">
                    <div>
                      <h4 className="text-sm font-bold text-gray-900 dark:text-white">{proj.title}</h4>
                      <p className="text-xs text-blue-600 dark:text-blue-400 font-semibold">{proj.role} • {proj.architectureType}</p>
                    </div>

                    <div className="flex items-center gap-2">
                      <a 
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold border border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-800 text-gray-700 dark:text-slate-300"
                      >
                        <Github className="h-3 w-3" /> Code Repo
                      </a>
                      <a 
                        href={proj.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 hover:bg-blue-100"
                      >
                        <ExternalLink className="h-3 w-3" /> Live Demo
                      </a>
                    </div>
                  </div>

                  <p className="text-xs text-gray-700 dark:text-slate-300 leading-relaxed">
                    {proj.description}
                  </p>

                  <div className="p-2.5 rounded-lg bg-blue-50/50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/40 text-xs">
                    <span className="font-bold text-blue-900 dark:text-blue-300">Measured Impact: </span>
                    <span className="text-gray-700 dark:text-slate-300">{proj.impact}</span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {proj.techStack.map((tech, tIdx) => (
                      <span 
                        key={tIdx}
                        className="text-[10px] font-medium px-2 py-0.5 rounded bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {showTrackModal && (
        <CandidateTrackModal
          candidate={candidate}
          initialTab={trackInitialTab}
          onClose={() => setShowTrackModal(false)}
        />
      )}
    </div>,
    document.body
  );
}

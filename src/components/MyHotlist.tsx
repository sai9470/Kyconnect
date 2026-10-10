import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { 
  Search, 
  Bookmark, 
  Linkedin, 
  ChevronDown, 
  Check, 
  Plus, 
  Share, 
  MoreVertical, 
  Edit3, 
  Copy, 
  ArrowLeftRight, 
  Award, 
  Trash2, 
  MapPin, 
  Briefcase, 
  Shield, 
  ChevronLeft, 
  ChevronRight, 
  User, 
  Sparkles, 
  X,
  Podcast,
  CheckCircle2,
  FileCheck2,
  ArrowRight,
  Clock,
  ShieldCheck,
  Send
} from 'lucide-react';
import { Candidate, ApprovedBenchCandidate, EmployerCandidateApproval } from '../types';
import CandidateTrackModal from './CandidateTrackModal';
import { INITIAL_APPROVED_BENCH_CANDIDATES, INITIAL_EMPLOYER_CANDIDATE_APPROVALS } from '../data';

interface MyHotlistProps {
  candidates: Candidate[];
  onAddCandidateClick: () => void;
  onEditCandidate?: (candidate: Candidate) => void;
  onUpdateCandidate?: (candidate: Candidate) => void;
  onDeleteCandidate?: (id: string) => void;
  onNavigateToJobMatches?: (candidate: Candidate) => void;
  onMarketApprovedCandidate?: (approvedCand: ApprovedBenchCandidate) => void;
  pendingApprovals?: EmployerCandidateApproval[];
  onActivateApprovedCandidate?: (approvedCand: EmployerCandidateApproval, destination: 'hotlist' | 'onboarded') => void;
}

export default function MyHotlist({ 
  candidates: propCandidates,
  onAddCandidateClick,
  onEditCandidate,
  onUpdateCandidate,
  onDeleteCandidate,
  onNavigateToJobMatches,
  onMarketApprovedCandidate,
  pendingApprovals,
  onActivateApprovedCandidate
}: MyHotlistProps) {
  // Candidate approvals pipeline (synced with Employer Admin)
  const [adminApprovals, setAdminApprovals] = useState<EmployerCandidateApproval[]>(
    pendingApprovals || INITIAL_EMPLOYER_CANDIDATE_APPROVALS
  );

  React.useEffect(() => {
    if (pendingApprovals) {
      setAdminApprovals(pendingApprovals);
    }
  }, [pendingApprovals]);

  const [adminApprovalHandoffTab, setAdminApprovalHandoffTab] = useState<'approved' | 'pending'>('approved');

  // Approved bench candidates assigned by Account Manager
  const [approvedCandidates, setApprovedCandidates] = useState<ApprovedBenchCandidate[]>(INITIAL_APPROVED_BENCH_CANDIDATES);
  const [isApprovedCardExpanded, setIsApprovedCardExpanded] = useState(true);
  
  // Local active states or derived states
  const [candidates, setLocalCandidates] = useState<Candidate[]>(() => {
    // If we have some, seed them; otherwise or additionally make sure our photo-perfect matching ones are there!
    const existing = [...propCandidates];
    
    // Check if we need to inject the specific candidates from Snapshot 1
    const hasCandidate1 = existing.some(c => c.id === 'HLSQA7TX');
    const hasCandidate2 = existing.some(c => c.id === 'NPPFS10MO');
    
    const injected: Candidate[] = [];
    if (!hasCandidate1) {
      injected.push({
        id: 'HLSQA7TX',
        visaStatus: 'H1B',
        jobTitle: 'Sr QA Analyst',
        location: 'Dallas, TX',
        experienceYears: 7,
        education: 'Bachelors',
        skills: ['Selenium', 'Jira', 'Postman', 'SQL', 'Automation', 'Jenkins'],
        postedBy: 'Surendra',
        postedByInitials: 'SK',
        company: 'AstroLite Partners',
        companyInitials: 'AP',
        timestamp: 'Active Now',
        isSaved: false,
        isHotlisted: true,
        notes: 'Exceptional test manager with extensive Selenium automation expertise.'
      });
    }
    if (!hasCandidate2) {
      injected.push({
        id: 'NPPFS10MO',
        visaStatus: 'Green Card',
        jobTitle: 'Python Full Stack Developer',
        location: 'Saint Charles, MO',
        experienceYears: 10,
        education: 'Masters',
        skills: ['Python', 'Django', 'React', 'AWS', 'PostgreSQL', 'Docker'],
        postedBy: 'Surendra',
        postedByInitials: 'SK',
        company: 'AstroLite Partners',
        companyInitials: 'AP',
        timestamp: 'Active Now',
        isSaved: false,
        isHotlisted: true,
        notes: 'Back-end focus with rich front-end capabilities in React/Redux architectures.'
      });
    }
    
    // Ensure all candidates have a valid isHotlisted flag (first 18 hotlisted, remainder onboarded-only)
    const normalizedExisting = existing.map((c, idx) => ({
      ...c,
      isHotlisted: c.isHotlisted !== undefined ? c.isHotlisted : idx < 18
    }));

    return [...injected, ...normalizedExisting];
  });

  // Hotlist tab filtering (All, Hotlisted, Onboarded)
  const [candidateCategoryTab, setCandidateCategoryTab] = useState<'all' | 'hotlisted' | 'onboarded'>('all');

  // Hotlist filter and search state
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [submittalsFilter, setSubmittalsFilter] = useState('All');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  
  // Interactive availability switches (stored local mapping)
  const [availabilityMap, setAvailabilityMap] = useState<Record<string, boolean>>({
    'HLSQA7TX': true,
    'NPPFS10MO': true
  });

  // Feedback notifications
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Snapshot modal states
  const [showSnapshotModal, setShowSnapshotModal] = useState(false);
  const [snapshotCandidate, setSnapshotCandidate] = useState<Candidate | null>(null);
  const [snapshotSlideCount, setSnapshotSlideCount] = useState<1 | 2 | 4>(4);
  const [snapshotStyle, setSnapshotStyle] = useState<'tesla' | 'silicon' | 'azure' | 'nordic'>('tesla');
  const [snapshotPreviewIndex, setSnapshotPreviewIndex] = useState(1);
  const [isSnapshotCreated, setIsSnapshotCreated] = useState(false);
  const [activeSlideEditText, setActiveSlideEditText] = useState('');
  const [isSlideEditing, setIsSlideEditing] = useState(false);

  // Candidate Dropdown Actions menu state (candidate.id as key)
  const [activeActionMenuId, setActiveActionMenuId] = useState<string | null>(null);

  // Category counts
  const countAll = candidates.length;
  const countHotlisted = candidates.filter(c => c.isHotlisted !== false).length;
  const countOnboarded = candidates.filter(c => c.isHotlisted === false).length;

  // Search and Category filter
  const filteredCandidates = candidates.filter(cand => {
    // Category tab filter
    if (candidateCategoryTab === 'hotlisted' && cand.isHotlisted === false) return false;
    if (candidateCategoryTab === 'onboarded' && cand.isHotlisted !== false) return false;

    const isSearchMatch = 
      cand.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cand.jobTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cand.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Status filter matches
    const isAvailable = availabilityMap[cand.id] !== false;
    let isStatusMatch = true;
    if (statusFilter === 'Active') isStatusMatch = isAvailable;
    if (statusFilter === 'Inactive') isStatusMatch = !isAvailable;

    return isSearchMatch && isStatusMatch;
  });

  // Toggle Hotlist status handler
  const handleToggleHotlist = (candId: string) => {
    setActiveActionMenuId(null);
    setLocalCandidates(prev => prev.map(c => {
      if (c.id === candId) {
        const nextHotlisted = c.isHotlisted === false ? true : false;
        showToast(nextHotlisted ? `Candidate ${c.id} added to active Hotlist` : `Candidate ${c.id} moved to Onboarded (removed from Hotlist)`);
        const updated = { ...c, isHotlisted: nextHotlisted };
        if (onUpdateCandidate) onUpdateCandidate(updated);
        return updated;
      }
      return c;
    }));
  };

  // Calculate high quality stats matching image 1
  const activeCount = Object.values(availabilityMap).filter(Boolean).length + (candidates.length - Object.keys(availabilityMap).length);
  const totalHotlistViews = 0;
  const totalSubmissions = 1;

  // Toggle switch handler
  const handleToggleAvailability = (candId: string) => {
    setAvailabilityMap(prev => {
      const newVal = !prev[candId];
      showToast(`${candId} availability changed to ${newVal ? 'Active' : 'Inactive'}`);
      return { ...prev, [candId]: newVal };
    });
  };

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };

  // Menu action handlers
  const handleCopyLink = (cand: Candidate) => {
    setActiveActionMenuId(null);
    // Simulating copying URL to clipboard
    const simulatedUrl = `https://techotlist.com/share/candidate/${cand.id}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(simulatedUrl);
    }
    showToast(`Copied sharable candidate link for ${cand.id}!`);
  };

  // Candidate interview & placement tracking modal state
  const [trackingCandidate, setTrackingCandidate] = useState<Candidate | null>(null);
  const [trackingInitialTab, setTrackingInitialTab] = useState<'all' | 'interviews' | 'placements'>('all');

  const handleEditCandidate = (cand: Candidate) => {
    setActiveActionMenuId(null);
    if (onEditCandidate) {
      onEditCandidate(cand);
    } else {
      showToast(`Opening editor for candidate ${cand.id}`);
    }
  };

  const handleTransferCandidate = (cand: Candidate) => {
    setActiveActionMenuId(null);
    showToast(`Transfer proposed for candidate ${cand.id} to enterprise cluster`);
  };

  const handleViewInterviews = (cand: Candidate) => {
    setActiveActionMenuId(null);
    setTrackingCandidate(cand);
    setTrackingInitialTab('interviews');
  };

  const handleViewPlacements = (cand: Candidate) => {
    setActiveActionMenuId(null);
    setTrackingCandidate(cand);
    setTrackingInitialTab('placements');
  };

  const handleDeleteLocalCandidate = (candId: string) => {
    setActiveActionMenuId(null);
    setLocalCandidates(prev => prev.filter(c => c.id !== candId));
    if (onDeleteCandidate) onDeleteCandidate(candId);
    showToast(`Candidate ${candId} deleted from hotlist`);
  };

  const openResumeSnapshotCreator = (candidate: Candidate) => {
    setSnapshotCandidate(candidate);
    setSnapshotPreviewIndex(1);
    setIsSnapshotCreated(false);
    setShowSnapshotModal(true);
  };

  const handleCreateSnapshot = () => {
    setIsSnapshotCreated(true);
    setTimeout(() => {
      setShowSnapshotModal(false);
      showToast(`Resume snapshot successfully compiled as downloadable PDF slide deck!`);
    }, 1500);
  };

  // Styled templates metadata based on Screenshot 2
  const SNAPSHOT_TEMPLATES = [
    { key: 'tesla', name: 'Tesla Blue', color: 'bg-blue-600', bulletColor: 'bg-blue-600', desc: 'Recommended for 0-3 Years' },
    { key: 'silicon', name: 'Silicon Graphite', color: 'bg-slate-750', bulletColor: 'bg-amber-500', desc: 'Recommended for 0-3 Years' },
    { key: 'azure', name: 'Azure Nebula', color: 'bg-indigo-900', bulletColor: 'bg-purple-500', desc: 'Recommended for 0-3 Years' },
    { key: 'nordic', name: 'Nordic Spruce', color: 'bg-teal-900', bulletColor: 'bg-teal-600', desc: 'Recommended for 0-3 Years' }
  ] as const;

  return (
    <div className="flex flex-col gap-6 animate-fade-in text-gray-800 dark:text-gray-100" id="my-hotlist-dashboard">
      
      {/* Dynamic Toast Feedback Overlay */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#0F172A] dark:bg-[#0E171B] border border-gray-800 dark:border-slate-800 text-white text-xs font-bold font-sans py-3 px-5 rounded-xl shadow-2xl flex items-center gap-2.5 animate-slide-in" id="toast-banner">
          <div className="h-2 w-2 rounded-full bg-blue-400 animate-ping" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Title & Top Search Panel */}
      <div className="flex flex-col gap-4" id="hotlist-meta-header">
        <div className="flex flex-col xl:flex-row xl:items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold font-sans tracking-tight text-gray-900 dark:text-white flex items-center gap-2 select-none">
              My Hotlist
            </h2>
            <p className="text-xs text-gray-400 dark:text-gray-400 mt-1">
              Active bench candidates cleared and ready for marketplace marketing.
            </p>
          </div>

          {/* Top Right Card: Candidates Approved by Account Admin for Marketing */}
          <div className="w-full xl:w-[480px] bg-gradient-to-br from-emerald-50/90 to-teal-50/50 dark:from-[#0E1B17] dark:to-[#0F231E] border border-emerald-200/90 dark:border-emerald-800/60 rounded-2xl p-3.5 shadow-sm text-left">
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-emerald-200/60 dark:border-emerald-800/50">
              <div className="flex items-center gap-2">
                <div className="h-7 w-7 rounded-lg bg-emerald-500 text-white flex items-center justify-center font-bold text-xs shadow-xs">
                  <CheckCircle2 className="h-4 w-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-xs font-bold text-gray-900 dark:text-white font-sans">
                      Approved for Marketing
                    </h4>
                    <span className="text-[10px] font-extrabold px-1.5 py-0.2 rounded-full bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300">
                      {approvedCandidates.length} Candidates
                    </span>
                  </div>
                  <p className="text-[10.5px] text-gray-500 dark:text-gray-400">
                    Cleared Type A Assessment by Account Admin
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setIsApprovedCardExpanded(prev => !prev)}
                className="text-xs text-emerald-700 dark:text-emerald-400 font-bold hover:underline cursor-pointer flex items-center gap-1"
              >
                <span>{isApprovedCardExpanded ? 'Collapse' : 'Expand'}</span>
                <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${isApprovedCardExpanded ? 'rotate-180' : ''}`} />
              </button>
            </div>

            {isApprovedCardExpanded && (
              <div className="mt-2.5 flex flex-col gap-2 max-h-56 overflow-y-auto pr-1">
                {approvedCandidates.map((cand) => (
                  <div 
                    key={cand.id}
                    className="p-2.5 bg-white dark:bg-[#0E171B] border border-emerald-100 dark:border-emerald-900/40 rounded-xl flex items-center justify-between gap-3 shadow-2xs hover:border-emerald-300 dark:hover:border-emerald-700 transition"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="h-8 w-8 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-bold text-[11px] flex items-center justify-center shrink-0 border border-emerald-200/60 dark:border-emerald-800/60">
                        {cand.firstName.charAt(0)}{cand.lastName.charAt(0)}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <p className="text-xs font-bold text-gray-900 dark:text-white truncate">
                            {cand.firstName} {cand.lastName}
                          </p>
                          <span className="text-[9px] font-mono font-bold px-1.5 py-0.2 rounded bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300">
                            {cand.visaStatus}
                          </span>
                        </div>
                        <p className="text-[11px] text-gray-500 dark:text-gray-400 truncate">
                          {cand.jobTitle} • {cand.experienceYears}y exp
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        if (onMarketApprovedCandidate) {
                          onMarketApprovedCandidate(cand);
                        } else {
                          onAddCandidateClick();
                        }
                      }}
                      className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold shadow-xs transition cursor-pointer select-none"
                      title="Onboard & Market with Pre-filled Account Manager profile"
                    >
                      <span>Onboard & Market</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Input Bar & Linked Actions */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 font-sans" id="search-action-header">
          <div className="flex items-center gap-2.5">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search using Name, Email or Job Title"
                className="w-full sm:w-80 rounded-xl border border-gray-200 dark:border-slate-850/80 bg-white dark:bg-[#0E171B] pl-9 pr-4 py-2 text-xs placeholder-gray-405 dark:placeholder-gray-500 focus:ring-2 focus:ring-blue-105 outline-none focus:border-blue-600 font-medium"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <button 
              onClick={() => setSearchTerm('')}
              className="px-4 py-2 border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#0E171B] text-gray-700 dark:text-gray-300 rounded-xl text-xs font-bold hover:bg-gray-50 dark:hover:bg-slate-900 cursor-pointer transition select-none"
            >
              Clear
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={onAddCandidateClick}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition shadow-xs flex items-center gap-1.5 cursor-pointer select-none"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Onboard New Candidate</span>
            </button>

            <button 
              onClick={() => showToast('Opening saved jobs matching bench skills')}
              className="px-4 py-2 border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#0E171B] text-gray-750 dark:text-gray-300 rounded-xl text-xs font-bold hover:bg-gray-50 dark:hover:bg-slate-900 cursor-pointer transition flex items-center gap-1.5 select-none"
            >
              <Bookmark className="h-3.5 w-3.5 text-gray-405 dark:text-gray-400" />
              <span>Saved Jobs</span>
            </button>

            <button 
              onClick={() => showToast('Initiating Linkedin OAuth Connection')}
              className="px-4 py-2 bg-[#0077B5] hover:bg-[#006396] text-white rounded-xl text-xs font-bold transition shadow-xs flex items-center gap-1.5 cursor-pointer select-none"
            >
              <Linkedin className="h-3.5 w-3.5 fill-white stroke-none" />
              <span>Connect to LinkedIn</span>
            </button>
          </div>
        </div>
      </div>

      {/* Category Tabs: All, Hotlisted, Onboarded */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white dark:bg-[#0E171B] p-2 sm:p-2.5 rounded-2xl shadow-xs" id="hotlist-category-tabs-row">
        <div className="flex items-center gap-1.5 bg-gray-100/80 dark:bg-slate-900/60 p-1 rounded-xl">
          <button
            onClick={() => setCandidateCategoryTab('all')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition cursor-pointer select-none ${
              candidateCategoryTab === 'all'
                ? 'bg-white dark:bg-[#0E171B] text-blue-600 dark:text-blue-400 shadow-xs'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
            id="tab-all-candidates"
          >
            <span>All</span>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
              candidateCategoryTab === 'all'
                ? 'bg-blue-50 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400'
                : 'bg-gray-200/80 dark:bg-slate-800 text-gray-600 dark:text-gray-400'
            }`}>
              {countAll}
            </span>
          </button>

          <button
            onClick={() => setCandidateCategoryTab('hotlisted')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition cursor-pointer select-none ${
              candidateCategoryTab === 'hotlisted'
                ? 'bg-white dark:bg-[#0E171B] text-blue-600 dark:text-blue-400 shadow-xs'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
            id="tab-hotlisted-candidates"
          >
            <span>Hotlisted</span>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
              candidateCategoryTab === 'hotlisted'
                ? 'bg-blue-50 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400'
                : 'bg-gray-200/80 dark:bg-slate-800 text-gray-600 dark:text-gray-400'
            }`}>
              {countHotlisted}
            </span>
          </button>

          <button
            onClick={() => setCandidateCategoryTab('onboarded')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition cursor-pointer select-none ${
              candidateCategoryTab === 'onboarded'
                ? 'bg-white dark:bg-[#0E171B] text-blue-600 dark:text-blue-400 shadow-xs'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
            id="tab-onboarded-candidates"
          >
            <span>Onboarded</span>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
              candidateCategoryTab === 'onboarded'
                ? 'bg-blue-50 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400'
                : 'bg-gray-200/80 dark:bg-slate-800 text-gray-600 dark:text-gray-400'
            }`}>
              {countOnboarded}
            </span>
          </button>
        </div>

        <div className="flex items-center gap-2 px-2 text-xs text-gray-500 dark:text-gray-400">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-cyan-500" />
          <span>
            {candidateCategoryTab === 'all' && 'All bench profiles (onboarded & hotlisted)'}
            {candidateCategoryTab === 'hotlisted' && 'Candidates actively published on the public hotlist'}
            {candidateCategoryTab === 'onboarded' && 'Onboarded bench candidates not yet placed on hotlist'}
          </span>
        </div>
      </div>

      {/* Stats Summary Panel corresponding to Screenshot 1 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-0.5 bg-gradient-to-r from-blue-500 to-blue-650 bg-blue-600 dark:from-[#0E171B] dark:to-slate-900 shadow-md sm:rounded-2xl overflow-hidden p-0.5 text-white text-center select-none" id="hotlist-stats-banner">
        {/* Metric 1 */}
        <div className="bg-[#2563EB]/10 dark:bg-slate-950/20 backdrop-blur-xs py-5 px-3 flex flex-col items-center justify-center font-sans">
          <p className="text-2xl font-black">
            {candidateCategoryTab === 'onboarded' ? countOnboarded : candidateCategoryTab === 'hotlisted' ? countHotlisted : countAll}
          </p>
          <p className="text-[10px] sm:text-[11px] font-medium text-blue-100 dark:text-gray-400 tracking-wider mt-1">
            {candidateCategoryTab === 'onboarded' ? 'Total Onboarded' : candidateCategoryTab === 'hotlisted' ? 'Total Hotlist' : 'Total Profiles'}
          </p>
        </div>
        
        {/* Metric 2 */}
        <div className="bg-[#2563EB]/10 dark:bg-slate-950/20 backdrop-blur-xs py-5 px-3 flex flex-col items-center justify-center font-sans border-l border-white/10 dark:border-slate-800/60">
          <p className="text-2xl font-black">{activeCount}</p>
          <p className="text-[10px] sm:text-[11px] font-medium text-blue-100 dark:text-gray-400 tracking-wider mt-1">
            {candidateCategoryTab === 'onboarded' ? 'Active Onboarded' : 'Active Hotlist'}
          </p>
        </div>

        {/* Metric 3 */}
        <div className="bg-[#2563EB]/10 dark:bg-slate-950/20 backdrop-blur-xs py-5 px-3 flex flex-col items-center justify-center font-sans border-l border-white/10 dark:border-slate-800/60">
          <p className="text-2xl font-black">{totalHotlistViews}</p>
          <p className="text-[10px] sm:text-[11px] font-medium text-blue-100 dark:text-gray-400 tracking-wider mt-1">Total Views</p>
        </div>

        {/* Metric 4 */}
        <div className="bg-[#2563EB]/10 dark:bg-slate-950/20 backdrop-blur-xs py-5 px-3 flex flex-col items-center justify-center font-sans border-l border-white/10 dark:border-slate-800/60">
          <p className="text-2xl font-black">{totalSubmissions}</p>
          <p className="text-[10px] sm:text-[11px] font-medium text-blue-100 dark:text-gray-400 tracking-wider mt-1">Total Submissions</p>
        </div>
      </div>

      {/* Filter and View Layout Row matching Screenshot 1 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-sans" id="hotlist-filter-row">
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Filter 1: Status */}
          <div className="relative">
            <select 
              title="Filter by Status"
              className="appearance-none pr-8 pl-4 py-1.5 border border-gray-200 dark:border-slate-850/80 rounded-xl bg-white dark:bg-[#0E171B] text-xs font-semibold text-gray-700 dark:text-gray-300 outline-none cursor-pointer focus:ring-1 focus:ring-blue-500"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">Status (All)</option>
              <option value="Active">Active Availability</option>
              <option value="Inactive">Inactive Availability</option>
            </select>
            <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 h-4.5 w-4 pointer-events-none text-gray-400" />
          </div>

          {/* Filter 2: Views */}
          <div className="relative">
            <select 
              title="Filter by Views"
              className="appearance-none pr-8 pl-4 py-1.5 border border-gray-200 dark:border-slate-850/80 rounded-xl bg-white dark:bg-[#0E171B] text-xs font-semibold text-gray-700 dark:text-gray-300 outline-none cursor-pointer focus:ring-1 focus:ring-blue-500"
              disabled
            >
              <option value="All">Views (All)</option>
              <option value="high">Popular (&gt; 10 Views)</option>
            </select>
            <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 h-4.5 w-4 pointer-events-none text-gray-400" />
          </div>

          {/* Filter 3: Submittals */}
          <div className="relative">
            <select 
              title="Filter by Submittals"
              className="appearance-none pr-8 pl-4 py-1.5 border border-gray-200 dark:border-slate-850/80 rounded-xl bg-white dark:bg-[#0E171B] text-xs font-semibold text-gray-700 dark:text-gray-300 outline-none cursor-pointer focus:ring-1 focus:ring-blue-500"
              disabled
            >
              <option value="All">Submissions (All)</option>
              <option value="0">0 Submissions</option>
              <option value="1">1+ Submissions</option>
            </select>
            <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 h-4.5 w-4 pointer-events-none text-gray-400" />
          </div>
        </div>

        {/* Layout Mode switch icons */}
        <div className="flex items-center gap-1.5 bg-gray-100 p-1.5 dark:bg-slate-900 rounded-xl w-fit self-end sm:self-center">
          <button 
            type="button"
            onClick={() => setViewMode('list')}
            className={`p-1 rounded-lg cursor-pointer ${viewMode === 'list' ? 'bg-blue-600 text-white shadow-xs' : 'text-gray-500'}`}
            title="List View"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <button 
            type="button"
            onClick={() => setViewMode('grid')}
            className={`p-1 rounded-lg cursor-pointer ${viewMode === 'grid' ? 'bg-blue-600 text-white shadow-xs' : 'text-gray-500'}`}
            title="Grid View"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h5v5H4V6zm11 0h5v5h-5V6zM4 13h5v5H4v-5zm11 0h5v5h-5v-5z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Main hotlist candidates grid container */}
      <div className="bg-white dark:bg-[#0E171B] rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm overflow-hidden text-left" id="hotlist-container">
        
        {viewMode === 'list' ? (
          /* Structured Table layout precisely mapping screenshot 1 and 3 */
          <div className="overflow-x-auto">
            <table className="w-full border-collapse" id="hotlist-grid-table">
              <thead>
                <tr className="bg-gray-50/50 dark:bg-slate-900/40 border-b border-gray-100 dark:border-slate-800 select-none">
                  <th className="px-5 py-3.5 text-[10.5px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest text-left">Candidate Details</th>
                  <th className="px-5 py-3.5 text-[10.5px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest text-left">Resume Snapshot</th>
                  <th className="px-5 py-3.5 text-[10.5px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest text-center">Availability</th>
                  <th className="px-5 py-3.5 text-[10.5px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest text-center">Metrics</th>
                  <th className="px-5 py-3.5 text-[10.5px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 dark:divide-slate-800/60 font-sans">
                {filteredCandidates.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center py-12 text-xs text-gray-400 dark:text-gray-550 font-medium">
                      No active search matches in your current bench directory.
                    </td>
                  </tr>
                ) : (
                  filteredCandidates.map((cand) => {
                    const isAvailable = availabilityMap[cand.id] !== false;
                    const isMenuOpen = activeActionMenuId === cand.id;
                    const viewsVal = cand.id === 'HLSQA7TX' ? 0 : 0;
                    const submitsVal = cand.id === 'HLSQA7TX' ? 1 : 0;
                    
                    return (
                      <tr key={cand.id} className="hover:bg-gray-50/10 dark:hover:bg-slate-800/10 transition">
                        
                        {/* 1. Candidate Details matching screenshot 1 */}
                        <td className="px-5 py-4">
                          <div className="flex flex-col text-left">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-black font-mono text-gray-950 dark:text-white tracking-tight">{cand.id}</span>
                              {cand.isHotlisted !== false ? (
                                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[9.5px] font-bold bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-900/40">
                                  Hotlisted
                                </span>
                              ) : (
                                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[9.5px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
                                  Onboarded
                                </span>
                              )}
                              {cand.isHotlisted === false && (
                                <button
                                  onClick={() => handleToggleHotlist(cand.id)}
                                  className="text-[9.5px] font-bold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer ml-1"
                                  title="Add to Hotlist"
                                >
                                  + Add to Hotlist
                                </button>
                              )}
                            </div>
                            <span className="text-xs font-bold text-gray-800 dark:text-gray-200 mt-0.5">{cand.jobTitle}</span>
                            <div className="flex items-center gap-2 text-[11px] text-gray-405 dark:text-gray-505 mt-1 font-medium select-none">
                              <span className="flex items-center gap-0.5 whitespace-nowrap">
                                <MapPin className="h-3 w-3 text-gray-400 shrink-0" />
                                {cand.location}
                              </span>
                              <span className="text-gray-300 dark:text-slate-800">•</span>
                              <span className="flex items-center gap-0.5 whitespace-nowrap">
                                <Briefcase className="h-3 w-3 text-gray-400 shrink-0" />
                                {cand.experienceYears}+ Yrs
                              </span>
                              <span className="text-gray-300 dark:text-slate-800">•</span>
                              <span className="whitespace-nowrap text-amber-600 dark:text-amber-500 font-bold">
                                On Bench: {Math.floor(Math.random() * 45) + 5} days
                              </span>
                            </div>
                          </div>
                        </td>

                        {/* 2. Resume Snapshot Button matching screenshot 1 */}
                        <td className="px-5 py-4">
                          <div className="relative">
                            <button
                              onClick={() => openResumeSnapshotCreator(cand)}
                              className="inline-flex items-center justify-between w-32 px-3 py-1.5 border border-blue-200 dark:border-blue-900/65 bg-blue-50/40 dark:bg-blue-950/20 text-[11.5px] font-bold text-blue-600 dark:text-blue-400 rounded-lg cursor-pointer hover:bg-blue-100/30 dark:hover:bg-blue-950/40 transition select-none text-left"
                            >
                              <span>Create</span>
                              <ChevronDown className="h-3.5 w-3.5 stroke-[2]" />
                            </button>
                          </div>
                        </td>

                        {/* 3. Availability Toggle Switch matching screenshot 1 */}
                        <td className="px-5 py-4 text-center">
                          <div className="flex items-center justify-center">
                            <label className="relative inline-flex items-center cursor-pointer select-none">
                              <input 
                                type="checkbox" 
                                className="sr-only peer"
                                checked={isAvailable}
                                onChange={() => handleToggleAvailability(cand.id)}
                              />
                              <div className="w-10 h-5.5 bg-gray-200 dark:bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4.5 after:w-4.5 after:transition-all peer-checked:bg-emerald-500" />
                            </label>
                          </div>
                        </td>

                        {/* 4. Metrics column with Views & Submits vertical details */}
                        <td className="px-5 py-4 text-center">
                          <div className="flex items-center justify-center gap-4 text-center select-none font-sans">
                            <div className="flex flex-col items-center">
                              <span className="text-xs font-black text-gray-900 dark:text-white">{viewsVal}</span>
                              <span className="text-[10px] text-gray-450 dark:text-gray-500 font-medium whitespace-nowrap">Views</span>
                            </div>
                            <div className="flex flex-col items-center">
                              <span className="text-xs font-black text-gray-900 dark:text-white">{submitsVal}</span>
                              <span className="text-[10px] text-gray-450 dark:text-gray-500 font-medium whitespace-nowrap">Submits</span>
                            </div>
                          </div>
                        </td>

                        {/* 5. Actions column matching Screenshot 1 and 3 (Broadcast & Share removed per instructions) */}
                        <td className="px-5 py-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            {/* Primary button: AI Picks */}
                            <button
                              onClick={() => {
                                if (onNavigateToJobMatches) {
                                  onNavigateToJobMatches(cand);
                                } else {
                                  showToast(`AI system parsing matching requirements for ${cand.id}...`);
                                }
                              }}
                              className="w-full max-w-[130px] bg-gradient-to-r from-teal-400 to-cyan-500 hover:from-teal-500 hover:to-cyan-600 text-white text-[11px] font-extrabold py-1.5 px-3 rounded-lg shadow-sm font-sans flex items-center justify-center gap-1.5 cursor-pointer transition select-none"
                              id={`ai-picks-btn-${cand.id}`}
                              title="Jump to matching requirements for this candidate"
                            >
                              <Sparkles className="h-3.5 w-3.5 fill-white stroke-none" />
                              <span>AI Picks</span>
                            </button>

                            {/* Ellipsis Menu Button precisely aligned */}
                            <div className="relative">
                              <button
                                onClick={() => setActiveActionMenuId(isMenuOpen ? null : cand.id)}
                                className={`p-1.5 border border-gray-100 dark:border-slate-800 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-900 cursor-pointer select-none transition ${isMenuOpen ? 'bg-blue-50/50 dark:bg-slate-850' : ''}`}
                                title="Actions"
                                id={`actions-menu-btn-${cand.id}`}
                              >
                                <MoreVertical className="h-3.5 w-3.5 text-gray-500" />
                              </button>
                              
                              {isMenuOpen && (
                                <>
                                  <div className="fixed inset-0 z-10" onClick={() => setActiveActionMenuId(null)} />
                                  {/* Action Dropdown precisely matching Screenshot 3 + Hotlist Toggle */}
                                  <div className="absolute right-0 top-full mt-1.5 w-48 bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-xl shadow-xl z-20 overflow-hidden py-1 animate-scale-up" id={`actions-dropdown-${cand.id}`}>
                                    {/* Toggle Hotlist status */}
                                    <button 
                                      onClick={() => handleToggleHotlist(cand.id)}
                                      className="w-full flex items-center gap-2.5 px-4 py-2 text-left text-[11px] font-bold text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/20 cursor-pointer transition"
                                    >
                                      <Sparkles className="h-3.5 w-3.5 text-blue-500" />
                                      <span>{cand.isHotlisted !== false ? 'Remove from Hotlist' : '+ Add to Hotlist'}</span>
                                    </button>

                                    <div className="h-px bg-gray-100 dark:bg-slate-850/65 my-1" />

                                    {/* Edit Candidate */}
                                    <button 
                                      onClick={() => handleEditCandidate(cand)}
                                      className="w-full flex items-center gap-2.5 px-4 py-2 text-left text-[11px] font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-900 cursor-pointer transition"
                                    >
                                      <Edit3 className="h-3.5 w-3.5 text-gray-450" />
                                      <span>Edit</span>
                                    </button>
                                    
                                    {/* Copy Link */}
                                    <button 
                                      onClick={() => handleCopyLink(cand)}
                                      className="w-full flex items-center gap-2.5 px-4 py-2 text-left text-[11px] font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-900 cursor-pointer transition"
                                    >
                                      <Copy className="h-3.5 w-3.5 text-gray-450" />
                                      <span>Copy Link</span>
                                    </button>

                                    {/* Transfer */}
                                    <button 
                                      onClick={() => handleTransferCandidate(cand)}
                                      className="w-full flex items-center gap-2.5 px-4 py-2 text-left text-[11px] font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-900 cursor-pointer transition"
                                    >
                                      <ArrowLeftRight className="h-3.5 w-3.5 text-gray-450" />
                                      <span>Transfer</span>
                                    </button>

                                    {/* View Interviews */}
                                    <button 
                                      onClick={() => handleViewInterviews(cand)}
                                      className="w-full flex items-center gap-2.5 px-4 py-2 text-left text-[11px] font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-900 cursor-pointer transition"
                                    >
                                      <User className="h-3.5 w-3.5 text-gray-450" />
                                      <span>View Interviews</span>
                                    </button>

                                    {/* View Placements */}
                                    <button 
                                      onClick={() => handleViewPlacements(cand)}
                                      className="w-full flex items-center gap-2.5 px-4 py-2 text-left text-[11px] font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-900 cursor-pointer transition"
                                    >
                                      <Award className="h-3.5 w-3.5 text-gray-450" />
                                      <span>View Placements</span>
                                    </button>

                                    <div className="h-px bg-gray-100 dark:bg-slate-850/65 my-1" />

                                    {/* Delete Candidate */}
                                    <button 
                                      onClick={() => handleDeleteLocalCandidate(cand.id)}
                                      className="w-full flex items-center gap-2.5 px-4 py-1.5 text-left text-[11px] font-bold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-955/20 cursor-pointer transition"
                                    >
                                      <Trash2 className="h-3.5 w-3.5 text-rose-500" />
                                      <span>Delete</span>
                                    </button>
                                    
                                  </div>
                                </>
                              )}
                            </div>
                          </div>
                        </td>

                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        ) : (
          /* Responsive Bento-Style Grid Layout Alternative */
          <div className="p-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5" id="hotlist-grid-view">
            {filteredCandidates.map((cand) => {
              const isAvailable = availabilityMap[cand.id] !== false;
              return (
                <div key={cand.id} className="bg-gray-50/40 dark:bg-slate-900/10 border border-gray-100 dark:border-slate-800 p-4.5 rounded-xl flex flex-col gap-3 text-left">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold font-mono text-blue-600 dark:text-blue-400">{cand.id}</span>
                      {cand.isHotlisted !== false ? (
                        <span className="inline-flex items-center px-1.5 py-0.2 rounded-full text-[9px] font-bold bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400">
                          Hotlisted
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-1.5 py-0.2 rounded-full text-[9px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                          Onboarded
                        </span>
                      )}
                    </div>
                    <span className={`h-2.5 w-2.5 rounded-full ${isAvailable ? 'bg-emerald-500' : 'bg-gray-300'}`} />
                  </div>
                  <div>
                    <h4 className="text-xs font-black tracking-tight text-gray-900 dark:text-white leading-tight min-h-8">{cand.jobTitle}</h4>
                    <p className="text-[10.5px] text-gray-450 dark:text-gray-400 mt-1 flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-gray-400 shrink-0" />
                      {cand.location}
                    </p>
                    <p className="text-[10.5px] text-amber-600 dark:text-amber-500 font-bold mt-1">
                      On Bench: {Math.floor(Math.random() * 45) + 5} days
                    </p>
                  </div>
                  <div className="h-px bg-gray-100 dark:bg-slate-800/60" />
                  
                  <div className="flex items-center justify-between gap-2">
                    <button
                      onClick={() => {
                        if (onNavigateToJobMatches) {
                          onNavigateToJobMatches(cand);
                        } else {
                          showToast(`AI system parsing matching requirements for ${cand.id}...`);
                        }
                      }}
                      className="flex-1 bg-gradient-to-r from-teal-400 to-cyan-500 hover:from-teal-500 hover:to-cyan-600 text-white text-[10.5px] font-bold py-1.5 px-2 rounded-lg flex items-center justify-center gap-1 cursor-pointer transition select-none"
                    >
                      <Sparkles className="h-3 w-3 fill-white stroke-none" />
                      <span>AI Picks</span>
                    </button>

                    <button 
                      onClick={() => openResumeSnapshotCreator(cand)}
                      className="text-blue-600 dark:text-blue-400 text-[10.5px] font-bold hover:underline cursor-pointer px-2"
                    >
                      Snapshot ➔
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>

      {/* CREATE RESUME SNAPSHOT MODAL matched exactly with Screenshot 2 */}
      {showSnapshotModal && snapshotCandidate && (() => createPortal(
        <div className="fixed inset-0 z-55 flex items-center justify-center bg-[#090D16]/75 dark:bg-black/75 backdrop-blur-xs font-sans animate-fade-in" id="snapshot-modal-overlay">
          <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 shadow-2xl rounded-2xl max-w-5xl w-full mx-4 overflow-hidden flex flex-col" id="resume-snapshot-dialog">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4.5 border-b border-gray-100 dark:border-slate-800 select-none">
              <div className="text-left">
                <h3 className="text-base font-black text-gray-950 dark:text-white leading-tight">Create Resume Snapshot</h3>
                <p className="text-[11.5px] text-gray-405 dark:text-gray-400 mt-0.5">Choose a template and preview your snapshot</p>
              </div>
              <button 
                onClick={() => setShowSnapshotModal(false)}
                className="h-8 w-8 rounded-full bg-gray-50 hover:bg-gray-100 dark:bg-slate-850 dark:hover:bg-slate-800/80 flex items-center justify-center border border-gray-100 dark:border-slate-800 cursor-pointer transition"
                title="Close Window"
              >
                <X className="h-4.5 w-4.5 text-gray-550 dark:text-gray-450" />
              </button>
            </div>

            {/* Modal Progress Tracker row matching Screenshot 2 */}
            <div className="bg-gray-50/55 dark:bg-slate-900/30 px-6 py-3 border-b border-gray-100 dark:border-slate-800/40 flex items-center justify-center select-none font-sans">
              <div className="flex items-center gap-2.5">
                {/* Step 1: Completed status */}
                <div className="flex items-center gap-1.5">
                  <div className="h-5 w-5 rounded-full bg-emerald-550 text-emerald-500 dark:bg-emerald-950/20 flex items-center justify-center text-[10.5px]">
                    <Check className="h-3 w-3 stroke-[3] text-emerald-600" />
                  </div>
                  <span className="text-xs font-bold text-gray-700 dark:text-gray-300">Select Candidate</span>
                </div>

                <div className="w-10 h-0.5 bg-gray-300 dark:bg-slate-800" />

                {/* Step 2: Active */}
                <div className="flex items-center gap-1.5">
                  <div className="h-5 w-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10.5px] font-black">
                    2
                  </div>
                  <span className="text-xs font-bold text-blue-600 dark:text-blue-400">Customize Snapshot</span>
                </div>
              </div>
            </div>

            {/* Modal Grid Section: 2 Columns */}
            <div className="grid grid-cols-1 md:grid-cols-12 max-h-[80vh] overflow-y-auto" id="modal-container-grid">
              
              {/* Left Column Controls: md:col-span-4 */}
              <div className="md:col-span-4 border-r border-gray-100 dark:border-slate-800/80 p-5 flex flex-col gap-5 text-left bg-gray-50/10" id="controls-panel">
                
                {/* Section title (Customize label) */}
                <div>
                  <h4 className="text-[10px] uppercase font-bold tracking-widest text-[#5AB1E5] dark:text-blue-400">Customize Snapshot</h4>
                </div>

                {/* Active Candidate mini metadata info row */}
                <div className="p-3 bg-white dark:bg-[#070D10] border border-gray-100 dark:border-slate-800 rounded-xl flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-sky-50 dark:bg-sky-950/30 text-sky-600 dark:text-sky-300 font-extrabold flex items-center justify-center text-xs border border-sky-100 dark:border-sky-900/45 select-none">
                    {snapshotCandidate.id.substring(0, 2)}
                  </div>
                  <div className="flex-1 text-left min-w-0">
                    <p className="text-xs font-extrabold text-gray-950 dark:text-white truncate">{snapshotCandidate.id}</p>
                    <p className="text-[10.5px] text-gray-440 dark:text-gray-400 truncate">{snapshotCandidate.jobTitle}</p>
                    <button 
                      onClick={() => { showToast('Returning to Bench Directory...'); setShowSnapshotModal(false); }}
                      className="text-[10px] text-blue-500 font-bold hover:underline block mt-0.5 cursor-pointer leading-tight"
                    >
                      ← Change candidate
                    </button>
                  </div>
                </div>

                {/* Slide Count Control with blue outline selection styling */}
                <div className="flex flex-col gap-1.5 font-sans">
                  <label className="text-[10px] uppercase font-bold text-gray-405 dark:text-gray-500 tracking-wider">Slide Count</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[1, 2, 4].map((sc) => (
                      <button
                        key={sc}
                        type="button"
                        onClick={() => setSnapshotSlideCount(sc as any)}
                        className={`py-1.5 rounded-lg text-xs font-bold cursor-pointer transition select-none tracking-tight border ${
                          snapshotSlideCount === sc 
                            ? 'bg-blue-50/50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400 border-blue-600 ring-1 ring-blue-500' 
                            : 'bg-white dark:bg-[#0E171B] border-gray-200 dark:border-slate-800 text-gray-600 dark:text-gray-450 hover:bg-gray-50 dark:hover:bg-slate-900'
                        }`}
                      >
                        {sc} Slide{sc > 1 ? 's' : ''}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Choose Theme Styles list */}
                <div className="flex flex-col gap-2 font-sans">
                  <label className="text-[10px] uppercase font-bold text-gray-405 dark:text-gray-500 tracking-wider">Choose Style (By Experience)</label>
                  <div className="flex flex-col gap-2">
                    {SNAPSHOT_TEMPLATES.map((item) => (
                      <div 
                        key={item.key}
                        onClick={() => {
                          setSnapshotStyle(item.key);
                          showToast(`Style theme changed to ${item.name}`);
                        }}
                        className={`p-3 border rounded-xl flex items-start gap-2.5 cursor-pointer transition ${
                          snapshotStyle === item.key 
                            ? 'bg-blue-50/35 dark:bg-blue-950/15 border-blue-600/90 shadow-sm' 
                            : 'bg-white dark:bg-[#0E171B] border-gray-200 dark:border-slate-800 hover:bg-gray-50/50 dark:hover:bg-slate-900'
                        }`}
                        id={`snapshot-style-row-${item.key}`}
                      >
                        {/* Radio circle bullet colored depending on theme metadata */}
                        <div className={`h-4.5 w-4.5 rounded-full ${item.bulletColor} shrink-0 mt-0.5 border border-white dark:border-slate-900 flex items-center justify-center`}>
                          {snapshotStyle === item.key && <div className="h-1.5 w-1.5 bg-white rounded-full" />}
                        </div>
                        <div className="flex-1 text-left">
                          <p className={`text-xs font-bold ${snapshotStyle === item.key ? 'text-blue-750 dark:text-blue-300' : 'text-gray-800 dark:text-gray-200'}`}>{item.name}</p>
                          <p className="text-[10px] text-gray-405 dark:text-gray-500 mt-0.5">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Right Column Preview Panel: md:col-span-8 */}
              <div className="md:col-span-8 p-5 flex flex-col gap-4 font-sans bg-gray-50/20 dark:bg-[#080D10]" id="preview-panel">
                
                {/* Core Header Row of Snapshot Preview */}
                <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-[#0E171B] p-2.5 border border-gray-100 dark:border-slate-800/80 rounded-xl select-none" id="preview-sub-header">
                  <span className="text-[10px] uppercase font-bold text-gray-500 dark:text-white tracking-widest pl-1.5">Customize Snapshot</span>
                  
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-semibold text-gray-500">Preview {snapshotPreviewIndex}/{snapshotSlideCount}</span>
                    
                    {/* Inline edit button to customize slide content */}
                    <button
                      onClick={() => {
                        setIsSlideEditing(!isSlideEditing);
                        if (!isSlideEditing) {
                          setActiveSlideEditText(`${snapshotCandidate.id} Specialty Deck - Page ${snapshotPreviewIndex}`);
                        }
                      }}
                      className="inline-flex items-center gap-1 px-3 py-1 bg-white hover:bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 hover:border-gray-350 text-xs font-bold rounded-lg cursor-pointer transition text-gray-700 dark:text-gray-300"
                    >
                      <span>{isSlideEditing ? 'Done' : 'Edit'}</span>
                    </button>

                    <button
                      onClick={handleCreateSnapshot}
                      className="inline-flex items-center px-4 py-1 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg cursor-pointer transition shadow-xs"
                    >
                      Create Snapshot
                    </button>

                    {/* Nav pager arrows */}
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => setSnapshotPreviewIndex(prev => Math.max(1, prev - 1))}
                        disabled={snapshotPreviewIndex <= 1}
                        className="p-1 rounded bg-gray-150 hover:bg-gray-200 dark:bg-slate-800 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed text-gray-700 dark:text-gray-300"
                      >
                        <ChevronLeft className="h-4.5 w-4.5" />
                      </button>
                      <button
                        onClick={() => setSnapshotPreviewIndex(prev => Math.min(snapshotSlideCount, prev + 1))}
                        disabled={snapshotPreviewIndex >= snapshotSlideCount}
                        className="p-1 rounded bg-gray-150 hover:bg-gray-200 dark:bg-slate-800 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed text-gray-700 dark:text-gray-300"
                      >
                        <ChevronRight className="h-4.5 w-4.5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Simulated canvas of resume snapshot matched precisely with Screenshot 2 */}
                <div className={`aspect-video rounded-2xl p-6 flex flex-col justify-between text-white relative shadow-2xl overflow-hidden transition-all duration-300 ${
                  snapshotStyle === 'tesla' ? 'bg-[#1E3A8A] bg-gradient-to-tr from-[#172554] to-[#1E3A8A]' :
                  snapshotStyle === 'silicon' ? 'bg-[#1E293B] bg-gradient-to-tr from-[#0F172A] to-[#334155]' :
                  snapshotStyle === 'azure' ? 'bg-[#312E81] bg-gradient-to-tr from-[#1E1B4B] to-[#4338CA]' :
                  'bg-[#064E3B] bg-gradient-to-tr from-[#022C22] to-[#065F46]'
                }`} id="snapshot-canvas">
                  
                  {/* Watermark logo decoration in top-right */}
                  <div className="absolute top-4 right-5 opacity-20 font-bold tracking-widest text-[#F8FAFC] text-[8.5px] uppercase font-mono bg-white/10 px-2 py-0.5 rounded">
                    ASTRO SNAPSHOT DECK
                  </div>

                  {/* Absolute slide pager details */}
                  <div className="absolute left-6 top-4 block select-none">
                    <span className="text-[9px] font-bold text-blue-200/55 dark:text-gray-400 bg-black/20 px-2 py-0.5 rounded-full uppercase tracking-wider font-mono">
                      Slide {snapshotPreviewIndex} of {snapshotSlideCount}
                    </span>
                  </div>

                  {/* Canvas Main content aligned in central space */}
                  <div className="flex flex-col items-center justify-center text-center my-auto flex-1 gap-2.5">
                    
                    {/* Glowing rounded user thumbnail badge */}
                    <div className="h-14 w-14 rounded-full bg-slate-100 dark:bg-slate-800/80 text-blue-800 dark:text-blue-350 flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform" id="canvas-avatar">
                      <User className="h-8 w-8 stroke-[1.8]" />
                    </div>

                    {/* Quick profile tag */}
                    <div className="bg-blue-600/60 ring-2 ring-blue-500/30 text-white font-sans font-bold text-[10px] uppercase tracking-wider px-3 py-0.5 rounded-full shadow-inner select-none">
                      Quick Profile
                    </div>

                    {/* Dynamic Text / Form input for slide editing simulation */}
                    {isSlideEditing ? (
                      <div className="w-full max-w-sm" onClick={(e) => e.stopPropagation()}>
                        <input 
                          type="text" 
                          className="w-full text-center text-sm font-semibold border-b-2 border-white bg-transparent outline-none py-1 text-white"
                          value={activeSlideEditText}
                          onChange={(e) => setActiveSlideEditText(e.target.value)}
                        />
                        <span className="text-[9.5px] text-gray-300 block mt-1 animate-pulse font-mono">Press Done in top bar to lock changes</span>
                      </div>
                    ) : (
                      <div className="text-center font-sans">
                        <h4 className="text-xl font-bold tracking-tight text-white mb-0.5 uppercase font-mono">{snapshotCandidate.id}</h4>
                        <p className="text-sm font-black text-blue-105 text-cyan-300 tracking-wide">{snapshotCandidate.jobTitle}</p>
                      </div>
                    )}

                    {/* Technical details listed as bento labels */}
                    <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-xs text-gray-100 font-medium mt-1">
                      <span className="flex items-center gap-1">
                        <Briefcase className="h-3.5 w-3.5 text-blue-200" />
                        <span>{snapshotCandidate.experienceYears}+ Years</span>
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-blue-200" />
                        <span>{snapshotCandidate.location}</span>
                      </span>
                      <span className="flex items-center gap-1">
                        <Shield className="h-3.5 w-3.5 text-blue-200" />
                        <span>{snapshotCandidate.visaStatus} Visa</span>
                      </span>
                    </div>

                    {/* Bottom capsule indicator and active check */}
                    <div className="mt-3 bg-white/10 border border-white/10 py-1 px-4 rounded-full text-[11px] font-bold tracking-wide shadow-xs shrink-0 inline-block">
                      Open to Relocate: Yes
                    </div>

                  </div>

                  {/* Four indicator pages slider dots matching image 2 */}
                  <div className="flex items-center justify-center gap-1.5 select-none" id="slider-dots">
                    {Array.from({ length: snapshotSlideCount }).map((_, idx) => (
                      <span 
                        key={idx} 
                        onClick={() => setSnapshotPreviewIndex((idx + 1) as any)}
                        className={`h-1.5 rounded-full transition-all duration-150 cursor-pointer ${snapshotPreviewIndex === (idx + 1) ? 'w-4 bg-white' : 'w-1.5 bg-white/40 hover:bg-white/60'}`} 
                      />
                    ))}
                  </div>

                </div>

              </div>

            </div>

          </div>
        </div>
      , document.body))()}

      {/* Candidate Interviews & Placements Tracker Modal Portal */}
      {trackingCandidate && (
        <CandidateTrackModal
          candidate={trackingCandidate}
          initialTab={trackingInitialTab}
          onClose={() => setTrackingCandidate(null)}
          onUpdateCandidate={(updated) => {
            setLocalCandidates(prev => prev.map(c => c.id === updated.id ? updated : c));
            if (onUpdateCandidate) onUpdateCandidate(updated);
          }}
        />
      )}

    </div>
  );
}

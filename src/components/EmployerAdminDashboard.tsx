import { useState } from 'react';
import { 
  Users, 
  Briefcase, 
  Check, 
  Plus, 
  UserCheck, 
  Star, 
  Phone, 
  ArrowRight, 
  Edit3, 
  CheckCircle2, 
  Building2, 
  CreditCard, 
  TrendingUp, 
  Filter, 
  Search, 
  Clock, 
  Sparkles, 
  UserPlus, 
  AlertTriangle,
  Award,
  Layers,
  ChevronRight,
  ExternalLink
} from 'lucide-react';
import { 
  EmployerCandidateApproval, 
  RecruiterPerformance, 
  BenchSalesPerformance, 
  ClientAccount,
  ActiveTab
} from '../types';
import { 
  INITIAL_EMPLOYER_CANDIDATE_APPROVALS, 
  INITIAL_RECRUITER_PERFORMANCE, 
  INITIAL_BENCH_SALES_PERFORMANCE, 
  INITIAL_CLIENT_ACCOUNTS,
  INITIAL_SUBSCRIPTION_DATA 
} from '../data';
import CandidateApprovalModal from './CandidateApprovalModal';
import CreateCandidateModal from './CreateCandidateModal';

interface EmployerAdminDashboardProps {
  onNavigateTab?: (tab: ActiveTab) => void;
  candidates?: EmployerCandidateApproval[];
  onUpdateCandidate?: (updated: EmployerCandidateApproval) => void;
  onAddCandidate?: (newCand: EmployerCandidateApproval) => void;
}

export default function EmployerAdminDashboard({
  onNavigateTab,
  candidates: externalCandidates,
  onUpdateCandidate: externalUpdateCandidate,
  onAddCandidate: externalAddCandidate
}: EmployerAdminDashboardProps) {
  // Candidate state (fall back to internal if not provided by parent)
  const [internalCandidates, setInternalCandidates] = useState<EmployerCandidateApproval[]>(INITIAL_EMPLOYER_CANDIDATE_APPROVALS);
  const candidates = externalCandidates || internalCandidates;

  const handleUpdate = (updated: EmployerCandidateApproval) => {
    if (externalUpdateCandidate) {
      externalUpdateCandidate(updated);
    } else {
      setInternalCandidates(prev => prev.map(c => c.id === updated.id ? updated : c));
    }
    showToast(`Updated candidate profile for ${updated.name}.`);
  };

  const handleAdd = (newCand: EmployerCandidateApproval) => {
    if (externalAddCandidate) {
      externalAddCandidate(newCand);
    } else {
      setInternalCandidates(prev => [newCand, ...prev]);
    }
    showToast(`Candidate ${newCand.name} added to pipeline.`);
  };

  // Modals state
  const [selectedCandidate, setSelectedCandidate] = useState<EmployerCandidateApproval | null>(null);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // Filter tabs for Card 1 (Candidates Card)
  const [candidateFilterTab, setCandidateFilterTab] = useState<'all' | 'pending' | 'in_review' | 'approved' | 'revision'>('all');
  const [candidateSearch, setCandidateSearch] = useState('');

  // Performance Tab for Card 2 (Teammates Performance Card)
  const [performanceView, setPerformanceView] = useState<'both' | 'recruiters' | 'bench_sales'>('both');

  // Toast
  const [toastNotice, setToastNotice] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastNotice(msg);
    setTimeout(() => setToastNotice(null), 3500);
  };

  const handleOpenReview = (cand: EmployerCandidateApproval) => {
    setSelectedCandidate(cand);
    setIsReviewModalOpen(true);
  };

  const handleQuickApprove = (cand: EmployerCandidateApproval) => {
    const updated: EmployerCandidateApproval = {
      ...cand,
      status: 'Approved',
      lastUpdated: 'Just now'
    };
    handleUpdate(updated);
    showToast(`Approved ${cand.name} & assigned to Bench Sales (${cand.assignedBenchSalesRecruiter || 'Bench Team'}).`);
  };

  // Candidate counts
  const totalReceived = candidates.length;
  const pendingCount = candidates.filter(c => c.status === 'Pending Approval').length;
  const inReviewCount = candidates.filter(c => c.status === 'In Review').length;
  const approvedCount = candidates.filter(c => c.status === 'Approved').length;
  const revisionCount = candidates.filter(c => c.status === 'Revision Requested').length;

  const filteredCandidates = candidates.filter(c => {
    const matchesTab = 
      candidateFilterTab === 'all' ||
      (candidateFilterTab === 'pending' && c.status === 'Pending Approval') ||
      (candidateFilterTab === 'in_review' && c.status === 'In Review') ||
      (candidateFilterTab === 'approved' && c.status === 'Approved') ||
      (candidateFilterTab === 'revision' && c.status === 'Revision Requested');

    const matchesSearch = 
      c.name.toLowerCase().includes(candidateSearch.toLowerCase()) ||
      c.jobTitle.toLowerCase().includes(candidateSearch.toLowerCase()) ||
      c.submittedBy.toLowerCase().includes(candidateSearch.toLowerCase()) ||
      (c.assignedBenchSalesRecruiter && c.assignedBenchSalesRecruiter.toLowerCase().includes(candidateSearch.toLowerCase())) ||
      c.skills.some(s => s.toLowerCase().includes(candidateSearch.toLowerCase()));

    return matchesTab && matchesSearch;
  });

  return (
    <div className="w-full flex flex-col gap-6 animate-fade-in text-left" id="employer-admin-dashboard-root">
      {/* Top Page Header & Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold font-sans tracking-tight text-slate-900 dark:text-white">
              Employer Admin Executive Center
            </h2>
            <span className="text-[10px] bg-[#2445A6]/10 dark:bg-cyan-500/10 text-[#2445A6] dark:text-[#1DCBF2] font-bold px-2 py-0.5 rounded-md border border-[#2445A6]/20 dark:border-cyan-500/20 font-mono">
              ROLE GOVERNANCE
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-sans">
            Candidate intake & approval hub, bench sales assignment, recruiter job-filling telemetry, and seat allocation.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button 
            onClick={() => setIsCreateModalOpen(true)}
            className="flex items-center gap-1.5 bg-[#2445A6] hover:bg-[#1C388C] text-white font-bold text-xs px-3.5 py-2 rounded-xl shadow-xs transition cursor-pointer"
          >
            <UserPlus className="h-4 w-4" />
            + Add Candidate as Admin
          </button>

          {onNavigateTab && (
            <button 
              onClick={() => onNavigateTab('employer-clients')}
              className="flex items-center gap-1.5 bg-slate-100 dark:bg-[#1A2C4E] hover:bg-slate-200 dark:hover:bg-[#1A2C4E]/80 text-slate-700 dark:text-slate-200 font-bold text-xs px-3.5 py-2 rounded-xl transition cursor-pointer"
            >
              <Building2 className="h-3.5 w-3.5 text-[#2445A6] dark:text-[#1DCBF2]" />
              Client Accounts
            </button>
          )}

          {onNavigateTab && (
            <button 
              onClick={() => onNavigateTab('employer-subscription')}
              className="flex items-center gap-1.5 bg-slate-100 dark:bg-[#1A2C4E] hover:bg-slate-200 dark:hover:bg-[#1A2C4E]/80 text-slate-700 dark:text-slate-200 font-bold text-xs px-3.5 py-2 rounded-xl transition cursor-pointer"
            >
              <CreditCard className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              Manage Subscription
            </button>
          )}
        </div>
      </div>

      {/* Toast Notice */}
      {toastNotice && (
        <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs px-4 py-2.5 rounded-xl flex items-center justify-between animate-fade-in font-medium">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>{toastNotice}</span>
          </div>
          <button onClick={() => setToastNotice(null)} className="text-emerald-600 hover:text-emerald-900 text-[11px] font-bold">Dismiss</button>
        </div>
      )}

      {/* ========================================================================= */}
      {/* CARD 1: CANDIDATES PIPELINE OVERVIEW (ALL IN ONE CONSOLIDATED CARD)     */}
      {/* ========================================================================= */}
      <div className="bg-white dark:bg-[#0A1630] border border-slate-200 dark:border-[#1A2C4E] rounded-2xl p-5 shadow-xs flex flex-col gap-4" id="candidates-pipeline-card">
        {/* Card Header & Main Counts */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-[#1A2C4E] pb-4">
          <div>
            <div className="flex items-center gap-2">
              <UserCheck className="h-5 w-5 text-[#2445A6] dark:text-[#1DCBF2]" />
              <h3 className="text-base font-bold text-slate-900 dark:text-white font-sans">
                Candidate Approvals & Bench Sales Assignment
              </h3>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Review profiles submitted by Bench Sales or created by Admin. Conduct phone assessments, fill employment gaps, add missing skills, and assign to Bench Sales recruiters.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button 
              onClick={() => setIsCreateModalOpen(true)}
              className="text-xs font-bold text-[#2445A6] dark:text-[#1DCBF2] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Candidate
            </button>
            {onNavigateTab && (
              <>
                <span className="text-slate-300 dark:text-slate-700">|</span>
                <button 
                  onClick={() => onNavigateTab('employer-candidates')}
                  className="text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-[#2445A6] dark:hover:text-[#1DCBF2] flex items-center gap-1 cursor-pointer"
                >
                  Full Hub View
                  <ArrowRight className="h-3 w-3" />
                </button>
              </>
            )}
          </div>
        </div>

        {/* Status Metrics Bar Inside Card 1 */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          <div 
            onClick={() => setCandidateFilterTab('all')}
            className={`p-3 rounded-xl border transition cursor-pointer ${
              candidateFilterTab === 'all'
                ? 'bg-[#2445A6]/10 border-[#2445A6] dark:border-[#1DCBF2]'
                : 'bg-slate-50 dark:bg-[#070B19] border-slate-200 dark:border-[#1A2C4E] hover:border-slate-300'
            }`}
          >
            <span className="text-[10px] font-mono font-bold uppercase text-slate-400 dark:text-[#64748B] block mb-1">
              Total Received
            </span>
            <span className="text-xl font-bold font-mono text-slate-900 dark:text-white">
              {totalReceived}
            </span>
          </div>

          <div 
            onClick={() => setCandidateFilterTab('pending')}
            className={`p-3 rounded-xl border transition cursor-pointer ${
              candidateFilterTab === 'pending'
                ? 'bg-purple-50 dark:bg-purple-950/40 border-purple-500'
                : 'bg-slate-50 dark:bg-[#070B19] border-purple-200 dark:border-purple-900/30 hover:border-purple-400'
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] font-mono font-bold uppercase text-purple-600 dark:text-purple-400">
                Pending Approval
              </span>
              <span className="h-2 w-2 rounded-full bg-purple-500 animate-pulse" />
            </div>
            <span className="text-xl font-bold font-mono text-purple-600 dark:text-purple-400">
              {pendingCount}
            </span>
          </div>

          <div 
            onClick={() => setCandidateFilterTab('in_review')}
            className={`p-3 rounded-xl border transition cursor-pointer ${
              candidateFilterTab === 'in_review'
                ? 'bg-blue-50 dark:bg-blue-950/40 border-blue-500'
                : 'bg-slate-50 dark:bg-[#070B19] border-blue-200 dark:border-blue-900/30 hover:border-blue-400'
            }`}
          >
            <span className="text-[10px] font-mono font-bold uppercase text-blue-600 dark:text-blue-400 block mb-1">
              In Review / Call
            </span>
            <span className="text-xl font-bold font-mono text-blue-600 dark:text-blue-400">
              {inReviewCount}
            </span>
          </div>

          <div 
            onClick={() => setCandidateFilterTab('approved')}
            className={`p-3 rounded-xl border transition cursor-pointer ${
              candidateFilterTab === 'approved'
                ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500'
                : 'bg-slate-50 dark:bg-[#070B19] border-emerald-200 dark:border-emerald-900/30 hover:border-emerald-400'
            }`}
          >
            <span className="text-[10px] font-mono font-bold uppercase text-emerald-600 dark:text-emerald-400 block mb-1">
              Approved & on Bench
            </span>
            <span className="text-xl font-bold font-mono text-emerald-600 dark:text-emerald-400">
              {approvedCount}
            </span>
          </div>

          <div 
            onClick={() => setCandidateFilterTab('revision')}
            className={`p-3 rounded-xl border transition cursor-pointer ${
              candidateFilterTab === 'revision'
                ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-500'
                : 'bg-slate-50 dark:bg-[#070B19] border-amber-200 dark:border-amber-900/30 hover:border-amber-400'
            }`}
          >
            <span className="text-[10px] font-mono font-bold uppercase text-amber-600 dark:text-amber-400 block mb-1">
              Revision Needed
            </span>
            <span className="text-xl font-bold font-mono text-amber-600 dark:text-amber-400">
              {revisionCount}
            </span>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1">
          <div className="relative flex-1">
            <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text"
              placeholder="Search candidate name, skills, submitter..."
              value={candidateSearch}
              onChange={e => setCandidateSearch(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 dark:bg-[#070B19] border border-slate-200 dark:border-[#1A2C4E] rounded-lg text-slate-900 dark:text-white focus:outline-hidden focus:border-[#2445A6] dark:focus:border-[#1DCBF2]"
            />
          </div>

          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-[11px] text-slate-400 font-mono">Showing {filteredCandidates.length} of {candidates.length}</span>
          </div>
        </div>

        {/* Candidate Rows inside Card 1 */}
        {filteredCandidates.length === 0 ? (
          <div className="py-8 text-center text-slate-400 text-xs">
            No candidates found matching criteria.
          </div>
        ) : (
          <div className="flex flex-col gap-2.5">
            {filteredCandidates.map(cand => (
              <div 
                key={cand.id}
                className="bg-slate-50/70 dark:bg-[#070B19]/70 hover:bg-slate-100/70 dark:hover:bg-[#070B19] border border-slate-200 dark:border-[#1A2C4E] rounded-xl p-3.5 transition flex flex-col md:flex-row md:items-center justify-between gap-3.5"
              >
                {/* Info block */}
                <div className="flex items-start gap-3 min-w-0 flex-1">
                  <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-[#2445A6] to-cyan-600 text-white font-bold flex items-center justify-center shrink-0 text-xs shadow-xs">
                    {cand.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 
                        onClick={() => handleOpenReview(cand)}
                        className="text-xs font-bold text-slate-900 dark:text-white font-sans hover:text-[#2445A6] dark:hover:text-[#1DCBF2] cursor-pointer"
                      >
                        {cand.name}
                      </h4>
                      <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-slate-200 dark:bg-[#1A2C4E] text-slate-700 dark:text-slate-300">
                        {cand.visaStatus}
                      </span>
                      <span className="text-[10px] font-mono text-slate-400">
                        • {cand.experienceYears}y exp
                      </span>
                      <span className="text-[10px] font-mono text-slate-400">
                        • {cand.location}
                      </span>

                      <span className={`text-[9.5px] font-bold px-2 py-0.2 rounded-full font-mono ml-auto md:ml-0 ${
                        cand.status === 'Approved'
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800'
                          : cand.status === 'In Review'
                          ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800'
                          : cand.status === 'Revision Requested'
                          ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800'
                          : 'bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-800'
                      }`}>
                        {cand.status}
                      </span>
                    </div>

                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 mt-0.5">
                      {cand.jobTitle}
                    </p>

                    <div className="flex items-center gap-2.5 text-[11px] text-slate-500 dark:text-slate-400 mt-1 flex-wrap">
                      <span>
                        Source: <strong className="text-slate-700 dark:text-slate-300">{cand.submittedBy}</strong>
                      </span>
                      <span>•</span>
                      <span>
                        Assigned Bench Sales: <strong className="text-[#2445A6] dark:text-[#1DCBF2]">{cand.assignedBenchSalesRecruiter || 'Unassigned'}</strong>
                      </span>
                      {cand.billRate && (
                        <>
                          <span>•</span>
                          <span className="text-emerald-600 dark:text-emerald-400 font-mono font-bold">
                            Rate: {cand.billRate}
                          </span>
                        </>
                      )}
                    </div>

                    {/* Admin assessment notes preview */}
                    {(cand.adminAssessmentNotes || cand.gapsFilledNotes) && (
                      <div className="mt-1.5 text-[10.5px] text-slate-600 dark:text-slate-300 line-clamp-1 italic bg-white dark:bg-[#0A1630] px-2 py-1 rounded border border-slate-200 dark:border-[#1A2C4E]">
                        <strong>Admin Notes:</strong> {cand.gapsFilledNotes ? `[Gap Resolved] ` : ''}{cand.adminAssessmentNotes}
                      </div>
                    )}

                    {/* Skills pills */}
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      {cand.skills.slice(0, 5).map((skill, i) => (
                        <span key={i} className="text-[9.5px] bg-white dark:bg-[#0A1630] border border-slate-200 dark:border-[#1A2C4E] text-slate-600 dark:text-slate-300 px-1.5 py-0.2 rounded font-mono">
                          {skill}
                        </span>
                      ))}
                      {cand.skills.length > 5 && (
                        <span className="text-[9.5px] text-slate-400 font-mono">
                          +{cand.skills.length - 5}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
                  <button 
                    onClick={() => handleOpenReview(cand)}
                    className="flex items-center gap-1 text-[11.5px] font-bold text-slate-700 dark:text-slate-200 bg-white dark:bg-[#0A1630] hover:bg-slate-100 dark:hover:bg-[#1A2C4E] border border-slate-200 dark:border-[#1A2C4E] px-3 py-1.5 rounded-lg transition cursor-pointer"
                  >
                    <Edit3 className="h-3.5 w-3.5 text-slate-500" />
                    Review & Edit Profile
                  </button>

                  {cand.status !== 'Approved' && (
                    <button 
                      onClick={() => handleQuickApprove(cand)}
                      className="flex items-center gap-1 text-[11.5px] font-bold text-white bg-emerald-600 hover:bg-emerald-700 px-3 py-1.5 rounded-lg transition cursor-pointer shadow-2xs"
                    >
                      <Check className="h-3.5 w-3.5" />
                      Approve & Assign
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* CARD 2: TEAMMATES PERFORMANCE IN FILLING JOBS & ADDING BENCH CANDIDATES   */}
      {/* ========================================================================= */}
      <div className="bg-white dark:bg-[#0A1630] border border-slate-200 dark:border-[#1A2C4E] rounded-2xl p-5 shadow-xs flex flex-col gap-4" id="team-performance-card">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-[#1A2C4E] pb-4">
          <div>
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              <h3 className="text-base font-bold text-slate-900 dark:text-white font-sans">
                Teammates Performance & Production Telemetry
              </h3>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Live metrics on Recruiters filling client jobs vs. Bench Sales adding and marketing talent.
            </p>
          </div>

          {/* Toggle View */}
          <div className="flex items-center bg-slate-100 dark:bg-[#070B19] p-1 rounded-xl border border-slate-200 dark:border-[#1A2C4E]">
            <button
              onClick={() => setPerformanceView('both')}
              className={`px-3 py-1 text-xs font-bold rounded-lg transition cursor-pointer ${
                performanceView === 'both'
                  ? 'bg-white dark:bg-[#0A1630] text-slate-900 dark:text-white shadow-2xs'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              All Functions
            </button>
            <button
              onClick={() => setPerformanceView('recruiters')}
              className={`px-3 py-1 text-xs font-bold rounded-lg transition cursor-pointer ${
                performanceView === 'recruiters'
                  ? 'bg-white dark:bg-[#0A1630] text-[#2445A6] dark:text-[#1DCBF2] shadow-2xs'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Recruiters (Jobs)
            </button>
            <button
              onClick={() => setPerformanceView('bench_sales')}
              className={`px-3 py-1 text-xs font-bold rounded-lg transition cursor-pointer ${
                performanceView === 'bench_sales'
                  ? 'bg-white dark:bg-[#0A1630] text-emerald-600 dark:text-emerald-400 shadow-2xs'
                  : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Bench Sales (Candidates)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Section A: Recruiters Performance (Filling Jobs) */}
          {(performanceView === 'both' || performanceView === 'recruiters') && (
            <div className={`flex flex-col gap-3 ${performanceView === 'recruiters' ? 'lg:col-span-2' : ''}`}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900 dark:text-white font-sans flex items-center gap-1.5">
                  <Briefcase className="h-4 w-4 text-[#2445A6] dark:text-[#1DCBF2]" />
                  Recruiters — Job Requisition Filling Performance
                </span>
                <span className="text-[10px] font-mono text-slate-400">
                  {INITIAL_RECRUITER_PERFORMANCE.length} Active Recruiters
                </span>
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-[#1A2C4E]">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-[#070B19] border-b border-slate-200 dark:border-[#1A2C4E] text-[10px] font-mono uppercase text-slate-500 dark:text-slate-400">
                      <th className="py-2.5 px-3">Recruiter</th>
                      <th className="py-2.5 px-2 text-center">Jobs Assigned</th>
                      <th className="py-2.5 px-2 text-center">Submittals</th>
                      <th className="py-2.5 px-2 text-center">Interviews</th>
                      <th className="py-2.5 px-2 text-center">Jobs Filled</th>
                      <th className="py-2.5 px-3 text-right">Fill Rate</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-[#1A2C4E]/60 bg-white dark:bg-[#0A1630]">
                    {INITIAL_RECRUITER_PERFORMANCE.map(rec => (
                      <tr key={rec.id} className="hover:bg-slate-50/70 dark:hover:bg-[#070B19]/50 transition">
                        <td className="py-2.5 px-3">
                          <div className="flex items-center gap-2">
                            <div className={`h-6 w-6 rounded-full ${rec.avatarColor} text-[10px] font-bold flex items-center justify-center shrink-0`}>
                              {rec.initials}
                            </div>
                            <span className="font-semibold text-slate-800 dark:text-slate-200 truncate">
                              {rec.name}
                            </span>
                          </div>
                        </td>
                        <td className="py-2.5 px-2 text-center font-mono text-slate-600 dark:text-slate-400">
                          {rec.assignedJobs}
                        </td>
                        <td className="py-2.5 px-2 text-center font-mono text-slate-600 dark:text-slate-400">
                          {rec.submittalsMade}
                        </td>
                        <td className="py-2.5 px-2 text-center font-mono text-blue-600 dark:text-blue-400 font-bold">
                          {rec.interviewsScheduled}
                        </td>
                        <td className="py-2.5 px-2 text-center font-mono text-emerald-600 dark:text-emerald-400 font-bold">
                          {rec.jobsFilled}
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono font-bold text-slate-900 dark:text-white">
                          <span className="px-1.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300">
                            {rec.fillRatePercentage}%
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Section B: Bench Sales Recruiters Performance (Adding & Marketing Candidates) */}
          {(performanceView === 'both' || performanceView === 'bench_sales') && (
            <div className={`flex flex-col gap-3 ${performanceView === 'bench_sales' ? 'lg:col-span-2' : ''}`}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900 dark:text-white font-sans flex items-center gap-1.5">
                  <UserPlus className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  Bench Sales — Adding Candidates & Hotlist Performance
                </span>
                <span className="text-[10px] font-mono text-slate-400">
                  {INITIAL_BENCH_SALES_PERFORMANCE.length} Bench Sales Recruiters
                </span>
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-[#1A2C4E]">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-[#070B19] border-b border-slate-200 dark:border-[#1A2C4E] text-[10px] font-mono uppercase text-slate-500 dark:text-slate-400">
                      <th className="py-2.5 px-3">Bench Recruiter</th>
                      <th className="py-2.5 px-2 text-center">Added</th>
                      <th className="py-2.5 px-2 text-center">Approved</th>
                      <th className="py-2.5 px-2 text-center">Submittals</th>
                      <th className="py-2.5 px-2 text-center">Interviews</th>
                      <th className="py-2.5 px-3 text-right">Placements</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-[#1A2C4E]/60 bg-white dark:bg-[#0A1630]">
                    {INITIAL_BENCH_SALES_PERFORMANCE.map(bench => (
                      <tr key={bench.id} className="hover:bg-slate-50/70 dark:hover:bg-[#070B19]/50 transition">
                        <td className="py-2.5 px-3">
                          <div className="flex items-center gap-2">
                            <div className={`h-6 w-6 rounded-full ${bench.avatarColor} text-[10px] font-bold flex items-center justify-center shrink-0`}>
                              {bench.initials}
                            </div>
                            <span className="font-semibold text-slate-800 dark:text-slate-200 truncate">
                              {bench.name}
                            </span>
                          </div>
                        </td>
                        <td className="py-2.5 px-2 text-center font-mono text-purple-600 dark:text-purple-400 font-bold">
                          {bench.candidatesAdded}
                        </td>
                        <td className="py-2.5 px-2 text-center font-mono text-emerald-600 dark:text-emerald-400 font-bold">
                          {bench.approvedOnBench}
                        </td>
                        <td className="py-2.5 px-2 text-center font-mono text-slate-600 dark:text-slate-400">
                          {bench.clientSubmittals}
                        </td>
                        <td className="py-2.5 px-2 text-center font-mono text-blue-600 dark:text-blue-400 font-bold">
                          {bench.interviewsWon}
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono font-bold text-slate-900 dark:text-white">
                          <span className="px-1.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300">
                            {bench.placementsClosed} Closed
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* CARD 3 & 4: SEATS / SUBSCRIPTION & ACCOUNT ADMIN CLIENTS SNAPSHOT        */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Card 3: Seats & Subscription Overview */}
        <div className="bg-white dark:bg-[#0A1630] border border-slate-200 dark:border-[#1A2C4E] rounded-2xl p-5 shadow-xs flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-[#2445A6] dark:text-[#1DCBF2]" />
                <h3 className="text-sm font-bold text-slate-900 dark:text-white font-sans">
                  Seats & Subscription Management
                </h3>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded font-mono bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
                Active Tier
              </span>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              Current plan: <strong className="text-slate-800 dark:text-slate-200">{INITIAL_SUBSCRIPTION_DATA.planName}</strong> ({INITIAL_SUBSCRIPTION_DATA.price})
            </p>

            {/* Capacity meter */}
            <div className="mt-3 bg-slate-50 dark:bg-[#070B19] p-3 rounded-xl border border-slate-200 dark:border-[#1A2C4E]">
              <div className="flex items-center justify-between text-xs font-mono mb-1.5">
                <span className="text-slate-600 dark:text-slate-400">Team Seats Utilization</span>
                <span className="font-bold text-slate-900 dark:text-white">
                  {INITIAL_SUBSCRIPTION_DATA.allocatedSeats} / {INITIAL_SUBSCRIPTION_DATA.totalSeats} Seats ({INITIAL_SUBSCRIPTION_DATA.availableSeats} Available)
                </span>
              </div>
              <div className="w-full bg-slate-200 dark:bg-[#1A2C4E] h-2.5 rounded-full overflow-hidden">
                <div 
                  className="bg-emerald-500 h-full rounded-full"
                  style={{ width: `${(INITIAL_SUBSCRIPTION_DATA.allocatedSeats / INITIAL_SUBSCRIPTION_DATA.totalSeats) * 100}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mt-2">
                <span>5 Recruiters</span>
                <span>4 Bench Sales</span>
                <span>2 Account Admins</span>
                <span>1 Admin</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 pt-2 border-t border-slate-200 dark:border-[#1A2C4E]">
            {onNavigateTab && (
              <button 
                onClick={() => onNavigateTab('employer-team')}
                className="flex-1 py-2 text-xs font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-[#1A2C4E] hover:bg-slate-200 dark:hover:bg-[#1A2C4E]/80 rounded-xl transition cursor-pointer text-center"
              >
                Manage Team Seats
              </button>
            )}
            {onNavigateTab && (
              <button 
                onClick={() => onNavigateTab('employer-subscription')}
                className="flex-1 py-2 text-xs font-bold text-white bg-[#2445A6] hover:bg-[#1C388C] rounded-xl transition cursor-pointer text-center"
              >
                Manage Subscription
              </button>
            )}
          </div>
        </div>

        {/* Card 4: Account Admin - Client Accounts Directory Snapshot */}
        <div className="bg-white dark:bg-[#0A1630] border border-slate-200 dark:border-[#1A2C4E] rounded-2xl p-5 shadow-xs flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Building2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                <h3 className="text-sm font-bold text-slate-900 dark:text-white font-sans">
                  Account Admin — Client Companies Portfolio
                </h3>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded font-mono bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800">
                {INITIAL_CLIENT_ACCOUNTS.length} Active Accounts
              </span>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              Corporate clients, MSP vendor programs, and partner accounts managed by Account Admins.
            </p>

            <div className="grid grid-cols-3 gap-2 mt-3 text-center">
              <div className="bg-slate-50 dark:bg-[#070B19] p-2.5 rounded-xl border border-slate-200 dark:border-[#1A2C4E]">
                <span className="text-[9px] font-mono text-slate-400 uppercase block">Active MSAs</span>
                <span className="text-base font-bold font-mono text-slate-900 dark:text-white">6 MSAs</span>
              </div>
              <div className="bg-slate-50 dark:bg-[#070B19] p-2.5 rounded-xl border border-slate-200 dark:border-[#1A2C4E]">
                <span className="text-[9px] font-mono text-slate-400 uppercase block">Open Reqs</span>
                <span className="text-base font-bold font-mono text-blue-600 dark:text-blue-400">33 Reqs</span>
              </div>
              <div className="bg-slate-50 dark:bg-[#070B19] p-2.5 rounded-xl border border-slate-200 dark:border-[#1A2C4E]">
                <span className="text-[9px] font-mono text-slate-400 uppercase block">Bench Placements</span>
                <span className="text-base font-bold font-mono text-emerald-600 dark:text-emerald-400">24 Billing</span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 flex-wrap mt-3">
              {INITIAL_CLIENT_ACCOUNTS.slice(0, 4).map(client => (
                <span key={client.id} className="text-[10px] font-medium bg-slate-100 dark:bg-[#1A2C4E] text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded-md">
                  {client.companyName}
                </span>
              ))}
              {INITIAL_CLIENT_ACCOUNTS.length > 4 && (
                <span className="text-[10px] text-slate-400 font-mono">
                  +{INITIAL_CLIENT_ACCOUNTS.length - 4} more
                </span>
              )}
            </div>
          </div>

          <div className="pt-2 border-t border-slate-200 dark:border-[#1A2C4E]">
            {onNavigateTab && (
              <button 
                onClick={() => onNavigateTab('employer-clients')}
                className="w-full py-2 text-xs font-bold text-[#2445A6] dark:text-[#1DCBF2] hover:bg-[#2445A6]/10 rounded-xl transition cursor-pointer flex items-center justify-center gap-1.5"
              >
                Open Full Account Admin Client Directory
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Review & Edit Modal */}
      <CandidateApprovalModal
        candidate={selectedCandidate}
        isOpen={isReviewModalOpen}
        onClose={() => setIsReviewModalOpen(false)}
        onSave={handleUpdate}
      />

      {/* Create Candidate Modal */}
      <CreateCandidateModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCandidateCreated={handleAdd}
        creatorRole="Employer Admin"
      />
    </div>
  );
}

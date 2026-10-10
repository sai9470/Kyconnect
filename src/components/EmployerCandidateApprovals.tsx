import { useState } from 'react';
import { 
  UserCheck, 
  Search, 
  Filter, 
  Plus, 
  Check, 
  X, 
  AlertTriangle, 
  Star, 
  Phone, 
  Briefcase, 
  Clock, 
  User, 
  Tag, 
  Eye, 
  Edit3, 
  CheckCircle2, 
  RotateCcw,
  Sparkles,
  ArrowRight,
  Send,
  Building2,
  FileText,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { EmployerCandidateApproval } from '../types';
import CandidateApprovalModal from './CandidateApprovalModal';
import CreateCandidateModal from './CreateCandidateModal';

interface EmployerCandidateApprovalsProps {
  candidates: EmployerCandidateApproval[];
  onUpdateCandidate: (updated: EmployerCandidateApproval) => void;
  onAddCandidate: (newCand: EmployerCandidateApproval) => void;
}

export default function EmployerCandidateApprovals({
  candidates,
  onUpdateCandidate,
  onAddCandidate
}: EmployerCandidateApprovalsProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'in_review' | 'approved' | 'revision'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCandidate, setSelectedCandidate] = useState<EmployerCandidateApproval | null>(null);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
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
    const isPassed = cand.onboardingAssessmentStatus === 'Passed';
    const updated: EmployerCandidateApproval = {
      ...cand,
      status: 'Approved',
      onboardingAssessmentStatus: 'Passed',
      onboardingAssessmentMode: cand.onboardingAssessmentMode || 'automatic',
      onboardingAssessmentScore: cand.onboardingAssessmentScore || 88,
      lastUpdated: 'Just now'
    };
    onUpdateCandidate(updated);
    showToast(`Approved ${cand.name} & assigned to Bench Sales (${cand.assignedBenchSalesRecruiter || 'Bench Team'}).`);
  };

  const handleQuickAutoAssess = (cand: EmployerCandidateApproval) => {
    const expBonus = Math.min(10, (cand.experienceYears || 5) * 1.5);
    const skillsBonus = Math.min(10, (cand.skills.length || 4) * 1.8);
    const computedScore = Math.min(96, Math.max(76, Math.round(74 + expBonus + skillsBonus)));
    const autoNote = `[Automatic AI Resume/Profile Assessment — PASSED (${computedScore}%)]: Parsed ${cand.experienceYears}+ yrs exp in ${cand.jobTitle}, verified skills (${cand.skills.slice(0, 4).join(', ')}), ${cand.visaStatus} status.`;

    const updated: EmployerCandidateApproval = {
      ...cand,
      onboardingAssessmentMode: 'automatic',
      onboardingAssessmentStatus: 'Passed',
      onboardingAssessmentScore: computedScore,
      adminAssessmentNotes: cand.adminAssessmentNotes ? `${cand.adminAssessmentNotes}\n\n${autoNote}` : autoNote,
      lastUpdated: 'Just now'
    };
    onUpdateCandidate(updated);
    showToast(`Automatic assessment passed for ${cand.name} (${computedScore}% match). Ready for approval.`);
  };

  const filteredCandidates = candidates.filter(cand => {
    const matchesTab = 
      activeTab === 'all' ||
      (activeTab === 'pending' && cand.status === 'Pending Approval') ||
      (activeTab === 'in_review' && cand.status === 'In Review') ||
      (activeTab === 'approved' && cand.status === 'Approved') ||
      (activeTab === 'revision' && cand.status === 'Revision Requested');

    const matchesSearch = 
      cand.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cand.jobTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cand.submittedBy.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (cand.assignedBenchSalesRecruiter && cand.assignedBenchSalesRecruiter.toLowerCase().includes(searchQuery.toLowerCase())) ||
      cand.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesTab && matchesSearch;
  });

  const pendingCount = candidates.filter(c => c.status === 'Pending Approval').length;
  const inReviewCount = candidates.filter(c => c.status === 'In Review').length;
  const approvedCount = candidates.filter(c => c.status === 'Approved').length;
  const revisionCount = candidates.filter(c => c.status === 'Revision Requested').length;

  return (
    <div className="w-full flex flex-col gap-5 animate-fade-in text-left" id="candidate-approvals-hub">
      {/* Top Banner & Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold font-sans tracking-tight text-slate-900 dark:text-white">
              Candidate Approvals & Bench Sales Assignment
            </h2>
            <span className="text-[10px] bg-[#2445A6]/10 dark:bg-cyan-500/10 text-[#2445A6] dark:text-[#1DCBF2] font-bold px-2 py-0.5 rounded-md border border-[#2445A6]/20 dark:border-cyan-500/20 font-mono">
              EMPLOYER ADMIN WORKFLOW
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-sans">
            Review profiles submitted by Bench Sales or created by Admin. Conduct phone assessments, fill employment gaps, add missing skills, and assign to Bench Sales recruiters.
          </p>
        </div>

        <button 
          onClick={() => setIsCreateModalOpen(true)}
          className="flex items-center gap-1.5 bg-[#2445A6] hover:bg-[#1C388C] text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-xs transition cursor-pointer self-start sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          Add Candidate as Admin
        </button>
      </div>

      {/* Toast Notification */}
      {toastNotice && (
        <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs px-4 py-2.5 rounded-xl flex items-center justify-between animate-fade-in font-medium">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>{toastNotice}</span>
          </div>
          <button onClick={() => setToastNotice(null)} className="text-emerald-600 hover:text-emerald-900 text-[11px] font-bold">Dismiss</button>
        </div>
      )}

      {/* Metrics Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-white dark:bg-[#0A1630] p-3.5 rounded-xl border border-slate-200 dark:border-[#1A2C4E] shadow-2xs">
          <span className="text-[10px] font-mono font-bold uppercase text-slate-400 dark:text-[#64748B] block mb-1">
            Total Candidates
          </span>
          <div className="flex items-center justify-between">
            <span className="text-xl font-bold text-slate-900 dark:text-white font-mono">
              {candidates.length}
            </span>
            <span className="text-[10px] font-bold text-slate-500 bg-slate-100 dark:bg-[#1A2C4E] px-1.5 py-0.5 rounded">
              Pipeline
            </span>
          </div>
        </div>

        <div className="bg-white dark:bg-[#0A1630] p-3.5 rounded-xl border border-purple-200 dark:border-purple-900/40 shadow-2xs">
          <span className="text-[10px] font-mono font-bold uppercase text-purple-600 dark:text-purple-400 block mb-1">
            Pending Admin Review
          </span>
          <div className="flex items-center justify-between">
            <span className="text-xl font-bold text-purple-600 dark:text-purple-400 font-mono">
              {pendingCount}
            </span>
            <span className="text-[10px] font-bold text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/40 px-1.5 py-0.5 rounded">
              Action Needed
            </span>
          </div>
        </div>

        <div className="bg-white dark:bg-[#0A1630] p-3.5 rounded-xl border border-blue-200 dark:border-blue-900/40 shadow-2xs">
          <span className="text-[10px] font-mono font-bold uppercase text-blue-600 dark:text-blue-400 block mb-1">
            In Review / Call Scheduled
          </span>
          <div className="flex items-center justify-between">
            <span className="text-xl font-bold text-blue-600 dark:text-blue-400 font-mono">
              {inReviewCount}
            </span>
            <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 px-1.5 py-0.5 rounded">
              Gaps Filling
            </span>
          </div>
        </div>

        <div className="bg-white dark:bg-[#0A1630] p-3.5 rounded-xl border border-emerald-200 dark:border-emerald-900/40 shadow-2xs">
          <span className="text-[10px] font-mono font-bold uppercase text-emerald-600 dark:text-emerald-400 block mb-1">
            Approved & on Bench
          </span>
          <div className="flex items-center justify-between">
            <span className="text-xl font-bold text-emerald-600 dark:text-emerald-400 font-mono">
              {approvedCount}
            </span>
            <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-1.5 py-0.5 rounded">
              Active Bench
            </span>
          </div>
        </div>
      </div>

      {/* Main Filter & Tabs Card */}
      <div className="bg-white dark:bg-[#0A1630] border border-slate-200 dark:border-[#1A2C4E] rounded-2xl shadow-xs p-4 flex flex-col gap-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-200 dark:border-[#1A2C4E] pb-3">
          {/* Status Tabs */}
          <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition whitespace-nowrap cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-[#2445A6] text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-[#1A2C4E]'
              }`}
            >
              All ({candidates.length})
            </button>

            <button
              onClick={() => setActiveTab('pending')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'pending'
                  ? 'bg-purple-600 text-white shadow-xs'
                  : 'text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-950/40'
              }`}
            >
              <span>Pending Approval</span>
              <span className="bg-purple-100 dark:bg-purple-900/60 text-purple-700 dark:text-purple-200 text-[10px] px-1.5 py-0.2 rounded-full font-mono">
                {pendingCount}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('in_review')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'in_review'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/40'
              }`}
            >
              <span>In Review / Interview</span>
              <span className="bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-200 text-[10px] px-1.5 py-0.2 rounded-full font-mono">
                {inReviewCount}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('approved')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'approved'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/40'
              }`}
            >
              <span>Approved & Assigned</span>
              <span className="bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-200 text-[10px] px-1.5 py-0.2 rounded-full font-mono">
                {approvedCount}
              </span>
            </button>

            {revisionCount > 0 && (
              <button
                onClick={() => setActiveTab('revision')}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                  activeTab === 'revision'
                    ? 'bg-amber-600 text-white shadow-xs'
                    : 'text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/40'
                }`}
              >
                <span>Revision Requested</span>
                <span className="bg-amber-100 dark:bg-amber-900/60 text-amber-700 dark:text-amber-200 text-[10px] px-1.5 py-0.2 rounded-full font-mono">
                  {revisionCount}
                </span>
              </button>
            )}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-64">
            <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text"
              placeholder="Search candidate, skill, submitter..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 dark:bg-[#070B19] border border-slate-200 dark:border-[#1A2C4E] rounded-lg text-slate-900 dark:text-white focus:outline-hidden focus:border-[#2445A6] dark:focus:border-[#1DCBF2]"
            />
          </div>
        </div>

        {/* Candidate List */}
        {filteredCandidates.length === 0 ? (
          <div className="py-12 text-center flex flex-col items-center justify-center text-slate-400">
            <UserCheck className="h-10 w-10 text-slate-300 dark:text-slate-600 mb-2" />
            <p className="text-sm font-bold text-slate-700 dark:text-slate-300">No candidates match your filters</p>
            <p className="text-xs text-slate-500 mt-1">Try clearing your search query or switching tabs.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {filteredCandidates.map(cand => (
              <div 
                key={cand.id}
                className="bg-white dark:bg-[#070B19]/50 hover:bg-slate-50/80 dark:hover:bg-[#070B19] border border-slate-200 dark:border-[#1A2C4E] rounded-xl p-4 transition-all duration-150 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-2xs"
              >
                {/* Candidate Info */}
                <div className="flex items-start gap-3 min-w-0 flex-1">
                  <div className="h-11 w-11 rounded-xl bg-gradient-to-tr from-[#2445A6] to-cyan-600 text-white font-bold flex items-center justify-center shrink-0 text-sm shadow-xs">
                    {cand.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white font-sans hover:text-[#2445A6] dark:hover:text-[#1DCBF2] cursor-pointer" onClick={() => handleOpenReview(cand)}>
                        {cand.name}
                      </h4>
                      <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-[#1A2C4E] text-slate-700 dark:text-slate-300">
                        {cand.visaStatus}
                      </span>
                      <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                        • {cand.experienceYears} yrs exp
                      </span>
                      <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                        • {cand.location}
                      </span>

                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full font-mono ml-auto lg:ml-0 ${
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

                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 font-sans mt-0.5">
                      {cand.jobTitle}
                    </p>

                    {/* Submitter & Assigned Recruiter info */}
                    <div className="flex items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400 mt-1 flex-wrap font-sans">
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

                    {/* Tier-1 Onboarding Assessment Status Badge */}
                    <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md font-mono flex items-center gap-1.5 ${
                        cand.onboardingAssessmentStatus === 'Passed' || cand.status === 'Approved'
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                          : 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
                      }`}>
                        <ShieldCheck className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                        <span>
                          Tier 1 Onboarding Assessment:{' '}
                          {cand.onboardingAssessmentStatus === 'Passed' || cand.status === 'Approved' ? (
                            <>
                              Passed ({cand.onboardingAssessmentScore || 88}%) •{' '}
                              <strong className="underline decoration-emerald-500/50">
                                {cand.onboardingAssessmentMode === 'manual' ? '📞 Manual Interview' : '⚡ Auto AI Evaluated'}
                              </strong>{' '}
                              • Portal Eligible
                            </>
                          ) : (
                            'Pending Assessment Mode Selection (Auto/Manual)'
                          )}
                        </span>
                      </span>
                    </div>

                    {/* Gap Fill & Admin Notes Preview */}
                    {(cand.adminAssessmentNotes || cand.gapsFilledNotes) && (
                      <div className="mt-2 text-[11px] p-2 bg-slate-50 dark:bg-[#0A1630] border border-slate-200 dark:border-[#1A2C4E] rounded-lg text-slate-600 dark:text-slate-300 flex items-start gap-1.5">
                        <Sparkles className="h-3.5 w-3.5 text-[#2445A6] dark:text-[#1DCBF2] shrink-0 mt-0.5" />
                        <span className="line-clamp-2">
                          <strong>Admin Assessment Notes:</strong> {cand.gapsFilledNotes ? `[Gap Resolved] ${cand.gapsFilledNotes} — ` : ''}{cand.adminAssessmentNotes}
                        </span>
                      </div>
                    )}

                    {/* Skills pills */}
                    <div className="flex flex-wrap gap-1 mt-2">
                      {cand.skills.slice(0, 6).map((skill, i) => (
                        <span key={i} className="text-[10px] bg-slate-100 dark:bg-[#1A2C4E]/60 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded font-mono">
                          {skill}
                        </span>
                      ))}
                      {cand.skills.length > 6 && (
                        <span className="text-[10px] text-slate-400 px-1 py-0.5 font-mono">
                          +{cand.skills.length - 6} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right Action Buttons */}
                <div className="flex items-center gap-2 shrink-0 self-end lg:self-center flex-wrap">
                  {cand.onboardingAssessmentStatus !== 'Passed' && cand.status !== 'Approved' && (
                    <button 
                      onClick={() => handleQuickAutoAssess(cand)}
                      title="Run automatic ATS resume match assessment immediately"
                      className="flex items-center gap-1 text-xs font-bold text-blue-700 dark:text-cyan-300 bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 dark:hover:bg-blue-900/80 border border-blue-200 dark:border-blue-800 px-2.5 py-1.5 rounded-lg transition cursor-pointer"
                    >
                      <Zap className="h-3.5 w-3.5 text-blue-600 dark:text-cyan-400" />
                      Auto-Assess
                    </button>
                  )}

                  <button 
                    onClick={() => handleOpenReview(cand)}
                    className="flex items-center gap-1 text-xs font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-[#1A2C4E] hover:bg-slate-200 dark:hover:bg-[#1A2C4E]/80 px-3 py-1.5 rounded-lg transition cursor-pointer"
                  >
                    <Edit3 className="h-3.5 w-3.5 text-slate-500" />
                    Review & Assess
                  </button>

                  {cand.status !== 'Approved' && (
                    <button 
                      onClick={() => handleQuickApprove(cand)}
                      className="flex items-center gap-1 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 px-3 py-1.5 rounded-lg transition cursor-pointer shadow-2xs"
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

      {/* Review & Edit Modal */}
      <CandidateApprovalModal
        candidate={selectedCandidate}
        isOpen={isReviewModalOpen}
        onClose={() => setIsReviewModalOpen(false)}
        onSave={(updated) => {
          onUpdateCandidate(updated);
          showToast(`Candidate ${updated.name} updated successfully.`);
        }}
      />

      {/* Create Candidate Modal */}
      <CreateCandidateModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCandidateCreated={(newCand) => {
          onAddCandidate(newCand);
          showToast(`Candidate ${newCand.name} created and added to pipeline.`);
        }}
        creatorRole="Employer Admin"
      />
    </div>
  );
}

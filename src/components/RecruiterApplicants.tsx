import React, { useState, useMemo, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { 
  Search, 
  CheckCircle2, 
  Clock, 
  UserCheck, 
  FileText, 
  Award, 
  ChevronRight, 
  MapPin, 
  Building, 
  Briefcase, 
  Calendar, 
  GraduationCap, 
  Sparkles, 
  AlertCircle, 
  ArrowRight, 
  Plus, 
  Filter, 
  Check, 
  RotateCcw, 
  ExternalLink, 
  ShieldCheck, 
  User, 
  Users,
  Video,
  MessageSquare,
  X,
  Send
} from 'lucide-react';
import { Job, JobApplicant, TaggedAssessment, JobCycleEvent, SubmittalCycle } from '../types';
import SubmittalRoadmapView from './SubmittalRoadmapView';
import { INITIAL_SUBMITTAL_CYCLES, DEFAULT_ONBOARDING_PHASES } from '../data/mockSubmittals';

interface RecruiterApplicantsProps {
  jobs: Job[];
  onUpdateJob?: (updatedJob: Job) => void;
  submittalCycles?: SubmittalCycle[];
  onUpdateSubmittalCycle?: (updated: SubmittalCycle) => void;
  onDispatchChatInvite?: (invitePayload: any) => void;
  initialSelectedJobId?: string;
}

export default function RecruiterApplicants({ 
  jobs, 
  onUpdateJob,
  submittalCycles,
  onUpdateSubmittalCycle,
  onDispatchChatInvite,
  initialSelectedJobId
}: RecruiterApplicantsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'unfilled' | 'filled'>('all');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Submittal cycles state (either passed from parent or local fallback)
  const [localSubmittals, setLocalSubmittals] = useState<SubmittalCycle[]>(() => {
    return submittalCycles || INITIAL_SUBMITTAL_CYCLES;
  });

  const activeSubmittalsList = submittalCycles || localSubmittals;

  // Active submittal selected for the unified Roadmap View in right pane
  const [activeRoadmapSubmittal, setActiveRoadmapSubmittal] = useState<SubmittalCycle | null>(null);

  // Recruiter Direct Outreach Modal State (for candidate who actively applied to recruiter's job)
  const [outreachApplicant, setOutreachApplicant] = useState<JobApplicant | null>(null);
  const [outreachMessage, setOutreachMessage] = useState('');

  // Assessment Assignment Modal State (Tier 2: Job-Specific Requisition Assessment)
  const [assigningApplicant, setAssigningApplicant] = useState<JobApplicant | null>(null);
  const [assignedAssessmentTitle, setAssignedAssessmentTitle] = useState('');
  const [assignedPassingScore, setAssignedPassingScore] = useState(80);
  const [assignedHRManager, setAssignedHRManager] = useState('Jessica Davis (Client HR Manager)');

  // Initialize local jobs with default tagged assessments, applicants, and cycle events if missing
  const [localJobs, setLocalJobs] = useState<Job[]>(() => {
    return jobs.map((job, idx) => {
      const isFilled = idx === 1 || job.status === 'Closed' || (job as any).isFilled;
      
      const defaultAssessment: TaggedAssessment = {
        id: `ASSESS-${job.id}`,
        title: `${job.title} Technical Benchmark`,
        category: 'Core Engineering & Architecture',
        durationMinutes: 45,
        questionsCount: 25,
        passingScore: 80,
        skills: job.skills?.slice(0, 4) || ['Java', 'Cloud', 'System Design'],
        autoInviteOnApply: true
      };

      const defaultApplicants: JobApplicant[] = isFilled ? [
        {
          id: `APP-101`,
          name: 'Ravi Kumar',
          email: 'ravi.kumar@talenthub.com',
          location: job.location,
          experienceYears: job.experienceYears || 8,
          currentRole: job.title,
          matchScore: 96,
          stage: 'Placed',
          assessmentScore: 94,
          assessmentStatus: 'Passed',
          screeningNotes: 'Exceptional hands-on design and problem solving. Cleared all technical and manager rounds.',
          appliedDate: '2026-06-02'
        },
        {
          id: `APP-102`,
          name: 'Sarah Jenkins',
          email: 's.jenkins@devnetwork.io',
          location: 'Remote',
          experienceYears: 7,
          currentRole: 'Senior Developer',
          matchScore: 88,
          stage: 'Round 2',
          assessmentScore: 84,
          assessmentStatus: 'Passed',
          screeningNotes: 'Solid candidate. Proceeded to final stage but role filled by top pick.',
          appliedDate: '2026-06-03'
        }
      ] : [
        {
          id: `APP-201`,
          name: 'Michael Chen',
          email: 'm.chen@cloudpulse.net',
          location: job.location,
          experienceYears: job.experienceYears || 6,
          currentRole: job.title,
          matchScore: 94,
          stage: 'Round 2',
          assessmentScore: 92,
          assessmentStatus: 'Passed',
          screeningNotes: 'Passed Round 1 Technical review with 4.8/5 score. Scheduled for Client Manager Round 2.',
          appliedDate: '2026-06-05'
        },
        {
          id: `APP-202`,
          name: 'Priya Sharma',
          email: 'priya.sharma@benchpro.org',
          location: 'Dallas, TX',
          experienceYears: 11,
          currentRole: 'Enterprise Architect',
          matchScore: 91,
          stage: 'Round 1',
          assessmentScore: 88,
          assessmentStatus: 'Passed',
          screeningNotes: 'Strong hands-on AWS background. Round 1 Technical evaluation scheduled.',
          appliedDate: '2026-06-06'
        },
        {
          id: `APP-203`,
          name: 'Devin Martinez',
          email: 'd.martinez@cloudhire.net',
          location: 'Atlanta, GA',
          experienceYears: 5,
          currentRole: 'Software Engineer',
          matchScore: 82,
          stage: 'Screening',
          assessmentScore: 78,
          assessmentStatus: 'Pending',
          screeningNotes: 'Initial phone screen passed. Awaiting assessment completion.',
          appliedDate: '2026-06-08'
        }
      ];

      const defaultCycleEvents: JobCycleEvent[] = isFilled ? [
        { stage: 'Job Intake', title: 'Requisition Approved & Posted', timestamp: '2026-06-01', completed: true, actor: 'Client Hiring Lead' },
        { stage: 'Assessment', title: 'Tagged Technical Benchmark Activated', timestamp: '2026-06-01', completed: true, actor: 'Automated System' },
        { stage: 'Screening', title: '14 Applicants Screened & Filtered', timestamp: '2026-06-05', completed: true, actor: 'Corporate Recruiter' },
        { stage: 'Round 1', title: 'Round 1 Technical Evaluation Cleared (Ravi Kumar)', timestamp: '2026-06-09', completed: true, actor: 'Senior Tech Lead' },
        { stage: 'Round 2', title: 'Round 2 Client Manager Approved', timestamp: '2026-06-13', completed: true, actor: 'Hiring Manager' },
        { stage: 'Placement', title: 'Offer Accepted & Requisition Filled', timestamp: '2026-06-16', completed: true, actor: 'Lead Talent Partner' }
      ] : [
        { stage: 'Job Intake', title: 'Requisition Approved & Posted', timestamp: '2026-06-03', completed: true, actor: 'Client Hiring Lead' },
        { stage: 'Assessment', title: 'Tagged Technical Benchmark Activated', timestamp: '2026-06-03', completed: true, actor: 'Automated System' },
        { stage: 'Screening', title: 'Active Screening Flow (3 Shortlisted)', timestamp: '2026-06-07', completed: true, actor: 'Corporate Recruiter' },
        { stage: 'Round 1', title: 'Round 1 Technical Evaluation in Progress', timestamp: '2026-06-10', completed: true, actor: 'Tech Lead Panel' },
        { stage: 'Round 2', title: 'Round 2 Client Manager Scheduled', timestamp: '2026-06-14', completed: false, actor: 'Hiring Manager' },
        { stage: 'Placement', title: 'Offer & Placement Finalization', timestamp: 'Pending', completed: false, actor: 'Lead Talent Partner' }
      ];

      return {
        ...job,
        isFilled: isFilled,
        status: isFilled ? 'Closed' : job.status,
        filledCandidate: isFilled ? {
          name: 'Ravi Kumar',
          id: 'CAND-9801',
          rate: job.rate || '$85 - $95/hr',
          date: '2026-06-16',
          role: job.title,
          timeToFillDays: 15,
          notes: 'Candidate accepted offer. Onboarding verified through client MSP portal.'
        } : undefined,
        taggedAssessment: defaultAssessment,
        applicantsList: defaultApplicants,
        jobCycleEvents: defaultCycleEvents
      };
    });
  });

  // Selected job state for right column
  const [selectedJobId, setSelectedJobId] = useState<string>(() => {
    if (initialSelectedJobId) return initialSelectedJobId;
    return localJobs[0]?.id || '';
  });

  useEffect(() => {
    if (initialSelectedJobId) {
      setSelectedJobId(initialSelectedJobId);
    }
  }, [initialSelectedJobId]);
  const selectedJob = useMemo(() => {
    return localJobs.find(j => j.id === selectedJobId) || localJobs[0];
  }, [localJobs, selectedJobId]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  // Filtered jobs list for left column
  const filteredJobs = useMemo(() => {
    return localJobs.filter(job => {
      const isSearchMatch = 
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (job.skills || []).some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));

      let isStatusMatch = true;
      if (statusFilter === 'unfilled') isStatusMatch = !job.isFilled;
      if (statusFilter === 'filled') isStatusMatch = !!job.isFilled;

      return isSearchMatch && isStatusMatch;
    });
  }, [localJobs, searchTerm, statusFilter]);

  // Mark job as filled handler
  const handleToggleJobFilled = (jobId: string) => {
    setLocalJobs(prev => prev.map(j => {
      if (j.id === jobId) {
        const nextFilled = !j.isFilled;
        const updated: Job = {
          ...j,
          isFilled: nextFilled,
          status: nextFilled ? 'Closed' : 'Active',
          filledCandidate: nextFilled ? {
            name: j.applicantsList?.[0]?.name || 'Top Placed Candidate',
            id: 'CAND-7721',
            rate: j.rate || '$90/hr',
            date: new Date().toISOString().split('T')[0],
            role: j.title,
            timeToFillDays: 14,
            notes: 'Candidate accepted offer. Requisition cycle completed.'
          } : undefined,
          jobCycleEvents: j.jobCycleEvents?.map(evt => {
            if (evt.stage === 'Round 2' || evt.stage === 'Placement') {
              return { ...evt, completed: nextFilled };
            }
            return evt;
          })
        };
        showToast(nextFilled ? `Requisition marked as FILLED! 🎉` : `Requisition REOPENED to active pipeline.`);
        if (onUpdateJob) onUpdateJob(updated);
        return updated;
      }
      return j;
    }));
  };

  // Find or generate SubmittalCycle for a given applicant and selected job
  const handleOpenRoadmapForApplicant = (applicant: JobApplicant) => {
    // Check if an existing submittal cycle matches this applicant and job
    const existing = activeSubmittalsList.find(
      s => (s.jobId === selectedJob.id || s.jobTitle.toLowerCase() === selectedJob.title.toLowerCase()) &&
           (s.candidateName.toLowerCase() === applicant.name.toLowerCase() || s.candidateId === applicant.id)
    );

    if (existing) {
      setActiveRoadmapSubmittal(existing);
      return;
    }

    // Map stage name to index
    let stageIdx = 0;
    let stageName: any = 'Submittal & Screening';
    if (applicant.stage === 'Round 1') {
      stageIdx = 1;
      stageName = 'Technical Evaluation / Round 1';
    } else if (applicant.stage === 'Round 2') {
      stageIdx = 2;
      stageName = 'Client Manager / Round 2';
    } else if (applicant.stage === 'Offer') {
      stageIdx = 3;
      stageName = 'Offer Extended';
    } else if (applicant.stage === 'Placed') {
      stageIdx = 4;
      stageName = 'Placed & Onboarding';
    }

    const generated: SubmittalCycle = {
      id: `SUB-${selectedJob.id}-${applicant.id}`,
      jobId: selectedJob.id,
      jobTitle: selectedJob.title,
      clientCompany: selectedJob.company,
      location: selectedJob.location,
      candidateId: applicant.id,
      candidateName: applicant.name,
      candidateRole: applicant.currentRole,
      candidateExperienceYears: applicant.experienceYears,
      candidateSkills: selectedJob.skills || ['Engineering', 'Cloud'],
      candidateEmail: applicant.email,
      candidateVisa: 'US Citizen / Verified',
      recruiterName: 'Corporate Recruiter',
      recruiterEmail: 'recruiter@enterprise.com',
      hiringManagerName: 'Client Hiring Lead',
      hiringManagerEmail: 'hiring.lead@clientcorp.com',
      currentStageIndex: stageIdx,
      stage: stageName,
      status: applicant.stage === 'Placed' ? 'Placed' : 'Scheduled',
      submittalDate: applicant.appliedDate,
      billRate: selectedJob.rate?.split('-')[1]?.trim() || '$95/hr',
      payRate: '$75/hr',
      margin: '$20/hr (21%)',
      assessmentScore: applicant.assessmentScore,
      assessmentStatus: applicant.assessmentStatus,
      screeningNotes: applicant.screeningNotes,
      interviews: [
        {
          id: `INT-${applicant.id}-1`,
          stageName: stageName,
          scheduledAt: 'Tomorrow at 2:00 PM EST',
          durationMinutes: 45,
          interviewerName: 'Client Tech Panel',
          interviewerEmail: 'panel@clientcorp.com',
          candidateEmail: applicant.email,
          meetingUrl: 'https://meet.google.com/eval-round',
          status: applicant.stage === 'Placed' ? 'Completed' : 'Scheduled',
          feedbackNotes: applicant.screeningNotes,
          rating: applicant.assessmentScore ? Math.round(applicant.assessmentScore / 20) : 5,
          emailSent: true,
          chatDispatched: true
        }
      ],
      onboardingPhases: applicant.stage === 'Placed' 
        ? DEFAULT_ONBOARDING_PHASES.map(p => ({ ...p, completed: true })) 
        : DEFAULT_ONBOARDING_PHASES
    };

    setActiveRoadmapSubmittal(generated);
  };

  // Update submittal cycle handler
  const handleUpdateSubmittal = (updated: SubmittalCycle) => {
    setActiveRoadmapSubmittal(updated);
    if (onUpdateSubmittalCycle) {
      onUpdateSubmittalCycle(updated);
    }
    setLocalSubmittals(prev => {
      const exists = prev.some(s => s.id === updated.id);
      return exists ? prev.map(s => s.id === updated.id ? updated : s) : [updated, ...prev];
    });

    // Synchronize back into local job's applicantsList
    setLocalJobs(prev => prev.map(j => {
      if (j.id === updated.jobId) {
        const updatedApplicants = (j.applicantsList || []).map(app => {
          if (app.id === updated.candidateId || app.name.toLowerCase() === updated.candidateName.toLowerCase()) {
            const shortStage = updated.currentStageIndex === 4 ? 'Placed' : 
                               updated.currentStageIndex === 3 ? 'Offer' : 
                               updated.currentStageIndex === 2 ? 'Round 2' : 
                               updated.currentStageIndex === 1 ? 'Round 1' : 'Screening';
            return {
              ...app,
              stage: shortStage as any,
              screeningNotes: updated.screeningNotes || app.screeningNotes
            };
          }
          return app;
        });

        const isNowFilled = updated.currentStageIndex === 4 || updated.status === 'Placed';

        return {
          ...j,
          isFilled: isNowFilled ? true : j.isFilled,
          status: isNowFilled ? 'Closed' : j.status,
          applicantsList: updatedApplicants
        };
      }
      return j;
    }));
  };

  // Advance applicant stage helper from card
  const handleAdvanceApplicant = (applicantId: string) => {
    setLocalJobs(prev => prev.map(j => {
      if (j.id === selectedJob.id) {
        const updatedList = (j.applicantsList || []).map(app => {
          if (app.id === applicantId) {
            let nextStage: 'Screening' | 'Round 1' | 'Round 2' | 'Placed' = 'Round 1';
            if (app.stage === 'Screening') nextStage = 'Round 1';
            else if (app.stage === 'Round 1') nextStage = 'Round 2';
            else if (app.stage === 'Round 2') nextStage = 'Placed';

            showToast(`${app.name} advanced to ${nextStage}!`);
            return { ...app, stage: nextStage };
          }
          return app;
        });
        return { ...j, applicantsList: updatedList };
      }
      return j;
    }));
  };

  return (
    <div className="flex flex-col gap-6 text-left select-none animate-fade-in font-sans" id="recruiter-applicants-view">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-[99999] bg-[#0F172A] dark:bg-[#0E171B] border border-gray-800 dark:border-slate-800 text-white text-xs font-bold py-3 px-5 rounded-xl shadow-2xl flex items-center gap-2.5 animate-slide-in">
          <div className="h-2 w-2 rounded-full bg-blue-400 animate-ping" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Banner & Strategy Summary */}
      <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl sm:text-2xl font-black text-gray-950 dark:text-white tracking-tight">
              Recruiter Requisitions & Candidate Pipelines
            </h2>
            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-900/50">
              Dual-Sided Unified Roadmap
            </span>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 max-w-2xl">
            Track requisition lifecycle milestones, tagged skill benchmarks, and active candidate submittals through the universal 5-stage progression roadmap.
          </p>
        </div>

        {/* Global Pipeline Counters */}
        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          <div className="bg-gray-50 dark:bg-slate-900/50 border border-gray-100 dark:border-slate-800 rounded-xl px-4 py-2 text-center">
            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Total Reqs</span>
            <p className="text-base font-black text-gray-900 dark:text-white font-mono">{localJobs.length}</p>
          </div>
          <div className="bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-900/40 rounded-xl px-4 py-2 text-center">
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">Unfilled Reqs</span>
            <p className="text-base font-black text-amber-600 dark:text-amber-400 font-mono">
              {localJobs.filter(j => !j.isFilled).length}
            </p>
          </div>
          <div className="bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200/60 dark:border-emerald-900/40 rounded-xl px-4 py-2 text-center">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Filled & Closed</span>
            <p className="text-base font-black text-emerald-600 dark:text-emerald-400 font-mono">
              {localJobs.filter(j => j.isFilled).length}
            </p>
          </div>
        </div>
      </div>

      {/* 2-Column Split Pane */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 xl:gap-6 items-start">
        
        {/* LEFT COLUMN: Requisitions Directory (lg:col-span-4 xl:col-span-3) */}
        <div className="lg:col-span-4 xl:col-span-3 flex flex-col gap-4">
          
          {/* Search & Filter Toolbar */}
          <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl p-4 shadow-xs flex flex-col gap-3">
            <div className="relative">
              <Search className="h-4 w-4 text-gray-400 absolute left-3 top-2.5 pointer-events-none" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search requisitions or skills..."
                className="w-full pl-9 pr-4 py-2 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl text-xs text-gray-900 dark:text-white outline-none focus:border-blue-500 font-sans"
              />
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setStatusFilter('all')}
                className={`flex-1 py-1 rounded-lg text-xs font-bold transition cursor-pointer text-center ${
                  statusFilter === 'all'
                    ? 'bg-gray-900 text-white dark:bg-white dark:text-gray-900'
                    : 'bg-gray-100 dark:bg-slate-800 text-gray-500 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                All ({localJobs.length})
              </button>
              <button
                onClick={() => setStatusFilter('unfilled')}
                className={`flex-1 py-1 rounded-lg text-xs font-bold transition cursor-pointer text-center ${
                  statusFilter === 'unfilled'
                    ? 'bg-amber-500 text-white'
                    : 'bg-gray-100 dark:bg-slate-800 text-gray-500 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                Unfilled ({localJobs.filter(j => !j.isFilled).length})
              </button>
              <button
                onClick={() => setStatusFilter('filled')}
                className={`flex-1 py-1 rounded-lg text-xs font-bold transition cursor-pointer text-center ${
                  statusFilter === 'filled'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-gray-100 dark:bg-slate-800 text-gray-500 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                Filled ({localJobs.filter(j => j.isFilled).length})
              </button>
            </div>
          </div>

          {/* Requisitions List Scrollable Container */}
          <div className="flex flex-col gap-3 max-h-[calc(100vh-280px)] overflow-y-auto pr-1">
            {filteredJobs.length === 0 ? (
              <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl p-8 text-center text-xs text-gray-400">
                No requisitions match your filter criteria.
              </div>
            ) : (
              filteredJobs.map((job) => {
                const isSelected = job.id === selectedJob?.id;
                const applicantsCount = job.applicantsList?.length || 0;

                return (
                  <div
                    key={job.id}
                    onClick={() => {
                      setSelectedJobId(job.id);
                      setActiveRoadmapSubmittal(null);
                    }}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer text-left ${
                      isSelected
                        ? 'bg-white dark:bg-[#0E171B] border-blue-500 shadow-md ring-1 ring-blue-500/40'
                        : 'bg-white dark:bg-[#0E171B] border-gray-100 dark:border-slate-800 hover:border-gray-200 dark:hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          {job.isFilled ? (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/50 flex items-center gap-1">
                              <CheckCircle2 className="h-3 w-3" />
                              Filled
                            </span>
                          ) : (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-900/50 flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              Unfilled • {applicantsCount} Applicants
                            </span>
                          )}
                          <span className="text-[10.5px] font-mono font-bold text-gray-400">
                            {job.datePosted}
                          </span>
                        </div>

                        <h4 className="text-xs font-black text-gray-900 dark:text-white mt-1.5 truncate">
                          {job.title}
                        </h4>
                        <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5 flex items-center gap-1">
                          <Building className="h-3 w-3 text-gray-400" />
                          <span>{job.company}</span>
                          <span>•</span>
                          <MapPin className="h-3 w-3 text-gray-400" />
                          <span>{job.location}</span>
                        </p>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="text-xs font-bold text-blue-600 dark:text-blue-400 font-mono">
                          {job.rate || '$80-95/hr'}
                        </span>
                      </div>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-gray-100 dark:border-slate-800/80 flex items-center justify-between text-[10.5px] text-gray-500 dark:text-gray-400 font-medium">
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1 font-bold text-gray-700 dark:text-gray-300">
                          <Users className="h-3 w-3 text-blue-500" />
                          {applicantsCount} Applicants
                        </span>
                        <span>{job.views} Views</span>
                      </div>
                      <span className="text-blue-600 dark:text-blue-400 font-bold flex items-center gap-0.5">
                        View Requisition <ChevronRight className="h-3 w-3" />
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Requisition Details OR Submittal Roadmap (lg:col-span-8 xl:col-span-9) */}
        <div className="lg:col-span-8 xl:col-span-9">
          
          {/* IF ROADMAP VIEW IS ACTIVE FOR A CANDIDATE -> DISPLAY UNIFIED ROADMAP */}
          {activeRoadmapSubmittal ? (
            <div className="flex flex-col gap-4">
              <SubmittalRoadmapView
                submittal={activeRoadmapSubmittal}
                onUpdateSubmittal={handleUpdateSubmittal}
                onDispatchChatInvite={onDispatchChatInvite}
                perspective="recruiter"
                onBackToList={() => setActiveRoadmapSubmittal(null)}
              />
            </div>
          ) : selectedJob ? (
            <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl p-6 shadow-xs flex flex-col gap-6 text-left sticky top-20 max-h-[calc(100vh-100px)] overflow-y-auto" id="requisition-cycle-panel">
              
              {/* Top Details Header */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-gray-100 dark:border-slate-800/80">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    {selectedJob.isFilled ? (
                      <span className="text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-emerald-500 text-white flex items-center gap-1 shadow-xs">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Requisition Filled & Closed
                      </span>
                    ) : (
                      <span className="text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-amber-500 text-white flex items-center gap-1 shadow-xs">
                        <Clock className="h-3.5 w-3.5" />
                        Requisition Unfilled • Active Hiring
                      </span>
                    )}
                    <span className="text-xs font-mono font-bold text-gray-500 dark:text-gray-400">
                      Req ID: {selectedJob.id.toUpperCase()}
                    </span>
                  </div>

                  <h2 className="text-lg font-black text-gray-950 dark:text-white mt-2 leading-tight">
                    {selectedJob.title}
                  </h2>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-gray-800 dark:text-gray-200 flex items-center gap-1">
                      <Building className="h-3.5 w-3.5 text-gray-400" />
                      {selectedJob.company}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-gray-400" />
                      {selectedJob.location}
                    </span>
                    <span>•</span>
                    <span className="font-mono text-blue-600 dark:text-blue-400 font-bold">
                      {selectedJob.rate || '$85 - $100/hr'}
                    </span>
                  </p>
                </div>

                {/* Status Toggle Button (Filled / Unfilled) */}
                <div className="shrink-0 flex items-center gap-2">
                  <button
                    onClick={() => handleToggleJobFilled(selectedJob.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition select-none shadow-xs ${
                      selectedJob.isFilled
                        ? 'bg-gray-100 hover:bg-gray-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-gray-700 dark:text-gray-300'
                        : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                    }`}
                  >
                    {selectedJob.isFilled ? (
                      <>
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>Reopen Requisition</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>Mark Job as Filled</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* CANDIDATES QUEUE FOR THIS REQUISITION */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-blue-500" />
                    <h4 className="text-xs font-black uppercase tracking-wider text-gray-900 dark:text-white">
                      Candidates in Requisition Pipeline ({selectedJob.applicantsList?.length || 0})
                    </h4>
                  </div>
                  <span className="text-[11px] text-gray-400">
                    Click any candidate to launch the 5-Stage Roadmap & Onboarding
                  </span>
                </div>

                <div className="flex flex-col gap-3">
                  {(selectedJob.applicantsList || []).map((applicant) => (
                    <div 
                      key={applicant.id}
                      className="p-4 rounded-2xl bg-gray-50/60 dark:bg-slate-900/40 border border-gray-100 dark:border-slate-800 hover:border-blue-200 dark:hover:border-blue-900/50 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left"
                    >
                      <div className="flex items-start gap-3.5">
                        <div className="h-10 w-10 rounded-2xl bg-blue-600 text-white font-black text-xs flex items-center justify-center shrink-0 shadow-xs">
                          {applicant.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-xs font-black text-gray-900 dark:text-white">
                              {applicant.name}
                            </span>
                            <span className="text-[10px] font-mono font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/50 px-1.5 py-0.2 rounded">
                              {applicant.matchScore}% Match
                            </span>
                            <span className={`text-[10px] font-bold px-2 py-0.2 rounded-full ${
                              applicant.stage === 'Placed'
                                ? 'bg-emerald-600 text-white'
                                : applicant.stage === 'Round 2'
                                ? 'bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-200'
                                : 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200'
                            }`}>
                              Stage: {applicant.stage}
                            </span>
                          </div>
                          <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-1">
                            {applicant.currentRole} • {applicant.experienceYears} Yrs XP • Assessment Score: <strong className="text-purple-600 dark:text-purple-400">{applicant.assessmentScore}% ({applicant.assessmentStatus})</strong>
                          </p>
                          {applicant.screeningNotes && (
                            <p className="text-[10.5px] text-gray-500 dark:text-gray-400 mt-1 italic">
                              "{applicant.screeningNotes}"
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Applicant Action Buttons: Outreach, Assign JD Assessment, Roadmap */}
                      <div className="flex flex-wrap items-center gap-2 self-end sm:self-center shrink-0">
                        {/* 1. Direct Outreach Button (Only for candidates who actively applied to this job) */}
                        <button
                          onClick={() => {
                            setOutreachApplicant(applicant);
                            setOutreachMessage(`Hi ${applicant.name}, I reviewed your application for the ${selectedJob.title} position at ${selectedJob.company}. Your verified profile looks like a strong fit. I would love to connect for a quick 15-minute phone screener.`);
                          }}
                          className="px-3 py-1.5 bg-blue-50 hover:bg-blue-100 dark:bg-blue-950/60 dark:hover:bg-blue-900/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-900/50 rounded-xl text-xs font-bold cursor-pointer transition flex items-center gap-1.5"
                          title="Authorized outreach: Candidate submitted application for your active requirement"
                        >
                          <MessageSquare className="h-3.5 w-3.5" />
                          <span>Message Applicant</span>
                        </button>

                        {/* 2. Assign Role-Specific JD Assessment (Card Type B) */}
                        <button
                          onClick={() => {
                            setAssigningApplicant(applicant);
                            setAssignedAssessmentTitle(`${selectedJob.title} Role-Specific Competency Assessment`);
                            setAssignedPassingScore(selectedJob.taggedAssessment?.passingScore || 80);
                          }}
                          className="px-3 py-1.5 bg-purple-50 hover:bg-purple-100 dark:bg-purple-950/60 dark:hover:bg-purple-900/60 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-900/50 rounded-xl text-xs font-bold cursor-pointer transition flex items-center gap-1.5"
                          title="Assign Type B Role Assessment tailored to this JD"
                        >
                          <GraduationCap className="h-3.5 w-3.5" />
                          <span>Assign JD Test</span>
                        </button>

                        {/* 3. Track Roadmap & Schedule */}
                        <button
                          onClick={() => handleOpenRoadmapForApplicant(applicant)}
                          className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold cursor-pointer transition flex items-center gap-1.5 shadow-xs"
                          id={`open-roadmap-btn-${applicant.id}`}
                        >
                          <Calendar className="h-3.5 w-3.5" />
                          <span>Track Roadmap</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tagged Technical Benchmark Attached */}
              {selectedJob.taggedAssessment && (
                <div className="flex flex-col gap-3 pt-3 border-t border-gray-100 dark:border-slate-800">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <GraduationCap className="h-4 w-4 text-purple-500" />
                      <h4 className="text-xs font-black uppercase tracking-wider text-gray-900 dark:text-white">
                        Job Hosting Tagged Assessments
                      </h4>
                    </div>
                    <span className="text-[10.5px] font-bold text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/40 px-2 py-0.5 rounded-full border border-purple-200/50">
                      Active Benchmark Attached
                    </span>
                  </div>

                  <div className="bg-gradient-to-r from-purple-500/5 via-indigo-500/5 to-blue-500/5 border border-purple-100 dark:border-purple-900/40 rounded-2xl p-4 flex flex-col gap-2.5">
                    <div className="flex items-center justify-between">
                      <h5 className="text-xs font-black text-gray-950 dark:text-white">
                        {selectedJob.taggedAssessment.title}
                      </h5>
                      <span className="text-xs font-mono font-bold text-purple-600 dark:text-purple-400 bg-white dark:bg-[#070D10] px-2 py-0.5 rounded-md border border-purple-200/50">
                        Pass Benchmark: {selectedJob.taggedAssessment.passingScore}%
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-[10.5px] font-bold text-gray-400">Tagged Skills:</span>
                      {selectedJob.taggedAssessment.skills.map(sk => (
                        <span key={sk} className="text-[10.5px] font-bold bg-white dark:bg-slate-900 text-gray-700 dark:text-gray-300 px-2 py-0.5 rounded-md border border-gray-200/70 dark:border-slate-800">
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

            </div>
          ) : (
            <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl p-12 text-center flex flex-col items-center justify-center gap-3">
              <Briefcase className="h-10 w-10 text-gray-300 dark:text-slate-700" />
              <h3 className="text-sm font-bold text-gray-800 dark:text-white">Select a Requisition</h3>
              <p className="text-xs text-gray-400 max-w-sm">
                Click any job from the left column to inspect candidates, launch the submittal progression roadmap, and manage onboarding compliance sign-offs.
              </p>
            </div>
          )}

        </div>

      </div>

      {/* ========================================================================= */}
      {/* 1. RECRUITER DIRECT OUTREACH MODAL (Only for active job applicants)       */}
      {/* ========================================================================= */}
      {outreachApplicant && typeof document !== 'undefined' && createPortal(
        <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-xs select-none animate-fade-in">
          <div className="relative w-full max-w-lg bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col gap-4 text-left">
            <div className="flex items-start justify-between pb-3 border-b border-gray-150 dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold">
                  <MessageSquare className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900 dark:text-white">
                    Direct Outreach to Applicant
                  </h3>
                  <p className="text-[11px] text-gray-500 dark:text-gray-400">
                    Authorized outreach to active applicant on <strong>{selectedJob.title}</strong>
                  </p>
                </div>
              </div>
              <button
                onClick={() => setOutreachApplicant(null)}
                className="p-1 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="bg-blue-50/60 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/40 p-3 rounded-2xl flex items-center gap-3 text-xs">
              <div className="h-8 w-8 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                {outreachApplicant.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <p className="font-bold text-gray-900 dark:text-white">{outreachApplicant.name}</p>
                <p className="text-[10.5px] text-gray-500 dark:text-gray-400">
                  Applied on {outreachApplicant.appliedDate} • Match Score: {outreachApplicant.matchScore}%
                </p>
              </div>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-1 font-mono">
                  Initial Message / Screener Invitation:
                </label>
                <textarea
                  rows={4}
                  value={outreachMessage}
                  onChange={(e) => setOutreachMessage(e.target.value)}
                  className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl text-xs text-gray-900 dark:text-white outline-none focus:border-blue-500 font-sans"
                  placeholder="Introduce yourself and outline the next interview step..."
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-gray-150 dark:border-slate-800">
              <button
                onClick={() => setOutreachApplicant(null)}
                className="px-4 py-2 border border-gray-200 dark:border-slate-800 text-gray-700 dark:text-gray-300 text-xs font-bold rounded-xl hover:bg-gray-50 dark:hover:bg-slate-850 cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (!outreachMessage.trim()) {
                    showToast('Please type a message before dispatching.');
                    return;
                  }
                  if (onDispatchChatInvite) {
                    onDispatchChatInvite({
                      applicantId: outreachApplicant.id,
                      applicantName: outreachApplicant.name,
                      jobTitle: selectedJob.title,
                      message: outreachMessage
                    });
                  }
                  setOutreachApplicant(null);
                  showToast(`Outreach inquiry dispatched to ${outreachApplicant.name}! Thread initialized.`);
                }}
                className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-xs transition cursor-pointer flex items-center gap-1.5"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Initialize Outreach</span>
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* ========================================================================= */}
      {/* 2. ASSIGN JD-SPECIFIC ASSESSMENT MODAL (Card Type B)                       */}
      {/* ========================================================================= */}
      {assigningApplicant && typeof document !== 'undefined' && createPortal(
        <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-xs select-none animate-fade-in">
          <div className="relative w-full max-w-lg bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col gap-4 text-left">
            <div className="flex items-start justify-between pb-3 border-b border-gray-150 dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold">
                  <GraduationCap className="h-4 w-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold text-gray-900 dark:text-white">
                      Assign Job-Specific Assessment
                    </h3>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-100 dark:bg-purple-900/60 text-purple-700 dark:text-purple-300">
                      Tier 2: Requisition Qualification
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-500 dark:text-gray-400">
                    Candidate: <strong>{assigningApplicant.name}</strong> • Role: <strong>{selectedJob.title}</strong>
                  </p>
                </div>
              </div>
              <button
                onClick={() => setAssigningApplicant(null)}
                className="p-1 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              {/* HR Manager Collaboration selection */}
              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400 block mb-1 font-mono">
                  Collaborating HR Manager (from Client / Staffing Agency):
                </label>
                <select
                  value={assignedHRManager}
                  onChange={(e) => setAssignedHRManager(e.target.value)}
                  className="w-full px-3 py-2 bg-purple-50/40 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-800 rounded-xl text-xs text-gray-900 dark:text-white outline-none focus:border-purple-500 font-semibold cursor-pointer"
                >
                  <option value={`Jessica Davis (HR Manager @ ${selectedJob.company})`}>
                    Jessica Davis (HR Manager @ {selectedJob.company})
                  </option>
                  <option value="Marcus Vance (Client Talent Acquisition Manager)">
                    Marcus Vance (Client Talent Acquisition Manager)
                  </option>
                  <option value="Elena Rostova (Agency HR Lead)">
                    Elena Rostova (Agency HR Lead)
                  </option>
                </select>
                <span className="text-[10px] text-gray-500 dark:text-gray-400 mt-0.5 block">
                  Co-selected with HR Manager to validate the candidate against client JD criteria.
                </span>
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-1 font-mono">
                  Assessment Title (Tailored to Job Description):
                </label>
                <input
                  type="text"
                  value={assignedAssessmentTitle}
                  onChange={(e) => setAssignedAssessmentTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl text-xs text-gray-900 dark:text-white outline-none focus:border-purple-500 font-semibold"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-1 font-mono">
                  Required Passing Benchmark Score (%):
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min="60"
                    max="95"
                    step="5"
                    value={assignedPassingScore}
                    onChange={(e) => setAssignedPassingScore(Number(e.target.value))}
                    className="flex-1 accent-purple-600 cursor-pointer"
                  />
                  <span className="font-mono font-black text-sm text-purple-600 dark:text-purple-400 w-12 text-right">
                    {assignedPassingScore}%
                  </span>
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block mb-1 font-mono">
                  Tagged Job Skills Tested:
                </label>
                <div className="flex flex-wrap gap-1.5 p-2 bg-slate-50 dark:bg-slate-900 rounded-xl border border-gray-200 dark:border-slate-800">
                  {(selectedJob.skills || ['Core Knowledge', 'System Architecture']).map((skill) => (
                    <span key={skill} className="px-2 py-0.5 rounded-md bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 text-[10px] font-bold">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-purple-50/50 dark:bg-purple-950/20 border border-purple-100 dark:border-purple-900/40 p-3 rounded-2xl flex items-center gap-2.5 text-xs text-purple-900 dark:text-purple-300">
                <Sparkles className="h-4 w-4 text-purple-500 shrink-0" />
                <p className="text-[11px] leading-snug">
                  The candidate will receive an invitation to complete this Tier 2 Assessment on their dashboard co-authorized by <strong>{assignedHRManager}</strong>.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-gray-150 dark:border-slate-800">
              <button
                onClick={() => setAssigningApplicant(null)}
                className="px-4 py-2 border border-gray-200 dark:border-slate-800 text-gray-700 dark:text-gray-300 text-xs font-bold rounded-xl hover:bg-gray-50 dark:hover:bg-slate-850 cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setAssigningApplicant(null);
                  showToast(`Tier 2 Assessment (${assignedAssessmentTitle}) co-assigned with ${assignedHRManager} to ${assigningApplicant.name}!`);
                }}
                className="px-5 py-2 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold rounded-xl shadow-xs transition cursor-pointer flex items-center gap-1.5"
              >
                <GraduationCap className="h-3.5 w-3.5" />
                <span>Assign Assessment</span>
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

    </div>
  );
}

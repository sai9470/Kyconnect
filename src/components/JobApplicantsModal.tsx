import React, { useState, useEffect } from 'react';
import { 
  X, 
  CheckCircle2, 
  Clock, 
  Building, 
  MapPin, 
  Users, 
  ArrowRight, 
  Calendar, 
  GraduationCap, 
  RotateCcw, 
  ExternalLink 
} from 'lucide-react';
import { Job, JobApplicant, SubmittalCycle } from '../types';
import SubmittalRoadmapView from './SubmittalRoadmapView';
import { INITIAL_SUBMITTAL_CYCLES, DEFAULT_ONBOARDING_PHASES } from '../data/mockSubmittals';

interface JobApplicantsModalProps {
  job: Job;
  onClose: () => void;
  onUpdateJob?: (updatedJob: Job) => void;
  onOpenFullApplicantsWorkspace?: () => void;
  submittalCycles?: SubmittalCycle[];
  onUpdateSubmittalCycle?: (updated: SubmittalCycle) => void;
  onDispatchChatInvite?: (invitePayload: any) => void;
  initialCandidateNameOrId?: string;
}

export default function JobApplicantsModal({
  job: initialJob,
  onClose,
  onUpdateJob,
  onOpenFullApplicantsWorkspace,
  submittalCycles,
  onUpdateSubmittalCycle,
  onDispatchChatInvite,
  initialCandidateNameOrId
}: JobApplicantsModalProps) {
  const [currentJob, setCurrentJob] = useState<Job>(() => {
    // Ensure applicantsList exists if missing
    if (initialJob.applicantsList && initialJob.applicantsList.length > 0) {
      return initialJob;
    }

    const defaultApplicants: JobApplicant[] = initialJob.isFilled ? [
      {
        id: `APP-101`,
        name: 'Ravi Kumar',
        email: 'ravi.kumar@talenthub.com',
        location: initialJob.location,
        experienceYears: initialJob.experienceYears || 8,
        currentRole: initialJob.title,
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
        location: initialJob.location,
        experienceYears: initialJob.experienceYears || 6,
        currentRole: initialJob.title,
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

    return {
      ...initialJob,
      applicantsList: defaultApplicants
    };
  });

  const [activeRoadmapSubmittal, setActiveRoadmapSubmittal] = useState<SubmittalCycle | null>(null);

  const activeSubmittalsList = submittalCycles || INITIAL_SUBMITTAL_CYCLES;

  // Toggle Filled / Unfilled
  const handleToggleJobFilled = () => {
    const nextFilled = !currentJob.isFilled;
    const updated: Job = {
      ...currentJob,
      isFilled: nextFilled,
      status: nextFilled ? 'Closed' : 'Active',
      filledCandidate: nextFilled ? {
        name: currentJob.applicantsList?.[0]?.name || 'Top Placed Candidate',
        id: 'CAND-7721',
        rate: currentJob.rate || '$90/hr',
        date: new Date().toISOString().split('T')[0],
        role: currentJob.title,
        timeToFillDays: 14,
        notes: 'Candidate accepted offer. Requisition cycle completed.'
      } : undefined
    };
    setCurrentJob(updated);
    if (onUpdateJob) onUpdateJob(updated);
  };

  // Launch Roadmap for Applicant
  const handleOpenRoadmapForApplicant = (applicant: JobApplicant) => {
    const existing = activeSubmittalsList.find(
      s => (s.jobId === currentJob.id || s.jobTitle.toLowerCase() === currentJob.title.toLowerCase()) &&
           (s.candidateName.toLowerCase() === applicant.name.toLowerCase() || s.candidateId === applicant.id)
    );

    if (existing) {
      setActiveRoadmapSubmittal(existing);
      return;
    }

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
      id: `SUB-${currentJob.id}-${applicant.id}`,
      jobId: currentJob.id,
      jobTitle: currentJob.title,
      clientCompany: currentJob.company,
      location: currentJob.location,
      candidateId: applicant.id,
      candidateName: applicant.name,
      candidateRole: applicant.currentRole,
      candidateExperienceYears: applicant.experienceYears,
      candidateSkills: currentJob.skills || ['Engineering', 'Cloud'],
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
      billRate: currentJob.rate?.split('-')[1]?.trim() || '$95/hr',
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

  const handleUpdateSubmittal = (updated: SubmittalCycle) => {
    setActiveRoadmapSubmittal(updated);
    if (onUpdateSubmittalCycle) {
      onUpdateSubmittalCycle(updated);
    }
    const updatedApplicants = (currentJob.applicantsList || []).map(app => {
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
    const updatedJobState: Job = {
      ...currentJob,
      isFilled: isNowFilled ? true : currentJob.isFilled,
      status: isNowFilled ? 'Closed' : currentJob.status,
      applicantsList: updatedApplicants
    };

    setCurrentJob(updatedJobState);
    if (onUpdateJob) onUpdateJob(updatedJobState);
  };

  // Auto-open roadmap if initialCandidateNameOrId is provided
  useEffect(() => {
    if (initialCandidateNameOrId) {
      const target = initialCandidateNameOrId.trim().toLowerCase();
      // 1. Check applicantsList
      const applicant = (currentJob.applicantsList || []).find(
        a => a.name.toLowerCase() === target || a.id.toLowerCase() === target
      );
      if (applicant) {
        handleOpenRoadmapForApplicant(applicant);
        return;
      }
      // 2. Check activeSubmittalsList
      const existing = activeSubmittalsList.find(
        s => (s.jobId === currentJob.id || s.jobTitle.toLowerCase() === currentJob.title.toLowerCase()) &&
             (s.candidateName.toLowerCase() === target || s.candidateId.toLowerCase() === target)
      );
      if (existing) {
        setActiveRoadmapSubmittal(existing);
        return;
      }
      // 3. Check filledCandidate
      if (currentJob.filledCandidate && (currentJob.filledCandidate.name.toLowerCase() === target || currentJob.filledCandidate.id?.toLowerCase() === target)) {
        const syntheticApp: JobApplicant = {
          id: currentJob.filledCandidate.id || 'APP-101',
          name: currentJob.filledCandidate.name,
          email: `${currentJob.filledCandidate.name.toLowerCase().replace(/\s+/g, '.')}@candidate.org`,
          location: currentJob.location,
          experienceYears: currentJob.experienceYears || 8,
          currentRole: currentJob.filledCandidate.role || currentJob.title,
          matchScore: 98,
          stage: 'Placed',
          assessmentScore: 95,
          assessmentStatus: 'Passed',
          screeningNotes: currentJob.filledCandidate.notes || 'Candidate selected and placed.',
          appliedDate: currentJob.filledCandidate.date || '2026-06-11'
        };
        handleOpenRoadmapForApplicant(syntheticApp);
      }
    }
  }, [initialCandidateNameOrId]);

  // Handler to quickly select and place candidate
  const handleSelectAndPlaceCandidate = (applicant: JobApplicant) => {
    const updatedApplicants = (currentJob.applicantsList || []).map(app => {
      if (app.id === applicant.id) {
        return {
          ...app,
          stage: 'Placed' as const
        };
      }
      return app;
    });

    const updatedJobState: Job = {
      ...currentJob,
      isFilled: true,
      status: 'Closed',
      filledCandidate: {
        name: applicant.name,
        id: applicant.id,
        rate: currentJob.rate || '$95/hr',
        date: new Date().toISOString().split('T')[0],
        role: applicant.currentRole || currentJob.title,
        timeToFillDays: 14,
        notes: `Candidate selected and placed by Recruiter.`
      },
      applicantsList: updatedApplicants
    };

    setCurrentJob(updatedJobState);
    if (onUpdateJob) onUpdateJob(updatedJobState);
    handleOpenRoadmapForApplicant({ ...applicant, stage: 'Placed' });
  };

  return (
    <div className="fixed inset-0 z-[99999] bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5">
      <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto p-5 sm:p-7 shadow-2xl flex flex-col gap-6 text-left animate-slide-in font-sans">
        
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-slate-800/80">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-2xl bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm sm:text-base font-black text-gray-950 dark:text-white">
                  Requisition & Candidate Pipeline
                </h3>
                <span className="text-[10px] font-mono font-bold bg-gray-100 dark:bg-slate-800 text-gray-500 dark:text-gray-400 px-2 py-0.5 rounded">
                  {currentJob.id.toUpperCase()}
                </span>
              </div>
              <p className="text-[11px] text-gray-400">
                Connected directly from My Jobs requirement table
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {onOpenFullApplicantsWorkspace && (
              <button
                onClick={() => {
                  onClose();
                  onOpenFullApplicantsWorkspace();
                }}
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 dark:hover:bg-blue-900/50 text-blue-700 dark:text-blue-300 text-xs font-bold transition border border-blue-200 dark:border-blue-900/50 cursor-pointer"
                title="Go to full My Applicants view"
              >
                <span>Full Workspace</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </button>
            )}

            <button
              onClick={onClose}
              className="p-1.5 rounded-xl text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* If Active Roadmap is shown, render Roadmap inside Modal */}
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
        ) : (
          /* THE EXACT SAME REQUISITION CARD SEEN IN MY APPLICANTS */
          <div className="flex flex-col gap-6" id="job-applicants-modal-content">
            
            {/* Top Details Header */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-gray-100 dark:border-slate-800/80">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  {currentJob.isFilled ? (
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
                    Posted: {currentJob.datePosted}
                  </span>
                </div>

                <h2 className="text-lg font-black text-gray-950 dark:text-white mt-2 leading-tight">
                  {currentJob.title}
                </h2>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 flex items-center gap-2 flex-wrap">
                  <span className="font-bold text-gray-800 dark:text-gray-200 flex items-center gap-1">
                    <Building className="h-3.5 w-3.5 text-gray-400" />
                    {currentJob.company}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-gray-400" />
                    {currentJob.location}
                  </span>
                  <span>•</span>
                  <span className="font-mono text-blue-600 dark:text-blue-400 font-bold">
                    {currentJob.rate || '$85 - $100/hr'}
                  </span>
                </p>
              </div>

              {/* Status Toggle Button (Filled / Unfilled) */}
              <div className="shrink-0 flex items-center gap-2">
                <button
                  onClick={handleToggleJobFilled}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition select-none shadow-xs ${
                    currentJob.isFilled
                      ? 'bg-gray-100 hover:bg-gray-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-gray-700 dark:text-gray-300'
                      : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  }`}
                >
                  {currentJob.isFilled ? (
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
                    Candidates in Requisition Pipeline ({currentJob.applicantsList?.length || 0})
                  </h4>
                </div>
                <span className="text-[11px] text-gray-400 hidden sm:inline">
                  Click any candidate to launch the 5-Stage Roadmap & Onboarding
                </span>
              </div>

              <div className="flex flex-col gap-3">
                {(currentJob.applicantsList || []).map((applicant) => (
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

                    {/* Prominent Roadmap & Selection Buttons */}
                    <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                      {applicant.stage === 'Placed' ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-xs font-bold shadow-2xs">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                          <span>Selected & Placed</span>
                        </span>
                      ) : (
                        <button
                          onClick={() => handleSelectAndPlaceCandidate(applicant)}
                          className="px-2.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold cursor-pointer transition flex items-center gap-1 shadow-xs"
                          title="Select candidate and finalize placement for this job"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>Select Candidate</span>
                        </button>
                      )}
                      <button
                        onClick={() => handleOpenRoadmapForApplicant(applicant)}
                        className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold cursor-pointer transition flex items-center gap-1.5 shadow-xs"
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
            {currentJob.taggedAssessment && (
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
                      {currentJob.taggedAssessment.title}
                    </h5>
                    <span className="text-xs font-mono font-bold text-purple-600 dark:text-purple-400 bg-white dark:bg-[#070D10] px-2 py-0.5 rounded-md border border-purple-200/50">
                      Pass Benchmark: {currentJob.taggedAssessment.passingScore}%
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[10.5px] font-bold text-gray-400">Tagged Skills:</span>
                    {currentJob.taggedAssessment.skills.map(sk => (
                      <span key={sk} className="text-[10.5px] font-bold bg-white dark:bg-slate-900 text-gray-700 dark:text-gray-300 px-2 py-0.5 rounded-md border border-gray-200/70 dark:border-slate-800">
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
}

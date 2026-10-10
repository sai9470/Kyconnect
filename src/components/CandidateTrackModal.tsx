import React, { useState, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { 
  X, 
  Calendar, 
  UserCheck, 
  Award, 
  Clock, 
  Briefcase, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight, 
  Sparkles, 
  Building, 
  FileText, 
  Video,
  PlusCircle,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  DollarSign,
  MapPin
} from 'lucide-react';
import { Candidate, SubmittalCycle } from '../types';
import SubmittalRoadmapView from './SubmittalRoadmapView';
import { INITIAL_SUBMITTAL_CYCLES, DEFAULT_ONBOARDING_PHASES } from '../data/mockSubmittals';

interface CandidateTrackModalProps {
  candidate: Candidate;
  initialTab?: 'all' | 'interviews' | 'placements';
  onClose: () => void;
  submittalCycles?: SubmittalCycle[];
  onUpdateSubmittalCycle?: (updated: SubmittalCycle) => void;
  onDispatchChatInvite?: (invitePayload: any) => void;
  onUpdateCandidate?: (updated: Candidate) => void;
}

export default function CandidateTrackModal({
  candidate,
  initialTab = 'all',
  onClose,
  submittalCycles,
  onUpdateSubmittalCycle,
  onDispatchChatInvite,
  onUpdateCandidate
}: CandidateTrackModalProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'interviews' | 'placements'>(initialTab);
  const [showLogNewModal, setShowLogNewModal] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Fallback local cycles state if not passed from master App state
  const [localCycles, setLocalCycles] = useState<SubmittalCycle[]>(() => {
    const existing = (submittalCycles || INITIAL_SUBMITTAL_CYCLES).filter(
      s => s.candidateId === candidate.id || s.candidateName.toLowerCase().includes((candidate.jobTitle || '').toLowerCase().slice(0, 5))
    );

    if (existing.length > 0) return existing;

    // Generate matching submittals for this candidate if not found
    return [
      {
        id: `SUB-${candidate.id}-01`,
        jobId: 'job-citi-01',
        jobTitle: candidate.jobTitle || 'Senior Technical Consultant',
        clientCompany: 'Apex Systems / CitiGroup',
        location: candidate.location || 'New York, NY',
        candidateId: candidate.id,
        candidateName: candidate.postedBy || 'Bench Candidate ' + candidate.id,
        candidateRole: candidate.jobTitle,
        candidateExperienceYears: candidate.experienceYears,
        candidateSkills: candidate.skills,
        candidateEmail: 'consultant@talenthub.com',
        candidateVisa: candidate.visaStatus,
        recruiterName: 'David Miller',
        recruiterEmail: 'd.miller@apexsystems.com',
        hiringManagerName: 'Ken Adams',
        hiringManagerEmail: 'ken.adams@citigroup.com',
        currentStageIndex: 2,
        stage: 'Client Manager / Round 2',
        status: 'Scheduled',
        submittalDate: '2026-06-10',
        billRate: '$90/hr',
        payRate: '$75/hr',
        margin: '$15/hr (16.7%)',
        assessmentScore: 92,
        assessmentStatus: 'Passed',
        screeningNotes: 'Cleared technical Round 1 with 92% assessment benchmark score. Manager evaluating cloud migration fit.',
        interviews: [
          {
            id: `INT-${candidate.id}-1`,
            stageName: 'Technical Evaluation / Round 1',
            scheduledAt: '2026-06-12 at 11:00 AM EST',
            durationMinutes: 45,
            interviewerName: 'Ananya Roy (Principal Architect)',
            interviewerEmail: 'ananya.roy@citi.com',
            candidateEmail: 'consultant@talenthub.com',
            meetingUrl: 'https://meet.google.com/xyz-tech-round',
            status: 'Completed',
            feedbackNotes: 'Solid problem solving in live coding. Candidate demonstrated deep hands-on expertise with cloud frameworks.',
            rating: 5,
            emailSent: true,
            chatDispatched: true
          },
          {
            id: `INT-${candidate.id}-2`,
            stageName: 'Client Manager / Round 2',
            scheduledAt: 'Tomorrow at 2:00 PM EST',
            durationMinutes: 45,
            interviewerName: 'Ken Adams (VP of Engineering)',
            interviewerEmail: 'ken.adams@citigroup.com',
            candidateEmail: 'consultant@talenthub.com',
            meetingUrl: 'https://teams.microsoft.com/meet/citi-apex-tech',
            status: 'Scheduled',
            feedbackNotes: 'Awaiting round completion.',
            emailSent: true,
            chatDispatched: true,
            agenda: 'Architecture review and delivery expectations.'
          }
        ],
        onboardingPhases: DEFAULT_ONBOARDING_PHASES
      },
      {
        id: `SUB-${candidate.id}-02`,
        jobId: 'job-vanguard-02',
        jobTitle: candidate.jobTitle || 'Lead Specialist',
        clientCompany: 'Vanguard Group',
        location: 'Malvern, PA (Remote)',
        candidateId: candidate.id,
        candidateName: candidate.postedBy || 'Bench Candidate ' + candidate.id,
        candidateRole: candidate.jobTitle,
        candidateExperienceYears: candidate.experienceYears,
        candidateSkills: candidate.skills,
        candidateEmail: 'consultant@talenthub.com',
        candidateVisa: candidate.visaStatus,
        recruiterName: 'Amanda Lewis',
        recruiterEmail: 'amanda.lewis@vanguard.com',
        hiringManagerName: 'Steve Vance',
        hiringManagerEmail: 'steve.vance@vanguard.com',
        currentStageIndex: 1,
        stage: 'Technical Evaluation / Round 1',
        status: 'Scheduled',
        submittalDate: '2026-06-04',
        billRate: '$95/hr',
        payRate: '$80/hr',
        margin: '$15/hr (15.8%)',
        assessmentScore: 90,
        assessmentStatus: 'Passed',
        screeningNotes: 'Screening passed. Technical panel invited.',
        interviews: [
          {
            id: `INT-${candidate.id}-3`,
            stageName: 'Technical Evaluation / Round 1',
            scheduledAt: '2026-06-20 at 1:00 PM EST',
            durationMinutes: 45,
            interviewerName: 'Steve Vance (Lead Tech)',
            interviewerEmail: 'steve.vance@vanguard.com',
            candidateEmail: 'consultant@talenthub.com',
            meetingUrl: 'https://meet.google.com/vanguard-tech-round',
            status: 'Scheduled',
            feedbackNotes: 'Confirmed with candidate.',
            emailSent: true,
            chatDispatched: true
          }
        ],
        onboardingPhases: DEFAULT_ONBOARDING_PHASES
      },
      {
        id: `SUB-${candidate.id}-03`,
        jobId: 'job-fannie-03',
        jobTitle: candidate.jobTitle || 'Consultant Specialist',
        clientCompany: 'Fannie Mae (via Cognizant)',
        location: 'Washington, DC (Hybrid)',
        candidateId: candidate.id,
        candidateName: candidate.postedBy || 'Bench Candidate ' + candidate.id,
        candidateRole: candidate.jobTitle,
        candidateExperienceYears: candidate.experienceYears,
        candidateSkills: candidate.skills,
        candidateEmail: 'consultant@talenthub.com',
        candidateVisa: candidate.visaStatus,
        recruiterName: 'Robert Thornton',
        recruiterEmail: 'robert.thornton@cognizant.com',
        hiringManagerName: 'Elena Rostova',
        hiringManagerEmail: 'elena.rostova@fanniemae.com',
        currentStageIndex: 4,
        stage: 'Placed & Onboarding',
        status: 'Placed',
        submittalDate: '2026-04-15',
        billRate: '$88/hr',
        payRate: '$72/hr',
        margin: '$16/hr (18.2%)',
        assessmentScore: 95,
        assessmentStatus: 'Passed',
        screeningNotes: 'Offer accepted. Candidate successfully onboarded and completed active billing cycle.',
        interviews: [
          {
            id: `INT-${candidate.id}-4`,
            stageName: 'Technical Evaluation / Round 1',
            scheduledAt: '2026-04-20',
            durationMinutes: 45,
            interviewerName: 'Cognizant Technical Panel',
            interviewerEmail: 'panel@cognizant.com',
            candidateEmail: 'consultant@talenthub.com',
            meetingUrl: 'https://teams.microsoft.com/meet/fannie-round1',
            status: 'Completed',
            feedbackNotes: 'Cleared with top marks.',
            rating: 5,
            emailSent: true,
            chatDispatched: true
          }
        ],
        onboardingPhases: DEFAULT_ONBOARDING_PHASES.map(p => ({ ...p, completed: true })),
        placementDetails: {
          placedDate: '2026-05-01',
          startDate: '2026-05-15',
          tenure: '6 Months (C2C Contract)',
          clientManager: 'Elena Rostova',
          margin: '$16/hr Net Margin',
          workModel: 'Hybrid'
        }
      }
    ];
  });

  const activeCyclesList = submittalCycles ? submittalCycles.filter(s => s.candidateId === candidate.id || s.candidateName.toLowerCase().includes((candidate.jobTitle || '').toLowerCase().slice(0, 5))) : localCycles;

  // Selected submittal requisition state for detailed Roadmap View
  const [selectedSubmittalId, setSelectedSubmittalId] = useState<string>(() => activeCyclesList[0]?.id || '');
  
  const selectedSubmittal = useMemo(() => {
    return activeCyclesList.find(s => s.id === selectedSubmittalId) || activeCyclesList[0];
  }, [activeCyclesList, selectedSubmittalId]);

  // Form states for logging new submittal
  const [newClient, setNewClient] = useState('');
  const [newRole, setNewRole] = useState(candidate.jobTitle);
  const [newBillRate, setNewBillRate] = useState('$90/hr');
  const [newPayRate, setNewPayRate] = useState('$75/hr');

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const handleUpdateSubmittal = (updated: SubmittalCycle) => {
    if (onUpdateSubmittalCycle) {
      onUpdateSubmittalCycle(updated);
    }
    setLocalCycles(prev => prev.map(c => c.id === updated.id ? updated : c));
  };

  const handleAddSubmittal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClient.trim()) return;

    const newSubmittal: SubmittalCycle = {
      id: `SUB-${candidate.id}-${Date.now().toString().slice(-4)}`,
      jobId: `job-${Date.now().toString().slice(-4)}`,
      jobTitle: newRole.trim() || candidate.jobTitle,
      clientCompany: newClient.trim(),
      location: candidate.location,
      candidateId: candidate.id,
      candidateName: candidate.postedBy || 'Candidate ' + candidate.id,
      candidateRole: candidate.jobTitle,
      candidateExperienceYears: candidate.experienceYears,
      candidateSkills: candidate.skills,
      candidateEmail: 'consultant@talenthub.com',
      candidateVisa: candidate.visaStatus,
      recruiterName: 'Corporate Recruiter',
      recruiterEmail: 'recruiter@enterprise.com',
      hiringManagerName: 'Hiring Lead',
      hiringManagerEmail: 'manager@client.com',
      currentStageIndex: 1,
      stage: 'Technical Evaluation / Round 1',
      status: 'Scheduled',
      submittalDate: new Date().toISOString().split('T')[0],
      billRate: newBillRate,
      payRate: newPayRate,
      margin: '$15/hr (16.7%)',
      assessmentScore: 90,
      assessmentStatus: 'Passed',
      screeningNotes: 'New requisition submittal logged by Bench Sales.',
      interviews: [
        {
          id: `INT-${Date.now().toString().slice(-4)}`,
          stageName: 'Technical Evaluation / Round 1',
          scheduledAt: 'Next Week at 2:00 PM EST',
          durationMinutes: 45,
          interviewerName: 'Client Technical Lead',
          interviewerEmail: 'lead@client.com',
          candidateEmail: 'consultant@talenthub.com',
          meetingUrl: 'https://meet.google.com/new-tech-round',
          status: 'Scheduled',
          feedbackNotes: 'Interview invitation sent.',
          emailSent: true,
          chatDispatched: true
        }
      ],
      onboardingPhases: DEFAULT_ONBOARDING_PHASES
    };

    if (onUpdateSubmittalCycle) {
      onUpdateSubmittalCycle(newSubmittal);
    }
    setLocalCycles(prev => [newSubmittal, ...prev]);
    setSelectedSubmittalId(newSubmittal.id);
    setShowLogNewModal(false);
    setNewClient('');
    showToast(`New submittal to ${newClient} logged!`);
  };

  const filteredCycles = activeCyclesList.filter(c => {
    if (activeFilter === 'interviews') return c.status !== 'Placed';
    if (activeFilter === 'placements') return c.status === 'Placed';
    return true;
  });

  const totalInterviewsCount = activeCyclesList.reduce((acc, c) => acc + c.interviews.length, 0);
  const totalPlacementsCount = activeCyclesList.filter(c => c.status === 'Placed').length;

  return createPortal(
    <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/60 backdrop-blur-2xs p-3 sm:p-5 overflow-y-auto">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-[100002] bg-[#0F172A] dark:bg-[#0A1630] border border-gray-800 dark:border-slate-800 text-white text-xs font-bold py-3 px-5 rounded-xl shadow-2xl flex items-center gap-2.5 animate-slide-in">
          <div className="h-2 w-2 rounded-full bg-blue-400 animate-ping" />
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="bg-white dark:bg-[#0A1630] border border-gray-200 dark:border-slate-800 rounded-3xl max-w-5xl w-full max-h-[94vh] flex flex-col shadow-2xl animate-scale-up overflow-hidden my-auto font-sans">
        
        {/* Top Header: Bench Profile Focus */}
        <div className="p-5 sm:p-6 border-b border-gray-100 dark:border-slate-800/80 bg-gradient-to-r from-blue-500/5 via-transparent to-emerald-500/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="h-12 w-12 rounded-2xl bg-blue-600 text-white font-black text-sm flex items-center justify-center shrink-0 shadow-md">
              {candidate.postedByInitials || candidate.id.slice(0, 2)}
            </div>

            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-base sm:text-lg font-black text-gray-950 dark:text-white leading-tight">
                  {candidate.jobTitle}
                </h3>
                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 border border-blue-200 dark:border-blue-900/50">
                  {candidate.visaStatus}
                </span>
                <span className="text-xs font-mono font-bold text-gray-400">
                  Profile ID: {candidate.id}
                </span>
              </div>

              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 flex items-center gap-2 flex-wrap">
                <span className="font-bold text-gray-800 dark:text-gray-200">{candidate.experienceYears} Yrs Experience</span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Building className="h-3.5 w-3.5 text-gray-400" />
                  {candidate.company}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-gray-400" />
                  {candidate.location}
                </span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-center">
            <button
              onClick={() => setShowLogNewModal(true)}
              className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-xs cursor-pointer"
              id="bench-log-new-submittal-btn"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              <span>Log New Submittal</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Filter Tabs Toolbar */}
        <div className="px-5 sm:px-6 py-2.5 bg-gray-50/50 dark:bg-slate-900/30 border-b border-gray-100 dark:border-slate-800 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-1.5 bg-gray-100 dark:bg-slate-900 p-1 rounded-xl">
            <button
              onClick={() => setActiveFilter('all')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                activeFilter === 'all'
                  ? 'bg-white dark:bg-[#0A1630] text-gray-900 dark:text-white shadow-2xs'
                  : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              All Client Submittals ({activeCyclesList.length})
            </button>

            <button
              onClick={() => setActiveFilter('interviews')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer flex items-center gap-1 ${
                activeFilter === 'interviews'
                  ? 'bg-white dark:bg-[#0A1630] text-blue-600 dark:text-blue-400 shadow-2xs'
                  : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <Clock className="h-3 w-3" />
              <span>Active Rounds ({totalInterviewsCount})</span>
            </button>

            <button
              onClick={() => setActiveFilter('placements')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer flex items-center gap-1 ${
                activeFilter === 'placements'
                  ? 'bg-white dark:bg-[#0A1630] text-emerald-600 dark:text-emerald-400 shadow-2xs'
                  : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <CheckCircle2 className="h-3 w-3" />
              <span>Placements & Onboarding ({totalPlacementsCount})</span>
            </button>
          </div>

          <div className="text-[11px] text-gray-400 font-mono hidden sm:block">
            Unified Submittal Roadmap • Bench Perspective
          </div>
        </div>

        {/* Modal Body: Requisitions Chips + Active Submittal Roadmap */}
        <div className="p-5 sm:p-6 overflow-y-auto max-h-[calc(94vh-180px)] flex flex-col gap-5">
          
          {/* Requisitions Selector Chips (Shows all jobs candidate is submitted to) */}
          <div className="flex flex-col gap-2">
            <span className="text-[10.5px] font-bold uppercase tracking-wider text-gray-400">
              Select Client Requisition to Track Roadmap:
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {filteredCycles.map((cycle) => {
                const isSelected = cycle.id === selectedSubmittal?.id;

                return (
                  <div
                    key={cycle.id}
                    onClick={() => setSelectedSubmittalId(cycle.id)}
                    className={`p-3 rounded-2xl border transition-all cursor-pointer text-left ${
                      isSelected
                        ? 'bg-blue-50/70 dark:bg-blue-950/30 border-blue-500 shadow-xs ring-1 ring-blue-500/50'
                        : 'bg-white dark:bg-[#070B19] border-gray-100 dark:border-slate-800 hover:border-gray-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className={`text-[10px] font-bold px-2 py-0.2 rounded-full ${
                        cycle.status === 'Placed'
                          ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200'
                          : 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200'
                      }`}>
                        {cycle.stage}
                      </span>
                      <span className="text-[10.5px] font-mono font-bold text-blue-600 dark:text-blue-400">
                        {cycle.billRate}
                      </span>
                    </div>

                    <h4 className="text-xs font-black text-gray-950 dark:text-white mt-1.5 truncate">
                      {cycle.clientCompany}
                    </h4>
                    <p className="text-[11px] text-gray-500 dark:text-gray-400 truncate">
                      {cycle.jobTitle}
                    </p>

                    <div className="mt-2 pt-1.5 border-t border-gray-100 dark:border-slate-800 flex items-center justify-between text-[10px] text-gray-400 font-medium">
                      <span>{cycle.interviews.length} Rounds Logged</span>
                      <span className="text-blue-600 dark:text-blue-400 font-bold flex items-center gap-0.5">
                        Inspect <ChevronRight className="h-3 w-3" />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ACTIVE SUBMITTAL ROADMAP VIEW (Identical Reusable Component) */}
          {selectedSubmittal ? (
            <div className="pt-2">
              <SubmittalRoadmapView
                submittal={selectedSubmittal}
                onUpdateSubmittal={handleUpdateSubmittal}
                onDispatchChatInvite={onDispatchChatInvite}
                perspective="bench_sales"
              />
            </div>
          ) : (
            <div className="p-12 text-center flex flex-col items-center justify-center gap-2 border border-gray-100 dark:border-slate-800 rounded-2xl">
              <Briefcase className="h-8 w-8 text-gray-300 dark:text-slate-700" />
              <p className="text-xs font-bold text-gray-700 dark:text-gray-300">No Submittals in This Filter</p>
              <p className="text-[11px] text-gray-400">Switch filter tabs or log a new client submittal.</p>
            </div>
          )}

        </div>

      </div>

      {/* Mini Dialog to Log New Submittal */}
      {showLogNewModal && (
        <div className="fixed inset-0 z-[100001] flex items-center justify-center bg-black/60 backdrop-blur-2xs p-4">
          <div className="bg-white dark:bg-[#0A1630] border border-gray-200 dark:border-slate-800 rounded-2xl max-w-md w-full p-5 shadow-2xl animate-scale-up text-left">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-slate-800">
              <h4 className="text-sm font-black text-gray-900 dark:text-white">Log Submittal for {candidate.id}</h4>
              <button onClick={() => setShowLogNewModal(false)} className="text-gray-400 hover:text-gray-600 cursor-pointer">
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleAddSubmittal} className="flex flex-col gap-3 mt-3">
              <div>
                <label className="block text-[11px] font-bold text-gray-700 dark:text-gray-300 mb-1">
                  Client / End Customer
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. JPMorgan Chase / TEKsystems"
                  value={newClient}
                  onChange={(e) => setNewClient(e.target.value)}
                  className="w-full px-3 py-2 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl text-xs text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-700 dark:text-gray-300 mb-1">
                  Role Title
                </label>
                <input
                  type="text"
                  required
                  value={newRole}
                  onChange={(e) => setNewRole(e.target.value)}
                  className="w-full px-3 py-2 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl text-xs text-gray-900 dark:text-white outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Bill Rate
                  </label>
                  <input
                    type="text"
                    value={newBillRate}
                    onChange={(e) => setNewBillRate(e.target.value)}
                    placeholder="$90/hr"
                    className="w-full px-3 py-2 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl text-xs text-gray-900 dark:text-white outline-none font-mono font-bold"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-700 dark:text-gray-300 mb-1">
                    Pay Rate
                  </label>
                  <input
                    type="text"
                    value={newPayRate}
                    onChange={(e) => setNewPayRate(e.target.value)}
                    placeholder="$75/hr"
                    className="w-full px-3 py-2 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl text-xs text-gray-900 dark:text-white outline-none font-mono font-bold"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 mt-2 pt-2 border-t border-gray-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowLogNewModal(false)}
                  className="px-3 py-1.5 text-xs text-gray-600 dark:text-gray-400 font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold cursor-pointer shadow-xs"
                >
                  Create Submittal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>,
    document.body
  );
}

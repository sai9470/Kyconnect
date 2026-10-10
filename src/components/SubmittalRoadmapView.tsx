import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Clock, 
  Calendar, 
  Video, 
  Mail, 
  MessageSquare, 
  DollarSign, 
  Award, 
  FileText, 
  ShieldCheck, 
  ExternalLink, 
  Copy, 
  ChevronRight, 
  ArrowRight, 
  Sparkles, 
  AlertCircle, 
  Check, 
  User, 
  Building, 
  MapPin, 
  X,
  PlusCircle,
  Laptop,
  Briefcase,
  Star
} from 'lucide-react';
import { SubmittalCycle, SubmittalStage, InterviewScheduleItem, OnboardingPhaseItem } from '../types';

interface SubmittalRoadmapViewProps {
  submittal: SubmittalCycle;
  onUpdateSubmittal: (updated: SubmittalCycle) => void;
  onDispatchChatInvite?: (invitePayload: {
    candidateName: string;
    candidateId: string;
    jobTitle: string;
    stage: string;
    scheduledAt: string;
    meetingUrl: string;
    interviewerName: string;
  }) => void;
  perspective: 'recruiter' | 'bench_sales';
  onBackToList?: () => void;
}

const STAGES_ORDER: { stage: SubmittalStage; index: number; shortLabel: string; subtitle: string }[] = [
  { stage: 'Submittal & Screening', index: 0, shortLabel: '1. Screening', subtitle: 'Resume & Match' },
  { stage: 'Technical Evaluation / Round 1', index: 1, shortLabel: '2. Round 1', subtitle: 'Technical Interview' },
  { stage: 'Client Manager / Round 2', index: 2, shortLabel: '3. Round 2', subtitle: 'Hiring Manager' },
  { stage: 'Offer Extended', index: 3, shortLabel: '4. Offer', subtitle: 'Rate & Term Lock' },
  { stage: 'Placed & Onboarding', index: 4, shortLabel: '5. Placed', subtitle: 'Compliance & Day 1' }
];

export default function SubmittalRoadmapView({
  submittal,
  onUpdateSubmittal,
  onDispatchChatInvite,
  perspective,
  onBackToList
}: SubmittalRoadmapViewProps) {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Modals & Panels state
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [showRateLockModal, setShowRateLockModal] = useState(false);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Rate Lock Form state
  const [tempBillRate, setTempBillRate] = useState(submittal.billRate || '$95/hr');
  const [tempPayRate, setTempPayRate] = useState(submittal.payRate || '$75/hr');

  // Feedback Form state
  const [feedbackRating, setFeedbackRating] = useState<number>(5);
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackRecommendation, setFeedbackRecommendation] = useState<'Advance' | 'Hold' | 'Reject'>('Advance');

  // Schedule Interview Form state
  const [scheduleStage, setScheduleStage] = useState<string>(
    submittal.currentStageIndex === 0 ? 'Technical Evaluation / Round 1' :
    submittal.currentStageIndex === 1 ? 'Client Manager / Round 2' : 'Final Alignment Round'
  );
  const [scheduleDate, setScheduleDate] = useState('Tomorrow at 2:00 PM EST');
  const [scheduleDuration, setScheduleDuration] = useState<number>(45);
  const [interviewerName, setInterviewerName] = useState(submittal.hiringManagerName || 'Hiring Lead');
  const [interviewerEmail, setInterviewerEmail] = useState(submittal.hiringManagerEmail || 'manager@clientcorp.com');
  const [candidateEmailInput, setCandidateEmailInput] = useState(submittal.candidateEmail || 'candidate@talent.com');
  const [meetingUrlInput, setMeetingUrlInput] = useState('https://meet.google.com/kyc-meet-eval');
  const [scheduleAgenda, setScheduleAgenda] = useState('Architecture deep-dive, hands-on scenario walkthrough, and project milestone expectations.');
  const [sendEmailInvite, setSendEmailInvite] = useState(true);
  const [postToChat, setPostToChat] = useState(true);
  const [previewEmailItem, setPreviewEmailItem] = useState<InterviewScheduleItem | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  // Advance stage helper
  const handleAdvanceStage = () => {
    const nextIdx = Math.min(submittal.currentStageIndex + 1, 4);
    const nextStage = STAGES_ORDER[nextIdx].stage;
    const isPlaced = nextIdx === 4;

    const updated: SubmittalCycle = {
      ...submittal,
      currentStageIndex: nextIdx,
      stage: nextStage,
      status: isPlaced ? 'Placed' : 'In Progress',
      placementDetails: isPlaced && !submittal.placementDetails ? {
        placedDate: new Date().toISOString().split('T')[0],
        startDate: 'In 2 Weeks',
        tenure: '12 Months (Contract)',
        clientManager: submittal.hiringManagerName,
        margin: submittal.margin,
        workModel: 'Hybrid'
      } : submittal.placementDetails
    };

    onUpdateSubmittal(updated);
    showToast(`Advanced to Stage ${nextIdx + 1}: ${nextStage}!`);
  };

  // Direct click to set stage
  const handleSelectStage = (idx: number) => {
    const nextStage = STAGES_ORDER[idx].stage;
    const isPlaced = idx === 4;

    const updated: SubmittalCycle = {
      ...submittal,
      currentStageIndex: idx,
      stage: nextStage,
      status: isPlaced ? 'Placed' : submittal.status
    };

    onUpdateSubmittal(updated);
    showToast(`Updated to Stage ${idx + 1}: ${nextStage}`);
  };

  // Toggle onboarding phase checklist
  const handleTogglePhase = (phaseId: string) => {
    const currentPhases = submittal.onboardingPhases || [];
    const updatedPhases = currentPhases.map(p => {
      if (p.id === phaseId) {
        const nextState = !p.completed;
        return {
          ...p,
          completed: nextState,
          completedAt: nextState ? new Date().toISOString().split('T')[0] : undefined,
          completedBy: nextState ? (perspective === 'recruiter' ? 'Recruiter Admin' : 'Bench Sales Lead') : undefined
        };
      }
      return p;
    });

    const updated: SubmittalCycle = {
      ...submittal,
      onboardingPhases: updatedPhases
    };

    onUpdateSubmittal(updated);
    showToast('Onboarding compliance phase updated!');
  };

  // Save Rate Lock
  const handleSaveRateLock = (e: React.FormEvent) => {
    e.preventDefault();
    const billNum = parseInt(tempBillRate.replace(/[^0-9]/g, '') || '95', 10);
    const payNum = parseInt(tempPayRate.replace(/[^0-9]/g, '') || '75', 10);
    const marginDiff = Math.max(0, billNum - payNum);
    const marginPct = billNum > 0 ? Math.round((marginDiff / billNum) * 100) : 0;
    const newMargin = `$${marginDiff}/hr (${marginPct}%)`;

    const updated: SubmittalCycle = {
      ...submittal,
      billRate: tempBillRate.includes('/hr') ? tempBillRate : `${tempBillRate}/hr`,
      payRate: tempPayRate.includes('/hr') ? tempPayRate : `${tempPayRate}/hr`,
      margin: newMargin
    };

    onUpdateSubmittal(updated);
    setShowRateLockModal(false);
    showToast(`Rates locked! Bill: ${updated.billRate}, Pay: ${updated.payRate}, Margin: ${updated.margin}`);
  };

  // Save Feedback
  const handleSaveFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    const latestInterview = submittal.interviews[submittal.interviews.length - 1];
    let updatedInterviews = [...submittal.interviews];

    if (latestInterview) {
      updatedInterviews = updatedInterviews.map(i => i.id === latestInterview.id ? {
        ...i,
        status: 'Completed',
        feedbackNotes: feedbackText || 'Reviewer noted strong competencies.',
        rating: feedbackRating
      } : i);
    }

    const updated: SubmittalCycle = {
      ...submittal,
      screeningNotes: feedbackText || submittal.screeningNotes,
      status: feedbackRecommendation === 'Advance' ? 'Scheduled' : submittal.status,
      interviews: updatedInterviews
    };

    onUpdateSubmittal(updated);
    setShowFeedbackModal(false);
    setFeedbackText('');
    showToast(`Interview feedback and ${feedbackRating}★ score saved!`);
  };

  // Schedule Interview and Dispatch
  const handleConfirmSchedule = (e: React.FormEvent) => {
    e.preventDefault();

    const newInterview: InterviewScheduleItem = {
      id: `INT-${Date.now().toString().slice(-4)}`,
      stageName: scheduleStage,
      scheduledAt: scheduleDate,
      durationMinutes: scheduleDuration,
      interviewerName: interviewerName.trim() || 'Hiring Panel',
      interviewerEmail: interviewerEmail.trim(),
      candidateEmail: candidateEmailInput.trim(),
      meetingUrl: meetingUrlInput.trim(),
      status: 'Scheduled',
      agenda: scheduleAgenda,
      emailSent: sendEmailInvite,
      chatDispatched: postToChat
    };

    const updated: SubmittalCycle = {
      ...submittal,
      status: 'Scheduled',
      interviews: [...submittal.interviews, newInterview]
    };

    onUpdateSubmittal(updated);

    // If chat dispatch requested, notify parent/chat threads
    if (postToChat && onDispatchChatInvite) {
      onDispatchChatInvite({
        candidateName: submittal.candidateName,
        candidateId: submittal.candidateId,
        jobTitle: submittal.jobTitle,
        stage: scheduleStage,
        scheduledAt: scheduleDate,
        meetingUrl: meetingUrlInput.trim(),
        interviewerName: interviewerName.trim() || 'Hiring Panel'
      });
    }

    setShowScheduleModal(false);
    showToast(`Interview scheduled! ${sendEmailInvite ? '📧 Email .ics sent. ' : ''}${postToChat ? '💬 Chat updated.' : ''}`);
  };

  // Generate Google Meet URL
  const handleGenerateMeet = () => {
    const code = Math.random().toString(36).substring(2, 5) + '-' + Math.random().toString(36).substring(2, 6) + '-' + Math.random().toString(36).substring(2, 5);
    setMeetingUrlInput(`https://meet.google.com/${code}`);
  };

  // Copy Email text
  const emailSubjectText = `Invitation: ${submittal.jobTitle} Interview - ${scheduleStage} with ${submittal.candidateName}`;
  const emailBodyText = `Dear ${submittal.candidateName} and ${interviewerName},

Your upcoming interview for "${submittal.jobTitle}" at ${submittal.clientCompany} has been scheduled.

--------------------------------------------------
DETAILS & CALENDAR INVITE:
• Stage: ${scheduleStage}
• Date & Time: ${scheduleDate} (${scheduleDuration} mins)
• Video Meeting Link: ${meetingUrlInput}
• Interviewer: ${interviewerName} (${interviewerEmail})
• Candidate: ${submittal.candidateName} (${submittal.candidateRole})
• Agenda: ${scheduleAgenda}
--------------------------------------------------

A calendar invitation (.ics) has been attached to this notice. Please test your audio and video setup 5 minutes prior to the scheduled time.

Warm regards,
KyConnect Automated Scheduling Desk
enterprise@kyconnect.io`;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(`${emailSubjectText}\n\n${emailBodyText}`);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
    showToast('Email invitation text copied to clipboard!');
  };

  // Download standard iCalendar (.ics) file
  const downloadIcsFile = (item: InterviewScheduleItem) => {
    const startDateStr = new Date(Date.now() + 86400000).toISOString().replace(/-|:|\.\d\d\d/g, "");
    const endDateStr = new Date(Date.now() + 86400000 + (item.durationMinutes || 45) * 60000).toISOString().replace(/-|:|\.\d\d\d/g, "");

    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//KyConnect//Enterprise Staffing Scheduler//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:REQUEST',
      'BEGIN:VEVENT',
      `UID:${item.id}@kyconnect.io`,
      `DTSTAMP:${startDateStr}`,
      `DTSTART:${startDateStr}`,
      `DTEND:${endDateStr}`,
      `SUMMARY:Interview: ${submittal.jobTitle} - ${item.stageName}`,
      `DESCRIPTION:Candidate: ${submittal.candidateName}\\nInterviewer: ${item.interviewerName}\\nMeeting Link: ${item.meetingUrl}\\nDetails: ${item.agenda || 'Technical and architectural review via KyConnect'}`,
      `LOCATION:${item.meetingUrl}`,
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `interview-${item.stageName.toLowerCase().replace(/[^a-z0-9]/g, '-')}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('Calendar file (.ics) downloaded! Ready to open in Google Calendar, Outlook, or Apple Calendar.');
  };

  // Generate Google Calendar direct add template link
  const getGoogleCalendarUrl = (item: InterviewScheduleItem) => {
    const title = encodeURIComponent(`Interview: ${submittal.jobTitle} - ${item.stageName}`);
    const details = encodeURIComponent(`Candidate: ${submittal.candidateName}\nInterviewer: ${item.interviewerName} (${item.interviewerEmail})\nVideo Meeting: ${item.meetingUrl}\nDetails: ${item.agenda || 'Technical and client evaluation'}`);
    const location = encodeURIComponent(item.meetingUrl);
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&location=${location}`;
  };

  // Completed onboarding phases count
  const completedPhasesCount = (submittal.onboardingPhases || []).filter(p => p.completed).length;
  const totalPhasesCount = submittal.onboardingPhases?.length || 5;
  const onboardingPct = Math.round((completedPhasesCount / totalPhasesCount) * 100);

  return (
    <div className="flex flex-col gap-6 text-left select-none text-gray-800 dark:text-gray-100 font-sans" id={`submittal-roadmap-${submittal.id}`}>
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-[99999] bg-[#0F172A] dark:bg-[#0E171B] border border-gray-800 dark:border-slate-800 text-white text-xs font-bold py-3 px-5 rounded-xl shadow-2xl flex items-center gap-2.5 animate-slide-in">
          <div className="h-2 w-2 rounded-full bg-blue-400 animate-ping" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* HEADER: Dual Perspective Pivot Details */}
      <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col gap-4">
        
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-gray-100 dark:border-slate-800/80">
          <div>
            {/* Perspective breadcrumb badge */}
            <div className="flex items-center gap-2 flex-wrap">
              {onBackToList && (
                <button
                  onClick={onBackToList}
                  className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 cursor-pointer mr-2"
                >
                  <ChevronRight className="h-3 w-3 rotate-180" />
                  <span>Back to {perspective === 'recruiter' ? 'All Applicants' : 'Requisitions'}</span>
                </button>
              )}
              <span className={`text-[10.5px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1.5 ${
                submittal.status === 'Placed'
                  ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800'
                  : 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800'
              }`}>
                {submittal.status === 'Placed' ? <CheckCircle2 className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                Status: {submittal.status.toUpperCase()}
              </span>
              <span className="text-xs font-mono font-bold text-gray-400">
                Submittal Ref: {submittal.id}
              </span>
            </div>

            {/* Pivot Title: What role/candidate is focused */}
            <div className="mt-2.5">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-lg sm:text-xl font-black text-gray-950 dark:text-white leading-tight">
                  {perspective === 'recruiter' ? submittal.candidateName : submittal.jobTitle}
                </h2>
                {perspective === 'recruiter' && (
                  <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-md border border-emerald-200/50">
                    Visa: {submittal.candidateVisa || 'Verified'}
                  </span>
                )}
              </div>

              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 flex items-center gap-2 flex-wrap">
                <span className="font-bold text-gray-800 dark:text-gray-200 flex items-center gap-1">
                  <Building className="h-3.5 w-3.5 text-gray-400" />
                  {perspective === 'recruiter' ? submittal.jobTitle : submittal.clientCompany}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-gray-400" />
                  {submittal.location}
                </span>
                <span>•</span>
                <span className="text-gray-500 dark:text-gray-400">
                  Submittal Date: <strong className="font-mono text-gray-700 dark:text-gray-300">{submittal.submittalDate}</strong>
                </span>
              </p>
            </div>
          </div>

          {/* Rates & Margin Summary Box */}
          <div className="bg-gray-50 dark:bg-slate-900/50 border border-gray-100 dark:border-slate-800 rounded-xl p-3 shrink-0 flex flex-col gap-1 min-w-[170px] text-right sm:text-right">
            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Locked Compensation</span>
            <div className="flex items-baseline justify-between sm:justify-end gap-3">
              <span className="text-xs text-gray-400">Bill:</span>
              <span className="text-xs font-mono font-bold text-blue-600 dark:text-blue-400">{submittal.billRate}</span>
            </div>
            <div className="flex items-baseline justify-between sm:justify-end gap-3">
              <span className="text-xs text-gray-400">Pay:</span>
              <span className="text-xs font-mono font-bold text-gray-800 dark:text-gray-200">{submittal.payRate}</span>
            </div>
            <div className="flex items-baseline justify-between sm:justify-end gap-3 pt-1 border-t border-gray-200/50 dark:border-slate-800">
              <span className="text-xs text-emerald-600 dark:text-emerald-400 font-bold">Net Margin:</span>
              <span className="text-xs font-mono font-black text-emerald-600 dark:text-emerald-400">{submittal.margin}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons Toolbar */}
        <div className="flex items-center justify-between gap-3 flex-wrap pt-1">
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setShowScheduleModal(true)}
              className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-xs cursor-pointer"
              id="submittal-schedule-interview-btn"
            >
              <Calendar className="h-3.5 w-3.5" />
              <span>Schedule Interview & Invite</span>
            </button>

            <button
              onClick={() => setShowRateLockModal(true)}
              className="px-3 py-1.5 bg-white dark:bg-[#070D10] hover:bg-gray-50 dark:hover:bg-slate-900 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-slate-700 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-2xs cursor-pointer"
              id="submittal-rate-lock-btn"
            >
              <DollarSign className="h-3.5 w-3.5 text-emerald-500" />
              <span>Rates & Margin Lock</span>
            </button>

            <button
              onClick={() => setShowFeedbackModal(true)}
              className="px-3 py-1.5 bg-white dark:bg-[#070D10] hover:bg-gray-50 dark:hover:bg-slate-900 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-slate-700 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-2xs cursor-pointer"
              id="submittal-feedback-btn"
            >
              <Award className="h-3.5 w-3.5 text-purple-500" />
              <span>Log Feedback & Rating</span>
            </button>
          </div>

          {submittal.currentStageIndex < 4 && (
            <button
              onClick={handleAdvanceStage}
              className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-xs cursor-pointer ml-auto"
              id="submittal-advance-stage-btn"
            >
              <span>Advance to Next Stage</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* SECTION 2: THE UNIFIED 5-STAGE ROADMAP STEPPER */}
      <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-blue-500" />
            <h3 className="text-xs font-black uppercase tracking-wider text-gray-900 dark:text-white">
              Engagement Lifecycle Roadmap
            </h3>
          </div>
          <span className="text-xs font-bold text-gray-500 dark:text-gray-400">
            Step {submittal.currentStageIndex + 1} of 5 Active
          </span>
        </div>

        {/* 5-Step Visual Progression Stepper */}
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
          {STAGES_ORDER.map((item) => {
            const isCompleted = item.index < submittal.currentStageIndex;
            const isCurrent = item.index === submittal.currentStageIndex;
            const isUpcoming = item.index > submittal.currentStageIndex;

            return (
              <div
                key={item.stage}
                onClick={() => handleSelectStage(item.index)}
                className={`p-3.5 rounded-2xl border transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between gap-2 ${
                  isCurrent
                    ? 'bg-blue-50/70 dark:bg-blue-950/30 border-blue-500 shadow-sm ring-1 ring-blue-500/50'
                    : isCompleted
                    ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/40 text-emerald-800 dark:text-emerald-300'
                    : 'bg-gray-50/60 dark:bg-slate-900/30 border-gray-100 dark:border-slate-800 text-gray-400 hover:border-gray-200 dark:hover:border-slate-700'
                }`}
              >
                {isCurrent && (
                  <div className="absolute top-0 right-0 transform translate-x-2 -translate-y-2">
                    <span className="flex h-3 w-3 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
                    </span>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${
                    isCurrent 
                      ? 'bg-blue-600 text-white' 
                      : isCompleted 
                      ? 'bg-emerald-600 text-white' 
                      : 'bg-gray-200 dark:bg-slate-800 text-gray-500'
                  }`}>
                    Phase {item.index + 1}
                  </span>

                  {isCompleted ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  ) : isCurrent ? (
                    <Clock className="h-4 w-4 text-blue-600 dark:text-blue-400 animate-pulse" />
                  ) : (
                    <div className="h-3 w-3 rounded-full border border-gray-300 dark:border-slate-700" />
                  )}
                </div>

                <div>
                  <h4 className={`text-xs font-black leading-snug ${
                    isCurrent 
                      ? 'text-blue-950 dark:text-white' 
                      : isCompleted 
                      ? 'text-emerald-950 dark:text-emerald-200' 
                      : 'text-gray-600 dark:text-gray-400'
                  }`}>
                    {item.shortLabel}
                  </h4>
                  <p className="text-[10.5px] text-gray-500 dark:text-gray-400 mt-0.5 truncate">
                    {item.subtitle}
                  </p>
                </div>

                <div className="mt-1 pt-1.5 border-t border-gray-200/50 dark:border-slate-800/80 flex items-center justify-between text-[10px] font-bold">
                  <span>{isCompleted ? 'Cleared' : isCurrent ? 'Active Now' : 'Pending'}</span>
                  {isCurrent && <span className="text-blue-600 dark:text-blue-400">View</span>}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* SECTION 3: STAGE 5 PLACED & ONBOARDING PHASE SIGN-OFF CHECKLIST */}
      {(submittal.currentStageIndex === 4 || submittal.status === 'Placed') && (
        <div className="bg-gradient-to-br from-emerald-500/5 via-teal-500/5 to-blue-500/5 border border-emerald-200 dark:border-emerald-900/50 rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col gap-4" id="placement-onboarding-signoff-panel">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-xl bg-emerald-500 text-white flex items-center justify-center font-bold">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-black text-gray-950 dark:text-white flex items-center gap-2">
                  <span>Job Onboarding Compliance Sign-Off Pipeline</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-bold">
                    Multi-Role Governance
                  </span>
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                  5 critical phases across Corporate Recruiter, Bench Sales, MSP Compliance, and Hiring Manager.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-right">
                <span className="text-xs font-black text-emerald-600 dark:text-emerald-400 font-mono">
                  {completedPhasesCount}/{totalPhasesCount} Phases Complete ({onboardingPct}%)
                </span>
                <div className="w-36 h-2 bg-gray-200 dark:bg-slate-800 rounded-full mt-1 overflow-hidden">
                  <div 
                    className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                    style={{ width: `${onboardingPct}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 5 Onboarding Phase Cards */}
          <div className="flex flex-col gap-3 mt-1">
            {(submittal.onboardingPhases || []).map((phase) => (
              <div 
                key={phase.id}
                onClick={() => handleTogglePhase(phase.id)}
                className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  phase.completed
                    ? 'bg-white/80 dark:bg-[#0E171B]/90 border-emerald-200 dark:border-emerald-800/60 shadow-2xs'
                    : 'bg-white/40 dark:bg-[#0E171B]/40 border-gray-200 dark:border-slate-800 hover:border-gray-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`mt-0.5 h-5 w-5 rounded-md flex items-center justify-center shrink-0 transition ${
                    phase.completed
                      ? 'bg-emerald-600 text-white'
                      : 'border-2 border-gray-300 dark:border-slate-700'
                  }`}>
                    {phase.completed && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                  </div>

                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className={`text-xs font-black ${
                        phase.completed ? 'text-gray-950 dark:text-white line-through opacity-80' : 'text-gray-900 dark:text-white'
                      }`}>
                        {phase.title}
                      </h4>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 border border-blue-200/50">
                        Assigned: {phase.responsibleRole}
                      </span>
                    </div>

                    <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-1 max-w-2xl">
                      {phase.description}
                    </p>

                    {phase.completed && phase.completedAt && (
                      <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold mt-1 flex items-center gap-1 font-mono">
                        <CheckCircle2 className="h-3 w-3" />
                        Signed off on {phase.completedAt} by {phase.completedBy || 'Authorized Actor'}
                      </p>
                    )}
                  </div>
                </div>

                <div className="shrink-0 self-end sm:self-center">
                  <span className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border transition ${
                    phase.completed
                      ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'
                      : 'bg-gray-100 dark:bg-slate-800 border-gray-200 dark:border-slate-700 text-gray-600 dark:text-gray-400'
                  }`}>
                    {phase.completed ? 'Phase Complete' : 'Mark Phase Complete'}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Placement Details Summary */}
          {submittal.placementDetails && (
            <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-1">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                  Official Placement Record
                </span>
                <p className="text-xs font-bold text-gray-900 dark:text-white mt-0.5">
                  Placed Date: {submittal.placementDetails.placedDate} • First Day: {submittal.placementDetails.startDate}
                </p>
                <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
                  Tenure: {submittal.placementDetails.tenure} • Client Manager: {submittal.placementDetails.clientManager}
                </p>
              </div>
              <div className="text-right">
                <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400">
                  {submittal.placementDetails.margin}
                </span>
              </div>
            </div>
          )}

        </div>
      )}

      {/* SECTION 4: INTERVIEWS LOG & SCHEDULED ROUNDS WITH VIDEO LINKS */}
      <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-blue-500" />
            <h3 className="text-xs font-black uppercase tracking-wider text-gray-900 dark:text-white">
              Scheduled Interview Rounds ({submittal.interviews.length})
            </h3>
          </div>
          <button
            onClick={() => setShowScheduleModal(true)}
            className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 cursor-pointer"
          >
            <PlusCircle className="h-3.5 w-3.5" />
            <span>Schedule New Round</span>
          </button>
        </div>

        {submittal.interviews.length === 0 ? (
          <div className="p-8 rounded-xl bg-gray-50 dark:bg-slate-900/40 text-center flex flex-col items-center justify-center gap-2 border border-gray-100 dark:border-slate-800">
            <Calendar className="h-8 w-8 text-gray-300 dark:text-slate-700" />
            <p className="text-xs font-bold text-gray-700 dark:text-gray-300">No Interview Rounds Scheduled Yet</p>
            <p className="text-[11px] text-gray-400 max-w-sm">
              Use "Schedule Interview & Invite" above to propose a date, generate a meeting link, and dispatch email calendar invites.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {submittal.interviews.map((item) => (
              <div 
                key={item.id}
                className="p-4 rounded-xl bg-gray-50/70 dark:bg-slate-900/40 border border-gray-100 dark:border-slate-800 flex flex-col gap-3 text-left"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-black text-gray-950 dark:text-white">
                        {item.stageName}
                      </span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        item.status === 'Completed'
                          ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border border-emerald-200'
                          : 'bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 border border-blue-200'
                      }`}>
                        {item.status}
                      </span>
                      <span className="text-xs font-mono font-bold text-gray-400">
                        {item.scheduledAt} ({item.durationMinutes} Mins)
                      </span>
                    </div>

                    <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-1 flex items-center gap-2 flex-wrap">
                      <span>Interviewer: <strong>{item.interviewerName}</strong> ({item.interviewerEmail})</span>
                      <span>•</span>
                      <span>Candidate: {submittal.candidateName}</span>
                    </p>
                  </div>

                  {/* Meeting Video Button & Calendar Invite Action Controls */}
                  <div className="flex items-center gap-2 self-start sm:self-center flex-wrap">
                    <a
                      href={item.meetingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-2xs cursor-pointer"
                    >
                      <Video className="h-3.5 w-3.5" />
                      <span>Join Call</span>
                    </a>

                    <button
                      onClick={() => downloadIcsFile(item)}
                      title="Download .ics Calendar invitation"
                      className="px-2.5 py-1.5 bg-white dark:bg-[#070D10] hover:bg-gray-50 dark:hover:bg-slate-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-slate-700 rounded-xl text-xs font-bold transition flex items-center gap-1 shadow-2xs cursor-pointer"
                    >
                      <Calendar className="h-3.5 w-3.5 text-blue-500" />
                      <span>.ics</span>
                    </button>

                    <a
                      href={getGoogleCalendarUrl(item)}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Add directly to Google Calendar"
                      className="px-2.5 py-1.5 bg-white dark:bg-[#070D10] hover:bg-gray-50 dark:hover:bg-slate-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-slate-700 rounded-xl text-xs font-bold transition flex items-center gap-1 shadow-2xs cursor-pointer"
                    >
                      <ExternalLink className="h-3.5 w-3.5 text-gray-400" />
                      <span>GCal</span>
                    </a>

                    <button
                      onClick={() => setPreviewEmailItem(item)}
                      title="Inspect Dispatched Invitation Email"
                      className="px-2.5 py-1.5 bg-white dark:bg-[#070D10] hover:bg-gray-50 dark:hover:bg-slate-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-slate-700 rounded-xl text-xs font-bold transition flex items-center gap-1 shadow-2xs cursor-pointer"
                    >
                      <Mail className="h-3.5 w-3.5 text-purple-500" />
                      <span>View Email</span>
                    </button>
                  </div>
                </div>

                {/* Dispatch Confirmation Badges */}
                <div className="flex items-center gap-3 pt-2 border-t border-gray-200/50 dark:border-slate-800/60 text-[10.5px] text-gray-500 dark:text-gray-400 flex-wrap">
                  <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-bold">
                    <CheckCircle2 className="h-3 w-3" />
                    Calendar Invite (.ics) & Email Dispatched
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1 text-blue-600 dark:text-blue-400 font-bold">
                    <MessageSquare className="h-3 w-3" />
                    Live KyConnect Chat Notification Synced
                  </span>
                  {item.rating && (
                    <>
                      <span>•</span>
                      <span className="flex items-center gap-1 text-amber-500 font-bold">
                        <Star className="h-3 w-3 fill-amber-500" />
                        Rating: {item.rating}/5
                      </span>
                    </>
                  )}
                </div>

                {/* Feedback notes if available */}
                {item.feedbackNotes && (
                  <div className="bg-white dark:bg-[#0E171B] p-2.5 rounded-lg border border-gray-100 dark:border-slate-800 text-[11px] text-gray-600 dark:text-gray-300">
                    <strong className="text-gray-900 dark:text-white">Panel Notes: </strong>
                    {item.feedbackNotes}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* MODAL 1: SCHEDULE INTERVIEW & EMAIL / CHAT DISPATCH DRAWER */}
      {showScheduleModal && (
        <div className="fixed inset-0 z-[99999] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl flex flex-col gap-5 text-left animate-slide-in">
            
            <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-blue-500" />
                <h3 className="text-sm font-black text-gray-950 dark:text-white">
                  Schedule Interview & Dispatch Notifications
                </h3>
              </div>
              <button 
                onClick={() => setShowScheduleModal(false)}
                className="p-1.5 rounded-xl text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleConfirmSchedule} className="flex flex-col gap-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="text-[11px] font-bold text-gray-500 dark:text-gray-400 block mb-1">
                    Interview Stage
                  </label>
                  <select
                    value={scheduleStage}
                    onChange={(e) => setScheduleStage(e.target.value)}
                    className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-gray-900 dark:text-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="Technical Evaluation / Round 1">Technical Evaluation / Round 1</option>
                    <option value="Client Manager / Round 2">Client Manager / Round 2</option>
                    <option value="Executive / Final Alignment">Executive / Final Alignment</option>
                    <option value="Onboarding & Work Order Prep">Onboarding & Work Order Prep</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-gray-500 dark:text-gray-400 block mb-1">
                    Date & Time
                  </label>
                  <input 
                    type="text"
                    value={scheduleDate}
                    onChange={(e) => setScheduleDate(e.target.value)}
                    placeholder="e.g. Sep 22 at 2:00 PM EST"
                    required
                    className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="text-[11px] font-bold text-gray-500 dark:text-gray-400 block mb-1">
                    Interviewer Name & Email
                  </label>
                  <div className="flex gap-2">
                    <input 
                      type="text"
                      value={interviewerName}
                      onChange={(e) => setInterviewerName(e.target.value)}
                      placeholder="Name"
                      required
                      className="w-1/2 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-gray-900 dark:text-white focus:outline-none focus:border-blue-500"
                    />
                    <input 
                      type="email"
                      value={interviewerEmail}
                      onChange={(e) => setInterviewerEmail(e.target.value)}
                      placeholder="Email"
                      required
                      className="w-1/2 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-gray-500 dark:text-gray-400 block mb-1">
                    Candidate Email
                  </label>
                  <input 
                    type="email"
                    value={candidateEmailInput}
                    onChange={(e) => setCandidateEmailInput(e.target.value)}
                    required
                    className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 font-mono"
                  />
                </div>
              </div>

              {/* Meeting Link with Google Meet generator */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-[11px] font-bold text-gray-500 dark:text-gray-400">
                    Meeting Video Link (Google Meet / Teams / Zoom)
                  </label>
                  <button
                    type="button"
                    onClick={handleGenerateMeet}
                    className="text-[10.5px] font-bold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer flex items-center gap-1"
                  >
                    <Sparkles className="h-3 w-3" />
                    <span>Auto-Generate Google Meet URL</span>
                  </button>
                </div>
                <div className="flex gap-2">
                  <input 
                    type="url"
                    value={meetingUrlInput}
                    onChange={(e) => setMeetingUrlInput(e.target.value)}
                    required
                    className="flex-1 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 font-mono"
                  />
                </div>
              </div>

              {/* Agenda notes */}
              <div>
                <label className="text-[11px] font-bold text-gray-500 dark:text-gray-400 block mb-1">
                  Focus Agenda & Preparation Instructions
                </label>
                <textarea
                  value={scheduleAgenda}
                  onChange={(e) => setScheduleAgenda(e.target.value)}
                  rows={2}
                  className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl p-3 text-xs text-gray-900 dark:text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              {/* Dispatch Channel Checkboxes */}
              <div className="bg-gray-50 dark:bg-slate-900/60 p-3.5 rounded-2xl border border-gray-100 dark:border-slate-800 flex flex-col gap-2">
                <span className="text-[10.5px] font-bold uppercase tracking-wider text-gray-400">
                  Notification & Calendar Dispatch Options
                </span>
                
                <label className="flex items-center gap-2 text-xs font-bold text-gray-800 dark:text-gray-200 cursor-pointer">
                  <input 
                    type="checkbox"
                    checked={sendEmailInvite}
                    onChange={(e) => setSendEmailInvite(e.target.checked)}
                    className="rounded text-blue-600 focus:ring-blue-500"
                  />
                  <span>Send Calendar Invite & Email (.ics attached) to Candidate & Manager</span>
                </label>

                <label className="flex items-center gap-2 text-xs font-bold text-gray-800 dark:text-gray-200 cursor-pointer">
                  <input 
                    type="checkbox"
                    checked={postToChat}
                    onChange={(e) => setPostToChat(e.target.checked)}
                    className="rounded text-blue-600 focus:ring-blue-500"
                  />
                  <span>Post real-time interactive confirmation card to KyConnect Chat Thread</span>
                </label>
              </div>

              {/* Email Client Live Preview Box */}
              <div className="bg-blue-50/40 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/40 rounded-2xl p-4 flex flex-col gap-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10.5px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-300 flex items-center gap-1.5">
                    <Mail className="h-3.5 w-3.5" />
                    Formal Calendar Invitation Email Preview
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="text-[10.5px] font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    {copiedEmail ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                    <span>{copiedEmail ? 'Copied!' : 'Copy Email Text'}</span>
                  </button>
                </div>

                <div className="bg-white dark:bg-[#070D10] border border-blue-200/60 dark:border-blue-900/60 rounded-xl p-3 text-[11px] font-mono text-gray-700 dark:text-gray-300 leading-relaxed overflow-x-auto">
                  <p className="font-bold text-gray-900 dark:text-white">Subject: {emailSubjectText}</p>
                  <p className="text-gray-400 mt-0.5">To: {candidateEmailInput}, {interviewerEmail}</p>
                  <div className="mt-2 pt-2 border-t border-gray-100 dark:border-slate-800 whitespace-pre-line">
                    {emailBodyText}
                  </div>
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowScheduleModal(false)}
                  className="px-4 py-2 bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 text-xs font-bold rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition shadow-xs cursor-pointer flex items-center gap-1.5"
                  id="confirm-dispatch-interview-btn"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Confirm & Dispatch Invitation</span>
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: RATES & MARGIN LOCK */}
      {showRateLockModal && (
        <div className="fixed inset-0 z-[99999] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl flex flex-col gap-4 text-left animate-slide-in">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-emerald-500" />
                <h3 className="text-sm font-black text-gray-950 dark:text-white">
                  Lock Rates & Compensation Margin
                </h3>
              </div>
              <button 
                onClick={() => setShowRateLockModal(false)}
                className="p-1.5 rounded-xl text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveRateLock} className="flex flex-col gap-4">
              <div>
                <label className="text-[11px] font-bold text-gray-500 dark:text-gray-400 block mb-1">
                  Client Bill Rate (e.g. $95/hr)
                </label>
                <input 
                  type="text"
                  value={tempBillRate}
                  onChange={(e) => setTempBillRate(e.target.value)}
                  required
                  className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 font-mono font-bold"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-gray-500 dark:text-gray-400 block mb-1">
                  Candidate Pay Rate (e.g. $75/hr)
                </label>
                <input 
                  type="text"
                  value={tempPayRate}
                  onChange={(e) => setTempPayRate(e.target.value)}
                  required
                  className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 font-mono font-bold"
                />
              </div>

              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-xl text-xs text-emerald-800 dark:text-emerald-300">
                <span className="font-bold">Calculated Net Margin: </span>
                <span className="font-mono font-black">
                  ${Math.max(0, parseInt(tempBillRate.replace(/[^0-9]/g, '') || '0', 10) - parseInt(tempPayRate.replace(/[^0-9]/g, '') || '0', 10))}/hr
                </span>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowRateLockModal(false)}
                  className="px-4 py-2 bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 text-xs font-bold rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition shadow-xs cursor-pointer"
                >
                  Save & Lock Rates
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 3: FEEDBACK & RATING */}
      {showFeedbackModal && (
        <div className="fixed inset-0 z-[99999] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl flex flex-col gap-4 text-left animate-slide-in">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-purple-500" />
                <h3 className="text-sm font-black text-gray-950 dark:text-white">
                  Log Interview Score & Panel Notes
                </h3>
              </div>
              <button 
                onClick={() => setShowFeedbackModal(false)}
                className="p-1.5 rounded-xl text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSaveFeedback} className="flex flex-col gap-4">
              <div>
                <label className="text-[11px] font-bold text-gray-500 dark:text-gray-400 block mb-1">
                  Overall Rating (1 to 5 Stars)
                </label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setFeedbackRating(star)}
                      className="p-1.5 cursor-pointer"
                    >
                      <Star className={`h-6 w-6 ${star <= feedbackRating ? 'text-amber-500 fill-amber-500' : 'text-gray-300 dark:text-slate-700'}`} />
                    </button>
                  ))}
                  <span className="text-xs font-bold font-mono ml-2 text-amber-500">{feedbackRating} / 5 Stars</span>
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold text-gray-500 dark:text-gray-400 block mb-1">
                  Recommendation
                </label>
                <div className="flex gap-2">
                  {(['Advance', 'Hold', 'Reject'] as const).map(rec => (
                    <button
                      key={rec}
                      type="button"
                      onClick={() => setFeedbackRecommendation(rec)}
                      className={`flex-1 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                        feedbackRecommendation === rec
                          ? 'bg-blue-600 text-white border-blue-600'
                          : 'bg-gray-50 dark:bg-slate-900 border-gray-200 dark:border-slate-700 text-gray-600 dark:text-gray-400'
                      }`}
                    >
                      {rec}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold text-gray-500 dark:text-gray-400 block mb-1">
                  Panel Evaluation Notes
                </label>
                <textarea
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                  placeholder="Summarize candidate technical proficiency, domain alignment, and communication..."
                  rows={3}
                  required
                  className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl p-3 text-xs text-gray-900 dark:text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowFeedbackModal(false)}
                  className="px-4 py-2 bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 text-xs font-bold rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold rounded-xl transition shadow-xs cursor-pointer"
                >
                  Save Feedback
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 4: DISPATCHED EMAIL NOTICE & .ICS VIEWER */}
      {previewEmailItem && (
        <div className="fixed inset-0 z-[99999] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl flex flex-col gap-4 text-left animate-slide-in">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-xl bg-purple-50 dark:bg-purple-950 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-gray-950 dark:text-white">
                    Formal Invitation Email & .ics Notice
                  </h3>
                  <p className="text-[11px] text-gray-400">
                    Dispatched to Candidate & Interview Panel
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setPreviewEmailItem(null)}
                className="p-1.5 rounded-xl text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="bg-gray-50 dark:bg-slate-900/60 border border-gray-100 dark:border-slate-800 rounded-2xl p-4 flex flex-col gap-2 font-mono text-[11px]">
              <div className="flex items-center justify-between pb-2 border-b border-gray-200/60 dark:border-slate-800">
                <span className="text-gray-400 font-sans font-bold">To:</span>
                <span className="text-gray-800 dark:text-gray-200 font-bold">
                  {previewEmailItem.candidateEmail || submittal.candidateEmail}, {previewEmailItem.interviewerEmail || submittal.hiringManagerEmail}
                </span>
              </div>
              <div className="flex items-center justify-between pb-2 border-b border-gray-200/60 dark:border-slate-800">
                <span className="text-gray-400 font-sans font-bold">Subject:</span>
                <span className="text-blue-600 dark:text-blue-400 font-bold">
                  Invitation: {submittal.jobTitle} - {previewEmailItem.stageName} with {submittal.candidateName}
                </span>
              </div>
              <div className="flex items-center justify-between pb-2 border-b border-gray-200/60 dark:border-slate-800">
                <span className="text-gray-400 font-sans font-bold">Calendar File:</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Attached (invite.ics • Standard iCalendar 2.0)
                </span>
              </div>

              <div className="mt-2 text-gray-700 dark:text-gray-300 font-sans text-xs leading-relaxed whitespace-pre-line bg-white dark:bg-[#070D10] p-4 rounded-xl border border-gray-200/60 dark:border-slate-800">
                {`Dear ${submittal.candidateName} and ${previewEmailItem.interviewerName},

Your interview for "${submittal.jobTitle}" at ${submittal.clientCompany} has been scheduled.

--------------------------------------------------
DETAILS & CALENDAR INVITE:
• Stage: ${previewEmailItem.stageName}
• Scheduled Time: ${previewEmailItem.scheduledAt} (${previewEmailItem.durationMinutes} mins)
• Video Conference: ${previewEmailItem.meetingUrl}
• Interviewer: ${previewEmailItem.interviewerName} (${previewEmailItem.interviewerEmail})
• Candidate: ${submittal.candidateName} (${submittal.candidateRole})
• Agenda: ${previewEmailItem.agenda || 'Technical, domain architecture, and problem-solving evaluation.'}
--------------------------------------------------

A calendar (.ics) invitation has been attached. Please join 5 minutes early to test audio/video.

Warm regards,
KyConnect Automated Scheduling Desk
enterprise@kyconnect.io`}
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              <button
                onClick={() => downloadIcsFile(previewEmailItem)}
                className="px-3 py-2 bg-blue-50 dark:bg-blue-950/50 hover:bg-blue-100 text-blue-700 dark:text-blue-300 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer border border-blue-200 dark:border-blue-900"
              >
                <Calendar className="h-3.5 w-3.5" />
                <span>Download .ics File</span>
              </button>

              <div className="flex items-center gap-2">
                <a
                  href={getGoogleCalendarUrl(previewEmailItem)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 text-gray-800 dark:text-gray-200 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
                >
                  <ExternalLink className="h-3.5 w-3.5 text-gray-400" />
                  <span>Google Calendar</span>
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewEmailItem(null)}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

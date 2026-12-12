import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { 
  CheckCircle2, XCircle, Clock, ShieldCheck, Play, ArrowRight, 
  RotateCcw, Sparkles, Check, Info, Award, AlertCircle,
  Camera, Headphones, RefreshCw, ExternalLink, ShieldAlert, X
} from 'lucide-react';
import { AssessmentTest, AssessmentStatus } from '../types';

interface SeekerAssessmentPageProps {
  seekerName?: string;
  targetRole?: string;
  tests: AssessmentTest[];
  onUpdateTests: (tests: AssessmentTest[]) => void;
  onAllCompleted: () => void;
  isUnlocked: boolean;
  onNavigateToDashboard?: () => void;
  theme?: 'light' | 'dark';
}

export default function SeekerAssessmentPage({
  seekerName = 'Surendra Kumar',
  targetRole = 'Instructional Designer',
  tests,
  onUpdateTests,
  onAllCompleted,
  isUnlocked,
  onNavigateToDashboard,
  theme = 'light'
}: SeekerAssessmentPageProps) {
  // Modal states
  const [selectedTestToLaunch, setSelectedTestToLaunch] = useState<AssessmentTest | null>(null);
  const [isTestInProgress, setIsTestInProgress] = useState<boolean>(false);
  const [activeExternalTest, setActiveExternalTest] = useState<AssessmentTest | null>(null);
  const [selectedReportTest, setSelectedReportTest] = useState<AssessmentTest | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  // Open instructions modal
  const handleOpenLaunchModal = (test: AssessmentTest) => {
    setSelectedTestToLaunch(test);
  };

  // Launch test into external proctor
  const handleLaunchExternalProctor = () => {
    if (!selectedTestToLaunch) return;
    const test = selectedTestToLaunch;
    setSelectedTestToLaunch(null);
    setActiveExternalTest(test);
    setIsTestInProgress(true);

    // Try to open a mockup external proctor window or fallback gracefully
    try {
      window.open('about:blank', '_blank');
    } catch {
      // safe fallback if popup blocked
    }
  };

  // Handle callback response from external proctor
  const handleExternalResponse = (status: 'passed' | 'failed', score: number) => {
    if (!activeExternalTest) return;

    const updated = tests.map((t) => {
      if (t.id === activeExternalTest.id) {
        return {
          ...t,
          status,
          score,
          completedAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
          attempts: t.attempts + 1
        };
      }
      return t;
    });

    onUpdateTests(updated);
    setIsTestInProgress(false);
    setActiveExternalTest(null);

    if (status === 'passed') {
      showToast(`✓ Proctor Verified: You passed ${activeExternalTest.title} with ${score}%.`);
    } else {
      showToast(`Score was ${score}%. Passing score is ${activeExternalTest.passingScore}%. You can retake this anytime.`);
    }
  };

  // Cancel / Exit active external session
  const handleCancelSession = () => {
    setIsTestInProgress(false);
    setActiveExternalTest(null);
    showToast('Proctor session cancelled. No score was recorded.');
  };

  // Computed test statuses
  const passedCount = tests.filter((t) => t.status === 'passed').length;
  const failedCount = tests.filter((t) => t.status === 'failed').length;
  const pendingCount = tests.filter((t) => t.status === 'pending').length;
  const allPassed = passedCount === tests.length && tests.length > 0;
  const progressPercent = Math.round((passedCount / tests.length) * 100);

  // Quick Demo review controls
  const handleQuickPassAll = () => {
    const updated = tests.map((t, idx) => ({
      ...t,
      status: 'passed' as AssessmentStatus,
      score: idx === 0 ? 92 : idx === 1 ? 88 : 95,
      completedAt: 'Today',
      attempts: t.attempts > 0 ? t.attempts : 1
    }));
    onUpdateTests(updated);
    // Unlock parent gate immediately — toast alone left the sidebar locked
    onAllCompleted();
    showToast('✓ All 3 assessments marked as passed! Dashboard is unlocked.');
  };

  const handleSimulateFail = () => {
    const updated = tests.map((t, idx) => {
      if (idx === 0) {
        return {
          ...t,
          status: 'passed' as AssessmentStatus,
          score: 88,
          completedAt: 'Today',
          attempts: 1
        };
      }
      if (idx === 1) {
        return {
          ...t,
          status: 'failed' as AssessmentStatus,
          score: 54,
          completedAt: 'Today',
          attempts: 1
        };
      }
      return {
        ...t,
        status: 'pending' as AssessmentStatus,
        score: undefined,
        attempts: 0
      };
    });
    onUpdateTests(updated);
    showToast('Simulated 1 failed test. Retake required.');
  };

  const handleResetTests = () => {
    const updated = tests.map((t) => ({
      ...t,
      status: 'pending' as AssessmentStatus,
      score: undefined,
      completedAt: undefined,
      attempts: 0
    }));
    onUpdateTests(updated);
    showToast('All assessments reset to Not Started.');
  };

  return (
    <div className="w-full flex flex-col gap-6 text-left select-none animate-fade-in" id="seeker-assessment-page">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-6 right-6 z-70 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-xs font-bold px-4 py-3 rounded-2xl shadow-xl border border-gray-700 dark:border-gray-200 animate-slide-in flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-amber-400 fill-amber-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Header / Welcome Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 border-b border-gray-200/80 dark:border-slate-800 pb-5">
        <div className="space-y-1.5 max-w-2xl">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border border-blue-200/60 dark:border-blue-900/40">
              <ShieldCheck className="h-3.5 w-3.5" />
              Proctored Skills Verification
            </span>
            <span className="text-[11.5px] font-medium text-gray-500 dark:text-gray-400">
              Target Role: <strong className="text-gray-850 dark:text-gray-200">{targetRole}</strong>
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-gray-950 dark:text-white tracking-tight">
            Skill Assessments
          </h2>

          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
            Complete these 3 short assessments on our verified proctor partner portal. When you finish, your verified scores will sync back here and unlock your candidate profile.
          </p>
        </div>

        {/* Clean Progress Summary */}
        <div className="bg-gray-50 dark:bg-slate-900/60 border border-gray-200 dark:border-slate-800 p-4 rounded-2xl shrink-0 min-w-[220px]">
          <div className="flex items-center justify-between text-xs font-semibold mb-2">
            <span className="text-gray-600 dark:text-gray-400">Overall Progress</span>
            <span className={`font-mono font-bold ${allPassed ? 'text-emerald-600 dark:text-emerald-400' : 'text-blue-600 dark:text-blue-400'}`}>
              {passedCount} of {tests.length} Passed ({progressPercent}%)
            </span>
          </div>

          <div className="w-full h-2 bg-gray-200 dark:bg-slate-800 rounded-full overflow-hidden mb-2.5">
            <div 
              className={`h-full transition-all duration-500 rounded-full ${
                allPassed ? 'bg-emerald-500' : 'bg-blue-600'
              }`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="flex items-center justify-between text-[11px] text-gray-500 dark:text-gray-400 font-medium">
            <span className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> {passedCount} Completed
            </span>
            {failedCount > 0 && (
              <span className="flex items-center gap-1 text-rose-500">
                <span className="h-1.5 w-1.5 rounded-full bg-rose-500" /> {failedCount} To Retake
              </span>
            )}
            <span className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" /> {pendingCount} Left
            </span>
          </div>
        </div>
      </div>

      {/* Discreet Reviewer Testing Shortcuts */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 text-xs text-gray-500 dark:text-gray-400">
        <div className="flex items-center gap-1.5 text-[11px]">
          <Info className="h-3.5 w-3.5 text-blue-500 shrink-0" />
          <span>Quick testing shortcuts:</span>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            onClick={handleQuickPassAll}
            className="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:hover:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-900/40 text-[11px] font-semibold transition cursor-pointer flex items-center gap-1"
          >
            <Sparkles className="h-3 w-3" />
            <span>Pass All Tests</span>
          </button>
          <button
            onClick={handleSimulateFail}
            className="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/40 dark:hover:bg-rose-900/50 text-rose-700 dark:text-rose-300 border border-rose-200/80 dark:border-rose-900/40 text-[11px] font-semibold transition cursor-pointer flex items-center gap-1"
          >
            <AlertCircle className="h-3 w-3" />
            <span>Simulate 1 Fail</span>
          </button>
          <button
            onClick={handleResetTests}
            className="px-2.5 py-1 rounded-lg bg-gray-100 hover:bg-gray-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-gray-600 dark:text-gray-300 text-[11px] font-semibold transition cursor-pointer flex items-center gap-1"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* ALL PASSED CELEBRATION BANNER */}
      {allPassed && (
        <div className="bg-emerald-600 text-white rounded-2xl p-5 sm:p-6 shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-4 animate-scale-up">
          <div className="space-y-1 max-w-xl">
            <div className="inline-flex items-center gap-1.5 bg-white/20 text-white px-2.5 py-0.5 rounded-full text-[11px] font-bold">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-200" />
              All 3 Tests Completed
            </div>
            <h3 className="text-lg sm:text-xl font-bold leading-tight">
              Congratulations! Your Profile is Unlocked
            </h3>
            <p className="text-xs sm:text-sm text-emerald-50/90 leading-relaxed">
              Your skills are verified by our proctor partner. You can now access your full candidate dashboard, explore jobs, and connect directly with hiring managers.
            </p>
          </div>

          <button
            onClick={() => {
              onAllCompleted();
              if (onNavigateToDashboard) onNavigateToDashboard();
            }}
            className="px-5 py-2.5 rounded-xl bg-white text-emerald-900 hover:bg-emerald-50 text-xs sm:text-sm font-bold transition shadow-sm flex items-center gap-2 cursor-pointer shrink-0"
          >
            <span>Go to My Dashboard</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Helpful Tip Banner */}
      <div className="bg-blue-50/70 dark:bg-blue-950/20 border border-blue-200/70 dark:border-blue-900/40 rounded-xl p-3.5 flex items-center gap-3">
        <Clock className="h-4 w-4 text-blue-600 dark:text-blue-400 shrink-0" />
        <p className="text-xs text-blue-950 dark:text-blue-200 leading-relaxed">
          <strong className="font-semibold">How it works:</strong> Clicking Start opens the test in our secure external proctor portal. Please keep this KyConnect tab open so your results can sync automatically when you finish.
        </p>
      </div>

      {/* ========================================================================= */}
      {/* SECTION 1: TIER 1 ONBOARDING ELIGIBILITY ASSESSMENT                       */}
      {/* ========================================================================= */}
      <div className="flex flex-col gap-3.5" id="tier-1-onboarding-section">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-gray-200 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="h-7 w-7 rounded-lg bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-cyan-300 flex items-center justify-center font-bold text-xs shadow-2xs">
              1
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-gray-900 dark:text-white flex items-center gap-2 flex-wrap">
                <span>Tier 1: Portal Onboarding Eligibility Assessment</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-900 font-bold">
                  Resume & Profile Based
                </span>
              </h3>
              <p className="text-[11px] text-gray-500 dark:text-gray-400">
                Initiated by the <strong>Employer Admin</strong> to verify your resume, experience gaps, and communication depth before onboarding into the portal directory.
              </p>
            </div>
          </div>
          <span className="text-[10.5px] font-bold text-blue-600 dark:text-cyan-400 bg-blue-50 dark:bg-blue-950/30 px-3 py-1 rounded-xl border border-blue-200 dark:border-blue-900/50 self-start sm:self-center">
            Initiated by: {tests[0]?.initiatedBy?.name || 'Surendra K (Employer Admin)'}
          </span>
        </div>

        {/* Tier 1 Card */}
        {tests.slice(0, 1).map((test) => {
          const isPassed = test.status === 'passed';
          const isFailed = test.status === 'failed';
          const isPending = test.status === 'pending';

          return (
            <div
              key={test.id}
              className={`rounded-2xl p-5 border transition-all duration-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 ${
                isPassed
                  ? 'bg-emerald-50/20 dark:bg-emerald-950/10 border-emerald-200 dark:border-emerald-800/80 shadow-2xs'
                  : isFailed
                  ? 'bg-rose-50/20 dark:bg-rose-950/10 border-rose-200 dark:border-rose-900/60 shadow-2xs'
                  : 'bg-white dark:bg-[#0E171B] border-blue-200 dark:border-blue-900/50 shadow-2xs'
              }`}
            >
              <div className="flex-1 space-y-2 text-left">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400 bg-blue-50 dark:bg-blue-950/40 px-2 py-0.5 rounded">
                    Eligibility Gateway • {test.category}
                  </span>
                  {isPassed && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Eligible / Onboarded ({test.score}%)
                    </span>
                  )}
                  {isFailed && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-900">
                      <XCircle className="h-3.5 w-3.5" />
                      Retake Required ({test.score}%)
                    </span>
                  )}
                  {isPending && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300">
                      <Clock className="h-3.5 w-3.5 text-gray-400" />
                      Ready to Start
                    </span>
                  )}
                </div>

                <h4 className="text-base font-bold text-gray-950 dark:text-white">
                  {test.title}
                </h4>

                <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl">
                  {test.description}
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px]">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 font-medium">
                    <Clock className="h-3 w-3 text-gray-500" />
                    {test.durationMinutes} mins
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 font-medium">
                    🎯 {test.passingScore}% to pass
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 font-medium">
                    🏢 Proctor: {test.portalName}
                  </span>
                  {test.skillsCovered && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      Skills: {test.skillsCovered.join(', ')}
                    </span>
                  )}
                </div>
              </div>

              {/* Action Button */}
              <div className="shrink-0 w-full md:w-auto">
                {isPassed && (
                  <button
                    type="button"
                    onClick={() => setSelectedReportTest(test)}
                    className="w-full md:w-auto py-2.5 px-4 rounded-xl bg-emerald-100/80 hover:bg-emerald-200 dark:bg-emerald-950/60 dark:hover:bg-emerald-900/60 text-emerald-800 dark:text-emerald-200 text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Check className="h-4 w-4" />
                    <span>View Onboarding Scorecard ({test.score}%)</span>
                  </button>
                )}
                {isFailed && (
                  <button
                    type="button"
                    onClick={() => handleOpenLaunchModal(test)}
                    className="w-full md:w-auto py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>Retake Onboarding Test →</span>
                  </button>
                )}
                {isPending && (
                  <button
                    type="button"
                    onClick={() => handleOpenLaunchModal(test)}
                    className="w-full md:w-auto py-2.5 px-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                  >
                    <Play className="h-4 w-4 fill-current" />
                    <span>Start Onboarding Test →</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* ========================================================================= */}
      {/* SECTION 2: TIER 2 JOB-SPECIFIC REQUISITION ASSESSMENTS                    */}
      {/* ========================================================================= */}
      <div className="flex flex-col gap-3.5 mt-3" id="tier-2-requisition-section">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-gray-200 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="h-7 w-7 rounded-lg bg-purple-100 dark:bg-purple-900/60 text-purple-700 dark:text-purple-300 flex items-center justify-center font-bold text-xs shadow-2xs">
              2
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-gray-900 dark:text-white flex items-center gap-2 flex-wrap">
                <span>Tier 2: Job-Specific Qualification Assessments</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-900 font-bold">
                  Job Description & Requirement Based
                </span>
              </h3>
              <p className="text-[11px] text-gray-500 dark:text-gray-400">
                Assigned when you qualify for an active position. Selected by the <strong>Staffing Recruiter</strong> in collaboration with the <strong>Client / Agency HR Manager</strong>.
              </p>
            </div>
          </div>
          <span className="text-[10.5px] font-bold text-purple-600 dark:text-purple-300 bg-purple-50 dark:bg-purple-950/30 px-3 py-1 rounded-xl border border-purple-200 dark:border-purple-900/50 self-start sm:self-center">
            Co-Signed: Recruiter + HR Manager
          </span>
        </div>

        {/* Tier 2 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tests.slice(1).map((test, idx) => {
            const isPassed = test.status === 'passed';
            const isFailed = test.status === 'failed';
            const isPending = test.status === 'pending';

            return (
              <div
                key={test.id}
                className={`rounded-2xl p-5 border transition-all duration-200 flex flex-col justify-between gap-4 text-left ${
                  isPassed
                    ? 'bg-emerald-50/20 dark:bg-emerald-950/10 border-emerald-200 dark:border-emerald-800/80 shadow-2xs'
                    : isFailed
                    ? 'bg-rose-50/20 dark:bg-rose-950/10 border-rose-200 dark:border-rose-900/60 shadow-2xs'
                    : 'bg-white dark:bg-[#0E171B] border-purple-200 dark:border-purple-900/40 shadow-2xs hover:border-purple-400'
                }`}
              >
                <div className="space-y-2.5">
                  {/* Job Requisition Banner */}
                  <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-gray-150 dark:border-slate-800">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700 dark:text-purple-300 bg-purple-50 dark:bg-purple-950/40 px-2 py-0.5 rounded">
                      Requisition 0{idx + 1} • {test.jobContext?.company || 'Client Requisition'}
                    </span>

                    {isPassed && (
                      <span className="inline-flex items-center gap-1 text-[10.5px] font-bold px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                        <CheckCircle2 className="h-3 w-3" />
                        Qualified ({test.score}%)
                      </span>
                    )}
                    {isFailed && (
                      <span className="inline-flex items-center gap-1 text-[10.5px] font-bold px-2 py-0.5 rounded-md bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-900">
                        <XCircle className="h-3 w-3" />
                        Needs Retake ({test.score}%)
                      </span>
                    )}
                    {isPending && (
                      <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold px-2 py-0.5 rounded-md bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300">
                        <Clock className="h-3 w-3" />
                        Screening Pending
                      </span>
                    )}
                  </div>

                  {/* Co-signed by Recruiter + HR Manager */}
                  <div className="p-2.5 bg-purple-50/50 dark:bg-purple-950/20 border border-purple-100 dark:border-purple-900/30 rounded-xl text-[11px] flex flex-col gap-1">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-500 dark:text-gray-400">Recruiter (Agency):</span>
                      <strong className="text-purple-900 dark:text-purple-200">
                        {test.initiatedBy?.name || 'Michael Chen (Staffing Recruiter)'}
                      </strong>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-500 dark:text-gray-400">HR Manager (Client/Agency):</span>
                      <strong className="text-purple-900 dark:text-purple-200">
                        {test.initiatedBy?.coSignHRManager || 'Jessica Davis (HR Manager @ Client)'}
                      </strong>
                    </div>
                  </div>

                  <h4 className="text-sm font-bold text-gray-950 dark:text-white leading-snug">
                    {test.title}
                  </h4>

                  <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed line-clamp-2">
                    {test.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-1.5 text-[10.5px]">
                    <span className="px-2 py-0.5 rounded bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 font-medium">
                      ⏱ {test.durationMinutes} mins
                    </span>
                    <span className="px-2 py-0.5 rounded bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 font-medium">
                      🎯 {test.passingScore}% Benchmark
                    </span>
                    {test.skillsCovered && (
                      <span className="px-2 py-0.5 rounded bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 font-medium">
                        JD Skills: {test.skillsCovered.slice(0, 3).join(', ')}
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Bottom: Action Button */}
                <div className="pt-3 border-t border-gray-150 dark:border-slate-800">
                  {isPassed && (
                    <button
                      type="button"
                      onClick={() => setSelectedReportTest(test)}
                      className="w-full py-2 px-3 rounded-xl bg-emerald-100/80 hover:bg-emerald-200 dark:bg-emerald-950/60 dark:hover:bg-emerald-900/60 text-emerald-800 dark:text-emerald-200 text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Check className="h-3.5 w-3.5" />
                      <span>View Requisition Scorecard ({test.score}%)</span>
                    </button>
                  )}

                  {isFailed && (
                    <button
                      type="button"
                      onClick={() => handleOpenLaunchModal(test)}
                      className="w-full py-2 px-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Retake Requisition Test →</span>
                    </button>
                  )}

                  {isPending && (
                    <button
                      type="button"
                      onClick={() => handleOpenLaunchModal(test)}
                      className="w-full py-2 px-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                      <span>Start JD Qualification Test →</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 1. PRE-LAUNCH INSTRUCTIONS & SIMPLE HOW-TOS MODAL (React Portal z-[99999]) */}
      {/* ========================================================================= */}
      {selectedTestToLaunch && typeof document !== 'undefined' && createPortal(
        <div className="fixed inset-0 z-[99999] flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-xs select-none animate-fade-in">
          <div className="relative w-full max-w-lg bg-white dark:bg-[#0E171B] border border-gray-200 dark:border-slate-800 rounded-3xl p-5 sm:p-6 shadow-2xl flex flex-col gap-4 text-left">
            
            {/* Modal Header */}
            <div className="flex items-start justify-between pb-3 border-b border-gray-150 dark:border-slate-800">
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-bold text-blue-600 dark:text-blue-400 tracking-wider">
                  External Proctored Test
                </span>
                <h3 className="text-lg font-bold text-gray-950 dark:text-white leading-tight">
                  {selectedTestToLaunch.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedTestToLaunch(null)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 p-1 rounded-lg cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Quick Test Specs */}
            <div className="grid grid-cols-3 gap-2 p-3 bg-gray-50 dark:bg-slate-900/60 rounded-2xl border border-gray-200/80 dark:border-slate-800 text-center">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold block">Duration</span>
                <span className="text-sm font-bold text-gray-900 dark:text-white">{selectedTestToLaunch.durationMinutes} mins</span>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold block">Passing Score</span>
                <span className="text-sm font-bold text-emerald-600">{selectedTestToLaunch.passingScore}%</span>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold block">Test Portal</span>
                <span className="text-sm font-bold text-blue-600 truncate block">External Hub</span>
              </div>
            </div>

            {/* Important Notes & How-Tos Checklist */}
            <div className="space-y-2.5">
              <h4 className="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-wider">
                Important Checklist Before Starting
              </h4>

              <div className="space-y-2 text-xs">
                <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-150 dark:border-blue-900/40 text-blue-950 dark:text-blue-150">
                  <Camera className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-semibold block">Make sure your camera is ON</strong>
                    <span className="text-[11.5px] text-blue-800/80 dark:text-blue-200/80">Your face must remain clearly visible throughout the assessment.</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-150 dark:border-indigo-900/40 text-indigo-950 dark:text-indigo-150">
                  <Headphones className="h-4 w-4 text-indigo-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-semibold block">Headset is mandatory</strong>
                    <span className="text-[11.5px] text-indigo-800/80 dark:text-indigo-200/80">Connect your headset and verify microphone audio before launching.</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-900/40 text-amber-950 dark:text-amber-150">
                  <ShieldAlert className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-semibold block">Do NOT navigate away or open other apps</strong>
                    <span className="text-[11.5px] text-amber-800/90 dark:text-amber-200/80">Switching tabs or minimizing the test window will be flagged by the proctor.</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-rose-50/50 dark:bg-rose-950/20 border border-rose-200/70 dark:border-rose-900/40 text-rose-950 dark:text-rose-150">
                  <RefreshCw className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-semibold block">Do NOT close or reload this KyConnect page</strong>
                    <span className="text-[11.5px] text-rose-800/80 dark:text-rose-200/80">Keep this browser tab open. Your test score will sync back here automatically when completed.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-between gap-3 pt-3 border-t border-gray-150 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setSelectedTestToLaunch(null)}
                className="px-4 py-2 rounded-xl border border-gray-200 dark:border-slate-800 text-gray-700 dark:text-gray-300 text-xs font-semibold hover:bg-gray-100 dark:hover:bg-slate-800 transition cursor-pointer"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleLaunchExternalProctor}
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition flex items-center gap-2 cursor-pointer shadow-sm"
              >
                <span>Launch Test on External Site</span>
                <ExternalLink className="h-4 w-4" />
              </button>
            </div>

          </div>
        </div>,
        document.body
      )}

      {/* ========================================================================= */}
      {/* 2. ON TOP ACTIVE TEST OVERLAY: AWAITING PROCTOR COMPLETION (z-[99999]) */}
      {/* ========================================================================= */}
      {isTestInProgress && activeExternalTest && typeof document !== 'undefined' && createPortal(
        <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm select-none animate-fade-in">
          <div className="relative w-full max-w-lg bg-white dark:bg-[#0E171B] border-2 border-blue-500/80 rounded-3xl p-6 shadow-2xl text-left space-y-5">
            
            {/* Live Indicator */}
            <div className="flex items-center justify-between pb-3 border-b border-gray-150 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-600"></span>
                </span>
                <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wide">
                  Test In Progress on External Site
                </span>
              </div>
              <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300">
                Proctor Live
              </span>
            </div>

            {/* Test Title */}
            <div>
              <h3 className="text-lg font-bold text-gray-950 dark:text-white">
                {activeExternalTest.title}
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                The timer and questions are currently running on the external proctor platform.
              </p>
            </div>

            {/* Strict Persistence Warning Box */}
            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-900 dark:text-amber-200 text-xs space-y-2">
              <div className="flex items-center gap-2 font-bold text-amber-800 dark:text-amber-300">
                <AlertCircle className="h-4 w-4 text-amber-600 shrink-0" />
                <span>Do NOT close or reload this page</span>
              </div>
              <p className="text-[11.5px] leading-relaxed text-amber-800/90 dark:text-amber-300/90">
                Stay in this tab. As soon as you submit your answers on the external proctor site, your results will travel back here and automatically update your profile status.
              </p>
            </div>

            {/* Syncing Status Pulse */}
            <div className="flex items-center justify-center gap-2 py-2 text-xs text-gray-500 dark:text-gray-400 font-medium">
              <RefreshCw className="h-3.5 w-3.5 animate-spin text-blue-600" />
              <span>Awaiting completion response from partner portal...</span>
            </div>

            {/* External Response Simulation Controls (Quick Testing) */}
            <div className="p-3 bg-gray-50 dark:bg-slate-900/60 rounded-2xl border border-gray-200/80 dark:border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-[11px] text-gray-500 font-medium">
                <span>External Callback Simulator:</span>
                <span className="text-[10px] text-gray-400">(Triggers return payload)</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleExternalResponse('passed', 92)}
                  className="py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Receive Pass (92%)</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleExternalResponse('failed', 54)}
                  className="py-2 px-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
                >
                  <XCircle className="h-3.5 w-3.5" />
                  <span>Receive Fail (54%)</span>
                </button>
              </div>
            </div>

            {/* Exit/Cancel Option */}
            <div className="flex justify-center pt-1">
              <button
                type="button"
                onClick={handleCancelSession}
                className="text-xs text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 font-medium transition cursor-pointer"
              >
                Cancel session without submitting
              </button>
            </div>

          </div>
        </div>,
        document.body
      )}

      {/* ========================================================================= */}
      {/* 3. SCORECARD MODAL (React Portal z-[99999]) */}
      {/* ========================================================================= */}
      {selectedReportTest && typeof document !== 'undefined' && createPortal(
        <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs select-none animate-fade-in">
          <div className="relative w-full max-w-md bg-white dark:bg-[#0E171B] border border-gray-200 dark:border-slate-800 rounded-3xl p-5 sm:p-6 shadow-2xl text-left space-y-4">
            <div className="flex items-center justify-between pb-2.5 border-b border-gray-150 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4 text-emerald-600" />
                <h4 className="text-sm font-bold text-gray-950 dark:text-white">
                  Proctor Verified Results
                </h4>
              </div>
              <button
                onClick={() => setSelectedReportTest(null)}
                className="text-gray-400 hover:text-gray-600 text-xs font-semibold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="p-4 bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/40 rounded-2xl flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-gray-950 dark:text-white">{selectedReportTest.title}</p>
                <p className="text-[11px] text-gray-500">Verified by Partner Proctor</p>
              </div>
              <div className="text-right">
                <span className="text-xl font-bold text-emerald-600 font-mono">{selectedReportTest.score}%</span>
                <span className="block text-[9.5px] font-bold text-emerald-700 dark:text-emerald-300">Passed</span>
              </div>
            </div>

            <div className="space-y-2 text-xs text-gray-600 dark:text-gray-300">
              <div className="flex justify-between py-1 border-b border-gray-100 dark:border-slate-800">
                <span className="text-gray-400">Candidate:</span>
                <span className="font-semibold text-gray-900 dark:text-white">{seekerName}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-100 dark:border-slate-800">
                <span className="text-gray-400">Passing Threshold:</span>
                <span className="font-semibold text-gray-900 dark:text-white">{selectedReportTest.passingScore}%</span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-100 dark:border-slate-800">
                <span className="text-gray-400">Date Completed:</span>
                <span className="font-semibold text-gray-900 dark:text-white">{selectedReportTest.completedAt || 'Today'}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-gray-100 dark:border-slate-800">
                <span className="text-gray-400">Proctor Status:</span>
                <span className="font-semibold text-emerald-600">Integrity Verified ✓</span>
              </div>
            </div>

            {selectedReportTest.skillsCovered && selectedReportTest.skillsCovered.length > 0 && (
              <div>
                <span className="text-[11px] text-gray-400 font-medium block mb-1.5">Skills Verified:</span>
                <div className="flex flex-wrap gap-1">
                  {selectedReportTest.skillsCovered.map((skill) => (
                    <span key={skill} className="text-[10px] px-2 py-0.5 rounded-md bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 font-medium">
                      ✓ {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setSelectedReportTest(null)}
                className="px-4 py-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-xs font-bold rounded-xl cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

    </div>
  );
}

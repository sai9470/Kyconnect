import { useState, FormEvent } from 'react';
import { 
  MessageSquare, 
  Star, 
  User, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Award, 
  ThumbsUp, 
  ThumbsDown, 
  ChevronRight, 
  X, 
  Check, 
  Briefcase, 
  Calendar,
  Sparkles,
  FileCheck2,
  TrendingUp,
  ShieldCheck
} from 'lucide-react';

interface ScorecardItem {
  id: string;
  candidateName: string;
  candidateInitials: string;
  avatarBg: string;
  roleTitle: string;
  reqId: string;
  interviewDate: string;
  interviewType: string;
  status: 'Pending Evaluation' | 'Completed';
  scores?: {
    technical: number;
    architecture: number;
    communication: number;
    problemSolving: number;
  };
  overallRecommendation?: 'Strong Hire' | 'Hire' | 'Hold' | 'No Hire';
  strengths?: string;
  concerns?: string;
  submittedAt?: string;
}

const INITIAL_SCORECARDS: ScorecardItem[] = [
  {
    id: 'SC-101',
    candidateName: 'Kavya Murthy',
    candidateInitials: 'KM',
    avatarBg: 'bg-emerald-600 text-white',
    roleTitle: 'React / AWS Frontend Architect',
    reqId: 'REQ-1043',
    interviewDate: 'Yesterday, 3:30 PM',
    interviewType: 'Round 2 Technical Deep-Dive & Architecture',
    status: 'Pending Evaluation'
  },
  {
    id: 'SC-102',
    candidateName: 'Arun Kalyan',
    candidateInitials: 'AK',
    avatarBg: 'bg-blue-600 text-white',
    roleTitle: 'Senior Java & Spring Cloud Lead',
    reqId: 'REQ-1042',
    interviewDate: 'Today, 11:00 AM',
    interviewType: 'Distributed Systems & Microservices Screening',
    status: 'Pending Evaluation'
  },
  {
    id: 'SC-098',
    candidateName: 'Sanjay Varma',
    candidateInitials: 'SV',
    avatarBg: 'bg-blue-600 text-white',
    roleTitle: 'Senior Java & Spring Cloud Lead',
    reqId: 'REQ-1042',
    interviewDate: '3 days ago',
    interviewType: 'Manager Fit & Architecture Evaluation',
    status: 'Completed',
    scores: {
      technical: 5,
      architecture: 5,
      communication: 4,
      problemSolving: 5
    },
    overallRecommendation: 'Strong Hire',
    strengths: 'World-class mastery of Kafka partition distribution, zero-loss idempotency, and high-concurrency Spring Cloud gateways.',
    concerns: 'Slightly higher salary requirement, but well within our approved department rate-cap.',
    submittedAt: '3 days ago'
  },
  {
    id: 'SC-095',
    candidateName: 'David Lieberman',
    candidateInitials: 'DL',
    avatarBg: 'bg-indigo-600 text-white',
    roleTitle: 'Principal Cloud DevOps Architect',
    reqId: 'REQ-1042',
    interviewDate: '5 days ago',
    interviewType: 'Systems & Infrastructure',
    status: 'Completed',
    scores: {
      technical: 3,
      architecture: 4,
      communication: 4,
      problemSolving: 3
    },
    overallRecommendation: 'Hold',
    strengths: 'Deep AWS multi-region Terraform module knowledge.',
    concerns: 'Hands-on live Kubernetes troubleshooting was somewhat slow. Suggest secondary coding review.',
    submittedAt: '5 days ago'
  }
];

export default function ManagerScorecards() {
  const [scorecards, setScorecards] = useState<ScorecardItem[]>(INITIAL_SCORECARDS);
  const [activeTab, setActiveTab] = useState<'pending' | 'completed'>('pending');
  
  // Interactive Evaluation Modal State
  const [evaluatingCard, setEvaluatingCard] = useState<ScorecardItem | null>(null);
  const [techScore, setTechScore] = useState(4);
  const [archScore, setArchScore] = useState(4);
  const [commScore, setCommScore] = useState(5);
  const [problemScore, setProblemScore] = useState(4);
  const [recommendation, setRecommendation] = useState<'Strong Hire' | 'Hire' | 'Hold' | 'No Hire'>('Hire');
  const [strengthsText, setStrengthsText] = useState('');
  const [concernsText, setConcernsText] = useState('');
  const [authorizeOffer, setAuthorizeOffer] = useState(true);

  // Toast feedback
  const [feedbackNotice, setFeedbackNotice] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setFeedbackNotice(msg);
    setTimeout(() => setFeedbackNotice(null), 3500);
  };

  const handleOpenEvaluator = (card: ScorecardItem) => {
    setEvaluatingCard(card);
    setTechScore(4);
    setArchScore(4);
    setCommScore(5);
    setProblemScore(4);
    setRecommendation('Hire');
    setStrengthsText('Strong technical domain fluency, clear structured answers, and proactive problem solving.');
    setConcernsText('None observed during the 45m session.');
    setAuthorizeOffer(true);
  };

  const handleSubmitScorecard = (e: FormEvent) => {
    e.preventDefault();
    if (!evaluatingCard) return;

    setScorecards(prev => prev.map(sc => {
      if (sc.id === evaluatingCard.id) {
        return {
          ...sc,
          status: 'Completed',
          scores: {
            technical: techScore,
            architecture: archScore,
            communication: commScore,
            problemSolving: problemScore
          },
          overallRecommendation: recommendation,
          strengths: strengthsText,
          concerns: concernsText,
          submittedAt: 'Just now'
        };
      }
      return sc;
    }));

    showToast(`Scorecard submitted for ${evaluatingCard.candidateName}! Recommendation: ${recommendation}. TA team notified.`);
    setEvaluatingCard(null);
  };

  const pendingList = scorecards.filter(s => s.status === 'Pending Evaluation');
  const completedList = scorecards.filter(s => s.status === 'Completed');

  return (
    <div className="flex flex-col gap-5 animate-fade-in text-left" id="manager-scorecards-root">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold font-sans tracking-tight text-gray-900 dark:text-white">
              Interview Evaluation Scorecards
            </h2>
            <span className="text-[10px] bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 font-bold px-2 py-0.5 rounded-md border border-blue-200 dark:border-blue-900/60 font-mono">
              HIRING DECISIONS
            </span>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-sans">
            Submit standardized rubrics, structured candidate feedback, and hire recommendations.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {pendingList.length > 0 ? (
            <div className="bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              <span>{pendingList.length} Scorecards Action Required</span>
            </div>
          ) : (
            <div className="bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>All Evaluations Complete</span>
            </div>
          )}
        </div>
      </div>

      {/* Toast Notice */}
      {feedbackNotice && (
        <div className="bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs px-4 py-2.5 rounded-xl flex items-center justify-between animate-fade-in font-medium">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>{feedbackNotice}</span>
          </div>
          <button onClick={() => setFeedbackNotice(null)} className="text-emerald-600 hover:text-emerald-900 text-[11px] font-bold">Dismiss</button>
        </div>
      )}

      {/* Segment Tabs */}
      <div className="flex items-center gap-3 border-b border-gray-200 dark:border-slate-800 pb-2">
        <button
          onClick={() => setActiveTab('pending')}
          className={`text-xs font-bold px-3.5 py-1.5 rounded-xl transition cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'pending'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'bg-white dark:bg-[#0E171B] border border-gray-200 dark:border-slate-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-800'
          }`}
        >
          <span>Pending Scorecards</span>
          <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
            activeTab === 'pending' ? 'bg-blue-700 text-white' : 'bg-gray-100 dark:bg-slate-800 text-gray-500'
          }`}>
            {pendingList.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('completed')}
          className={`text-xs font-bold px-3.5 py-1.5 rounded-xl transition cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'completed'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'bg-white dark:bg-[#0E171B] border border-gray-200 dark:border-slate-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-800'
          }`}
        >
          <span>Evaluation History</span>
          <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
            activeTab === 'completed' ? 'bg-blue-700 text-white' : 'bg-gray-100 dark:bg-slate-800 text-gray-500'
          }`}>
            {completedList.length}
          </span>
        </button>
      </div>

      {/* PENDING SCORECARDS VIEW */}
      {activeTab === 'pending' && (
        <div className="space-y-3.5">
          {pendingList.length === 0 ? (
            <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl p-12 text-center text-xs text-gray-400 font-sans flex flex-col items-center justify-center min-h-[220px]">
              <div className="h-12 w-12 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 rounded-full flex items-center justify-center mb-3">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <p className="font-bold text-gray-900 dark:text-white text-sm">No Pending Scorecards</p>
              <p className="text-gray-500 mt-1 max-w-sm">All recent interviews have been scored and submitted to the Talent Acquisition team.</p>
            </div>
          ) : (
            pendingList.map((item) => (
              <div
                key={item.id}
                className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition hover:border-blue-300 dark:hover:border-blue-800 text-left"
              >
                <div className="flex items-start gap-3.5">
                  <div className={`h-11 w-11 rounded-xl ${item.avatarBg} flex items-center justify-center font-bold text-sm shrink-0 shadow-xs`}>
                    {item.candidateInitials}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-sm font-bold text-gray-900 dark:text-white font-sans">
                        {item.candidateName}
                      </h3>
                      <span className="text-[10px] font-mono text-gray-400 bg-gray-100 dark:bg-slate-800 px-1.5 py-0.2 rounded font-bold">
                        {item.id}
                      </span>
                      <span className="text-[10px] font-bold bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800/60 px-2 py-0.5 rounded-full font-mono">
                        Awaiting Scorecard
                      </span>
                    </div>

                    <p className="text-xs text-blue-600 dark:text-blue-400 font-medium mt-0.5">
                      {item.roleTitle}
                    </p>
                    <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
                      {item.interviewType} • Concluded {item.interviewDate}
                    </p>
                    <p className="text-[10.5px] text-gray-400 font-mono mt-0.5">
                      Requisition #{item.reqId}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 sm:self-center">
                  <button
                    onClick={() => handleOpenEvaluator(item)}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-4 py-2 rounded-xl shadow-xs transition flex items-center gap-1.5 cursor-pointer"
                  >
                    <Star className="h-3.5 w-3.5 fill-white/20" />
                    Submit Scorecard & Decision
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* COMPLETED EVALUATION HISTORY VIEW */}
      {activeTab === 'completed' && (
        <div className="space-y-3.5">
          {completedList.map((item) => {
            const avg = item.scores 
              ? ((item.scores.technical + item.scores.architecture + item.scores.communication + item.scores.problemSolving) / 4).toFixed(1)
              : '4.5';

            return (
              <div
                key={item.id}
                className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl p-5 shadow-xs flex flex-col gap-3 text-left"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-gray-100 dark:border-slate-800">
                  <div className="flex items-center gap-3">
                    <div className={`h-10 w-10 rounded-xl ${item.avatarBg} flex items-center justify-center font-bold text-xs shrink-0 shadow-xs`}>
                      {item.candidateInitials}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-bold text-gray-900 dark:text-white font-sans">
                          {item.candidateName}
                        </h4>
                        <span className="text-[10px] font-mono text-gray-400">#{item.reqId}</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          item.overallRecommendation === 'Strong Hire' || item.overallRecommendation === 'Hire'
                            ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60'
                            : 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300 border border-amber-200 dark:border-amber-800/60'
                        }`}>
                          {item.overallRecommendation}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                        {item.roleTitle} • Evaluated {item.submittedAt}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 shrink-0 sm:self-center">
                    <div className="text-right">
                      <span className="text-lg font-bold text-gray-900 dark:text-white font-mono">{avg} / 5.0</span>
                      <span className="text-[10px] text-gray-400 block">Rubric Avg</span>
                    </div>
                  </div>
                </div>

                {/* Scores Grid */}
                {item.scores && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs bg-gray-50/60 dark:bg-slate-900/30 p-2.5 rounded-xl border border-gray-100 dark:border-slate-800 font-mono">
                    <div>
                      <span className="text-[10px] text-gray-400 block font-sans">Tech Depth</span>
                      <span className="font-bold text-gray-900 dark:text-white">{item.scores.technical}/5 ★</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-400 block font-sans">Architecture</span>
                      <span className="font-bold text-gray-900 dark:text-white">{item.scores.architecture}/5 ★</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-400 block font-sans">Communication</span>
                      <span className="font-bold text-gray-900 dark:text-white">{item.scores.communication}/5 ★</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-400 block font-sans">Problem Solving</span>
                      <span className="font-bold text-gray-900 dark:text-white">{item.scores.problemSolving}/5 ★</span>
                    </div>
                  </div>
                )}

                {/* Manager Notes */}
                <div className="space-y-1.5 text-xs">
                  {item.strengths && (
                    <p className="text-gray-600 dark:text-gray-300 font-sans">
                      <strong className="text-emerald-600 dark:text-emerald-400">Strengths: </strong>
                      {item.strengths}
                    </p>
                  )}
                  {item.concerns && (
                    <p className="text-gray-600 dark:text-gray-300 font-sans">
                      <strong className="text-amber-600 dark:text-amber-400">Concerns: </strong>
                      {item.concerns}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* EVALUATION SCORECARD MODAL */}
      {evaluatingCard && (
        <div 
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setEvaluatingCard(null)}
        >
          <div 
            className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl w-full max-w-xl max-h-[88vh] overflow-y-auto p-6 shadow-2xl text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Star className="h-4.5 w-4.5 text-blue-600" />
                <div>
                  <h3 className="text-base font-bold text-gray-900 dark:text-white">
                    Submit Scorecard: {evaluatingCard.candidateName}
                  </h3>
                  <p className="text-xs text-gray-400 font-mono mt-0.5">
                    {evaluatingCard.roleTitle} • Requisition #{evaluatingCard.reqId}
                  </p>
                </div>
              </div>
              <button onClick={() => setEvaluatingCard(null)} className="text-gray-400 hover:text-gray-600">
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <form onSubmit={handleSubmitScorecard} className="py-4 space-y-4 text-xs">
              {/* Rating Sliders/Levels */}
              <div className="space-y-3 bg-gray-50/70 dark:bg-slate-900/40 p-4 rounded-xl border border-gray-100 dark:border-slate-800">
                <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider font-mono">
                  Evaluation Rubric (1 to 5 Stars)
                </span>

                {[
                  { label: 'Technical Depth & Code Quality', val: techScore, setter: setTechScore },
                  { label: 'Systems Architecture & Distributed Design', val: archScore, setter: setArchScore },
                  { label: 'Communication & Culture Fit', val: commScore, setter: setCommScore },
                  { label: 'Problem Solving & Critical Thinking', val: problemScore, setter: setProblemScore }
                ].map((crit, idx) => (
                  <div key={idx} className="flex items-center justify-between gap-3">
                    <span className="text-xs font-medium text-gray-700 dark:text-gray-300">{crit.label}</span>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => crit.setter(star)}
                          className={`p-1 rounded-md transition cursor-pointer ${
                            star <= crit.val 
                              ? 'text-amber-500 fill-amber-500' 
                              : 'text-gray-300 dark:text-slate-700'
                          }`}
                        >
                          <Star className={`h-4 w-4 ${star <= crit.val ? 'fill-current' : ''}`} />
                        </button>
                      ))}
                      <span className="text-xs font-mono font-bold text-gray-500 ml-1">{crit.val}/5</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Recommendation Radio Selector */}
              <div>
                <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                  Overall Recommendation
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: 'Strong Hire', color: 'border-emerald-500 bg-emerald-50/60 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300' },
                    { id: 'Hire', color: 'border-blue-500 bg-blue-50/60 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300' },
                    { id: 'Hold', color: 'border-amber-500 bg-amber-50/60 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300' },
                    { id: 'No Hire', color: 'border-rose-500 bg-rose-50/60 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300' }
                  ].map(opt => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setRecommendation(opt.id as any)}
                      className={`p-2 rounded-xl border text-xs font-bold transition text-center cursor-pointer ${
                        recommendation === opt.id 
                          ? opt.color 
                          : 'border-gray-200 dark:border-slate-800 text-gray-600 dark:text-gray-400 hover:bg-gray-50'
                      }`}
                    >
                      {opt.id}
                    </button>
                  ))}
                </div>
              </div>

              {/* Strengths & Concerns Textareas */}
              <div>
                <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">
                  Key Strengths
                </label>
                <textarea
                  rows={2}
                  required
                  value={strengthsText}
                  onChange={(e) => setStrengthsText(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-gray-900 dark:text-white outline-none focus:ring-1 focus:ring-blue-500 font-sans"
                  placeholder="Outline key technical and architectural accomplishments observed..."
                />
              </div>

              <div>
                <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">
                  Areas of Concern / Follow-Up Needed
                </label>
                <textarea
                  rows={2}
                  value={concernsText}
                  onChange={(e) => setConcernsText(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-gray-900 dark:text-white outline-none focus:ring-1 focus:ring-blue-500 font-sans"
                  placeholder="Note any gaps, compensation considerations, or additional verification needed..."
                />
              </div>

              {/* Offer authorization checkbox */}
              <label className="flex items-center gap-2 p-3 bg-blue-50/50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/40 rounded-xl cursor-pointer">
                <input
                  type="checkbox"
                  checked={authorizeOffer}
                  onChange={(e) => setAuthorizeOffer(e.target.checked)}
                  className="rounded text-blue-600 focus:ring-blue-500"
                />
                <span className="text-gray-700 dark:text-gray-300 font-medium">
                  Authorizes Talent Acquisition to prepare official offer package within requisition rate cap.
                </span>
              </label>

              {/* Modal footer */}
              <div className="pt-2 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setEvaluatingCard(null)}
                  className="px-4 py-2 border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-300 font-bold text-xs rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <Check className="h-4 w-4" />
                  Finalize & Submit Scorecard
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}


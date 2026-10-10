import { useState } from 'react';
import { 
  UserCheck, 
  MessageSquare, 
  Briefcase, 
  Calendar, 
  Clock, 
  Star, 
  Filter, 
  CheckCircle2, 
  X, 
  Check, 
  Search, 
  ChevronRight, 
  ExternalLink, 
  Video, 
  FileText, 
  AlertCircle, 
  ArrowRight,
  TrendingUp,
  MapPin,
  Sparkles
} from 'lucide-react';

interface UpcomingInterview {
  id: string;
  candidateName: string;
  candidateInitials: string;
  roleTitle: string;
  reqId: string;
  time: string;
  date: string;
  type: string;
  interviewer: string;
  meetingUrl: string;
  status: 'Confirmed' | 'Today' | 'Completed';
}

interface ActionCandidate {
  id: string;
  candidateName: string;
  candidateInitials: string;
  avatarBg: string;
  role: string;
  reqId: string;
  matchScore: number;
  expYears: number;
  location: string;
  status: 'Shortlisted' | 'Scorecard Due' | 'Review Request';
  submittedBy: string;
  timeAgo: string;
  skills: string[];
  screeningNotes: string;
}

const INITIAL_ACTION_CANDIDATES: ActionCandidate[] = [
  {
    id: 'CAND-9102',
    candidateName: 'Sanjay Varma',
    candidateInitials: 'SV',
    avatarBg: 'bg-blue-600 text-white',
    role: 'Senior Java & Spring Cloud Lead',
    reqId: 'REQ-1042',
    matchScore: 96,
    expYears: 10,
    location: 'Reston, VA (Hybrid)',
    status: 'Shortlisted',
    submittedBy: 'Sarah Jenkins (TA Recruiter)',
    timeAgo: '2 hours ago',
    skills: ['Java 17', 'Spring Boot', 'Kafka', 'AWS Microservices', 'PostgreSQL'],
    screeningNotes: 'Cleared Type A assessment with 94/100. Excellent low-latency distributed systems architecture background.'
  },
  {
    id: 'CAND-8841',
    candidateName: 'Kavya Murthy',
    candidateInitials: 'KM',
    avatarBg: 'bg-emerald-600 text-white',
    role: 'React / AWS Frontend Architect',
    reqId: 'REQ-1043',
    matchScore: 94,
    expYears: 9,
    location: 'Austin, TX',
    status: 'Scorecard Due',
    submittedBy: 'TA Squad Lead',
    timeAgo: 'Yesterday, 3:30 PM',
    skills: ['React', 'TypeScript', 'Next.js', 'Tailwind', 'GraphQL'],
    screeningNotes: 'Completed 45m technical round with Michael Chen. Pending your final rubric score to proceed with offer.'
  },
  {
    id: 'CAND-7732',
    candidateName: 'David Lieberman',
    candidateInitials: 'DL',
    avatarBg: 'bg-indigo-600 text-white',
    role: 'Principal Cloud DevOps Architect',
    reqId: 'REQ-1042',
    matchScore: 91,
    expYears: 12,
    location: 'Remote',
    status: 'Review Request',
    submittedBy: 'Vendor: Acetech Partners',
    timeAgo: '3 days ago',
    skills: ['Kubernetes', 'Terraform', 'AWS', 'Zero Trust', 'Python'],
    screeningNotes: 'Enterprise multi-region migration specialist. Strong Terraform module design and compliance auditing.'
  },
  {
    id: 'CAND-6629',
    candidateName: 'Ananya Roy',
    candidateInitials: 'AR',
    avatarBg: 'bg-purple-600 text-white',
    role: 'Lead Python / PySpark Data Engineer',
    reqId: 'REQ-1044',
    matchScore: 95,
    expYears: 8,
    location: 'New York, NY',
    status: 'Shortlisted',
    submittedBy: 'Michael Chen (Tech Recruiter)',
    timeAgo: '4 hours ago',
    skills: ['Python', 'Spark', 'Snowflake', 'Airflow', 'dbt'],
    screeningNotes: 'Ex-fintech streaming architect. Designed 100TB daily ingestion pipelines for quantitative analytics.'
  }
];

const UPCOMING_INTERVIEWS: UpcomingInterview[] = [
  {
    id: 'INT-301',
    candidateName: 'Sanjay Varma',
    candidateInitials: 'SV',
    roleTitle: 'Senior Java & Spring Cloud Lead',
    reqId: 'REQ-1042',
    date: 'Today',
    time: '2:00 PM - 2:45 PM',
    type: 'Round 2 Technical Deep-Dive',
    interviewer: 'You (Lead Architect)',
    meetingUrl: 'https://meet.google.com/kyc-java-eng',
    status: 'Today'
  },
  {
    id: 'INT-302',
    candidateName: 'Priya Sharma',
    candidateInitials: 'PS',
    roleTitle: 'React / Next.js Specialist',
    reqId: 'REQ-1043',
    date: 'Tomorrow',
    time: '11:00 AM - 11:30 AM',
    type: 'Manager Fit & Architecture',
    interviewer: 'You + David Lee',
    meetingUrl: 'https://meet.google.com/kyc-react-arch',
    status: 'Confirmed'
  },
  {
    id: 'INT-303',
    candidateName: 'Arun Kalyan',
    candidateInitials: 'AK',
    roleTitle: 'Cloud DevOps Architect',
    reqId: 'REQ-1042',
    date: 'Friday',
    time: '3:30 PM - 4:15 PM',
    type: 'Systems & Infrastructure',
    interviewer: 'You (Lead Architect)',
    meetingUrl: 'https://meet.google.com/kyc-devops-round',
    status: 'Confirmed'
  }
];

export default function HiringManagerDashboard() {
  const [candidates, setCandidates] = useState<ActionCandidate[]>(INITIAL_ACTION_CANDIDATES);
  const [selectedCandidate, setSelectedCandidate] = useState<ActionCandidate | null>(null);
  const [scheduleNotice, setScheduleNotice] = useState<string | null>(null);

  const showNotice = (msg: string) => {
    setScheduleNotice(msg);
    setTimeout(() => setScheduleNotice(null), 3500);
  };

  const handleAdvanceToInterview = (cand: ActionCandidate) => {
    setCandidates(prev => prev.filter(c => c.id !== cand.id));
    showNotice(`Candidate ${cand.candidateName} advanced to interview pipeline. Recruiter notified to dispatch calendar invites.`);
    setSelectedCandidate(null);
  };

  const handleDecline = (cand: ActionCandidate) => {
    setCandidates(prev => prev.filter(c => c.id !== cand.id));
    showNotice(`Candidate ${cand.candidateName} declined with OFCCP disposition logged.`);
    setSelectedCandidate(null);
  };

  return (
    <div className="flex flex-col gap-6 animate-fade-in text-left" id="hiring-manager-root">
      {/* Top Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold font-sans tracking-tight text-gray-900 dark:text-white">
              Hiring Manager Workspace
            </h2>
            <span className="text-[10px] bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 font-bold px-2 py-0.5 rounded-md border border-blue-200 dark:border-blue-900/60 font-mono">
              EVALUATION HUB
            </span>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-sans">
            Review pre-screened talent shortlists, conduct evaluations, and submit decision scorecards.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-bold px-3 py-1.5 rounded-xl">
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>3 Active Requisitions</span>
          </div>
        </div>
      </div>

      {/* Notification Toast */}
      {scheduleNotice && (
        <div className="bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs px-4 py-2.5 rounded-xl flex items-center justify-between animate-fade-in font-medium">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>{scheduleNotice}</span>
          </div>
          <button onClick={() => setScheduleNotice(null)} className="text-emerald-600 hover:text-emerald-900 text-[11px] font-bold">Dismiss</button>
        </div>
      )}

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="bg-white dark:bg-[#0E171B] p-4 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider font-mono">Shortlist Queue</span>
            <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
          </div>
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-900/40 flex items-center justify-center shrink-0">
              <UserCheck className="h-4.5 w-4.5" />
            </div>
            <div>
              <p className="text-lg font-bold text-gray-900 dark:text-white leading-tight font-sans">
                {candidates.length} Profiles
              </p>
              <p className="text-[10.5px] text-gray-500 dark:text-gray-400 mt-0.5">Awaiting manager review</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-[#0E171B] p-4 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider font-mono">Interviews This Week</span>
            <span className="text-[10px] text-blue-600 dark:text-blue-400 font-bold font-mono">5 Rounds</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-900/40 flex items-center justify-center shrink-0">
              <Calendar className="h-4.5 w-4.5" />
            </div>
            <div>
              <p className="text-lg font-bold text-gray-900 dark:text-white leading-tight font-sans">1 Today</p>
              <p className="text-[10.5px] text-gray-500 dark:text-gray-400 mt-0.5">Next at 2:00 PM</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-[#0E171B] p-4 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider font-mono">Scorecards Due</span>
            <span className="text-[10px] text-rose-600 dark:text-rose-400 font-bold font-mono">Action Needed</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900/40 flex items-center justify-center shrink-0">
              <MessageSquare className="h-4.5 w-4.5" />
            </div>
            <div>
              <p className="text-lg font-bold text-gray-900 dark:text-white leading-tight font-sans">1 Pending</p>
              <p className="text-[10.5px] text-gray-500 dark:text-gray-400 mt-0.5">Kavya M. (Frontend Lead)</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-[#0E171B] p-4 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider font-mono">Placements YTD</span>
            <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold font-mono">8 Hired</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/40 flex items-center justify-center shrink-0">
              <TrendingUp className="h-4.5 w-4.5" />
            </div>
            <div>
              <p className="text-lg font-bold text-gray-900 dark:text-white leading-tight font-sans">14 Days</p>
              <p className="text-[10.5px] text-gray-500 dark:text-gray-400 mt-0.5">Avg time-to-fill role</p>
            </div>
          </div>
        </div>
      </div>

      {/* 2-Column Section: Left (Upcoming Interviews Schedule) | Right (Active Requisitions Status) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Upcoming Interviews Schedule (2 cols) */}
        <div className="lg:col-span-2 bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-gray-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <h3 className="text-sm font-bold text-gray-900 dark:text-white">
                  Upcoming Interview Agenda
                </h3>
              </div>
              <span className="text-[10.5px] font-bold text-gray-400 font-mono">
                Synced with Calendar
              </span>
            </div>

            <div className="space-y-3">
              {UPCOMING_INTERVIEWS.map((interview) => (
                <div 
                  key={interview.id}
                  className="p-3.5 rounded-xl border border-gray-100 dark:border-slate-800/80 bg-gray-50/50 dark:bg-slate-900/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-3">
                    <div className="h-9 w-9 rounded-xl bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 flex items-center justify-center font-bold text-xs shrink-0">
                      {interview.candidateInitials}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-xs font-bold text-gray-900 dark:text-white">{interview.candidateName}</p>
                        <span className={`text-[9.5px] font-bold px-1.5 py-0.2 rounded font-mono ${
                          interview.status === 'Today' 
                            ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800'
                            : 'bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300'
                        }`}>
                          {interview.date}
                        </span>
                        <span className="text-[10px] text-gray-400 font-mono">#{interview.reqId}</span>
                      </div>
                      <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">{interview.type} • {interview.time}</p>
                      <p className="text-[10px] text-gray-400 mt-0.5">Role: <strong className="text-gray-600 dark:text-gray-300 font-normal">{interview.roleTitle}</strong></p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 sm:self-center shrink-0">
                    <a
                      href={interview.meetingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-3 py-1.5 rounded-lg transition flex items-center gap-1.5 shadow-xs"
                    >
                      <Video className="h-3.5 w-3.5" /> Launch Video
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Manager Requisitions Glance (1 col) */}
        <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-gray-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <h3 className="text-sm font-bold text-gray-900 dark:text-white">
                  My Active Requisitions
                </h3>
              </div>
              <span className="text-[10px] text-blue-600 dark:text-blue-400 font-bold font-mono">3 Roles</span>
            </div>

            <div className="space-y-3">
              {[
                { id: 'REQ-1042', title: 'Senior Cloud DevOps Architect', band: '$85 - $95/hr', count: 3, urgency: 'High' },
                { id: 'REQ-1043', title: 'React / AWS Frontend Architect', band: '$75 - $85/hr', count: 1, urgency: 'Medium' },
                { id: 'REQ-1044', title: 'Lead Data / PySpark Engineer', band: '$140k - $160k', count: 2, urgency: 'High' }
              ].map((role) => (
                <div key={role.id} className="p-3 rounded-xl border border-gray-100 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-900/30">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold text-gray-400">{role.id}</span>
                    <span className={`text-[9.5px] font-bold px-1.5 py-0.2 rounded-full ${
                      role.urgency === 'High' 
                        ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400' 
                        : 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400'
                    }`}>
                      {role.urgency} Urgency
                    </span>
                  </div>
                  <p className="text-xs font-bold text-gray-900 dark:text-white mt-1">{role.title}</p>
                  <div className="flex items-center justify-between mt-1.5 text-[11px] text-gray-500 dark:text-gray-400">
                    <span>{role.band}</span>
                    <span className="font-bold text-blue-600 dark:text-blue-400">{role.count} Shortlisted</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-gray-100 dark:border-slate-800">
            <span className="text-[10.5px] text-gray-400 block text-center">All requisitions approved by Employer Admin</span>
          </div>
        </div>
      </div>

      {/* Main Candidate Shortlists Evaluation Queue */}
      <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl shadow-xs overflow-hidden flex flex-col">
        <div className="p-4 border-b border-gray-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-gray-50/50 dark:bg-slate-900/30">
          <div>
            <h3 className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <UserCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              Candidate Shortlists Requiring Review ({candidates.length})
            </h3>
            <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
              Review pre-screened candidate submissions, inspect skill profiles, and advance to interview rounds.
            </p>
          </div>
        </div>

        <div className="divide-y divide-gray-100 dark:divide-slate-800">
          {candidates.length === 0 ? (
            <div className="p-12 text-center text-xs text-gray-400 font-sans">
              All candidate shortlists reviewed! No pending evaluations.
            </div>
          ) : (
            candidates.map((cand) => (
              <div 
                key={cand.id}
                className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-gray-50/70 dark:hover:bg-slate-900/40 transition cursor-pointer"
                onClick={() => setSelectedCandidate(cand)}
              >
                <div className="flex items-start gap-3.5 flex-1">
                  <div className={`h-10 w-10 rounded-xl ${cand.avatarBg} flex items-center justify-center font-bold text-xs shrink-0 shadow-xs`}>
                    {cand.candidateInitials}
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-sm font-bold text-gray-900 dark:text-white font-sans">{cand.candidateName}</p>
                      <span className="text-[10px] font-mono text-gray-400 dark:text-gray-500 bg-gray-100 dark:bg-slate-800 px-1.5 py-0.2 rounded font-bold">
                        {cand.id}
                      </span>
                      <span className="text-[10px] font-bold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60 px-1.5 py-0.2 rounded-full font-mono">
                        {cand.matchScore}% Match
                      </span>
                      <span className={`text-[10px] font-bold px-2 py-0.2 rounded-full ${
                        cand.status === 'Scorecard Due'
                          ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400'
                          : 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400'
                      }`}>
                        {cand.status}
                      </span>
                    </div>

                    <p className="text-xs text-gray-600 dark:text-gray-300 mt-1 flex items-center gap-1.5 font-medium">
                      <Briefcase className="h-3 w-3 text-gray-400 shrink-0" />
                      <span>{cand.role}</span>
                      <span className="text-gray-300 dark:text-gray-600">•</span>
                      <span className="font-mono text-gray-400 text-[11px]">#{cand.reqId}</span>
                      <span className="text-gray-300 dark:text-gray-600">•</span>
                      <span className="text-gray-500 text-[11px]">{cand.expYears} Yrs XP</span>
                    </p>

                    <div className="flex items-center gap-1.5 mt-2 flex-wrap">
                      {cand.skills.slice(0, 4).map((s, i) => (
                        <span key={i} className="text-[10px] font-medium bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 px-2 py-0.5 rounded">
                          {s}
                        </span>
                      ))}
                      {cand.skills.length > 4 && (
                        <span className="text-[10px] text-gray-400">+{cand.skills.length - 4} more</span>
                      )}
                    </div>

                    <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-2 line-clamp-1 italic font-sans">
                      "{cand.screeningNotes}"
                    </p>
                  </div>
                </div>

                <div 
                  className="flex items-center gap-2 shrink-0 md:self-center"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    onClick={() => setSelectedCandidate(cand)}
                    className="border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-300 text-xs font-bold px-3 py-1.5 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-800 transition"
                  >
                    View Profile
                  </button>

                  <button
                    onClick={() => handleAdvanceToInterview(cand)}
                    className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-3.5 py-1.5 rounded-xl shadow-xs transition flex items-center gap-1.5 cursor-pointer"
                  >
                    <Check className="h-3.5 w-3.5" /> Advance to Interview
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* CANDIDATE DETAIL & EVALUATION MODAL */}
      {selectedCandidate && (
        <div 
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelectedCandidate(null)}
        >
          <div 
            className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl w-full max-w-2xl max-h-[85vh] overflow-y-auto p-6 shadow-2xl text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between pb-4 border-b border-gray-100 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className={`h-11 w-11 rounded-xl ${selectedCandidate.avatarBg} flex items-center justify-center font-bold text-sm shadow-xs`}>
                  {selectedCandidate.candidateInitials}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-gray-900 dark:text-white">
                      {selectedCandidate.candidateName}
                    </h3>
                    <span className="text-xs font-bold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 px-2 py-0.5 rounded-full font-mono">
                      {selectedCandidate.matchScore}% Match
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                    {selectedCandidate.role} • Requisition #{selectedCandidate.reqId}
                  </p>
                </div>
              </div>
              <button onClick={() => setSelectedCandidate(null)} className="text-gray-400 hover:text-gray-600">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="py-4 space-y-4 text-xs">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 bg-gray-50/70 dark:bg-slate-900/40 p-3.5 rounded-xl border border-gray-100 dark:border-slate-800 font-mono">
                <div>
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider block font-sans">Experience</span>
                  <span className="text-sm font-bold text-gray-900 dark:text-white">{selectedCandidate.expYears} Years</span>
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider block font-sans">Location Model</span>
                  <span className="text-sm font-bold text-gray-900 dark:text-white font-sans">{selectedCandidate.location}</span>
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider block font-sans">Sourced By</span>
                  <span className="text-sm font-bold text-blue-600 dark:text-blue-400 font-sans">{selectedCandidate.submittedBy}</span>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-gray-900 dark:text-white mb-1.5">Recruiter Pre-Screening Findings</h4>
                <div className="p-3 bg-blue-50/60 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/50 rounded-xl text-gray-700 dark:text-gray-300 leading-relaxed font-sans">
                  {selectedCandidate.screeningNotes}
                </div>
              </div>

              <div>
                <h4 className="font-bold text-gray-900 dark:text-white mb-1.5">Core Technical Skills</h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedCandidate.skills.map((skill, i) => (
                    <span key={i} className="bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 font-bold text-[11px] px-2.5 py-1 rounded-md">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100 dark:border-slate-800 flex items-center justify-between">
              <button
                onClick={() => handleDecline(selectedCandidate)}
                className="px-4 py-2 bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300 border border-rose-200 dark:border-rose-900/60 font-bold text-xs rounded-xl hover:bg-rose-100 cursor-pointer"
              >
                Pass / Decline Profile
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSelectedCandidate(null)}
                  className="px-4 py-2 border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-300 font-bold text-xs rounded-xl hover:bg-gray-50"
                >
                  Close
                </button>
                <button
                  onClick={() => handleAdvanceToInterview(selectedCandidate)}
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <Check className="h-4 w-4" /> Advance to Interview Round
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


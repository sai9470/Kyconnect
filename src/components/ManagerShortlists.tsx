import { useState, FormEvent } from 'react';
import { 
  UserCheck, 
  Briefcase, 
  ChevronRight, 
  FileText, 
  Check, 
  X, 
  Calendar, 
  Clock, 
  Video, 
  Star, 
  Search, 
  Filter, 
  CheckCircle2, 
  AlertCircle,
  ExternalLink,
  Award,
  Sparkles,
  MapPin,
  DollarSign
} from 'lucide-react';

interface ShortlistedCandidate {
  id: string;
  name: string;
  initials: string;
  avatarBg: string;
  reqId: string;
  reqTitle: string;
  matchScore: number;
  assessmentScore: number;
  expYears: number;
  visaStatus: string;
  location: string;
  rate: string;
  skills: string[];
  recruiterNotes: string;
  status: 'Pending Review' | 'Interview Scheduled' | 'Passed';
  scheduledTime?: string;
}

const INITIAL_SHORTLISTED: ShortlistedCandidate[] = [
  {
    id: 'CAND-9102',
    name: 'Sanjay Varma',
    initials: 'SV',
    avatarBg: 'bg-blue-600 text-white',
    reqId: 'REQ-1042',
    reqTitle: 'Senior Java & Spring Cloud Lead',
    matchScore: 96,
    assessmentScore: 94,
    expYears: 10,
    visaStatus: 'US Citizen',
    location: 'Reston, VA (Hybrid)',
    rate: '$85/hr C2C',
    skills: ['Java 17', 'Spring Boot', 'Kafka', 'AWS Microservices', 'PostgreSQL', 'Docker'],
    recruiterNotes: 'Candidate cleared Type A Hotlist assessment with 94/100. Has 6 years of Fortune 100 fintech distributed architecture experience.',
    status: 'Pending Review'
  },
  {
    id: 'CAND-9103',
    name: 'Arun Kalyan',
    initials: 'AK',
    avatarBg: 'bg-emerald-600 text-white',
    reqId: 'REQ-1042',
    reqTitle: 'Senior Java & Spring Cloud Lead',
    matchScore: 92,
    assessmentScore: 91,
    expYears: 11,
    visaStatus: 'H1B (Transfer Ready)',
    location: 'Dallas, TX (Remote)',
    rate: '$82/hr C2C',
    skills: ['Java', 'Spring Cloud', 'Kubernetes', 'Redis', 'Cassandra', 'AWS'],
    recruiterNotes: 'Strong hands-on lead. Handled high-throughput payment processing queues for telecom client.',
    status: 'Pending Review'
  },
  {
    id: 'CAND-8841',
    name: 'Kavya Murthy',
    initials: 'KM',
    avatarBg: 'bg-indigo-600 text-white',
    reqId: 'REQ-1043',
    reqTitle: 'React / AWS Frontend Architect',
    matchScore: 95,
    assessmentScore: 96,
    expYears: 9,
    visaStatus: 'Green Card',
    location: 'Austin, TX',
    rate: '$80/hr C2C',
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind', 'GraphQL', 'AWS CloudFront'],
    recruiterNotes: 'Top 2% frontend architect. Lead redesign of core banking portal with micro-frontend architecture.',
    status: 'Pending Review'
  },
  {
    id: 'CAND-8842',
    name: 'Priya Sharma',
    initials: 'PS',
    avatarBg: 'bg-purple-600 text-white',
    reqId: 'REQ-1043',
    reqTitle: 'React / AWS Frontend Architect',
    matchScore: 91,
    assessmentScore: 89,
    expYears: 8,
    visaStatus: 'US Citizen',
    location: 'Atlanta, GA (Hybrid)',
    rate: '$78/hr C2C',
    skills: ['React', 'TypeScript', 'Redux Toolkit', 'Jest', 'CI/CD'],
    recruiterNotes: 'Solid enterprise web development track record. Excellent design system and accessibility (WCAG 2.1) compliance knowledge.',
    status: 'Pending Review'
  },
  {
    id: 'CAND-6629',
    name: 'Ananya Roy',
    initials: 'AR',
    avatarBg: 'bg-amber-600 text-white',
    reqId: 'REQ-1044',
    reqTitle: 'Lead Python / PySpark Data Engineer',
    matchScore: 94,
    assessmentScore: 93,
    expYears: 9,
    visaStatus: 'H1B',
    location: 'New York, NY',
    rate: '$155k / yr',
    skills: ['Python', 'Spark', 'Snowflake', 'Airflow', 'dbt', 'AWS S3'],
    recruiterNotes: 'Ex-hedge fund streaming data lead. Experience maintaining low-latency data lakehouse pipelines.',
    status: 'Pending Review'
  }
];

export default function ManagerShortlists() {
  const [shortlists, setShortlists] = useState<ShortlistedCandidate[]>(INITIAL_SHORTLISTED);
  const [selectedReqFilter, setSelectedReqFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Schedule Modal
  const [schedulingCandidate, setSchedulingCandidate] = useState<ShortlistedCandidate | null>(null);
  const [interviewDate, setInterviewDate] = useState('Tomorrow');
  const [interviewTime, setInterviewTime] = useState('2:00 PM');
  const [interviewDuration, setInterviewDuration] = useState('45 min');
  const [interviewType, setInterviewType] = useState('Round 2 Technical Deep-Dive');

  // Toast feedback
  const [feedbackToast, setFeedbackToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setFeedbackToast(msg);
    setTimeout(() => setFeedbackToast(null), 3500);
  };

  const handleConfirmSchedule = (e: FormEvent) => {
    e.preventDefault();
    if (!schedulingCandidate) return;

    setShortlists(prev => prev.map(c => {
      if (c.id === schedulingCandidate.id) {
        return {
          ...c,
          status: 'Interview Scheduled',
          scheduledTime: `${interviewDate} at ${interviewTime} (${interviewDuration})`
        };
      }
      return c;
    }));

    showToast(`Interview scheduled with ${schedulingCandidate.name} for ${interviewDate} at ${interviewTime}. Calendar invites sent.`);
    setSchedulingCandidate(null);
  };

  const handlePassCandidate = (candidateId: string, candidateName: string) => {
    setShortlists(prev => prev.map(c => {
      if (c.id === candidateId) {
        return { ...c, status: 'Passed' };
      }
      return c;
    }));
    showToast(`Candidate ${candidateName} marked as passed. Recruiter notified with disposition.`);
  };

  const filteredCandidates = shortlists.filter(c => {
    const matchesReq = selectedReqFilter === 'All' || c.reqId === selectedReqFilter;
    const matchesSearch = 
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
      c.reqTitle.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesReq && matchesSearch;
  });

  return (
    <div className="flex flex-col gap-5 animate-fade-in text-left" id="manager-shortlists-root">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold font-sans tracking-tight text-gray-900 dark:text-white">
              Candidate Shortlists by Requisition
            </h2>
            <span className="text-[10px] bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 font-bold px-2 py-0.5 rounded-md border border-blue-200 dark:border-blue-900/60 font-mono">
              VERIFIED PRE-SCREENS
            </span>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-sans">
            Review pre-vetted candidates who passed Technical Type A qualification assessments.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-gray-500 dark:text-gray-400">
            {filteredCandidates.filter(c => c.status === 'Pending Review').length} Pending Reviews
          </span>
        </div>
      </div>

      {/* Toast message */}
      {feedbackToast && (
        <div className="bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs px-4 py-2.5 rounded-xl flex items-center justify-between animate-fade-in font-medium">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>{feedbackToast}</span>
          </div>
          <button onClick={() => setFeedbackToast(null)} className="text-emerald-600 hover:text-emerald-900 text-[11px] font-bold">Dismiss</button>
        </div>
      )}

      {/* Requisition Tab Filter Bar */}
      <div className="flex items-center justify-between gap-3 overflow-x-auto pb-1">
        <div className="flex items-center gap-2 shrink-0">
          {[
            { id: 'All', label: 'All Roles', count: shortlists.length },
            { id: 'REQ-1042', label: 'Senior Java & Spring Cloud Lead', count: 2 },
            { id: 'REQ-1043', label: 'React / AWS Frontend Architect', count: 2 },
            { id: 'REQ-1044', label: 'Lead Data Engineer', count: 1 },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setSelectedReqFilter(tab.id)}
              className={`text-xs font-bold px-3 py-1.5 rounded-xl transition cursor-pointer flex items-center gap-1.5 shrink-0 ${
                selectedReqFilter === tab.id
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-white dark:bg-[#0E171B] border border-gray-200 dark:border-slate-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-800'
              }`}
            >
              <span>{tab.label}</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                selectedReqFilter === tab.id ? 'bg-blue-700 text-white' : 'bg-gray-100 dark:bg-slate-800 text-gray-500'
              }`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        <div className="relative w-64 shrink-0 hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400" />
          <input
            type="text"
            placeholder="Search candidate by skill or name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 bg-white dark:bg-slate-950 border border-gray-200 dark:border-slate-700 rounded-lg text-xs text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Candidate Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredCandidates.length === 0 ? (
          <div className="col-span-2 bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl p-12 text-center text-xs text-gray-400 font-sans">
            No shortlisted candidates found for this requisition filter.
          </div>
        ) : (
          filteredCandidates.map((cand) => (
            <div
              key={cand.id}
              className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl p-5 shadow-xs flex flex-col justify-between gap-4 text-left transition hover:border-blue-300 dark:hover:border-blue-800"
            >
              <div>
                {/* Header Row */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className={`h-11 w-11 rounded-xl ${cand.avatarBg} flex items-center justify-center font-bold text-sm shrink-0 shadow-xs`}>
                      {cand.initials}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-bold text-gray-900 dark:text-white font-sans">
                          {cand.name}
                        </h3>
                        <span className="text-[10px] font-mono text-gray-400 dark:text-gray-500 bg-gray-100 dark:bg-slate-800 px-1.5 py-0.2 rounded font-bold">
                          {cand.id}
                        </span>
                      </div>
                      <p className="text-xs text-blue-600 dark:text-blue-400 font-medium mt-0.5">
                        {cand.reqTitle}
                      </p>
                      <p className="text-[10px] text-gray-400 font-mono">
                        Req #{cand.reqId} • {cand.location}
                      </p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 px-2 py-0.5 rounded-full font-mono block">
                      {cand.matchScore}% Match
                    </span>
                    <span className="text-[9.5px] font-bold text-gray-400 mt-1 block">
                      Score: {cand.assessmentScore}/100
                    </span>
                  </div>
                </div>

                {/* Candidate Specs pill row */}
                <div className="flex items-center gap-2 mt-3 flex-wrap text-[11px] text-gray-600 dark:text-gray-300 font-mono">
                  <span className="bg-gray-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                    XP: {cand.expYears} Yrs
                  </span>
                  <span className="bg-gray-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                    Visa: {cand.visaStatus}
                  </span>
                  <span className="bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400 px-2 py-0.5 rounded font-bold">
                    Rate: {cand.rate}
                  </span>
                </div>

                {/* Skills tags */}
                <div className="flex items-center gap-1.5 mt-3 flex-wrap">
                  {cand.skills.map((s, i) => (
                    <span key={i} className="text-[10px] font-medium bg-gray-50 dark:bg-slate-800/80 border border-gray-100 dark:border-slate-800 text-gray-700 dark:text-gray-300 px-2 py-0.5 rounded-md">
                      {s}
                    </span>
                  ))}
                </div>

                {/* Recruiter Evaluation note */}
                <div className="mt-3 p-3 bg-gray-50/70 dark:bg-slate-900/40 border border-gray-100 dark:border-slate-800 rounded-xl text-[11px] text-gray-600 dark:text-gray-300 leading-relaxed font-sans">
                  <strong className="text-gray-900 dark:text-white font-semibold">TA Screening Brief: </strong>
                  {cand.recruiterNotes}
                </div>

                {/* Scheduled Info if active */}
                {cand.status === 'Interview Scheduled' && (
                  <div className="mt-3 p-2.5 bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/60 rounded-xl flex items-center gap-2 text-xs text-blue-800 dark:text-blue-300 font-medium">
                    <Calendar className="h-4 w-4 text-blue-600 shrink-0" />
                    <span>Interview: <strong>{cand.scheduledTime}</strong></span>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-gray-100 dark:border-slate-800 flex items-center justify-between gap-2">
                {cand.status === 'Pending Review' ? (
                  <>
                    <button
                      onClick={() => handlePassCandidate(cand.id, cand.name)}
                      className="px-3 py-1.5 text-xs font-bold text-gray-500 hover:text-rose-600 dark:text-gray-400 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-xl transition cursor-pointer"
                    >
                      Pass on Profile
                    </button>

                    <button
                      onClick={() => setSchedulingCandidate(cand)}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2 rounded-xl shadow-xs transition flex items-center gap-1.5 cursor-pointer"
                    >
                      <Calendar className="h-3.5 w-3.5" />
                      Schedule Interview Round
                    </button>
                  </>
                ) : (
                  <div className="w-full flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                      <CheckCircle2 className="h-4 w-4" /> Interview Scheduled
                    </span>
                    <button
                      onClick={() => setSchedulingCandidate(cand)}
                      className="text-xs font-bold text-blue-600 hover:underline"
                    >
                      Reschedule
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* SCHEDULE INTERVIEW MODAL */}
      {schedulingCandidate && (
        <div 
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSchedulingCandidate(null)}
        >
          <div 
            className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl w-full max-w-lg p-6 shadow-2xl text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Calendar className="h-4.5 w-4.5 text-blue-600" />
                <h3 className="text-base font-bold text-gray-900 dark:text-white">
                  Schedule Interview: {schedulingCandidate.name}
                </h3>
              </div>
              <button onClick={() => setSchedulingCandidate(null)} className="text-gray-400 hover:text-gray-600">
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <form onSubmit={handleConfirmSchedule} className="py-4 space-y-4 text-xs">
              <div className="p-3 bg-gray-50/70 dark:bg-slate-900/40 border border-gray-100 dark:border-slate-800 rounded-xl">
                <p className="font-bold text-gray-900 dark:text-white">{schedulingCandidate.reqTitle}</p>
                <p className="text-[11px] text-gray-500 font-mono mt-0.5">Requisition #{schedulingCandidate.reqId} • Candidate ID {schedulingCandidate.id}</p>
              </div>

              <div>
                <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">Interview Round</label>
                <select
                  value={interviewType}
                  onChange={(e) => setInterviewType(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-gray-900 dark:text-white outline-none focus:ring-1 focus:ring-blue-500 font-sans"
                >
                  <option value="Round 2 Technical Deep-Dive">Round 2 Technical Deep-Dive</option>
                  <option value="System Architecture & Coding Evaluation">System Architecture & Coding Evaluation</option>
                  <option value="Hiring Manager Executive Fit">Hiring Manager Executive Fit</option>
                  <option value="Final Offer Alignment Discussion">Final Offer Alignment Discussion</option>
                </select>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">Target Date</label>
                  <select
                    value={interviewDate}
                    onChange={(e) => setInterviewDate(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-gray-900 dark:text-white outline-none focus:ring-1 focus:ring-blue-500 font-sans"
                  >
                    <option value="Today">Today</option>
                    <option value="Tomorrow">Tomorrow</option>
                    <option value="This Thursday">This Thursday</option>
                    <option value="This Friday">This Friday</option>
                    <option value="Next Monday">Next Monday</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">Time Slot (EST)</label>
                  <select
                    value={interviewTime}
                    onChange={(e) => setInterviewTime(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-gray-900 dark:text-white outline-none focus:ring-1 focus:ring-blue-500 font-sans"
                  >
                    <option value="10:00 AM">10:00 AM</option>
                    <option value="11:30 AM">11:30 AM</option>
                    <option value="2:00 PM">2:00 PM</option>
                    <option value="3:30 PM">3:30 PM</option>
                    <option value="4:30 PM">4:30 PM</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">Duration</label>
                  <select
                    value={interviewDuration}
                    onChange={(e) => setInterviewDuration(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-gray-900 dark:text-white outline-none focus:ring-1 focus:ring-blue-500 font-sans"
                  >
                    <option value="30 min">30 min</option>
                    <option value="45 min">45 min</option>
                    <option value="60 min">60 min</option>
                  </select>
                </div>
              </div>

              <div className="p-3 bg-blue-50/50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/40 rounded-xl flex items-center gap-2.5 text-gray-700 dark:text-gray-300 font-medium">
                <Video className="h-4 w-4 text-blue-600 shrink-0" />
                <span>Auto-generates Google Meet secure room link and attaches candidate resume.</span>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setSchedulingCandidate(null)}
                  className="px-4 py-2 border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-300 font-bold text-xs rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs"
                >
                  Confirm & Dispatch Invites
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}


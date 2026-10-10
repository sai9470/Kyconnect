import { useState } from 'react';
import { 
  Briefcase, 
  Check, 
  X, 
  Search, 
  Filter, 
  AlertCircle, 
  CheckCircle2, 
  Eye, 
  DollarSign, 
  Clock, 
  Users, 
  ArrowRight,
  ShieldAlert,
  FileText,
  RotateCcw
} from 'lucide-react';

interface RequisitionItem {
  id: string;
  title: string;
  department: string;
  submitter: string;
  hiringManager: string;
  type: string;
  location: string;
  proposedRate: string;
  capRate: string;
  rateCapStatus: 'Within Band' | 'Exceeds Cap';
  status: 'Pending Approval' | 'Approved' | 'Revision Requested';
  submittedDate: string;
  openSeats: number;
  skills: string[];
  description: string;
  rejectionReason?: string;
}

const INITIAL_REQS: RequisitionItem[] = [
  {
    id: 'REQ-1042',
    title: 'Senior Cloud DevOps Architect',
    department: 'Platform Engineering',
    submitter: 'Sarah Jenkins (TA Recruiter)',
    hiringManager: 'Marcus Vance (VP Cloud)',
    type: 'Contract (C2C)',
    location: 'Remote',
    proposedRate: '$85/hr',
    capRate: '$95/hr',
    rateCapStatus: 'Within Band',
    status: 'Pending Approval',
    submittedDate: 'Today, 09:30 AM',
    openSeats: 2,
    skills: ['AWS', 'Kubernetes', 'Terraform', 'CI/CD', 'Docker'],
    description: 'Lead multi-cloud migration and zero-trust security infrastructure for enterprise financial core platform.'
  },
  {
    id: 'REQ-1043',
    title: 'Principal React / Next.js Specialist',
    department: 'Frontend Experience',
    submitter: 'Amanda Smith (Lead Recruiter)',
    hiringManager: 'David Lee (Engineering Mgr)',
    type: 'Contract (C2C)',
    location: 'Austin, TX (Hybrid)',
    proposedRate: '$88/hr',
    capRate: '$80/hr',
    rateCapStatus: 'Exceeds Cap',
    status: 'Pending Approval',
    submittedDate: 'Yesterday, 04:15 PM',
    openSeats: 1,
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind', 'GraphQL'],
    description: 'High-performance web architecture lead to modernize core consumer talent dashboard.'
  },
  {
    id: 'REQ-1044',
    title: 'Lead Python / PySpark Data Engineer',
    department: 'Data & Analytics',
    submitter: 'Michael Chen (Tech Recruiter)',
    hiringManager: 'Jessica Wong (Head of Data)',
    type: 'Full Time',
    location: 'New York, NY',
    proposedRate: '$140k - $160k',
    capRate: '$165k',
    rateCapStatus: 'Within Band',
    status: 'Pending Approval',
    submittedDate: '2 days ago',
    openSeats: 1,
    skills: ['Python', 'Spark', 'Snowflake', 'dbt', 'Airflow'],
    description: 'Design petabyte-scale streaming pipelines and real-time candidate matchmaking telemetry data marts.'
  },
  {
    id: 'REQ-1039',
    title: 'Senior Java Microservices Engineer',
    department: 'Core Banking',
    submitter: 'Sarah Jenkins (TA Recruiter)',
    hiringManager: 'Robert Brown (Director)',
    type: 'Contract (C2C)',
    location: 'Reston, VA',
    proposedRate: '$75/hr',
    capRate: '$80/hr',
    rateCapStatus: 'Within Band',
    status: 'Approved',
    submittedDate: '4 days ago',
    openSeats: 3,
    skills: ['Java 17', 'Spring Boot', 'Kafka', 'PostgreSQL', 'AWS'],
    description: 'Architecting resilient transactional banking APIs and high-throughput settlement gateways.'
  },
  {
    id: 'REQ-1038',
    title: 'Cybersecurity Threat Hunter',
    department: 'InfoSec & Compliance',
    submitter: 'Amanda Smith (Lead Recruiter)',
    hiringManager: 'Sarah Jenkins',
    type: 'Contract (W2)',
    location: 'Remote',
    proposedRate: '$90/hr',
    capRate: '$85/hr',
    rateCapStatus: 'Exceeds Cap',
    status: 'Revision Requested',
    submittedDate: '5 days ago',
    openSeats: 1,
    skills: ['SOC', 'SIEM', 'Splunk', 'Zero Trust', 'Incident Response'],
    description: 'Perform real-time offensive posture audits and vendor security reviews.',
    rejectionReason: 'Proposed $90/hr exceeds InfoSec department cap of $85/hr. Align rate or provide VP waiver.'
  },
  {
    id: 'REQ-1035',
    title: 'Technical Product Manager',
    department: 'Talent Platform',
    submitter: 'Michael Chen (Tech Recruiter)',
    hiringManager: 'David Lee',
    type: 'Full Time',
    location: 'San Francisco, CA',
    proposedRate: '$150k - $170k',
    capRate: '$175k',
    rateCapStatus: 'Within Band',
    status: 'Approved',
    submittedDate: '1 week ago',
    openSeats: 1,
    skills: ['B2B SaaS', 'ATS Integrations', 'Roadmapping', 'Agile'],
    description: 'Drive multi-tenant staffing portal capabilities, VMS workflow roadmap, and recruiter analytics.'
  }
];

export default function EmployerJobs() {
  const [requisitions, setRequisitions] = useState<RequisitionItem[]>(INITIAL_REQS);
  const [activeTab, setActiveTab] = useState<'pending' | 'approved' | 'rejected'>('pending');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedReq, setSelectedReq] = useState<RequisitionItem | null>(null);
  
  // Rejection modal
  const [rejectModalReq, setRejectModalReq] = useState<RequisitionItem | null>(null);
  const [rejectReason, setRejectReason] = useState('');

  // Toast feedback
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  const showNotification = (msg: string) => {
    setActionNotice(msg);
    setTimeout(() => setActionNotice(null), 3500);
  };

  const handleApprove = (reqId: string) => {
    setRequisitions(prev => prev.map(r => {
      if (r.id === reqId) {
        return { ...r, status: 'Approved' };
      }
      return r;
    }));
    showNotification(`Requisition ${reqId} approved! Broadcasted to authorized staffing vendors.`);
    if (selectedReq?.id === reqId) {
      setSelectedReq(prev => prev ? { ...prev, status: 'Approved' } : null);
    }
  };

  const handleOpenRejectModal = (req: RequisitionItem) => {
    setRejectModalReq(req);
    setRejectReason(req.rateCapStatus === 'Exceeds Cap' 
      ? `Proposed rate ${req.proposedRate} exceeds enterprise cap of ${req.capRate}. Please adjust or request executive waiver.`
      : 'Please revise job requirements and alignment before resubmitting.'
    );
  };

  const handleConfirmReject = () => {
    if (!rejectModalReq) return;
    setRequisitions(prev => prev.map(r => {
      if (r.id === rejectModalReq.id) {
        return { 
          ...r, 
          status: 'Revision Requested', 
          rejectionReason: rejectReason 
        };
      }
      return r;
    }));
    showNotification(`Requisition ${rejectModalReq.id} returned for revision with feedback.`);
    setRejectModalReq(null);
    setRejectReason('');
    if (selectedReq?.id === rejectModalReq.id) {
      setSelectedReq(null);
    }
  };

  const filteredReqs = requisitions.filter(r => {
    const matchesTab = 
      activeTab === 'pending' ? r.status === 'Pending Approval' :
      activeTab === 'approved' ? r.status === 'Approved' :
      r.status === 'Revision Requested';

    const matchesSearch = 
      r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.submitter.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.department.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesTab && matchesSearch;
  });

  const pendingCount = requisitions.filter(r => r.status === 'Pending Approval').length;
  const approvedCount = requisitions.filter(r => r.status === 'Approved').length;
  const rejectedCount = requisitions.filter(r => r.status === 'Revision Requested').length;

  return (
    <div className="flex flex-col gap-5 animate-fade-in text-left" id="employer-jobs-root">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold font-sans tracking-tight text-gray-900 dark:text-white">
              Requisition Approvals & Governance
            </h2>
            <span className="text-[10px] bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 font-bold px-2 py-0.5 rounded-md border border-blue-200 dark:border-blue-900/60 font-mono">
              JOB CONTROLS
            </span>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-sans">
            Review, validate rate-caps, and approve company requisitions before broadcast to staffing vendors.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>Strict Rate Caps Active</span>
          </div>
        </div>
      </div>

      {/* Action Notification */}
      {actionNotice && (
        <div className="bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/60 text-blue-800 dark:text-blue-200 text-xs px-4 py-2.5 rounded-xl flex items-center justify-between animate-fade-in font-medium">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-blue-600 dark:text-blue-400 shrink-0" />
            <span>{actionNotice}</span>
          </div>
          <button onClick={() => setActionNotice(null)} className="text-blue-600 hover:text-blue-900 text-[11px] font-bold">Dismiss</button>
        </div>
      )}

      {/* Requisition Card Table Wrapper */}
      <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl shadow-xs overflow-hidden flex flex-col">
        {/* Navigation Tabs & Search Toolbar */}
        <div className="p-4 border-b border-gray-100 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-3 bg-gray-50/50 dark:bg-slate-900/30">
          {/* Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto">
            <button
              onClick={() => setActiveTab('pending')}
              className={`text-xs font-bold px-3 py-1.5 rounded-xl transition cursor-pointer flex items-center gap-1.5 shrink-0 ${
                activeTab === 'pending'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-white dark:bg-slate-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-slate-700 hover:bg-gray-50'
              }`}
            >
              <span>Pending Approvals</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                activeTab === 'pending' ? 'bg-blue-700 text-white' : 'bg-gray-200 dark:bg-slate-700 text-gray-700 dark:text-gray-300'
              }`}>
                {pendingCount}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('approved')}
              className={`text-xs font-bold px-3 py-1.5 rounded-xl transition cursor-pointer flex items-center gap-1.5 shrink-0 ${
                activeTab === 'approved'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-white dark:bg-slate-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-slate-700 hover:bg-gray-50'
              }`}
            >
              <span>Live & Approved</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                activeTab === 'approved' ? 'bg-blue-700 text-white' : 'bg-gray-200 dark:bg-slate-700 text-gray-700 dark:text-gray-300'
              }`}>
                {approvedCount}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('rejected')}
              className={`text-xs font-bold px-3 py-1.5 rounded-xl transition cursor-pointer flex items-center gap-1.5 shrink-0 ${
                activeTab === 'rejected'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-white dark:bg-slate-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-slate-700 hover:bg-gray-50'
              }`}
            >
              <span>Revisions Requested</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                activeTab === 'rejected' ? 'bg-blue-700 text-white' : 'bg-gray-200 dark:bg-slate-700 text-gray-700 dark:text-gray-300'
              }`}>
                {rejectedCount}
              </span>
            </button>
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search by req ID, title, or submitter..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 bg-white dark:bg-slate-950 border border-gray-200 dark:border-slate-700 rounded-lg text-xs text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Requisitions List */}
        <div className="divide-y divide-gray-100 dark:divide-slate-800">
          {filteredReqs.length === 0 ? (
            <div className="p-12 text-center text-xs text-gray-400 font-sans">
              No requisitions in this view.
            </div>
          ) : (
            filteredReqs.map((req) => (
              <div 
                key={req.id} 
                className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-gray-50/70 dark:hover:bg-slate-900/40 transition cursor-pointer"
                onClick={() => setSelectedReq(req)}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[10px] font-mono font-bold text-gray-400 dark:text-gray-500 bg-gray-100 dark:bg-slate-800 px-1.5 py-0.2 rounded">
                      {req.id}
                    </span>
                    <span className="text-[10.5px] font-bold text-blue-600 dark:text-blue-400">
                      {req.department}
                    </span>
                    <span className="text-[10.5px] text-gray-400 dark:text-gray-500 font-sans">
                      • Submitted {req.submittedDate}
                    </span>

                    {/* Rate Cap Badge */}
                    {req.rateCapStatus === 'Exceeds Cap' ? (
                      <span className="text-[10px] font-bold bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800/60 px-2 py-0.2 rounded-full flex items-center gap-1 font-mono">
                        <AlertCircle className="h-3 w-3" /> Exceeds Cap ({req.proposedRate} vs {req.capRate})
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60 px-2 py-0.2 rounded-full font-mono">
                        ✓ Rate Within Band
                      </span>
                    )}
                  </div>

                  <h3 className="text-sm font-bold text-gray-900 dark:text-white mt-1.5 font-sans">
                    {req.title}
                  </h3>

                  <div className="flex items-center gap-3 mt-1.5 text-xs text-gray-500 dark:text-gray-400 flex-wrap">
                    <span>{req.type}</span>
                    <span>•</span>
                    <span>{req.location}</span>
                    <span>•</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400 font-mono">{req.proposedRate}</span>
                    <span>•</span>
                    <span className="text-gray-400">HM: <strong className="text-gray-700 dark:text-gray-300 font-normal">{req.hiringManager}</strong></span>
                    <span>•</span>
                    <span className="text-gray-400">Seats: <strong className="text-gray-700 dark:text-gray-300 font-mono">{req.openSeats}</strong></span>
                  </div>

                  {req.rejectionReason && (
                    <div className="mt-2 text-[11px] bg-rose-50 dark:bg-rose-950/30 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-900/60 p-2 rounded-lg font-medium">
                      <strong>Revision Note:</strong> {req.rejectionReason}
                    </div>
                  )}
                </div>

                {/* Right side buttons */}
                <div 
                  className="flex items-center gap-2 shrink-0 md:self-center"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    onClick={() => setSelectedReq(req)}
                    className="p-1.5 text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg transition"
                    title="View Requisition Details"
                  >
                    <Eye className="h-4 w-4" />
                  </button>

                  {req.status === 'Pending Approval' && (
                    <>
                      <button
                        onClick={() => handleApprove(req.id)}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-3.5 py-1.5 rounded-lg shadow-xs transition flex items-center gap-1.5 cursor-pointer"
                      >
                        <Check className="h-3.5 w-3.5" /> Approve Requisition
                      </button>

                      <button
                        onClick={() => handleOpenRejectModal(req)}
                        className="bg-rose-50 hover:bg-rose-100 text-rose-700 dark:bg-rose-950/30 dark:hover:bg-rose-900/40 border border-rose-200 dark:border-rose-800 font-bold text-xs px-3 py-1.5 rounded-lg transition flex items-center gap-1.5 cursor-pointer"
                      >
                        <X className="h-3.5 w-3.5" /> Request Revision
                      </button>
                    </>
                  )}

                  {req.status === 'Approved' && (
                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 px-3 py-1.5 rounded-lg flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Live on Market
                    </span>
                  )}

                  {req.status === 'Revision Requested' && (
                    <button
                      onClick={() => handleApprove(req.id)}
                      className="bg-blue-50 hover:bg-blue-100 text-blue-700 dark:bg-blue-950/40 dark:hover:bg-blue-900/50 border border-blue-200 dark:border-blue-900/60 font-bold text-xs px-3 py-1.5 rounded-lg transition flex items-center gap-1 cursor-pointer"
                    >
                      <RotateCcw className="h-3 w-3" /> Re-Approve
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* DETAIL MODAL / DRAWER */}
      {selectedReq && (
        <div 
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelectedReq(null)}
        >
          <div 
            className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl w-full max-w-2xl max-h-[85vh] overflow-y-auto p-6 shadow-2xl text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between pb-4 border-b border-gray-100 dark:border-slate-800">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-gray-400 bg-gray-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                    {selectedReq.id}
                  </span>
                  <span className="text-xs font-bold text-blue-600 dark:text-blue-400">
                    {selectedReq.department}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mt-1">
                  {selectedReq.title}
                </h3>
              </div>
              <button 
                onClick={() => setSelectedReq(null)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 p-1 rounded-lg"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="py-4 space-y-4 text-xs">
              {/* Financial & Cap Specs */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-gray-50/70 dark:bg-slate-900/40 p-3.5 rounded-xl border border-gray-100 dark:border-slate-800 font-mono">
                <div>
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider block font-sans">Proposed Rate</span>
                  <span className="text-sm font-bold text-gray-900 dark:text-white">{selectedReq.proposedRate}</span>
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider block font-sans">Enterprise Cap</span>
                  <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">{selectedReq.capRate}</span>
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider block font-sans">Open Seats</span>
                  <span className="text-sm font-bold text-gray-900 dark:text-white">{selectedReq.openSeats}</span>
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider block font-sans">Employment</span>
                  <span className="text-sm font-bold text-gray-900 dark:text-white font-sans">{selectedReq.type}</span>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-gray-900 dark:text-white mb-1">Requisition Summary</h4>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed font-sans">{selectedReq.description}</p>
              </div>

              <div>
                <h4 className="font-bold text-gray-900 dark:text-white mb-1.5">Required Skills</h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedReq.skills.map((skill, i) => (
                    <span key={i} className="bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 font-bold text-[11px] px-2.5 py-1 rounded-md">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border-t border-gray-100 dark:border-slate-800 pt-3 text-[11.5px] text-gray-500 dark:text-gray-400 space-y-1">
                <p><strong>Submitted by:</strong> {selectedReq.submitter}</p>
                <p><strong>Assigned Hiring Manager:</strong> {selectedReq.hiringManager}</p>
                <p><strong>Location Model:</strong> {selectedReq.location}</p>
              </div>
            </div>

            {/* Modal footer actions */}
            <div className="pt-4 border-t border-gray-100 dark:border-slate-800 flex items-center justify-end gap-2.5">
              <button
                onClick={() => setSelectedReq(null)}
                className="px-4 py-2 border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-300 font-bold text-xs rounded-xl hover:bg-gray-50"
              >
                Close
              </button>

              {selectedReq.status === 'Pending Approval' && (
                <>
                  <button
                    onClick={() => {
                      handleOpenRejectModal(selectedReq);
                      setSelectedReq(null);
                    }}
                    className="px-4 py-2 bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300 border border-rose-200 dark:border-rose-900/60 font-bold text-xs rounded-xl hover:bg-rose-100"
                  >
                    Request Revision
                  </button>
                  <button
                    onClick={() => {
                      handleApprove(selectedReq.id);
                      setSelectedReq(null);
                    }}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs"
                  >
                    Approve & Publish to Vendors
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* REJECT / REVISION FEEDBACK MODAL */}
      {rejectModalReq && (
        <div 
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setRejectModalReq(null)}
        >
          <div 
            className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl w-full max-w-md p-6 shadow-2xl text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-slate-800">
              <h3 className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-1.5">
                <AlertCircle className="h-4 w-4 text-rose-600" />
                Request Revision: {rejectModalReq.id}
              </h3>
              <button onClick={() => setRejectModalReq(null)} className="text-gray-400 hover:text-gray-600">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="py-4">
              <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1.5">
                Feedback for Recruiter / Hiring Lead
              </label>
              <textarea
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                rows={4}
                className="w-full text-xs p-3 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-gray-900 dark:text-white outline-none focus:ring-1 focus:ring-rose-500 font-sans"
                placeholder="Specify rate cap adjustment, missing JD criteria, or budget authorization needed..."
              />
            </div>

            <div className="flex items-center justify-end gap-2">
              <button
                onClick={() => setRejectModalReq(null)}
                className="px-3.5 py-2 border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-300 text-xs font-bold rounded-xl"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmReject}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl shadow-xs"
              >
                Send Revision Notice
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


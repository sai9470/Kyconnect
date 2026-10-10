import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { StaffingCompany, Candidate, Job } from '../../types';
import { 
  Building2, 
  X, 
  Users, 
  Briefcase, 
  Bookmark, 
  UserCheck, 
  Plus, 
  Check, 
  Search, 
  MapPin, 
  ExternalLink,
  MessageSquare
} from 'lucide-react';
import VisaBadge from './VisaBadge';

interface CompanyDetailsModalProps {
  company: StaffingCompany | null;
  onClose: () => void;
  candidates: Candidate[];
  jobs: Job[];
  onSelectCandidate: (id: string) => void;
  onStartChat: (name: string, company: string) => void;
  companyConnections: Record<string, 'Connect' | 'Pending' | 'Connected'>;
  onConnectMember: (memberName: string) => void;
}

export const CompanyDetailsModal: React.FC<CompanyDetailsModalProps> = ({
  company,
  onClose,
  candidates,
  jobs,
  onSelectCandidate,
  onStartChat,
  companyConnections,
  onConnectMember
}) => {
  const [activeTab, setActiveTab] = useState<'team' | 'jobs' | 'hotlist'>('team');
  const [searchQuery, setSearchQuery] = useState('');

  if (!company) return null;

  const companyCandidates = candidates.filter(
    c => c.company.toLowerCase() === company.name.toLowerCase() || company.name.toLowerCase().includes(c.company.toLowerCase())
  );

  const companyJobs = jobs.filter(
    j => j.company.toLowerCase() === company.name.toLowerCase() || company.name.toLowerCase().includes(j.company.toLowerCase())
  );

  // Dynamic team members
  const teamMembers = [
    { name: 'Sanjay Sharma', role: 'Bench Sales Specialist', location: 'Reston, VA', connections: 1420 },
    { name: 'Pooja Reddy', role: 'Technical Recruiter', location: 'Plano, TX', connections: 890 },
    { name: 'Anil Kumar', role: 'Account Manager', location: 'Chicago, IL', connections: 2310 },
    { name: 'Deepak Verma', role: 'Lead Talent Sourcing', location: 'Fairfax, VA', connections: 1150 }
  ];

  return createPortal(
    <div className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm z-[99999] flex items-center justify-center p-4 text-left">
      <div className="bg-white dark:bg-[#0E171B] w-full max-w-3xl rounded-3xl overflow-hidden shadow-2xl border border-gray-100 dark:border-slate-800 transition flex flex-col max-h-[90vh]">
        {/* Modal Header Banner */}
        <div className="p-6 bg-linear-to-r from-blue-900 to-indigo-950 text-white relative">
          <button 
            type="button" 
            onClick={onClose} 
            className="absolute right-4 top-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-4">
            <div className={`h-16 w-16 rounded-2xl ${company.logoBg} font-black text-xl flex items-center justify-center shrink-0 border border-white/20 shadow-lg`}>
              {company.logoText}
            </div>

            <div>
              <h2 className="text-xl font-extrabold font-display tracking-tight text-white flex items-center gap-2">
                <span>{company.name}</span>
                <span className="text-[10px] font-mono uppercase bg-blue-500/30 text-blue-200 border border-blue-400/30 px-2 py-0.5 rounded-full">
                  Verified Partner
                </span>
              </h2>
              <p className="text-xs text-blue-200/90 mt-1 flex items-center gap-3 font-sans">
                <span>{company.teamCount} Recruiters & Marketers</span>
                <span>•</span>
                <span>{company.hotlistCount} Active Bench Consultants</span>
              </p>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex gap-2 mt-6 border-b border-white/10 pb-1">
            <button
              type="button"
              onClick={() => setActiveTab('team')}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition flex items-center gap-1.5 ${activeTab === 'team' ? 'bg-white text-gray-900 shadow-md' : 'text-blue-200 hover:bg-white/10'}`}
            >
              <Users className="h-3.5 w-3.5" />
              <span>Team Roster ({teamMembers.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('hotlist')}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition flex items-center gap-1.5 ${activeTab === 'hotlist' ? 'bg-white text-gray-900 shadow-md' : 'text-blue-200 hover:bg-white/10'}`}
            >
              <UserCheck className="h-3.5 w-3.5" />
              <span>Active Hotlists ({companyCandidates.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('jobs')}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition flex items-center gap-1.5 ${activeTab === 'jobs' ? 'bg-white text-gray-900 shadow-md' : 'text-blue-200 hover:bg-white/10'}`}
            >
              <Briefcase className="h-3.5 w-3.5" />
              <span>Job Requirements ({companyJobs.length})</span>
            </button>
          </div>
        </div>

        {/* Modal Body Content */}
        <div className="p-6 overflow-y-auto max-h-[60vh] space-y-4">
          {activeTab === 'team' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {teamMembers.map((member, idx) => {
                const connState = companyConnections[member.name] || 'Connect';
                return (
                  <div key={idx} className="p-4 rounded-2xl border border-gray-150 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-900/50 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-gray-900 dark:text-white truncate">{member.name}</h4>
                      <p className="text-[11px] text-gray-500 dark:text-gray-400 truncate mt-0.5">{member.role}</p>
                      <span className="text-[10px] text-gray-400 block mt-1">{member.location} • {member.connections} connections</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onConnectMember(member.name)}
                      disabled={connState === 'Connected'}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1 shrink-0 ${
                        connState === 'Connected' 
                          ? 'bg-emerald-100 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300'
                          : connState === 'Pending'
                          ? 'bg-amber-100 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300'
                          : 'bg-blue-600 hover:bg-blue-700 text-white shadow-xs'
                      }`}
                    >
                      {connState === 'Connected' ? (
                        <>
                          <Check className="h-3 w-3" />
                          <span>Connected</span>
                        </>
                      ) : connState === 'Pending' ? (
                        <span>Pending...</span>
                      ) : (
                        <>
                          <Plus className="h-3 w-3" />
                          <span>Connect</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          {activeTab === 'hotlist' && (
            <div className="space-y-3">
              {companyCandidates.length > 0 ? (
                companyCandidates.map(cand => (
                  <div key={cand.id} className="p-4 rounded-2xl border border-gray-150 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-xs font-bold text-gray-900 dark:text-white">{cand.jobTitle}</h4>
                        <VisaBadge status={cand.visaStatus} size="sm" />
                      </div>
                      <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-1">{cand.location} • {cand.experienceYears} Yrs Exp • Posted by {cand.postedBy}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => { onClose(); onSelectCandidate(cand.id); }}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-3 py-1.5 rounded-xl transition flex items-center gap-1 shrink-0"
                    >
                      <span>View</span>
                      <ExternalLink className="h-3 w-3" />
                    </button>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-gray-400 text-xs">
                  No active public bench hotlist candidates currently listed for {company.name}.
                </div>
              )}
            </div>
          )}

          {activeTab === 'jobs' && (
            <div className="space-y-3">
              {companyJobs.length > 0 ? (
                companyJobs.map(job => (
                  <div key={job.id} className="p-4 rounded-2xl border border-gray-150 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-between gap-3">
                    <div>
                      <h4 className="text-xs font-bold text-gray-900 dark:text-white">{job.title}</h4>
                      <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-1">{job.location} • Posted {job.datePosted}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onStartChat(company.name + ' Recruiter', company.name)}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-3 py-1.5 rounded-xl transition flex items-center gap-1 shrink-0"
                    >
                      <MessageSquare className="h-3 w-3" />
                      <span>Inquire Role</span>
                    </button>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-gray-400 text-xs">
                  No open job requirements currently listed for {company.name}.
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};

export default CompanyDetailsModal;

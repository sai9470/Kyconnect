import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Connection, Candidate, Job } from '../types';
import { 
  ArrowLeft, Building2, MessageSquare, Users, User, Bookmark, 
  ArrowUpRight, Check, Briefcase, FileText, Heart, Sliders, ShieldCheck, Share2
} from 'lucide-react';

interface RecruiterProfileModalProps {
  recruiter: Connection;
  candidates: Candidate[];
  jobs: Job[];
  onClose: () => void;
  onViewCandidateProfile: (candidateId: string) => void;
  onViewCompanyProfile: (companyName: string) => void;
  onStartChat: (name: string, company: string) => void;
  onToggleSaveCandidate: (id: string) => void;
  onOpenEditSettings?: () => void;
}

export default function RecruiterProfileModal({
  recruiter,
  candidates,
  jobs,
  onClose,
  onViewCandidateProfile,
  onViewCompanyProfile,
  onStartChat,
  onToggleSaveCandidate,
  onOpenEditSettings,
}: RecruiterProfileModalProps) {
  const isBSR = recruiter.role.toLowerCase().includes('bench') || recruiter.role.toLowerCase().includes('bsr');
  const tabs = isBSR ? ['Hotlist', 'Posts'] : ['Hotlist', 'Posts', 'Jobs'];
  
  const [activeTab, setActiveTab] = useState<string>('Hotlist');
  const [connectionsCount] = useState<number>(recruiter.connectionsCount || 684);

  // Filter candidates posted by this recruiter
  const hotlistCandidates = candidates.filter(
    c => c.postedBy.toLowerCase() === recruiter.name.toLowerCase()
  );

  const getDisplayCandidates = () => {
    if (hotlistCandidates.length > 0) return hotlistCandidates;
    const companyMatches = candidates.filter(c => c.company.toLowerCase() === recruiter.company.toLowerCase());
    if (companyMatches.length > 0) return companyMatches;
    return candidates.slice(0, 4);
  };

  const activeCandidates = getDisplayCandidates();

  // Filter jobs by matching company name
  const companyJobs = jobs.filter(
    j => j.company.toLowerCase() === recruiter.company.toLowerCase()
  );
  const displayJobs = companyJobs.length > 0 ? companyJobs : jobs.slice(0, 3);

  // Dynamic Posts for this recruiter
  const posts = [
    {
      id: 'post-1',
      text: `Hotlist update: We have highly qualified ${activeCandidates[0]?.jobTitle || 'Java Developer'} and ${activeCandidates[1]?.jobTitle || 'Full Stack Engineer'} available immediately for contract roles. Both hold verified work authorization, tier-1 technical screening, and 100% vetted references. Reach out for resume submittals!`,
      timestamp: '4 hours ago',
      likes: 14,
      comments: 3
    },
    {
      id: 'post-2',
      text: `Active marketing now: Candidate ${activeCandidates[2]?.id || 'CAND882'} (${activeCandidates[2]?.jobTitle || 'Cloud Architect'}) has completed technical assessment. Relocation ready and exceptional communication skills. Contact directly for submittal proposals.`,
      timestamp: '1 day ago',
      likes: 9,
      comments: 2
    }
  ];

  // Teammates list at their company
  const [teamMembers, setTeamMembers] = useState<Array<{ name: string; role: string; connected: boolean }>>([]);

  useEffect(() => {
    const baseNames = [
      { name: "David Stanley", role: "Technical Recruiter" },
      { name: "Gopi Chand Tirumala", role: "Senior Bench Sales" },
      { name: "Hari H", role: "Bench Sales Specialist" },
      { name: "Anoop Kumar", role: "Staffing Lead" },
      { name: "Kiran S.", role: "Account Director" }
    ];
    
    const filtered = baseNames.filter(b => b.name.toLowerCase() !== recruiter.name.toLowerCase());
    setTeamMembers(filtered.map(f => ({
      name: f.name,
      role: f.role,
      connected: Math.random() > 0.5
    })));
  }, [recruiter]);

  const handleToggleConnectMember = (name: string) => {
    setTeamMembers(prev => prev.map(m => {
      if (m.name === name) {
        return { ...m, connected: !m.connected };
      }
      return m;
    }));
  };

  const initials = recruiter.name.split(' ').map(n => n[0]).join('').substring(0, 2) || 'R';

  return createPortal(
    <div 
      className="fixed inset-0 z-[99999] flex flex-col md:flex-row bg-[#FAFBFD] dark:bg-[#0E171B] text-gray-900 dark:text-gray-100 font-sans select-none overflow-hidden animate-fade-in"
      id="recruiter-profile-overlay"
    >
      {/* LEFT SIDEBAR PANEL: Clean KyConnect Theme */}
      <div 
        className="w-full md:w-80 lg:w-[340px] shrink-0 bg-white dark:bg-[#0E171B] border-r border-gray-200 dark:border-slate-800 flex flex-col overflow-y-auto px-5 py-6 text-left shadow-xs"
        id="recruiter-profile-sidebar"
      >
        {/* Top Controls */}
        <div className="flex items-center justify-between mb-6" id="recruiter-modal-action-header">
          <button 
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-50 hover:bg-gray-100 dark:bg-slate-850 dark:hover:bg-slate-800 border border-gray-200 dark:border-slate-700 transition cursor-pointer text-gray-600 dark:text-gray-300"
            id="recruiter-back-btn"
            title="Go Back"
          >
            <ArrowLeft className="h-4.5 w-4.5" />
          </button>
          
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold tracking-wider uppercase text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/50 px-2.5 py-1 rounded-md border border-blue-200 dark:border-blue-900/50">
              {isBSR ? 'BSR Profile' : 'Recruiter Profile'}
            </span>
            {onOpenEditSettings && (
              <button
                onClick={onOpenEditSettings}
                className="flex items-center gap-1 text-[10px] font-bold text-gray-600 dark:text-slate-300 bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 px-2 py-1 rounded-md transition cursor-pointer"
                title="Edit this profile in Account Settings"
              >
                <Sliders className="h-3 w-3 text-blue-500" />
                <span>Edit</span>
              </button>
            )}
          </div>
        </div>

        {/* Profile Card Summary */}
        <div className="flex flex-col items-center justify-center text-center mt-2" id="recruiter-brief-card">
          <div className="relative mb-3.5">
            <div className="h-20 w-20 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-2xl shadow-sm">
              {initials}
            </div>
            {/* Active Status Badge */}
            <span className="absolute -bottom-1 -right-1 flex h-5 px-2 items-center justify-center rounded-full bg-emerald-600 border-2 border-white dark:border-[#0E171B] shadow-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-white mr-1" />
              <span className="text-[8px] font-bold text-white uppercase tracking-wider">Active</span>
            </span>
          </div>

          <h2 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">
            {recruiter.name}
          </h2>
          <p className="text-xs text-blue-600 dark:text-blue-400 font-semibold mt-0.5">
            {recruiter.role}
          </p>
          <p className="text-[11px] text-gray-500 dark:text-gray-400 font-medium mt-1">
            ⚡ {connectionsCount} connections
          </p>

          {/* Company Badge */}
          {recruiter.company && (
            <button
              onClick={() => onViewCompanyProfile(recruiter.company)}
              className="mt-3 px-3 py-1.5 rounded-lg bg-gray-50 hover:bg-gray-100 dark:bg-slate-850 dark:hover:bg-slate-800 border border-gray-200 dark:border-slate-800 text-gray-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
              title={`View ${recruiter.company} profile`}
            >
              <Building2 className="h-3.5 w-3.5 text-blue-500" />
              <span>{recruiter.company}</span>
              <ArrowUpRight className="h-3 w-3 opacity-60" />
            </button>
          )}
        </div>

        {/* Activity Overview: Clean Metric Grid */}
        <div className="mt-5 border-t border-gray-150 dark:border-slate-800 pt-4" id="recruiter-activity-box">
          <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-2.5">
            Activity Overview
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            <div className="bg-gray-50/80 dark:bg-slate-900/60 rounded-xl p-3 text-center border border-gray-150 dark:border-slate-800">
              <span className="text-xl font-bold text-blue-600 dark:text-blue-400 leading-tight">
                {activeCandidates.length}
              </span>
              <span className="text-[10px] text-gray-500 dark:text-gray-400 font-semibold uppercase tracking-wider mt-0.5 block">
                Hotlist Talent
              </span>
            </div>

            <div className="bg-gray-50/80 dark:bg-slate-900/60 rounded-xl p-3 text-center border border-gray-150 dark:border-slate-800">
              <span className="text-xl font-bold text-emerald-600 dark:text-emerald-400 leading-tight">
                {connectionsCount}
              </span>
              <span className="text-[10px] text-gray-500 dark:text-gray-400 font-semibold uppercase tracking-wider mt-0.5 block">
                Connections
              </span>
            </div>
          </div>
        </div>

        {/* Contact Recruiter CTA */}
        <div className="mt-4" id="recruiter-contact-cta-panel">
          <button
            onClick={() => onStartChat(recruiter.name, recruiter.company)}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-2.5 px-4 rounded-xl transition cursor-pointer flex items-center justify-center gap-2 shadow-xs"
            id="recruiter-contact-action-btn"
          >
            <MessageSquare className="h-4 w-4" />
            <span>Contact {recruiter.name.split(' ')[0]}</span>
          </button>
        </div>

        {/* People at Company Panel */}
        {recruiter.company && (
          <div className="mt-5 flex-1 flex flex-col min-h-[160px]" id="recruiter-teammates-box">
            <h3 className="text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2.5 flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5 text-blue-500" />
              <span>Team at {recruiter.company}</span>
            </h3>
            
            <div className="flex-1 overflow-y-auto space-y-2 max-h-[220px] pr-1">
              {teamMembers.map((member, idx) => {
                const memberInitials = member.name.split(' ').map(n => n[0]).join('').substring(0, 2);

                return (
                  <div 
                    key={idx} 
                    className="flex items-center justify-between p-2 rounded-lg bg-gray-50/60 dark:bg-slate-900/40 border border-gray-100 dark:border-slate-800/80 transition text-left"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="h-7 w-7 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 flex items-center justify-center font-bold text-[10px] uppercase shrink-0">
                        {memberInitials}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-gray-800 dark:text-gray-200 truncate leading-tight">
                          {member.name}
                        </p>
                        <p className="text-[10px] text-gray-400 dark:text-gray-500 truncate leading-none mt-0.5">
                          {member.role}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => handleToggleConnectMember(member.name)}
                      className={`h-6 px-2 text-[10px] font-bold rounded-md transition shrink-0 cursor-pointer ${
                        member.connected 
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/50'
                          : 'bg-blue-600 hover:bg-blue-700 text-white'
                      }`}
                    >
                      {member.connected ? 'Connected' : 'Connect'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

      </div>

      {/* RIGHT WORKSPACE AREA: Clean Content & Hotlist */}
      <div 
        className="flex-1 overflow-y-auto px-4 py-6 md:px-7 bg-[#FAFBFD] dark:bg-[#080E12] flex flex-col gap-5 text-left"
        id="recruiter-custom-workspace-pane"
      >
        {/* Navigation Tabs */}
        <div className="flex items-center justify-between border-b border-gray-200 dark:border-slate-800 pb-3" id="recruiter-tabs-navbar">
          <div className="flex gap-2">
            {tabs.map((tab) => {
              const isActive = activeTab === tab;
              const count = tab === 'Hotlist' ? activeCandidates.length : tab === 'Posts' ? posts.length : displayJobs.length;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer flex items-center gap-1.5 ${
                    isActive 
                      ? 'bg-blue-600 text-white shadow-xs' 
                      : 'bg-white dark:bg-[#0E171B] text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800 border border-gray-200 dark:border-slate-800'
                  }`}
                >
                  <span>{tab}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-semibold ${
                    isActive ? 'bg-white/20 text-white' : 'bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-400'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <span className="text-xs text-gray-500 dark:text-gray-400 hidden sm:inline font-medium">
            Represented by {recruiter.name}
          </span>
        </div>

        {/* TAB 1: HOTLIST CANDIDATES */}
        {activeTab === 'Hotlist' && (
          <div className="space-y-4" id="recruiter-hotlist-content">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-gray-900 dark:text-white">
                  Active Candidate Hotlist ({activeCandidates.length})
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                  Pre-screened technical talent ready for direct submittal and client interview scheduling.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3.5">
              {activeCandidates.map((candidate) => (
                <div 
                  key={candidate.id}
                  className="p-4 rounded-xl bg-white dark:bg-[#0E171B] border border-gray-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-slate-700 transition flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-2xs"
                  id={`hotlist-candidate-row-${candidate.id}`}
                >
                  <div className="space-y-2 flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/50 px-2 py-0.5 rounded border border-blue-200 dark:border-blue-900/40">
                        {candidate.id}
                      </span>
                      <h4 className="text-sm font-bold text-gray-900 dark:text-white truncate">
                        {candidate.jobTitle}
                      </h4>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900/40">
                        {candidate.visaStatus}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
                      <span>📍 {candidate.location}</span>
                      <span>•</span>
                      <span>⚡ {candidate.experienceYears} Yrs Experience</span>
                      <span>•</span>
                      <span>🕒 {candidate.timestamp}</span>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {candidate.skills.slice(0, 4).map((skill, sIdx) => (
                        <span 
                          key={sIdx}
                          className="text-[10px] font-medium px-2 py-0.5 rounded bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-slate-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                    <button
                      onClick={() => onToggleSaveCandidate(candidate.id)}
                      className={`p-2 rounded-lg border transition cursor-pointer ${
                        candidate.isSaved 
                          ? 'bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-900 text-blue-600' 
                          : 'bg-gray-50 hover:bg-gray-100 dark:bg-slate-850 dark:hover:bg-slate-800 border-gray-200 dark:border-slate-800 text-gray-400 hover:text-gray-600'
                      }`}
                      title="Save candidate"
                    >
                      <Bookmark className={`h-4 w-4 ${candidate.isSaved ? 'fill-current' : ''}`} />
                    </button>

                    <button
                      onClick={() => onViewCandidateProfile(candidate.id)}
                      className="px-3.5 py-2 text-xs font-bold rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition cursor-pointer shadow-2xs"
                    >
                      View Candidate Profile
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: POSTS */}
        {activeTab === 'Posts' && (
          <div className="space-y-4" id="recruiter-posts-content">
            <h3 className="text-sm font-bold text-gray-900 dark:text-white">
              Published Updates ({posts.length})
            </h3>
            
            <div className="space-y-3.5">
              {posts.map((post) => (
                <div 
                  key={post.id}
                  className="p-5 rounded-xl bg-white dark:bg-[#0E171B] border border-gray-200 dark:border-slate-800 shadow-2xs space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="h-8 w-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-xs">
                        {initials}
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-gray-900 dark:text-white">{recruiter.name}</h4>
                        <p className="text-[10px] text-gray-400 dark:text-gray-500">{post.timestamp} • Public</p>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-gray-700 dark:text-slate-300 leading-relaxed font-sans">
                    {post.text}
                  </p>

                  <div className="pt-2 border-t border-gray-100 dark:border-slate-850 flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
                    <span className="flex items-center gap-1">
                      <Heart className="h-3.5 w-3.5 text-rose-500" /> {post.likes} Likes
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageSquare className="h-3.5 w-3.5 text-blue-500" /> {post.comments} Comments
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: JOBS (FOR RECRUITER) */}
        {activeTab === 'Jobs' && (
          <div className="space-y-4" id="recruiter-jobs-content">
            <h3 className="text-sm font-bold text-gray-900 dark:text-white">
              Active Client Requirements ({displayJobs.length})
            </h3>

            <div className="space-y-3">
              {displayJobs.map((job) => (
                <div 
                  key={job.id}
                  className="p-4 rounded-xl bg-white dark:bg-[#0E171B] border border-gray-200 dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-2xs"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-xs font-bold text-gray-900 dark:text-white">{job.title}</h4>
                      <span className="text-[10px] font-semibold px-2 py-0.2 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400">
                        {job.status}
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-1">
                      {job.company} • 📍 {job.location} • {job.applications} Submissions
                    </p>
                  </div>

                  <button 
                    onClick={() => onStartChat(recruiter.name, recruiter.company)}
                    className="px-3 py-1.5 text-xs font-bold rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-900/60 hover:bg-blue-100 dark:hover:bg-blue-900/40 transition cursor-pointer"
                  >
                    Submit Candidate
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>,
    document.body
  );
}

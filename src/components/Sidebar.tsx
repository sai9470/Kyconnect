import { Plus, Search, Users, ShieldAlert, Briefcase, FileCheck, Bookmark, ChevronRight, Home, MessageSquare, UserCheck, User, GraduationCap, Shield, ShieldCheck, RefreshCw, Star, Lock, Globe, FileSpreadsheet, Building2, CreditCard, LayoutDashboard, Bell, Settings, BarChart3, HelpCircle, FolderLock, ClipboardList, Clock } from 'lucide-react';
import { ActiveTab, UserRole, SeekerSignupType } from '../types';
import { IntegrationPlaceholder } from '../ui';
import { useState } from 'react';

interface SidebarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  onPostJobClick: () => void;
  jobsCount: number;
  savedCount: number;
  connectionsCount?: number;
  currentRole: UserRole;
  seekerVerificationStatus?: 'Submitted' | 'Under Review' | 'Complete' | 'Incomplete';
  setSeekerVerificationStatus?: (status: 'Submitted' | 'Under Review' | 'Complete' | 'Incomplete') => void;
  verificationStatus?: 'Verified' | 'Pending Verification';
  seekerAssessmentsCompleted?: boolean;
  seekerSignupType?: SeekerSignupType;
}

export default function Sidebar({
  activeTab,
  setActiveTab,
  onPostJobClick,
  jobsCount,
  savedCount,
  connectionsCount = 52,
  currentRole,
  seekerVerificationStatus = 'Under Review',
  setSeekerVerificationStatus,
  verificationStatus = 'Pending Verification',
  seekerAssessmentsCompleted = false,
  seekerSignupType = 'own',
}: SidebarProps) {
  const [showAtsStub, setShowAtsStub] = useState(false);

  // Recruiter & Bench Sales Navigation Items
  const workspaceItems = [
    { id: 'home' as ActiveTab, label: 'Home', icon: Home, badge: null },
    { id: 'requests' as ActiveTab, label: 'Requests', icon: UserCheck, badge: 5 },
    { id: 'grow' as ActiveTab, label: 'My Network', icon: Users, badge: connectionsCount },
  ];

  const discoverItems = currentRole === 'Bench Sales' 
    ? [
        { id: 'search-jobs' as ActiveTab, label: 'Search Requirements', icon: Search, desc: 'Find active C2C/W2 jobs' },
        { id: 'companies' as ActiveTab, label: 'Staffing Companies', icon: ShieldAlert, desc: 'Browse agency partners' },
      ]
    : [
        { id: 'search' as ActiveTab, label: 'Search for Talent', icon: Search, desc: 'Find active candidates' },
        { id: 'companies' as ActiveTab, label: 'Staffing Companies', icon: ShieldAlert, desc: 'Browse agency partners' },
      ];

  const manageItems = currentRole === 'Bench Sales'
    ? [
        { id: 'jobs' as ActiveTab, label: 'My Hotlist', icon: Star, count: 2, subLabel: '✦ AI Recommended Jobs' },
        { id: 'applications' as ActiveTab, label: 'My Submissions', icon: FileCheck, count: 1 },
        { id: 'saved' as ActiveTab, label: 'My Saved Items', icon: Bookmark, count: savedCount },
      ]
    : [
        { id: 'jobs' as ActiveTab, label: 'My Jobs', icon: Briefcase, count: jobsCount },
        { id: 'applications' as ActiveTab, label: 'My Applicants', icon: Users, count: 5 },
        { id: 'saved' as ActiveTab, label: 'My Saved Items', icon: Bookmark, count: savedCount },
      ];

  // Job Seeker Navigation Items (Specific to Own Signup vs Bench Sales Signup)
  const seekerWorkspaceItems = seekerSignupType === 'bench-sales'
    ? [
        { 
          id: 'seeker-dashboard' as ActiveTab, 
          label: 'Dashboard', 
          icon: Home, 
          badgeText: !seekerAssessmentsCompleted ? 'Locked' : 'Applied Jobs', 
          badgeColor: !seekerAssessmentsCompleted ? 'gray' : 'blue',
          desc: !seekerAssessmentsCompleted ? 'Pass tests to unlock' : 'Only Applied Jobs tracker',
          isLocked: !seekerAssessmentsCompleted 
        },
        { 
          id: 'seeker-profile' as ActiveTab, 
          label: 'Profile Page', 
          icon: User, 
          badgeText: !seekerAssessmentsCompleted ? 'Locked' : null, 
          badgeColor: 'gray',
          desc: !seekerAssessmentsCompleted ? 'Pass tests to unlock' : 'Your Career Resume',
          isLocked: !seekerAssessmentsCompleted 
        },
        { 
          id: 'seeker-assessment' as ActiveTab, 
          label: 'Skill Assessments', 
          icon: GraduationCap, 
          badgeText: !seekerAssessmentsCompleted ? 'Required' : 'Passed ✓', 
          badgeColor: !seekerAssessmentsCompleted ? 'amber' : 'emerald',
          desc: !seekerAssessmentsCompleted ? 'Complete to unlock' : 'All tests passed',
          isLocked: false 
        },
        { 
          id: 'seeker-chats' as ActiveTab, 
          label: 'Recruiter Inquiries', 
          icon: MessageSquare, 
          badge: 3,
          badgeText: !seekerAssessmentsCompleted ? 'Locked' : null, 
          badgeColor: 'gray',
          desc: !seekerAssessmentsCompleted ? 'Pass tests to unlock' : 'Recruiter chats & inquiries',
          isLocked: !seekerAssessmentsCompleted 
        },
      ]
    : [
        { 
          id: 'seeker-dashboard' as ActiveTab, 
          label: 'Dashboard', 
          icon: Home, 
          badgeText: !seekerAssessmentsCompleted ? 'Locked' : null, 
          badgeColor: 'gray',
          desc: !seekerAssessmentsCompleted ? 'Pass tests to unlock' : 'Applied & recommended',
          isLocked: !seekerAssessmentsCompleted 
        },
        { 
          id: 'seeker-profile' as ActiveTab, 
          label: 'Profile Page', 
          icon: User, 
          badgeText: !seekerAssessmentsCompleted ? 'Locked' : null, 
          badgeColor: 'gray',
          desc: !seekerAssessmentsCompleted ? 'Pass tests to unlock' : 'Your Career Resume',
          isLocked: !seekerAssessmentsCompleted 
        },
        { 
          id: 'seeker-public-profile' as ActiveTab, 
          label: 'Public Profile', 
          icon: Globe, 
          badgeText: 'Live Web', 
          badgeColor: 'blue',
          desc: 'Open profile with InMail',
          isLocked: false 
        },
        { 
          id: 'seeker-placement' as ActiveTab, 
          label: 'Post-Placement', 
          icon: FileSpreadsheet, 
          badgeText: 'Active SOW', 
          badgeColor: 'emerald',
          desc: 'Timesheet, Payroll & HR POC',
          isLocked: false 
        },
        { 
          id: 'seeker-jobs' as ActiveTab, 
          label: 'Jobs', 
          icon: Briefcase, 
          badgeText: !seekerAssessmentsCompleted ? 'Locked' : null, 
          badgeColor: 'gray',
          desc: !seekerAssessmentsCompleted ? 'Pass tests to unlock' : 'Eligible positions for you',
          isLocked: !seekerAssessmentsCompleted 
        },
        { 
          id: 'seeker-assessment' as ActiveTab, 
          label: 'Skill Assessments', 
          icon: GraduationCap, 
          badgeText: !seekerAssessmentsCompleted ? 'Required' : 'Passed ✓', 
          badgeColor: !seekerAssessmentsCompleted ? 'amber' : 'emerald',
          desc: !seekerAssessmentsCompleted ? 'Complete to unlock' : 'All tests passed',
          isLocked: false 
        },
        { 
          id: 'seeker-chats' as ActiveTab, 
          label: 'Recruiter Inquiries', 
          icon: MessageSquare, 
          badge: 3,
          badgeText: !seekerAssessmentsCompleted ? 'Locked' : null, 
          badgeColor: 'gray',
          desc: !seekerAssessmentsCompleted ? 'Pass tests to unlock' : 'Recruiter chats & inquiries',
          isLocked: !seekerAssessmentsCompleted 
        },
      ];

  const employerAdminItems = [
    { id: 'employer-admin' as ActiveTab, label: 'Admin Dashboard', icon: LayoutDashboard, badge: null, desc: 'Pipeline & team metrics' },
    { id: 'employer-candidates' as ActiveTab, label: 'Candidate Approvals', icon: UserCheck, badge: 4, badgeColor: 'purple', desc: 'Approve & assign to bench' },
    { id: 'employer-jobs' as ActiveTab, label: 'Job Approvals', icon: Briefcase, badge: 3, desc: 'Review & approve jobs' },
    { id: 'employer-clients' as ActiveTab, label: 'Clients & Accounts', icon: Building2, desc: 'Account Admin directory' },
    { id: 'employer-team' as ActiveTab, label: 'Team & Seats', icon: Users, badge: null, badgeText: '12/15', badgeColor: 'emerald', desc: 'Manage user access' },
    { id: 'employer-subscription' as ActiveTab, label: 'Manage Subscription', icon: CreditCard, badgeText: 'Active', badgeColor: 'blue', desc: 'Plan & billing' },
  ];

  const hiringManagerItems = [
    { id: 'hiring-manager' as ActiveTab, label: 'Manager Dashboard', icon: UserCheck, badge: null, desc: 'Overview of roles' },
    { id: 'manager-shortlists' as ActiveTab, label: 'Review Shortlists', icon: FileCheck, badge: 4, desc: 'Candidates for review' },
    { id: 'manager-scorecards' as ActiveTab, label: 'Interviews & Scorecards', icon: MessageSquare, badge: 2, desc: 'Submit feedback' },
  ];

  const platformAdminItems = [
    { id: 'platform-admin' as ActiveTab, label: 'Platform Operations', icon: Shield, badge: null, desc: 'Health & metrics' },
    { id: 'admin-trust' as ActiveTab, label: 'Trust & Verification', icon: ShieldCheck, badge: 8, desc: 'ID & company verify' },
    { id: 'admin-disputes' as ActiveTab, label: 'Disputes & Moderation', icon: ShieldAlert, badge: 3, desc: 'Reported content' },
  ];

  const endClientItems = [
    { id: 'end-client' as ActiveTab, label: 'Client Dashboard', icon: LayoutDashboard, badge: null, desc: 'Reqs & vendor overview' },
    { id: 'client-reqs' as ActiveTab, label: 'Open Requisitions', icon: ClipboardList, badge: 5, desc: 'Active client reqs' },
    { id: 'client-vendors' as ActiveTab, label: 'Vendor Partners', icon: Building2, badge: null, desc: 'Approved staffing vendors' },
    { id: 'client-timesheets' as ActiveTab, label: 'Timesheets', icon: Clock, badge: 2, desc: 'Approve contractor hours' },
  ];

  const workspaceUtilityItems = [
    { id: 'notifications' as ActiveTab, label: 'Notifications', icon: Bell, badge: 4, desc: 'Alerts & activity' },
    { id: 'analytics' as ActiveTab, label: 'Analytics & Reports', icon: BarChart3, badge: null, desc: 'Pipeline metrics' },
    { id: 'documents' as ActiveTab, label: 'Documents Vault', icon: FolderLock, badge: null, desc: 'Contracts & I-9s' },
    { id: 'settings' as ActiveTab, label: 'Settings', icon: Settings, badge: null, desc: 'Preferences & theme' },
    { id: 'help' as ActiveTab, label: 'Help & Support', icon: HelpCircle, badge: null, desc: 'Guides & contact' },
  ];

  const renderSimpleNav = (title: string, items: any[]) => (
    <div className="bg-white dark:bg-[#0A1630] border border-slate-200 dark:border-[#1A2C4E] rounded-2xl p-2.5 shadow-sm transition-colors duration-250 flex flex-col gap-2">
      <div>
        <h3 className="font-mono font-bold text-[9px] uppercase tracking-wider text-slate-400 dark:text-[#64748B] mb-1 px-1">
          {title}
        </h3>
        <div className="flex flex-col gap-0.5 animate-fade-in">
          {items.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            const isLocked = item.isLocked;

            return (
              <button
                key={item.id}
                id={`sidebar-item-${item.id}`}
                onClick={() => {
                  if (isLocked) {
                    setActiveTab('seeker-assessment');
                  } else {
                    setActiveTab(item.id);
                  }
                }}
                className={`w-full flex items-center justify-between text-left py-1.25 pr-2 pl-1.5 border-l-2 rounded-r-lg cursor-pointer transition-all duration-150 group ${
                  isActive
                    ? 'bg-[#2445A6]/10 dark:bg-cyan-500/10 text-[#2445A6] dark:text-[#1DCBF2] border-[#2445A6] dark:border-[#1DCBF2] font-bold'
                    : isLocked
                    ? 'text-slate-400 dark:text-slate-500 border-transparent hover:bg-slate-100/50 dark:hover:bg-[#1A2C4E]/30'
                    : 'text-slate-700 dark:text-slate-300 border-transparent hover:bg-slate-100/80 dark:hover:bg-[#1A2C4E]/40 hover:text-[#0F172A] dark:hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <div className={`p-1 rounded-md transition-colors shrink-0 ${
                    isActive 
                      ? 'bg-[#2445A6]/15 dark:bg-cyan-500/20 text-[#2445A6] dark:text-[#1DCBF2]' 
                      : isLocked
                      ? 'bg-slate-100 dark:bg-[#1A2C4E]/60 text-slate-400'
                      : 'bg-slate-100 dark:bg-[#1A2C4E]/80 text-slate-500 dark:text-slate-400 group-hover:bg-[#2445A6]/10 dark:group-hover:bg-cyan-500/10 group-hover:text-[#2445A6] dark:group-hover:text-[#1DCBF2]'
                  }`}>
                    {isLocked ? <Lock className="h-3.5 w-3.5 text-slate-400" /> : <Icon className="h-3.5 w-3.5" />}
                  </div>
                  <div className="text-left min-w-0">
                    <span className={`text-[11.5px] block leading-tight truncate ${
                      isActive 
                        ? 'text-[#2445A6] dark:text-[#1DCBF2] font-bold' 
                        : isLocked 
                        ? 'text-slate-400 dark:text-slate-500 font-medium' 
                        : 'text-slate-700 dark:text-slate-300 font-medium group-hover:text-[#0F172A] dark:group-hover:text-white'
                    }`}>
                      {item.label}
                    </span>
                    {item.desc && (
                      <span className="text-[9px] text-slate-400 dark:text-slate-500 block leading-tight font-normal truncate">{item.desc}</span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  {item.badgeText && (
                    <span className={`text-[8.5px] font-mono font-bold px-1.5 py-0.2 rounded-full ${
                      item.badgeColor === 'emerald'
                        ? 'bg-emerald-100 dark:bg-emerald-950/60 text-[#059669] dark:text-[#10B981] border border-emerald-200 dark:border-emerald-800'
                        : item.badgeColor === 'amber'
                        ? 'bg-amber-100 dark:bg-amber-950/60 text-[#D97706] dark:text-[#EAB308] border border-amber-200 dark:border-amber-800'
                        : 'bg-slate-100 dark:bg-[#1A2C4E] text-slate-500 dark:text-slate-400'
                    }`}>
                      {item.badgeText}
                    </span>
                  )}
                  {item.badge !== null && item.badge !== undefined && item.badge > 0 && (
                    <span className={`text-[8.5px] font-mono font-bold px-1.5 py-0.2 rounded-full ${
                      isActive 
                        ? 'bg-[#2445A6] text-white shadow-xs' 
                        : 'bg-blue-50 dark:bg-blue-950 text-[#2445A6] dark:text-[#1DCBF2]'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                  <ChevronRight className={`h-3 w-3 text-slate-400 opacity-60 transition-transform ${isActive ? 'translate-x-0.5 text-[#2445A6] dark:text-[#1DCBF2]' : 'group-hover:translate-x-0.5'}`} />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  if (currentRole === 'Job Seeker') {
    return (
      <aside className="w-full lg:w-56 flex flex-col gap-2 shrink-0 select-none" id="left-sidebar">
        {renderSimpleNav('Candidate Workspace', seekerWorkspaceItems)}
        {renderSimpleNav('Workspace', workspaceUtilityItems)}
      </aside>
    );
  }

  if (currentRole === 'Employer Admin') {
    return (
      <aside className="w-full lg:w-56 flex flex-col gap-2 shrink-0 select-none" id="left-sidebar">
        {renderSimpleNav('Employer Workspace', employerAdminItems)}

        {/* Bench & Seats Status Widget */}
        <div className="bg-white dark:bg-[#0A1630] border border-slate-200 dark:border-[#1A2C4E] rounded-2xl p-3 shadow-xs flex flex-col gap-2 text-left">
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-mono font-bold text-slate-400 dark:text-[#64748B] uppercase tracking-wider">
              Seats & Bench
            </span>
            <span className="text-[9px] font-bold text-[#2445A6] dark:text-[#1DCBF2] font-mono">
              12/15 Used
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-lg bg-[#2445A6]/10 dark:bg-cyan-500/10 text-[#2445A6] dark:text-[#1DCBF2] border border-[#2445A6]/20 dark:border-cyan-500/20 flex items-center justify-center shrink-0">
              <UserCheck className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-bold text-slate-900 dark:text-white truncate">
                4 Candidates In Review
              </p>
              <p className="text-[9px] text-slate-400 truncate">
                Ready for Bench Assignment
              </p>
            </div>
          </div>
        </div>
        {renderSimpleNav('Workspace', workspaceUtilityItems)}
      </aside>
    );
  }

  if (currentRole === 'Hiring Manager') {
    return (
      <aside className="w-full lg:w-56 flex flex-col gap-2 shrink-0 select-none" id="left-sidebar">
        {renderSimpleNav('Manager Workspace', hiringManagerItems)}

        {/* Manager Pipeline Status Widget */}
        <div className="bg-white dark:bg-[#0A1630] border border-slate-200 dark:border-[#1A2C4E] rounded-2xl p-3 shadow-xs flex flex-col gap-2 text-left">
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-mono font-bold text-slate-400 dark:text-[#64748B] uppercase tracking-wider">
              Requisition Sync
            </span>
            <span className="text-[9px] font-bold text-[#2445A6] dark:text-[#1DCBF2] font-mono">
              3 Active
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-lg bg-[#2445A6]/10 dark:bg-[#1DCBF2]/10 text-[#2445A6] dark:text-[#1DCBF2] border border-[#2445A6]/20 dark:border-[#1DCBF2]/20 flex items-center justify-center shrink-0">
              <UserCheck className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-bold text-slate-900 dark:text-white truncate">
                Pre-Screens Cleared
              </p>
              <p className="text-[9px] text-slate-400 truncate">
                4 Shortlists in queue
              </p>
            </div>
          </div>
        </div>
        {renderSimpleNav('Workspace', workspaceUtilityItems)}
      </aside>
    );
  }

  if (currentRole === 'End Client') {
    return (
      <aside className="w-full lg:w-56 flex flex-col gap-2 shrink-0 select-none" id="left-sidebar">
        {renderSimpleNav('Client Workspace', endClientItems)}
        {renderSimpleNav('Workspace', workspaceUtilityItems)}
      </aside>
    );
  }

  if (currentRole === 'Platform Admin') {
    return (
      <aside className="w-full lg:w-56 flex flex-col gap-2 shrink-0 select-none" id="left-sidebar">
        {renderSimpleNav('Platform Workspace', platformAdminItems)}
        {renderSimpleNav('Workspace', workspaceUtilityItems)}
      </aside>
    );
  }

  return (
    <aside className="w-full lg:w-56 flex flex-col gap-2 shrink-0 select-none" id="left-sidebar">
      {/* Primary CTA (Post a Job or Onboard Candidate) */}
      <button
        onClick={() => {
          if (currentRole === 'Bench Sales') {
            setActiveTab('onboard-candidate');
          } else {
            onPostJobClick();
          }
        }}
        className={`w-full flex items-center justify-between font-sans font-extrabold text-xs px-3.5 py-2.5 rounded-xl shadow-md cursor-pointer transform active:scale-[0.98] transition-all text-white ${
          (currentRole === 'Bench Sales' ? activeTab === 'onboard-candidate' : activeTab === 'post-job')
            ? 'bg-[#1C388C] ring-2 ring-[#1DCBF2] font-black shadow-lg shadow-[#2445A6]/25'
            : 'bg-[#2445A6] hover:bg-[#1C388C]'
        }`}
        id="post-job-cta"
      >
        <span className="flex items-center gap-1.5 font-bold">
          <Plus className="h-3.5 w-3.5 stroke-[2.5]" />
          {currentRole === 'Bench Sales' ? 'Onboard Candidate' : 'Post a Job'}
        </span>
        <ChevronRight className="h-3.5 w-3.5 stroke-[2.5] opacity-80" />
      </button>

      {/* Unified Sidebar Panel */}
      <div className="bg-white dark:bg-[#0A1630] border border-slate-200 dark:border-[#1A2C4E] rounded-2xl p-2.5 shadow-sm transition-colors duration-250 flex flex-col gap-2" id="unified-sidebar-panel">
        
        {/* Workspace Section */}
        <div id="workspace-card-panel">
          <h3 className="font-mono font-bold text-[9px] uppercase tracking-wider text-slate-400 dark:text-[#64748B] mb-1 px-1">
            Workspace
          </h3>
          <div className="flex flex-col gap-0.5" id="workspace-navigation-list">
            {workspaceItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between text-left py-1.25 pr-2 pl-1.5 border-l-2 rounded-r-lg cursor-pointer transition-all duration-150 group ${
                    isActive
                      ? 'bg-[#2445A6]/10 dark:bg-cyan-500/10 text-[#2445A6] dark:text-[#1DCBF2] border-[#2445A6] dark:border-[#1DCBF2] font-bold'
                      : 'text-slate-700 dark:text-slate-300 border-transparent hover:bg-slate-100/80 dark:hover:bg-[#1A2C4E]/40 hover:text-[#0F172A] dark:hover:text-white'
                  }`}
                  id={`sidebar-item-${item.id}`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <div className={`p-1 rounded-md transition-colors shrink-0 ${
                      isActive 
                        ? 'bg-[#2445A6]/15 dark:bg-cyan-500/20 text-[#2445A6] dark:text-[#1DCBF2]' 
                        : 'bg-slate-100 dark:bg-[#1A2C4E]/80 text-slate-500 dark:text-slate-400 group-hover:bg-[#2445A6]/10 dark:group-hover:bg-cyan-500/10 group-hover:text-[#2445A6] dark:group-hover:text-[#1DCBF2]'
                    }`}>
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                    <span className={`text-[11.5px] truncate ${isActive ? 'text-[#2445A6] dark:text-[#1DCBF2] font-bold' : 'text-slate-700 dark:text-slate-300 font-medium group-hover:text-[#0F172A] dark:group-hover:text-white'}`}>
                      {item.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {'verificationBadge' in item && (item as any).verificationBadge && (
                      <span className={`text-[8.5px] font-mono font-extrabold px-1.5 py-0.5 rounded-md border ${
                        (item as any).verificationColor === 'emerald'
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 text-[#059669] dark:text-[#10B981] border-emerald-200/60 dark:border-emerald-800/60'
                          : 'bg-amber-50 dark:bg-amber-950/40 text-[#D97706] dark:text-[#EAB308] border-amber-200/60 dark:border-amber-800/60'
                      }`}>
                        {(item as any).verificationBadge}
                      </span>
                    )}
                    {item.badge !== null && item.badge > 0 && (
                      <span className={`text-[8.5px] font-mono font-bold px-1.5 py-0.2 rounded-full ${
                        isActive 
                          ? 'bg-[#2445A6] text-white shadow-xs' 
                          : 'bg-blue-50 dark:bg-blue-950 text-[#2445A6] dark:text-[#1DCBF2]'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                    <ChevronRight className={`h-3 w-3 text-slate-400 opacity-60 transition-transform ${isActive ? 'translate-x-0.5 text-[#2445A6] dark:text-[#1DCBF2]' : 'group-hover:translate-x-0.5'}`} />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-slate-100 dark:bg-[#1A2C4E]/60 my-0.5" />

        {/* Discover Section */}
        <div id="discover-card-panel">
          <h3 className="font-mono font-bold text-[9px] uppercase tracking-wider text-slate-400 dark:text-[#64748B] mb-1 px-1">
            Discover
          </h3>
          <div className="flex flex-col gap-0.5" id="discover-navigation-list">
            {discoverItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between text-left py-1.25 pr-2 pl-1.5 border-l-2 rounded-r-lg cursor-pointer transition-all duration-150 group ${
                    isActive
                      ? 'bg-[#2445A6]/10 dark:bg-cyan-500/10 text-[#2445A6] dark:text-[#1DCBF2] border-[#2445A6] dark:border-[#1DCBF2] font-bold'
                      : 'text-slate-700 dark:text-slate-300 border-transparent hover:bg-slate-100/80 dark:hover:bg-[#1A2C4E]/40 hover:text-[#0F172A] dark:hover:text-white'
                  }`}
                  id={`sidebar-item-${item.id}`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <div className={`p-1 rounded-md transition-colors shrink-0 ${
                      isActive 
                        ? 'bg-[#2445A6]/15 dark:bg-cyan-500/20 text-[#2445A6] dark:text-[#1DCBF2]' 
                        : 'bg-slate-100 dark:bg-[#1A2C4E]/80 text-slate-500 dark:text-slate-400 group-hover:bg-[#2445A6]/10 dark:group-hover:bg-cyan-500/10 group-hover:text-[#2445A6] dark:group-hover:text-[#1DCBF2]'
                    }`}>
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                    <div className="min-w-0">
                      <p className={`text-[11.5px] leading-tight truncate ${isActive ? 'text-[#2445A6] dark:text-[#1DCBF2] font-bold' : 'text-slate-700 dark:text-slate-300 font-medium group-hover:text-[#0F172A] dark:group-hover:text-white'}`}>
                        {item.label}
                      </p>
                      <p className="text-[9px] text-slate-400 dark:text-slate-500 leading-none mt-0.5 truncate">{item.desc}</p>
                    </div>
                  </div>
                  <ChevronRight className={`h-3 w-3 text-slate-400 opacity-60 transition-transform shrink-0 ${isActive ? 'translate-x-0.5 text-[#2445A6] dark:text-[#1DCBF2]' : 'group-hover:translate-x-0.5'}`} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-slate-100 dark:bg-[#1A2C4E]/60 my-0.5" />

        {/* Manage Section */}
        <div id="manage-card-panel">
          <h3 className="font-mono font-bold text-[9px] uppercase tracking-wider text-slate-400 dark:text-[#64748B] mb-1 px-1">
            Manage
          </h3>
          <div className="flex flex-col gap-0.5" id="manage-navigation-list">
            {manageItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between text-left py-1.25 pr-2 pl-1.5 border-l-2 rounded-r-lg cursor-pointer transition-all duration-150 group ${
                    isActive
                      ? 'bg-[#2445A6]/10 dark:bg-cyan-500/10 text-[#2445A6] dark:text-[#1DCBF2] border-[#2445A6] dark:border-[#1DCBF2] font-bold'
                      : 'text-slate-700 dark:text-slate-300 border-transparent hover:bg-slate-100/80 dark:hover:bg-[#1A2C4E]/40 hover:text-[#0F172A] dark:hover:text-white'
                  }`}
                  id={`sidebar-manage-${item.id}`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <div className={`p-1 rounded-md transition-colors shrink-0 ${
                      isActive 
                        ? 'bg-[#2445A6]/15 dark:bg-cyan-500/20 text-[#2445A6] dark:text-[#1DCBF2]' 
                        : 'bg-slate-100 dark:bg-[#1A2C4E]/80 text-slate-500 dark:text-slate-400 group-hover:bg-[#2445A6]/10 dark:group-hover:bg-cyan-500/10 group-hover:text-[#2445A6] dark:group-hover:text-[#1DCBF2]'
                    }`}>
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                    <div className="flex flex-col text-left min-w-0">
                      <span className={`text-[11.5px] leading-tight truncate ${isActive ? 'text-[#2445A6] dark:text-[#1DCBF2] font-bold' : 'text-slate-700 dark:text-slate-300 font-medium group-hover:text-[#0F172A] dark:group-hover:text-white'}`}>{item.label}</span>
                      {'subLabel' in item && item.subLabel && (
                        <span className="text-[8.5px] text-[#2445A6] dark:text-[#1DCBF2] font-normal leading-tight truncate">{item.subLabel}</span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {item.id === 'jobs' && (
                      <span className="text-[8px] font-mono font-bold text-[#2445A6] bg-[#2445A6]/10 dark:bg-cyan-500/20 px-1 py-0.2 rounded hidden xl:inline">
                        ● AI
                      </span>
                    )}
                    <span className={`text-[8.5px] font-mono font-bold px-1.5 py-0.2 rounded-full ${
                      item.count > 0 
                        ? 'bg-blue-100 dark:bg-[#1A2C4E] text-[#2445A6] dark:text-[#1DCBF2]' 
                        : 'bg-slate-100 dark:bg-[#1A2C4E] text-slate-500 dark:text-slate-400'
                    }`}>
                      {item.count}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Sleek Compact ATS Sync Card */}
      <div className="bg-gradient-to-tr from-slate-900 via-[#0B1528] to-blue-950 text-white rounded-xl p-2.5 shadow-sm border border-blue-900/40 relative overflow-hidden flex flex-col gap-1.5" id="premium-ad-card">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="bg-blue-500 text-white text-[7.5px] font-black tracking-wider px-1.5 py-0.2 rounded uppercase shrink-0">
              PRO
            </span>
            <span className="font-bold text-[10.5px] text-white tracking-tight truncate">
              Increase Placements 10x
            </span>
          </div>
        </div>
        <p className="text-[9px] text-blue-200/80 leading-tight">
          Sync your ATS to fetch candidate hotlists in minutes.
        </p>
        <button 
          type="button"
          onClick={() => setShowAtsStub(true)}
          className="w-full bg-white hover:bg-blue-50 text-blue-950 text-[10px] font-bold py-1 rounded-lg cursor-pointer transition shadow-xs text-center"
          id="sync-ats-profile-btn"
        >
          Sync ATS Profile
        </button>
        {showAtsStub && (
          <div className="mt-1" id="ats-sync-placeholder">
            <IntegrationPlaceholder
              name="ATS connector"
              description="ATS sync is a typed placeholder. Wire Greenhouse/Lever/Bullhorn when credentials are available."
              onDismiss={() => setShowAtsStub(false)}
            />
          </div>
        )}
      </div>

      {renderSimpleNav('Workspace', workspaceUtilityItems)}
    </aside>
  );
}

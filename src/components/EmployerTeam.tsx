import { useState, FormEvent } from 'react';
import { 
  Users, 
  Search, 
  Plus, 
  ShieldCheck, 
  Mail, 
  Filter, 
  X, 
  Check, 
  ShieldAlert, 
  CheckCircle2, 
  MoreVertical, 
  UserCheck, 
  Building2, 
  Key, 
  RotateCcw, 
  Trash2,
  Lock
} from 'lucide-react';

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  department: string;
  role: 'Recruiter' | 'Bench Sales Recruiter' | 'Account Admin' | 'Employer Admin' | 'Hiring Manager';
  status: 'Active' | 'Pending';
  admin: boolean;
  avatarColor: string;
  initials: string;
  permissions: {
    canApproveJobs: boolean;
    canViewRates: boolean;
    canChatCandidates: boolean;
    canExportEeo: boolean;
  };
}

const INITIAL_TEAM: TeamMember[] = [
  { 
    id: 'USR-01',
    name: 'Amanda Smith', 
    email: 'amanda.s@kyconnect.com', 
    department: 'Talent Acquisition',
    role: 'Employer Admin', 
    status: 'Active', 
    admin: true,
    avatarColor: 'bg-blue-600 text-white',
    initials: 'AS',
    permissions: { canApproveJobs: true, canViewRates: true, canChatCandidates: true, canExportEeo: true }
  },
  { 
    id: 'USR-02',
    name: 'Sarah Jenkins', 
    email: 'sarah.j@kyconnect.com', 
    department: 'Talent Acquisition',
    role: 'Recruiter', 
    status: 'Active', 
    admin: false,
    avatarColor: 'bg-emerald-600 text-white',
    initials: 'SJ',
    permissions: { canApproveJobs: false, canViewRates: true, canChatCandidates: true, canExportEeo: false }
  },
  { 
    id: 'USR-03',
    name: 'Surendra Kumar', 
    email: 'surendra@kyconnect.com', 
    department: 'Bench Sales & Enterprise Accounts',
    role: 'Bench Sales Recruiter', 
    status: 'Active', 
    admin: true,
    avatarColor: 'bg-gradient-to-tr from-blue-600 to-indigo-600 text-white',
    initials: 'SK',
    permissions: { canApproveJobs: true, canViewRates: true, canChatCandidates: true, canExportEeo: true }
  },
  { 
    id: 'USR-04',
    name: 'Rajesh Varma', 
    email: 'rajesh.v@kyconnect.com', 
    department: 'Bench Sales Operations',
    role: 'Bench Sales Recruiter', 
    status: 'Active', 
    admin: false,
    avatarColor: 'bg-amber-600 text-white',
    initials: 'RV',
    permissions: { canApproveJobs: false, canViewRates: true, canChatCandidates: true, canExportEeo: false }
  },
  { 
    id: 'USR-05',
    name: 'Elena Rostova', 
    email: 'elena.r@kyconnect.com', 
    department: 'Client Accounts & Alliances',
    role: 'Account Admin', 
    status: 'Active', 
    admin: false,
    avatarColor: 'bg-rose-600 text-white',
    initials: 'ER',
    permissions: { canApproveJobs: false, canViewRates: true, canChatCandidates: true, canExportEeo: false }
  },
  { 
    id: 'USR-06',
    name: 'Michael Chen', 
    email: 'm.chen@kyconnect.com', 
    department: 'Engineering Hiring',
    role: 'Hiring Manager', 
    status: 'Active', 
    admin: false,
    avatarColor: 'bg-indigo-600 text-white',
    initials: 'MC',
    permissions: { canApproveJobs: false, canViewRates: false, canChatCandidates: true, canExportEeo: false }
  },
  { 
    id: 'USR-07',
    name: 'David Lee', 
    email: 'd.lee@kyconnect.com', 
    department: 'Frontend Experience',
    role: 'Hiring Manager', 
    status: 'Active', 
    admin: false,
    avatarColor: 'bg-purple-600 text-white',
    initials: 'DL',
    permissions: { canApproveJobs: false, canViewRates: false, canChatCandidates: true, canExportEeo: false }
  },
  { 
    id: 'USR-08',
    name: 'Priya Sharma', 
    email: 'priya.s@kyconnect.com', 
    department: 'Talent Acquisition',
    role: 'Recruiter', 
    status: 'Active', 
    admin: false,
    avatarColor: 'bg-emerald-600 text-white',
    initials: 'PS',
    permissions: { canApproveJobs: false, canViewRates: true, canChatCandidates: true, canExportEeo: false }
  },
  { 
    id: 'USR-09',
    name: 'Lucas Martinez', 
    email: 'l.martinez@kyconnect.com', 
    department: 'Talent Acquisition',
    role: 'Recruiter', 
    status: 'Active', 
    admin: false,
    avatarColor: 'bg-blue-600 text-white',
    initials: 'LM',
    permissions: { canApproveJobs: false, canViewRates: true, canChatCandidates: true, canExportEeo: false }
  },
  { 
    id: 'USR-10',
    name: 'Sofia Garcia', 
    email: 'sofia.g@kyconnect.com', 
    department: 'Talent Acquisition',
    role: 'Recruiter', 
    status: 'Active', 
    admin: false,
    avatarColor: 'bg-indigo-600 text-white',
    initials: 'SG',
    permissions: { canApproveJobs: false, canViewRates: true, canChatCandidates: true, canExportEeo: false }
  },
  { 
    id: 'USR-11',
    name: 'Vikram Nair', 
    email: 'vikram.n@kyconnect.com', 
    department: 'Bench Sales Operations',
    role: 'Bench Sales Recruiter', 
    status: 'Active', 
    admin: false,
    avatarColor: 'bg-cyan-600 text-white',
    initials: 'VN',
    permissions: { canApproveJobs: false, canViewRates: true, canChatCandidates: true, canExportEeo: false }
  },
  { 
    id: 'USR-12',
    name: 'Marcus Vance', 
    email: 'marcus.v@kyconnect.com', 
    department: 'Platform Engineering',
    role: 'Hiring Manager', 
    status: 'Pending', 
    admin: false,
    avatarColor: 'bg-slate-600 text-white',
    initials: 'MV',
    permissions: { canApproveJobs: true, canViewRates: true, canChatCandidates: true, canExportEeo: false }
  }
];

export default function EmployerTeam() {
  const [team, setTeam] = useState<TeamMember[]>(INITIAL_TEAM);
  const [totalSeats] = useState(15);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<string>('All');

  // Invite Modal
  const [inviteModalOpen, setInviteModalOpen] = useState(false);
  const [inviteName, setInviteName] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteDept, setInviteDept] = useState('Talent Acquisition');
  const [inviteRole, setInviteRole] = useState<TeamMember['role']>('Recruiter');
  const [invitePermissions, setInvitePermissions] = useState({
    canApproveJobs: false,
    canViewRates: true,
    canChatCandidates: true,
    canExportEeo: false
  });

  // Edit Permissions Modal
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null);

  // Notification Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleSendInvite = (e: FormEvent) => {
    e.preventDefault();
    if (!inviteName.trim() || !inviteEmail.trim()) return;
    if (team.length >= totalSeats) {
      showToast('All 15 seats are currently utilized. Upgrade plan to add more seats.');
      return;
    }

    const initials = inviteName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
    const newMember: TeamMember = {
      id: `USR-${Math.floor(10 + Math.random() * 90)}`,
      name: inviteName,
      email: inviteEmail,
      department: inviteDept,
      role: inviteRole,
      status: 'Pending',
      admin: inviteRole === 'Employer Admin',
      avatarColor: 'bg-blue-600 text-white',
      initials: initials || 'TU',
      permissions: invitePermissions
    };

    setTeam(prev => [newMember, ...prev]);
    showToast(`Invitation dispatched to ${inviteEmail}. Seat allocated.`);
    setInviteModalOpen(false);
    setInviteName('');
    setInviteEmail('');
  };

  const handleResendInvite = (member: TeamMember) => {
    showToast(`Fresh activation link emailed to ${member.email}.`);
  };

  const handleRemoveMember = (id: string, name: string) => {
    if (confirm(`Remove ${name} and reclaim seat?`)) {
      setTeam(prev => prev.filter(m => m.id !== id));
      showToast(`User ${name} removed. 1 seat reclaimed.`);
    }
  };

  const handleSaveEditedPermissions = () => {
    if (!editingMember) return;
    setTeam(prev => prev.map(m => m.id === editingMember.id ? editingMember : m));
    showToast(`Permissions updated for ${editingMember.name}.`);
    setEditingMember(null);
  };

  const filteredTeam = team.filter(m => {
    const matchesSearch = 
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.department.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesRole = roleFilter === 'All' || m.role === roleFilter;
    const matchesStatus = statusFilter === 'All' || m.status === statusFilter;

    return matchesSearch && matchesRole && matchesStatus;
  });

  const seatsUsed = team.length;
  const seatsAvailable = Math.max(0, totalSeats - seatsUsed);
  const utilizationPercent = Math.round((seatsUsed / totalSeats) * 100);

  return (
    <div className="flex flex-col gap-5 animate-fade-in text-left" id="employer-team-root">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold font-sans tracking-tight text-gray-900 dark:text-white">
              Team & Seat Management
            </h2>
            <span className="text-[10px] bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 font-bold px-2 py-0.5 rounded-md border border-blue-200 dark:border-blue-900/60 font-mono">
              ACCESS CONTROL
            </span>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-sans">
            Manage recruiter seats, hiring manager permissions, and organizational governance roles.
          </p>
        </div>

        <button 
          onClick={() => setInviteModalOpen(true)}
          disabled={seatsAvailable === 0}
          className={`font-bold text-xs px-4 py-2.5 rounded-xl transition shadow-xs flex items-center gap-1.5 cursor-pointer select-none ${
            seatsAvailable > 0
              ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-500/10'
              : 'bg-gray-200 dark:bg-slate-800 text-gray-400 cursor-not-allowed'
          }`}
        >
          <Plus className="h-4 w-4" />
          Invite Team Member
        </button>
      </div>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs px-4 py-2.5 rounded-xl flex items-center justify-between animate-fade-in font-medium">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>{toastMessage}</span>
          </div>
          <button onClick={() => setToastMessage(null)} className="text-emerald-600 hover:text-emerald-900 text-[11px] font-bold">Dismiss</button>
        </div>
      )}

      {/* Seat Utilization Metric Banner */}
      <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl p-4.5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="h-11 w-11 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-900/60 flex items-center justify-center shrink-0">
            <Users className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-gray-900 dark:text-white font-sans">
                {seatsUsed} of {totalSeats} Enterprise Seats Used
              </span>
              <span className="text-[10.5px] font-bold text-emerald-600 dark:text-emerald-400 font-mono">
                ({seatsAvailable} available)
              </span>
            </div>
            <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
              Enterprise Pro Plan • Active seat allocation resets upon user deactivation.
            </p>
          </div>
        </div>

        {/* Progress meter bar */}
        <div className="w-full md:w-64 flex flex-col gap-1.5">
          <div className="flex justify-between text-[10px] font-mono font-bold text-gray-400 dark:text-gray-500">
            <span>Utilization</span>
            <span>{utilizationPercent}%</span>
          </div>
          <div className="w-full bg-gray-100 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
            <div 
              className={`h-2 rounded-full transition-all duration-300 ${
                utilizationPercent > 90 ? 'bg-amber-500' : 'bg-blue-600'
              }`} 
              style={{ width: `${utilizationPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Main Table Container */}
      <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl shadow-xs overflow-hidden flex flex-col">
        {/* Filters and search toolbar */}
        <div className="p-4 border-b border-gray-100 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-3 bg-gray-50/50 dark:bg-slate-900/30">
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search team members by name or email..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 bg-white dark:bg-slate-950 border border-gray-200 dark:border-slate-700 rounded-lg text-xs text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto">
            <span className="text-[11px] font-bold text-gray-400 dark:text-gray-500 flex items-center gap-1 shrink-0">
              <Filter className="h-3 w-3" /> Role:
            </span>
            {['All', 'Recruiter', 'Bench Sales Recruiter', 'Account Admin', 'Employer Admin', 'Hiring Manager'].map(role => (
              <button
                key={role}
                onClick={() => setRoleFilter(role)}
                className={`text-[11px] font-bold px-2.5 py-1 rounded-lg transition cursor-pointer shrink-0 ${
                  roleFilter === role
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-700'
                }`}
              >
                {role}
              </button>
            ))}
          </div>
        </div>

        {/* Member list */}
        <div className="divide-y divide-gray-100 dark:divide-slate-800">
          {filteredTeam.length === 0 ? (
            <div className="p-12 text-center text-xs text-gray-400 font-sans">
              No team members found matching your search.
            </div>
          ) : (
            filteredTeam.map((user) => (
              <div 
                key={user.id} 
                className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-gray-50/70 dark:hover:bg-slate-900/40 transition"
              >
                <div className="flex items-center gap-3">
                  <div className={`h-10 w-10 rounded-xl ${user.avatarColor} flex items-center justify-center font-bold text-xs shrink-0 shadow-xs`}>
                    {user.initials}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-bold text-gray-900 dark:text-white font-sans">{user.name}</p>
                      {user.admin && (
                        <span className="flex items-center gap-1 text-[10px] font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 px-1.5 py-0.2 rounded border border-blue-200 dark:border-blue-900/60 font-mono">
                          <ShieldCheck className="h-3 w-3" /> Admin
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1.5 mt-0.5 font-mono text-[11px]">
                      <Mail className="h-3 w-3 text-gray-400" /> {user.email}
                      <span className="text-gray-300 dark:text-gray-600">•</span>
                      <span className="font-sans text-gray-400">{user.department}</span>
                    </p>
                    <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                      <span className="text-[10px] font-bold text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                        {user.role}
                      </span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        user.status === 'Active' 
                          ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400' 
                          : 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400'
                      }`}>
                        {user.status === 'Active' ? 'Active User' : 'Pending Invite'}
                      </span>

                      {/* Permissions indicators */}
                      {user.permissions.canApproveJobs && (
                        <span className="text-[9px] bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 px-1.5 py-0.2 rounded font-mono">
                          Req Approval
                        </span>
                      )}
                      {user.permissions.canExportEeo && (
                        <span className="text-[9px] bg-purple-50 dark:bg-purple-950/30 text-purple-600 dark:text-purple-400 px-1.5 py-0.2 rounded font-mono">
                          EEO Export
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 sm:self-center">
                  {user.status === 'Pending' && (
                    <button
                      onClick={() => handleResendInvite(user)}
                      className="text-[11px] font-bold text-amber-600 hover:text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 px-2.5 py-1 rounded-lg transition cursor-pointer flex items-center gap-1"
                    >
                      <RotateCcw className="h-3 w-3" /> Resend Invite
                    </button>
                  )}

                  <button 
                    onClick={() => setEditingMember(user)}
                    className="text-[11px] font-bold text-blue-600 dark:text-blue-400 hover:underline bg-blue-50/50 dark:bg-blue-950/30 px-2.5 py-1 rounded-lg border border-blue-100 dark:border-blue-900/40 cursor-pointer"
                  >
                    Edit Permissions
                  </button>

                  <button 
                    onClick={() => handleRemoveMember(user.id, user.name)}
                    className="text-[11px] font-bold text-rose-600 dark:text-rose-400 hover:underline px-2 py-1 cursor-pointer"
                    title="Remove user & reclaim seat"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* INVITE MEMBER MODAL */}
      {inviteModalOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setInviteModalOpen(false)}
        >
          <div 
            className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl w-full max-w-lg p-6 shadow-2xl text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-slate-800">
              <h3 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <Users className="h-4.5 w-4.5 text-blue-600" />
                Invite Team Member (1 Seat Allocation)
              </h3>
              <button onClick={() => setInviteModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <form onSubmit={handleSendInvite} className="py-4 space-y-4 text-xs">
              <div>
                <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="E.g. Jordan Blake"
                  value={inviteName}
                  onChange={(e) => setInviteName(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-gray-900 dark:text-white outline-none focus:ring-1 focus:ring-blue-500 font-sans"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">Corporate Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="jordan.b@kyconnect.com"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-gray-900 dark:text-white outline-none focus:ring-1 focus:ring-blue-500 font-sans"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">Role Type</label>
                  <select
                    value={inviteRole}
                    onChange={(e: any) => setInviteRole(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-gray-900 dark:text-white outline-none focus:ring-1 focus:ring-blue-500 font-sans"
                  >
                    <option value="Recruiter">Recruiter (Job Sourcing & Client Submittals)</option>
                    <option value="Bench Sales Recruiter">Bench Sales Recruiter (Marketing Talent & Hotlists)</option>
                    <option value="Account Admin">Account Admin (Client Companies & MSAs)</option>
                    <option value="Employer Admin">Employer Admin (Company-wide Approvals & Seats)</option>
                    <option value="Hiring Manager">Hiring Manager (Interviews & Shortlists)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">Department</label>
                  <select
                    value={inviteDept}
                    onChange={(e) => setInviteDept(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-gray-900 dark:text-white outline-none focus:ring-1 focus:ring-blue-500 font-sans"
                  >
                    <option value="Talent Acquisition">Talent Acquisition</option>
                    <option value="Platform Engineering">Platform Engineering</option>
                    <option value="Core Banking">Core Banking</option>
                    <option value="Data & Analytics">Data & Analytics</option>
                    <option value="Legal & Compliance">Legal & Compliance</option>
                  </select>
                </div>
              </div>

              {/* Permissions Checklist */}
              <div className="border border-gray-100 dark:border-slate-800 rounded-xl p-3 bg-gray-50/50 dark:bg-slate-900/30 space-y-2">
                <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider font-mono">
                  Assigned Seat Privileges
                </span>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={invitePermissions.canApproveJobs}
                    onChange={(e) => setInvitePermissions(p => ({ ...p, canApproveJobs: e.target.checked }))}
                    className="rounded text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-gray-700 dark:text-gray-300 font-medium">Direct Requisition Approval (Bypass Admin Review)</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={invitePermissions.canViewRates}
                    onChange={(e) => setInvitePermissions(p => ({ ...p, canViewRates: e.target.checked }))}
                    className="rounded text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-gray-700 dark:text-gray-300 font-medium">View Bill / Pay Rates & Margins</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={invitePermissions.canChatCandidates}
                    onChange={(e) => setInvitePermissions(p => ({ ...p, canChatCandidates: e.target.checked }))}
                    className="rounded text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-gray-700 dark:text-gray-300 font-medium">Direct Candidate In-App Messaging</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={invitePermissions.canExportEeo}
                    onChange={(e) => setInvitePermissions(p => ({ ...p, canExportEeo: e.target.checked }))}
                    className="rounded text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-gray-700 dark:text-gray-300 font-medium">Export EEO-1 & OFCCP Compliance Logs</span>
                </label>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setInviteModalOpen(false)}
                  className="px-4 py-2 border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-300 font-bold text-xs rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs"
                >
                  Send Invitation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDIT ROLE & PERMISSIONS MODAL */}
      {editingMember && (
        <div 
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setEditingMember(null)}
        >
          <div 
            className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl w-full max-w-md p-6 shadow-2xl text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-slate-800">
              <h3 className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <Key className="h-4 w-4 text-blue-600" />
                Edit Access: {editingMember.name}
              </h3>
              <button onClick={() => setEditingMember(null)} className="text-gray-400 hover:text-gray-600">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="py-4 space-y-4 text-xs">
              <div>
                <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">Assigned Role</label>
                <select
                  value={editingMember.role}
                  onChange={(e: any) => setEditingMember(prev => prev ? { ...prev, role: e.target.value, admin: e.target.value === 'Employer Admin' } : null)}
                  className="w-full p-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-gray-900 dark:text-white outline-none focus:ring-1 focus:ring-blue-500 font-sans"
                >
                  <option value="Recruiter">Recruiter (Job Sourcing & Client Submittals)</option>
                  <option value="Bench Sales Recruiter">Bench Sales Recruiter (Marketing Talent & Hotlists)</option>
                  <option value="Account Admin">Account Admin (Client Companies & MSAs)</option>
                  <option value="Employer Admin">Employer Admin (Company-wide Approvals & Seats)</option>
                  <option value="Hiring Manager">Hiring Manager (Interviews & Shortlists)</option>
                </select>
              </div>

              <div className="space-y-2 border border-gray-100 dark:border-slate-800 rounded-xl p-3 bg-gray-50/50 dark:bg-slate-900/30">
                <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider font-mono">Privileges</span>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingMember.permissions.canApproveJobs}
                    onChange={(e) => setEditingMember(prev => prev ? {
                      ...prev,
                      permissions: { ...prev.permissions, canApproveJobs: e.target.checked }
                    } : null)}
                    className="rounded text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-gray-700 dark:text-gray-300">Direct Requisition Approval</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingMember.permissions.canViewRates}
                    onChange={(e) => setEditingMember(prev => prev ? {
                      ...prev,
                      permissions: { ...prev.permissions, canViewRates: e.target.checked }
                    } : null)}
                    className="rounded text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-gray-700 dark:text-gray-300">View Bill / Pay Rates & Margins</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingMember.permissions.canChatCandidates}
                    onChange={(e) => setEditingMember(prev => prev ? {
                      ...prev,
                      permissions: { ...prev.permissions, canChatCandidates: e.target.checked }
                    } : null)}
                    className="rounded text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-gray-700 dark:text-gray-300">Direct Candidate Messaging</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingMember.permissions.canExportEeo}
                    onChange={(e) => setEditingMember(prev => prev ? {
                      ...prev,
                      permissions: { ...prev.permissions, canExportEeo: e.target.checked }
                    } : null)}
                    className="rounded text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-gray-700 dark:text-gray-300">Export Compliance / EEO Logs</span>
                </label>
              </div>
            </div>

            <div className="pt-3 border-t border-gray-100 dark:border-slate-800 flex items-center justify-end gap-2">
              <button
                onClick={() => setEditingMember(null)}
                className="px-3.5 py-2 border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-300 text-xs font-bold rounded-xl"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveEditedPermissions}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-xs"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


import { Home, Briefcase, FileCheck, ShieldAlert, BarChart, ChevronRight } from 'lucide-react';

export default function EndClientDashboard() {
  return (
    <div className="flex flex-col gap-5 animate-fade-in text-left">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-display text-gray-900 dark:text-white">Client Program Workspace</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Manage vendor programs, review submissions, and approve timesheets.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition shadow-md shadow-blue-500/10 flex items-center gap-1.5">
          <Briefcase className="h-4 w-4" />
          Create Requirement
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Open Reqs', value: '14', icon: Briefcase, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20' },
          { label: 'Active Vendors', value: '6', icon: ShieldAlert, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
          { label: 'Submissions', value: '42', icon: FileCheck, color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-900/20' },
          { label: 'Spend (MTD)', value: '$124k', icon: BarChart, color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-900/20' }
        ].map((stat, i) => (
          <div key={i} className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl p-5 shadow-sm flex items-center gap-4">
            <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
              <stat.icon className="h-6 w-6" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
              <p className="text-[11px] text-gray-500 dark:text-gray-400 font-semibold uppercase tracking-wider">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden flex flex-col h-full">
          <div className="p-4 border-b border-gray-100 dark:border-slate-800 flex justify-between items-center bg-gray-50/50 dark:bg-slate-900/30">
            <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <ShieldAlert className="h-4 w-4 text-emerald-500" />
              Vendor Performance
            </h3>
          </div>
          <div className="flex flex-col gap-0 divide-y divide-gray-100 dark:divide-slate-800">
            {[
              { name: 'Techsol Enterprises', tier: 'Tier 1', subs: 18, starts: 4 },
              { name: 'Vanguard IT', tier: 'Tier 1', subs: 12, starts: 3 },
              { name: 'Acetech Group', tier: 'Tier 2', subs: 8, starts: 1 },
            ].map((vendor, i) => (
              <div key={i} className="p-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-slate-900/40 transition">
                <div>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">{vendor.name}</p>
                  <span className="text-[10px] font-bold text-blue-600 bg-blue-50 dark:bg-blue-900/30 px-2 py-0.5 rounded mt-1 inline-block">
                    {vendor.tier}
                  </span>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500">Subs: {vendor.subs}</p>
                  <p className="text-xs text-emerald-600 font-bold">Starts: {vendor.starts}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden flex flex-col h-full">
          <div className="p-4 border-b border-gray-100 dark:border-slate-800 flex justify-between items-center bg-gray-50/50 dark:bg-slate-900/30">
            <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <FileCheck className="h-4 w-4 text-blue-500" />
              Pending Timesheets
            </h3>
            <button className="text-[11px] font-bold text-blue-600 hover:underline">Approve All</button>
          </div>
          <div className="flex flex-col gap-0 divide-y divide-gray-100 dark:divide-slate-800">
            {[
              { name: 'Arjun K.', role: 'Data Engineer', hours: '40.0', vendor: 'Techsol', amount: '$4,200' },
              { name: 'Priya M.', role: 'React Dev', hours: '38.5', vendor: 'Vanguard', amount: '$3,850' },
              { name: 'James T.', role: 'PM', hours: '40.0', vendor: 'Acetech', amount: '$4,800' },
            ].map((ts, i) => (
              <div key={i} className="p-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-slate-900/40 transition">
                <div>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">{ts.name}</p>
                  <p className="text-[10px] text-gray-500 mt-0.5">{ts.role} • {ts.vendor}</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right hidden sm:block">
                    <p className="text-xs font-bold text-gray-900 dark:text-white">{ts.hours} hrs</p>
                    <p className="text-[10px] text-gray-400">{ts.amount}</p>
                  </div>
                  <button className="bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 text-[11px] font-bold px-3 py-1.5 rounded-lg transition">
                    Approve
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

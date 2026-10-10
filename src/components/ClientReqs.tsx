import { Briefcase, Search, Plus, Filter } from 'lucide-react';

export default function ClientReqs() {
  return (
    <div className="flex flex-col gap-5 animate-fade-in text-left">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-display text-gray-900 dark:text-white">Requirements Intake</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Manage and distribute requirements to preferred vendors.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition shadow-md shadow-blue-500/10 flex items-center gap-1.5">
          <Plus className="h-4 w-4" />
          New Requirement
        </button>
      </div>

      <div className="bg-white dark:bg-[#0A1630] border border-gray-100 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden flex flex-col h-full">
        <div className="p-4 border-b border-gray-100 dark:border-slate-800 flex justify-between items-center bg-gray-50/50 dark:bg-slate-900/30">
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search reqs..." 
              className="w-full pl-9 pr-4 py-2 bg-white dark:bg-slate-950 border border-gray-200 dark:border-slate-700 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>
          <button className="text-xs font-bold text-gray-500 hover:text-gray-900 flex items-center gap-1">
            <Filter className="h-3 w-3" />
            Filter
          </button>
        </div>
        <div className="flex flex-col gap-0 divide-y divide-gray-100 dark:divide-slate-800">
          {[
            { id: 'REQ-8821', title: 'Data Engineer (Python/Snowflake)', vendors: 3, subs: 12, status: 'Active' },
            { id: 'REQ-8822', title: 'React Developer', vendors: 4, subs: 25, status: 'Active' },
            { id: 'REQ-8820', title: 'Project Manager', vendors: 2, subs: 5, status: 'On Hold' },
            { id: 'REQ-8823', title: 'Senior Java Backend', vendors: 5, subs: 18, status: 'Active' },
            { id: 'REQ-8824', title: 'DevSecOps Engineer', vendors: 3, subs: 8, status: 'Active' },
            { id: 'REQ-8825', title: 'UI/UX Lead', vendors: 4, subs: 22, status: 'Active' },
            { id: 'REQ-8826', title: 'Cloud Data Architect', vendors: 2, subs: 3, status: 'On Hold' },
            { id: 'REQ-8827', title: 'Android Developer', vendors: 3, subs: 15, status: 'Active' },
            { id: 'REQ-8828', title: 'iOS Swift Engineer', vendors: 4, subs: 19, status: 'Active' },
            { id: 'REQ-8829', title: 'Business Systems Analyst', vendors: 2, subs: 6, status: 'On Hold' },
            { id: 'REQ-8830', title: 'Machine Learning Engineer', vendors: 5, subs: 21, status: 'Active' }
          ].map((req, i) => (
            <div key={i} className="p-4 flex flex-col sm:flex-row justify-between gap-4 hover:bg-gray-50 dark:hover:bg-slate-900/40 transition cursor-pointer">
              <div>
                <p className="text-sm font-bold text-gray-900 dark:text-white">{req.title} <span className="text-gray-400 font-normal text-xs ml-2">#{req.id}</span></p>
                <div className="flex items-center gap-3 mt-2">
                  <span className="text-[10px] font-medium text-gray-500">Released to {req.vendors} vendors</span>
                  <span className="text-[10px] font-medium text-gray-500">•</span>
                  <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400">{req.subs} Submissions</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  req.status === 'Active' ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20' : 'bg-amber-50 text-amber-600 dark:bg-amber-900/20'
                }`}>
                  {req.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

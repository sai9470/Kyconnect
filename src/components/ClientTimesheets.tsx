import React, { useEffect, useState } from 'react';
import { Search, Filter, Clock, Check, X, Calendar } from 'lucide-react';
import { resources } from '../api';
import { useToast } from '../ui';

export default function ClientTimesheets() {
  const toast = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [timesheets, setTimesheets] = useState([
    { id: 'TS-2026-08-01', consultant: 'Ravi Kumar', vendor: 'Techsol Enterprises', period: 'Jul 24 - Jul 30', hours: 40, status: 'Pending Approval' },
    { id: 'TS-2026-08-02', consultant: 'Sarah Jenkins', vendor: 'Apex Partners', period: 'Jul 24 - Jul 30', hours: 42.5, status: 'Pending Approval' },
    { id: 'TS-2026-08-03', consultant: 'Michael Chen', vendor: 'Vanguard IT', period: 'Jul 24 - Jul 30', hours: 38, status: 'Pending Approval' },
    { id: 'TS-2026-08-04', consultant: 'Amanda Smith', vendor: 'Global Staffing', period: 'Jul 24 - Jul 30', hours: 40, status: 'Approved' },
    { id: 'TS-2026-08-05', consultant: 'David Lee', vendor: 'Cloud Experts', period: 'Jul 24 - Jul 30', hours: 45, status: 'Approved' },
    { id: 'TS-2026-08-06', consultant: 'Jessica Wong', vendor: 'Innovate Solutions', period: 'Jul 24 - Jul 30', hours: 32, status: 'Rejected' },
  ]);

  useEffect(() => {
    void resources
      .timesheets()
      .then((rows) => {
        if (!rows?.length) return;
        setTimesheets(
          rows.map((r: any) => ({
            id: r.id,
            consultant: r.user_id,
            vendor: 'Workspace',
            period: r.week_ending || 'Current week',
            hours: r.hours,
            status: r.status === 'Submitted' ? 'Pending Approval' : r.status,
          })),
        );
      })
      .catch(() => undefined);
  }, []);

  const decide = async (id: string, status: string) => {
    try {
      await resources.approveTimesheet(id, status);
    } catch {
      /* local update still applies */
    }
    setTimesheets((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
    toast.push(`Timesheet ${status}`, 'success');
  };

  const filtered = timesheets.filter(t => t.consultant.toLowerCase().includes(searchTerm.toLowerCase()) || t.vendor.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="flex flex-col gap-5 animate-fade-in text-left">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-display text-gray-900 dark:text-white">Timesheet Approvals</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Review and approve consultant timesheets for invoicing.</p>
        </div>
      </div>

      <div className="bg-white dark:bg-[#0A1630] border border-gray-100 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden flex flex-col h-full">
        <div className="p-4 border-b border-gray-100 dark:border-slate-800 flex justify-between items-center bg-gray-50/50 dark:bg-slate-900/30">
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search consultant or vendor..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white dark:bg-slate-950 border border-gray-200 dark:border-slate-700 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>
          <button className="text-xs font-bold text-gray-500 hover:text-gray-900 flex items-center gap-1">
            <Filter className="h-3 w-3" />
            Filter
          </button>
        </div>
        
        <div className="flex flex-col gap-0 divide-y divide-gray-100 dark:divide-slate-800">
          {filtered.map((ts, i) => (
            <div key={i} className="p-4 flex flex-col sm:flex-row justify-between gap-4 hover:bg-gray-50 dark:hover:bg-slate-900/40 transition">
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 rounded-full bg-blue-50 dark:bg-slate-800 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900 dark:text-white">{ts.consultant}</h4>
                  <p className="text-xs text-gray-500 mt-0.5">{ts.vendor}</p>
                  <div className="flex items-center gap-3 mt-2 text-[11px] font-bold text-gray-500">
                    <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {ts.period}</span>
                    <span className="text-gray-300 dark:text-slate-700">•</span>
                    <span className="text-gray-800 dark:text-gray-200">{ts.hours} Hours Logged</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                {ts.status === 'Pending Approval' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => void decide(ts.id, 'Approved')}
                      className="bg-emerald-50 hover:bg-emerald-100 text-emerald-600 dark:bg-emerald-900/20 dark:hover:bg-emerald-900/40 border border-emerald-200 dark:border-emerald-800 px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5"
                    >
                      <Check className="h-3.5 w-3.5" /> Approve
                    </button>
                    <button
                      type="button"
                      onClick={() => void decide(ts.id, 'Rejected')}
                      className="bg-rose-50 hover:bg-rose-100 text-rose-600 dark:bg-rose-900/20 dark:hover:bg-rose-900/40 border border-rose-200 dark:border-rose-800 px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5"
                    >
                      <X className="h-3.5 w-3.5" /> Reject
                    </button>
                  </>
                ) : (
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                    ts.status === 'Approved' ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400' : 'bg-rose-50 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400'
                  }`}>
                    {ts.status}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { AlertOctagon, Search, Filter, AlertCircle, MessageSquare } from 'lucide-react';

export default function AdminDisputes() {
  const [searchTerm, setSearchTerm] = useState('');

  const disputes = [
    { id: 'DSP-8801', reporter: 'Client: Apex Partners', against: 'Vendor: Global Staffing', reason: 'Candidate Misrepresentation', status: 'Open', date: '2 hours ago' },
    { id: 'DSP-8802', reporter: 'Vendor: Techsol Ent.', against: 'Client: Vanguard IT', reason: 'Unpaid Timesheet Invoice', status: 'Open', date: '1 day ago' },
    { id: 'DSP-8803', reporter: 'Candidate: Ravi K.', against: 'Vendor: Cloud Experts', reason: 'Unresponsive Recruiter', status: 'Investigating', date: '2 days ago' },
    { id: 'DSP-8804', reporter: 'System Guard', against: 'User: John Doe', reason: 'Spam Messages Detected', status: 'Resolved', date: '4 days ago' },
    { id: 'DSP-8805', reporter: 'Client: Secure IT', against: 'Candidate: Jane Smith', reason: 'Interview No-Show', status: 'Resolved', date: '5 days ago' },
    { id: 'DSP-8806', reporter: 'Vendor: Innovate Sol.', against: 'Client: DataWorks Sol.', reason: 'Contract Dispute', status: 'Resolved', date: '1 week ago' },
  ];

  const filtered = disputes.filter(d => d.reporter.toLowerCase().includes(searchTerm.toLowerCase()) || d.against.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="flex flex-col gap-5 animate-fade-in text-left">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-display text-gray-900 dark:text-white">Disputes & Moderation</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Review reported content, resolve disputes, and manage platform safety.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-2">
        <div className="bg-white dark:bg-[#0A1630] p-5 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm flex flex-col">
          <span className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Open Disputes</span>
          <p className="text-3xl font-black text-rose-600 dark:text-rose-400">2</p>
          <p className="text-xs text-gray-500 mt-1">Requires immediate attention</p>
        </div>
        <div className="bg-white dark:bg-[#0A1630] p-5 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm flex flex-col">
          <span className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Investigating</span>
          <p className="text-3xl font-black text-amber-600 dark:text-amber-400">1</p>
          <p className="text-xs text-gray-500 mt-1">Pending party responses</p>
        </div>
        <div className="bg-white dark:bg-[#0A1630] p-5 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm flex flex-col">
          <span className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Resolved (30d)</span>
          <p className="text-3xl font-black text-emerald-600 dark:text-emerald-400">14</p>
          <p className="text-xs text-gray-500 mt-1">Successfully closed cases</p>
        </div>
      </div>

      <div className="bg-white dark:bg-[#0A1630] border border-gray-100 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden flex flex-col h-full">
        <div className="p-4 border-b border-gray-100 dark:border-slate-800 flex justify-between items-center bg-gray-50/50 dark:bg-slate-900/30">
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search reports..." 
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
          {filtered.map((disp, i) => (
            <div key={i} className="p-4 flex flex-col sm:flex-row justify-between gap-4 hover:bg-gray-50 dark:hover:bg-slate-900/40 transition">
              <div className="flex items-start gap-4">
                <div className={`h-10 w-10 rounded-full flex items-center justify-center shrink-0 ${
                  disp.status === 'Open' ? 'bg-rose-50 text-rose-600 dark:bg-rose-900/30' : 
                  disp.status === 'Investigating' ? 'bg-amber-50 text-amber-600 dark:bg-amber-900/30' : 
                  'bg-gray-100 text-gray-500 dark:bg-slate-800'
                }`}>
                  {disp.status === 'Resolved' ? <MessageSquare className="h-5 w-5" /> : <AlertOctagon className="h-5 w-5" />}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-2">
                    {disp.reason}
                  </h4>
                  <div className="flex items-center gap-2 mt-1.5 text-xs text-gray-600 dark:text-gray-400 font-medium">
                    <span className="text-rose-600 dark:text-rose-400">{disp.reporter}</span>
                    <span className="text-gray-400">reported</span>
                    <span className="text-blue-600 dark:text-blue-400">{disp.against}</span>
                  </div>
                  <div className="mt-2 flex gap-3 text-[10px] font-bold text-gray-400 uppercase tracking-wide">
                    <span>ID: {disp.id}</span>
                    <span>{disp.date}</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                  disp.status === 'Open' ? 'bg-rose-50 text-rose-600 dark:bg-rose-900/30 border border-rose-200 dark:border-rose-800' : 
                  disp.status === 'Investigating' ? 'bg-amber-50 text-amber-600 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-800' : 
                  'bg-gray-100 text-gray-500 dark:bg-slate-800 border border-gray-200 dark:border-slate-700'
                }`}>
                  {disp.status}
                </span>
                {disp.status !== 'Resolved' && (
                  <button className="text-xs font-bold text-blue-600 hover:underline">Review Case</button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

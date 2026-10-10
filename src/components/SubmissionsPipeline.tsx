import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Filter, 
  Briefcase, 
  ChevronRight, 
  Calendar, 
  UserCheck, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Building, 
  DollarSign, 
  ArrowRight,
  X
} from 'lucide-react';
import { Job, SubmittalCycle } from '../types';
import SubmittalRoadmapView from './SubmittalRoadmapView';
import { INITIAL_SUBMITTAL_CYCLES, DEFAULT_ONBOARDING_PHASES } from '../data/mockSubmittals';

interface SubmissionsPipelineProps {
  jobs?: Job[];
}

export default function SubmissionsPipeline({ jobs }: SubmissionsPipelineProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [selectedSubmittal, setSelectedSubmittal] = useState<SubmittalCycle | null>(null);

  // Unified submittal cycles state
  const [localSubmittals, setLocalSubmittals] = useState<SubmittalCycle[]>(() => {
    return INITIAL_SUBMITTAL_CYCLES;
  });

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Submitted': 
        return <span className="bg-blue-50 text-blue-600 dark:bg-blue-900/30 text-[10px] font-bold px-2 py-0.5 rounded-full border border-blue-200 dark:border-blue-900">Submitted</span>;
      case 'Client Review': 
        return <span className="bg-purple-50 text-purple-600 dark:bg-purple-900/30 text-[10px] font-bold px-2 py-0.5 rounded-full border border-purple-200 dark:border-purple-900">Client Review</span>;
      case 'Scheduled':
      case 'Interview': 
        return <span className="bg-amber-50 text-amber-600 dark:bg-amber-900/30 text-[10px] font-bold px-2 py-0.5 rounded-full border border-amber-200 dark:border-amber-900">Interview Round</span>;
      case 'Offer': 
        return <span className="bg-indigo-50 text-indigo-600 dark:bg-indigo-900/30 text-[10px] font-bold px-2 py-0.5 rounded-full border border-indigo-200 dark:border-indigo-900">Offer Extended</span>;
      case 'Placed':
      case 'Joined': 
        return <span className="bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-900 flex items-center gap-1"><CheckCircle className="inline h-3 w-3"/>Placed</span>;
      case 'Rejected': 
        return <span className="bg-rose-50 text-rose-600 dark:bg-rose-900/30 text-[10px] font-bold px-2 py-0.5 rounded-full border border-rose-200 dark:border-rose-900 flex items-center gap-1"><XCircle className="inline h-3 w-3"/>Closed</span>;
      default: 
        return <span className="bg-gray-50 text-gray-600 dark:bg-slate-800 text-[10px] font-bold px-2 py-0.5 rounded-full">{status}</span>;
    }
  };

  const filtered = localSubmittals.filter(s => 
    s.candidateName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.jobTitle.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.clientCompany.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleUpdateSubmittal = (updated: SubmittalCycle) => {
    setLocalSubmittals(prev => prev.map(s => s.id === updated.id ? updated : s));
    setSelectedSubmittal(updated);
    showToast('Submittal progression updated in pipeline.');
  };

  return (
    <div className="flex flex-col gap-6 animate-fade-in text-left font-sans select-none" id="submissions-pipeline-panel">
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-[99999] bg-[#0F172A] border border-gray-800 text-white text-xs font-bold py-3 px-5 rounded-xl shadow-2xl flex items-center gap-2.5 animate-slide-in">
          <div className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl sm:text-2xl font-black font-display text-gray-950 dark:text-white">
              Submission Pipeline & Engagements
            </h2>
            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-900/50">
              Unified Roadmap
            </span>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Track hotlist submittals, rounds, compensation margins, and client onboarding milestones.
          </p>
        </div>

        {/* Counters */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-xl px-3.5 py-1.5 text-center shadow-xs">
            <span className="text-[10px] uppercase font-bold text-gray-400">Total</span>
            <p className="text-sm font-black text-gray-900 dark:text-white font-mono">{localSubmittals.length}</p>
          </div>
          <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/40 rounded-xl px-3.5 py-1.5 text-center shadow-xs">
            <span className="text-[10px] uppercase font-bold text-emerald-600 dark:text-emerald-400">Placed</span>
            <p className="text-sm font-black text-emerald-600 dark:text-emerald-400 font-mono">
              {localSubmittals.filter(s => s.status === 'Placed' || s.currentStageIndex === 4).length}
            </p>
          </div>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl p-4 shadow-xs flex items-center gap-3">
        <div className="relative flex-1">
          <Search className="h-4 w-4 text-gray-400 absolute left-3 top-2.5 pointer-events-none" />
          <input 
            type="text"
            placeholder="Search candidate, job requisition, client company, or Submittal ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl pl-9 pr-4 py-2 text-xs text-gray-900 dark:text-white focus:outline-none focus:border-blue-500 font-sans"
          />
        </div>
      </div>

      {/* If submittal roadmap is opened inline or in pane */}
      {selectedSubmittal ? (
        <div className="flex flex-col gap-4 animate-fade-in">
          <SubmittalRoadmapView
            submittal={selectedSubmittal}
            onUpdateSubmittal={handleUpdateSubmittal}
            perspective="bench_sales"
            onBackToList={() => setSelectedSubmittal(null)}
          />
        </div>
      ) : (
        /* Submissions Table / List */
        <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-2xl shadow-xs overflow-hidden">
          <div className="p-4 border-b border-gray-100 dark:border-slate-800/80 bg-gray-50/50 dark:bg-slate-900/40 flex items-center justify-between text-xs font-bold text-gray-500 dark:text-gray-400">
            <span>All Candidate Submittal Cycles ({filtered.length})</span>
            <span className="text-[11px] font-normal text-gray-400">Click any row to open the 5-Stage Roadmap & Onboarding</span>
          </div>

          <div className="flex flex-col divide-y divide-gray-100 dark:divide-slate-800">
            {filtered.map((sub) => (
              <div 
                key={sub.id} 
                onClick={() => setSelectedSubmittal(sub)}
                className="p-4 flex flex-col sm:flex-row justify-between gap-4 hover:bg-blue-50/30 dark:hover:bg-slate-900/40 transition-all cursor-pointer group"
              >
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-black text-sm shrink-0 shadow-xs">
                    {sub.candidateName.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-gray-900 dark:text-white flex items-center gap-2">
                      {sub.candidateName}
                      {getStatusBadge(sub.status)}
                      <span className="text-[10px] font-mono font-bold text-gray-400 dark:text-gray-500">
                        ({sub.id})
                      </span>
                    </h4>
                    <div className="flex items-center gap-2.5 mt-1 text-xs text-gray-500 dark:text-gray-400 flex-wrap">
                      <span className="flex items-center gap-1 font-bold text-gray-700 dark:text-gray-200">
                        <Briefcase className="h-3 w-3 text-blue-500"/> {sub.jobTitle}
                      </span>
                      <span>•</span>
                      <span className="font-semibold flex items-center gap-1">
                        <Building className="h-3 w-3 text-gray-400"/> {sub.clientCompany}
                      </span>
                      <span>•</span>
                      <span>Current Stage: <strong className="text-blue-600 dark:text-blue-400">{sub.stage}</strong></span>
                    </div>

                    <div className="mt-2 flex gap-4 text-[10.5px] font-mono font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wide">
                      <span>Submitted: {sub.submittalDate}</span>
                      <span>Bill: <strong className="text-gray-700 dark:text-gray-300">{sub.billRate}</strong></span>
                      <span>Pay: <strong className="text-gray-700 dark:text-gray-300">{sub.payRate}</strong></span>
                      <span className="text-emerald-600 dark:text-emerald-400">Margin: {sub.margin}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedSubmittal(sub);
                    }}
                    className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-xs cursor-pointer"
                  >
                    <span>Open Roadmap</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                  <ChevronRight className="h-4 w-4 text-gray-400 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            ))}

            {filtered.length === 0 && (
              <div className="p-12 text-center text-xs text-gray-400">
                No submissions matched your search criteria.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

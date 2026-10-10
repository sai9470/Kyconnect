import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { 
  X, CheckCircle, AlertTriangle, ShieldCheck, DollarSign, 
  ChevronDown, User, FileText, Plus, Trash2, Search, Sparkles 
} from 'lucide-react';
import { Job, Candidate } from '../types';

export interface CandidateSubmissionItem {
  candidateId: string;
  candidateTitle: string;
  candidateName?: string;
  visaStatus?: string;
  experienceYears?: number;
  payRate: string;
}

interface SubmitCandidateModalProps {
  job: Job;
  candidates: Candidate[];
  onClose: () => void;
  onSubmit: (submissions: CandidateSubmissionItem[], details: { rtrAgreed: boolean }) => void;
  initialCandidateId?: string;
}

interface CandidateRow {
  rowId: string;
  candidateId: string;
  payRate: string;
}

export default function SubmitCandidateModal({ job, candidates, onClose, onSubmit, initialCandidateId }: SubmitCandidateModalProps) {
  const [rows, setRows] = useState<CandidateRow[]>([
    { 
      rowId: 'row-1', 
      candidateId: (initialCandidateId && candidates.some(c => c.id === initialCandidateId))
        ? initialCandidateId
        : (candidates[0]?.id || ''), 
      payRate: '75' 
    }
  ]);
  const [rtrAgreed, setRtrAgreed] = useState(false);
  const [duplicateWarningIds, setDuplicateWarningIds] = useState<string[]>(['HLSQA7TX']);

  // Add one more candidate line
  const handleAddCandidateRow = () => {
    // Pick the next unselected candidate if available
    const selectedIds = new Set(rows.map(r => r.candidateId));
    const nextCandidate = candidates.find(c => !selectedIds.has(c.id));

    const newRow: CandidateRow = {
      rowId: `row-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      candidateId: nextCandidate ? nextCandidate.id : '',
      payRate: '75'
    };
    setRows(prev => [...prev, newRow]);
  };

  // Remove a candidate line
  const handleRemoveRow = (rowId: string) => {
    if (rows.length > 1) {
      setRows(prev => prev.filter(r => r.rowId !== rowId));
    } else {
      // Clear line if only one remains
      setRows([{ rowId: `row-${Date.now()}`, candidateId: '', payRate: '' }]);
    }
  };

  // Update a row's candidate or rate
  const handleUpdateRow = (rowId: string, field: 'candidateId' | 'payRate', value: string) => {
    setRows(prev => prev.map(r => r.rowId === rowId ? { ...r, [field]: value } : r));
  };

  // Check valid submissions
  const validSubmissions: CandidateSubmissionItem[] = rows
    .filter(r => r.candidateId.trim() !== '')
    .map(r => {
      const cand = candidates.find(c => c.id === r.candidateId);
      return {
        candidateId: r.candidateId,
        candidateTitle: cand?.jobTitle || 'Candidate Profile',
        candidateName: cand?.postedBy,
        visaStatus: cand?.visaStatus,
        experienceYears: cand?.experienceYears,
        payRate: r.payRate || '0'
      };
    });

  const hasDuplicates = rows.some(r => duplicateWarningIds.includes(r.candidateId));
  const isSubmitDisabled = validSubmissions.length === 0 || !rtrAgreed || hasDuplicates;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitDisabled) return;
    onSubmit(validSubmissions, { rtrAgreed });
  };

  // Selected candidates set for duplicate detection within the form
  const selectedCandidateCounts = rows.reduce<Record<string, number>>((acc, r) => {
    if (r.candidateId) {
      acc[r.candidateId] = (acc[r.candidateId] || 0) + 1;
    }
    return acc;
  }, {});

  return createPortal(
    <div 
      className="fixed inset-0 z-[99999] flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-sm animate-fade-in text-left select-none overflow-y-auto"
      id="submit-candidate-modal-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div 
        className="relative w-full max-w-3xl bg-white dark:bg-[#0E171B] border border-gray-200 dark:border-slate-800 rounded-2xl sm:rounded-3xl shadow-2xl flex flex-col max-h-[92vh] overflow-hidden my-auto"
        id="submit-candidate-modal-card"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Header */}
        <div className="px-6 py-5 border-b border-gray-150 dark:border-slate-800 bg-gray-50/70 dark:bg-slate-900/60 flex items-start justify-between shrink-0">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-extrabold uppercase tracking-wider bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 px-2.5 py-0.5 rounded-md border border-blue-200 dark:border-blue-900">
                Bench Submittal Proposal
              </span>
              {job.matchScore && (
                <span className="text-[10px] font-extrabold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 px-2 py-0.5 rounded-md border border-emerald-200 dark:border-emerald-800 flex items-center gap-1">
                  <Sparkles className="h-3 w-3" />
                  {job.matchScore}% Bench Match
                </span>
              )}
            </div>
            <h2 className="text-xl font-black font-display text-gray-900 dark:text-white mt-1.5 tracking-tight">
              Submit Candidates to Requisition
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 font-medium">
              Target Requirement: <strong className="text-gray-800 dark:text-gray-200">{job.title}</strong> at <span className="text-blue-600 dark:text-blue-400 font-semibold">{job.company}</span> ({job.location})
            </p>
          </div>

          <button 
            type="button"
            onClick={onClose} 
            className="p-2 bg-white dark:bg-slate-800 hover:bg-gray-100 dark:hover:bg-slate-750 rounded-full text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition border border-gray-200 dark:border-slate-700 cursor-pointer shadow-xs"
            id="close-submit-candidate-modal-btn"
            title="Close"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          <form id="submit-candidate-form" onSubmit={handleSubmit} className="space-y-5">
            
            {/* Candidates & Rate Table List Header */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xs font-black text-gray-900 dark:text-white uppercase tracking-wider">
                    Select Bench Candidates & Set Pay Rates
                  </h3>
                  <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
                    Select one or more candidates from your active bench hotlist and set individual hourly bill/pay rates.
                  </p>
                </div>
                <span className="text-[11px] font-bold text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-slate-800 px-2.5 py-1 rounded-lg">
                  {validSubmissions.length} Candidate{validSubmissions.length !== 1 ? 's' : ''} Selected
                </span>
              </div>

              {/* Rows List */}
              <div className="space-y-3">
                {rows.map((row, index) => {
                  const selectedCand = candidates.find(c => c.id === row.candidateId);
                  const isRepeatedInForm = row.candidateId && selectedCandidateCounts[row.candidateId] > 1;
                  const isBlockedDuplicate = duplicateWarningIds.includes(row.candidateId);

                  return (
                    <div 
                      key={row.rowId}
                      className={`p-3.5 rounded-2xl border transition-all ${
                        isBlockedDuplicate
                          ? 'border-rose-300 dark:border-rose-900 bg-rose-50/30 dark:bg-rose-950/20'
                          : isRepeatedInForm
                          ? 'border-amber-300 dark:border-amber-900 bg-amber-50/30 dark:bg-amber-950/20'
                          : 'border-gray-200 dark:border-slate-800 bg-gray-50/40 dark:bg-slate-900/40 hover:border-gray-300 dark:hover:border-slate-700'
                      }`}
                    >
                      {/* One-Line Layout: Candidate Dropdown + Rate Input + Remove Button */}
                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                        {/* Line number badge */}
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="h-6 w-6 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-[11px] font-black flex items-center justify-center border border-blue-200 dark:border-blue-900">
                            {index + 1}
                          </span>
                          <span className="text-xs font-bold text-gray-500 dark:text-gray-400 sm:hidden">Candidate #{index + 1}</span>
                        </div>

                        {/* Candidate Dropdown Selector */}
                        <div className="flex-1 relative">
                          <div className="relative">
                            <select
                              value={row.candidateId}
                              onChange={(e) => handleUpdateRow(row.rowId, 'candidateId', e.target.value)}
                              className="w-full appearance-none rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800/90 pl-3.5 pr-9 py-2.5 text-xs font-semibold text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition cursor-pointer"
                              required
                            >
                              <option value="" disabled>-- Search & Select Candidate from Bench --</option>
                              {candidates.map(c => (
                                <option key={c.id} value={c.id}>
                                  {c.jobTitle} • {c.id} ({c.visaStatus} • {c.experienceYears} Yrs Exp)
                                </option>
                              ))}
                            </select>
                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                          </div>
                        </div>

                        {/* Rate Selection Next to Candidate */}
                        <div className="w-full sm:w-44 shrink-0 flex items-center gap-1.5">
                          <div className="relative flex-1">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-400">
                              $
                            </span>
                            <input
                              type="number"
                              min="1"
                              max="999"
                              value={row.payRate}
                              onChange={(e) => handleUpdateRow(row.rowId, 'payRate', e.target.value)}
                              placeholder="75"
                              className="w-full pl-7 pr-10 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800/90 text-xs font-bold text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
                              required
                            />
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-gray-400">
                              /hr
                            </span>
                          </div>

                          {/* Quick presets */}
                          <div className="hidden xl:flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => handleUpdateRow(row.rowId, 'payRate', '70')}
                              className="text-[10px] font-bold px-1.5 py-1 rounded bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-700 transition"
                            >
                              $70
                            </button>
                            <button
                              type="button"
                              onClick={() => handleUpdateRow(row.rowId, 'payRate', '80')}
                              className="text-[10px] font-bold px-1.5 py-1 rounded bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-700 transition"
                            >
                              $80
                            </button>
                          </div>
                        </div>

                        {/* Remove line button */}
                        <div className="shrink-0 flex items-center justify-end">
                          <button
                            type="button"
                            onClick={() => handleRemoveRow(row.rowId)}
                            className={`p-2 rounded-xl border transition cursor-pointer ${
                              rows.length > 1
                                ? 'text-gray-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 border-gray-200 dark:border-slate-700 hover:border-rose-200 dark:hover:border-rose-800'
                                : 'text-gray-300 dark:text-gray-600 border-gray-200 dark:border-slate-800 hover:bg-gray-100 dark:hover:bg-slate-800'
                            }`}
                            title={rows.length > 1 ? "Remove candidate row" : "Clear row"}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>

                      {/* Selected Candidate Metadata preview pill */}
                      {selectedCand && (
                        <div className="mt-2.5 pt-2.5 border-t border-gray-150 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-bold text-gray-800 dark:text-gray-200 flex items-center gap-1">
                              <User className="h-3 w-3 text-blue-500" />
                              {selectedCand.postedBy} ({selectedCand.jobTitle})
                            </span>
                            <span className="bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-bold px-2 py-0.5 rounded-md border border-blue-200/60 dark:border-blue-800">
                              {selectedCand.visaStatus}
                            </span>
                            <span className="text-gray-500 dark:text-gray-400 font-medium">
                              {selectedCand.experienceYears} Years Exp • {selectedCand.location}
                            </span>
                          </div>

                          <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-400">
                            <FileText className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                            <span>ATS Resume Profile Auto-Attached</span>
                          </div>
                        </div>
                      )}

                      {/* Duplicate inside the same form warning */}
                      {isRepeatedInForm && (
                        <div className="mt-2 text-[11px] text-amber-700 dark:text-amber-400 font-semibold flex items-center gap-1.5">
                          <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                          <span>This candidate is selected multiple times in this submittal. Please choose distinct candidates.</span>
                        </div>
                      )}

                      {/* Blocked Duplicate warning (e.g. recent submittal) */}
                      {isBlockedDuplicate && (
                        <div className="mt-2 text-[11px] text-rose-700 dark:text-rose-400 font-semibold flex items-center gap-1.5">
                          <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                          <span>Candidate ID {row.candidateId} was already submitted to this client within 30 days. Duplicate submissions are restricted.</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Add Candidate Button */}
              <div className="pt-1">
                <button
                  type="button"
                  onClick={handleAddCandidateRow}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-dashed border-blue-400 dark:border-blue-600 bg-blue-50/50 dark:bg-blue-950/20 hover:bg-blue-100/50 dark:hover:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-bold transition cursor-pointer"
                  id="add-candidate-line-btn"
                >
                  <Plus className="h-4 w-4" />
                  <span>+ Add Candidate</span>
                </button>
              </div>
            </div>

            {/* Right to Represent (RTR) Confirmation */}
            <div className="bg-blue-50/60 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/40 rounded-2xl p-4 text-left">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rtrAgreed}
                  onChange={(e) => setRtrAgreed(e.target.checked)}
                  className="mt-1 h-4 w-4 text-blue-600 rounded border-gray-300 dark:border-slate-700 focus:ring-blue-500 cursor-pointer"
                  id="rtr-checkbox"
                />
                <div className="space-y-0.5">
                  <p className="text-xs font-extrabold text-blue-900 dark:text-blue-200 flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                    Right to Represent (RTR) Legal Confirmation
                  </p>
                  <p className="text-[11px] text-blue-700/90 dark:text-blue-300/80 leading-relaxed font-sans">
                    I confirm that I have secured explicit, written Right to Represent (RTR) consent from all selected candidates to submit their profiles exclusively for this requirement with <strong>{job.company}</strong>. Submitting without a valid RTR constitutes a platform policy violation.
                  </p>
                </div>
              </label>
            </div>

          </form>
        </div>

        {/* Modal Bottom Action Footer */}
        <div className="p-5 border-t border-gray-150 dark:border-slate-800 bg-gray-50/90 dark:bg-slate-900/90 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="text-xs text-gray-500 dark:text-gray-400 text-center sm:text-left">
            Total candidate submittals: <strong className="text-gray-900 dark:text-white">{validSubmissions.length}</strong>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-5 py-2.5 text-xs font-bold text-gray-600 dark:text-gray-300 hover:bg-gray-200/80 dark:hover:bg-slate-800 rounded-xl transition cursor-pointer border border-transparent"
              id="cancel-submit-candidate-btn"
            >
              Cancel
            </button>
            
            <button
              type="submit"
              form="submit-candidate-form"
              disabled={isSubmitDisabled}
              className={`w-full sm:w-auto px-6 py-2.5 text-xs font-bold rounded-xl transition flex items-center justify-center gap-2 cursor-pointer ${
                isSubmitDisabled
                  ? 'bg-gray-200 text-gray-400 dark:bg-slate-800 dark:text-gray-600 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-600/20'
              }`}
              id="confirm-submit-candidate-btn"
            >
              <CheckCircle className="h-4 w-4" />
              <span>
                {validSubmissions.length > 1
                  ? `Submit ${validSubmissions.length} Candidates to Client`
                  : 'Submit Candidate to Client'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

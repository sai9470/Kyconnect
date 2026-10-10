import React, { useState } from 'react';
import { X, Calendar, Clock, Link as LinkIcon, CheckCircle, MapPin } from 'lucide-react';

export default function ScheduleInterviewModal({ submission, onClose, onSchedule }: { submission: any, onClose: () => void, onSchedule: () => void }) {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [type, setType] = useState('Video');
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fade-in text-left">
      <div className="bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl flex flex-col">
        <div className="px-6 py-5 border-b border-gray-100 dark:border-slate-800 flex items-center justify-between bg-white dark:bg-[#0E171B]">
          <div>
            <h2 className="text-xl font-extrabold font-display text-gray-900 dark:text-white">Schedule Interview</h2>
            <p className="text-xs text-gray-500 mt-1">{submission.candidate} - {submission.job}</p>
          </div>
          <button onClick={onClose} className="p-2 bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 rounded-full text-gray-500 transition">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-2">Date</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input type="date" value={date} onChange={e => setDate(e.target.value)} className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-900/50 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-2">Time (EST)</label>
              <div className="relative">
                <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input type="time" value={time} onChange={e => setTime(e.target.value)} className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-900/50 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500" />
              </div>
            </div>
          </div>
          
          <div>
            <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-2">Interview Type</label>
            <div className="flex gap-3">
              {['Video', 'Phone', 'Onsite'].map(t => (
                <button
                  key={t}
                  onClick={() => setType(t)}
                  className={`px-4 py-2 text-xs font-bold rounded-xl border transition flex-1 ${type === t ? 'border-blue-500 bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' : 'border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-gray-600 dark:text-gray-400'}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-2">
              {type === 'Onsite' ? 'Location details' : 'Meeting Link (Zoom / Teams)'}
            </label>
            <div className="relative">
              {type === 'Onsite' ? <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" /> : <LinkIcon className="absolute left-3 top-3 h-4 w-4 text-gray-400" />}
              <textarea 
                rows={2}
                className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-900/50 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                placeholder={type === 'Onsite' ? '123 Tech Blvd, Suite 400...' : 'https://zoom.us/j/123456789...'}
              ></textarea>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-gray-100 dark:border-slate-800 bg-gray-50/80 dark:bg-slate-900/80 flex justify-end gap-3">
          <button onClick={onClose} className="px-5 py-2.5 text-xs font-bold text-gray-600 hover:bg-gray-200 rounded-xl transition">Cancel</button>
          <button onClick={onSchedule} disabled={!date || !time} className="px-6 py-2.5 text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition disabled:opacity-50 disabled:cursor-not-allowed shadow-md flex items-center gap-2">
            <CheckCircle className="h-4 w-4" /> Send Invite
          </button>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { X, Send, ShieldCheck, Briefcase, User, Sparkles, MessageSquare } from 'lucide-react';
import { RecruiterChatThread } from '../types';

interface InitiateRecruiterChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  candidate?: any;
  candidateName?: string;
  candidateTitle?: string;
  candidateLocation?: string;
  recruiterName?: string;
  recruiterCompany?: string;
  onConfirmInitiate?: (newThread: RecruiterChatThread) => void;
  onInitiateChat?: (newThread: RecruiterChatThread) => void;
  theme: 'light' | 'dark';
}

export default function InitiateRecruiterChatModal({
  isOpen,
  onClose,
  candidate,
  candidateName,
  candidateTitle,
  candidateLocation,
  recruiterName = 'Sarah Jenkins',
  recruiterCompany = 'KyConnect Enterprise Partners',
  onConfirmInitiate,
  onInitiateChat,
  theme
}: InitiateRecruiterChatModalProps) {
  const resolvedCandidateName = candidateName || candidate?.name || 'Candidate';
  const resolvedCandidateTitle = candidateTitle || candidate?.title || candidate?.role || 'Senior Software Engineer';
  const resolvedCandidateLocation = candidateLocation || candidate?.location || 'Austin, TX (Remote/Hybrid)';

  const [selectedJobTitle, setSelectedJobTitle] = useState('Senior Frontend / TypeScript Architect');
  const [proposedRate, setProposedRate] = useState('$145,000 / yr ($75/hr)');
  const [initialMessage, setInitialMessage] = useState(
    `Hi ${resolvedCandidateName}, I reviewed your verified domain assessment results and technical portfolio. We have an active requirement with our enterprise client that closely aligns with your background. Are you open for a quick 15-minute alignment call this week?`
  );

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!initialMessage.trim()) return;

    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newThread: RecruiterChatThread = {
      id: `thread-${Date.now()}`,
      recruiterName: recruiterName || 'Sarah Jenkins',
      recruiterTitle: 'Lead Technical Recruiter',
      recruiterCompany: recruiterCompany || 'TechStaff Apex',
      recruiterAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150',
      recruiterVerified: true,
      jobReference: {
        id: `job-ref-${Date.now()}`,
        title: selectedJobTitle,
        rate: proposedRate,
        location: resolvedCandidateLocation
      },
      candidateName: resolvedCandidateName,
      initializedAt: 'Today, ' + timeStr,
      lastMessageAt: timeStr,
      status: 'active',
      unread: true,
      messages: [
        {
          id: `msg-${Date.now()}`,
          sender: 'recruiter',
          text: initialMessage.trim(),
          timestamp: timeStr,
          isInitialInquiry: true
        }
      ]
    };

    if (onInitiateChat) {
      onInitiateChat(newThread);
    } else if (onConfirmInitiate) {
      onConfirmInitiate(newThread);
    }
    onClose();
  };

  return createPortal(
    <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm select-none">
      <div className="relative w-full max-w-lg bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-3xl p-6 shadow-2xl animate-fade-in text-left">
        
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 h-8 w-8 rounded-full bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 flex items-center justify-center transition cursor-pointer text-gray-500"
          title="Close"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="h-10 w-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-md shadow-blue-500/20">
            <MessageSquare className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-1.5">
              Initiate Candidate Conversation
              <ShieldCheck className="h-4 w-4 text-blue-500" />
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Recruiter-initialized communication channel with candidate
            </p>
          </div>
        </div>

        {/* Candidate Context Pill */}
        <div className="bg-slate-50 dark:bg-slate-900/60 border border-gray-200 dark:border-slate-800 rounded-2xl p-3.5 mb-4 flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 font-bold flex items-center justify-center text-sm shrink-0">
            <User className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-gray-900 dark:text-white">
                {candidateName}
              </h4>
              <span className="text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 px-1.5 py-0.5 rounded-full">
                80% Verified Assessment
              </span>
            </div>
            <p className="text-[11px] text-gray-550 dark:text-gray-400">
              {candidateTitle} • {candidateLocation}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
              Referenced Job Requirement
            </label>
            <input
              type="text"
              value={selectedJobTitle}
              onChange={(e) => setSelectedJobTitle(e.target.value)}
              className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-1.5 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
              Proposed Rate / Compensation
            </label>
            <input
              type="text"
              value={proposedRate}
              onChange={(e) => setProposedRate(e.target.value)}
              className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-1.5 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
              Initial Outreach Message
            </label>
            <textarea
              rows={4}
              value={initialMessage}
              onChange={(e) => setInitialMessage(e.target.value)}
              className="w-full text-xs p-3 rounded-xl border border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-1.5 focus:ring-blue-500 leading-relaxed"
              required
            />
          </div>

          <div className="bg-blue-50/60 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/30 p-3 rounded-xl text-[11px] text-blue-900 dark:text-blue-200 flex items-start gap-2">
            <Sparkles className="h-4 w-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
            <p>
              Once you send this message, this candidate conversation is formally initialized and unlocked. The candidate will receive your inquiry directly in their chat inbox.
            </p>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-bold text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-xl transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-md shadow-blue-500/20 flex items-center gap-1.5 transition cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Send & Initialize Chat</span>
            </button>
          </div>
        </form>

      </div>
    </div>,
    document.body
  );
}

import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { 
  X, 
  MessageSquare, 
  Send, 
  CheckCheck, 
  Building2, 
  Lock, 
  ShieldCheck, 
  Sparkles, 
  ArrowRight, 
  Clock, 
  Search,
  ExternalLink,
  ChevronRight,
  Info
} from 'lucide-react';
import { RecruiterChatThread, RecruiterChatMessage } from '../types';

interface SeekerRecruiterChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  threads: RecruiterChatThread[];
  onSendMessage: (threadId: string, text: string) => void;
  onSimulateRecruiterInquiry?: (recruiterName: string, company: string, jobTitle: string) => void;
  onSwitchToRecruiterRole?: () => void;
  selectedThreadId?: string | null;
  onSelectThread?: (threadId: string) => void;
  theme: 'light' | 'dark';
}

export default function SeekerRecruiterChatModal({
  isOpen,
  onClose,
  threads,
  onSendMessage,
  onSimulateRecruiterInquiry,
  onSwitchToRecruiterRole,
  selectedThreadId: initialSelectedThreadId,
  onSelectThread,
  theme
}: SeekerRecruiterChatModalProps) {
  const [activeTab, setActiveTab] = useState<'conversations' | 'recruiters'>('conversations');
  const [selectedId, setSelectedId] = useState<string>(
    initialSelectedThreadId || (threads.length > 0 ? threads[0].id : '')
  );
  const [replyText, setReplyText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  const currentThread = threads.find(t => t.id === selectedId) || (threads.length > 0 ? threads[0] : null);

  const handleSend = () => {
    if (!replyText.trim() || !currentThread) return;
    onSendMessage(currentThread.id, replyText.trim());
    setReplyText('');
  };

  const handleQuickReply = (text: string) => {
    if (!currentThread) return;
    onSendMessage(currentThread.id, text);
  };

  // Mock list of external recruiters for the "Network Recruiters" tab showing the "Recruiter Must Initialize" policy
  const networkRecruiters = [
    {
      id: 'rec-1',
      name: 'Jessica Reynolds',
      title: 'Principal Tech Recruiter',
      company: 'Apex Global Staffing',
      specialty: 'React, Node.js & Cloud',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150',
      activeReqs: 4
    },
    {
      id: 'rec-2',
      name: 'Marcus Vance',
      title: 'Senior Technical Talent Partner',
      company: 'TekSolutions Inc.',
      specialty: 'Frontend Architecture & Systems',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
      activeReqs: 6
    },
    {
      id: 'rec-3',
      name: 'Elena Rostova',
      title: 'VP of Technical Sourcing',
      company: 'CloudHire Strategic',
      specialty: 'Enterprise Microfrontends',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=150',
      activeReqs: 3
    }
  ];

  return createPortal(
    <div className="fixed inset-0 z-[99999] flex items-center justify-center p-3 sm:p-5 bg-slate-950/75 backdrop-blur-sm select-none">
      <div className="relative w-full max-w-5xl h-[88vh] bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800 rounded-3xl shadow-2xl flex flex-col overflow-hidden text-left animate-fade-in">
        
        {/* Modal Top Header */}
        <div className="p-4 sm:px-6 sm:py-4 border-b border-gray-150 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900/40 shrink-0">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-md shadow-blue-500/20">
              <MessageSquare className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm sm:text-base font-bold text-gray-900 dark:text-white">
                  Recruiter Inquiries & Chats
                </h3>
                <span className="text-[10px] font-bold bg-blue-100 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 px-2 py-0.5 rounded-full border border-blue-200 dark:border-blue-800 flex items-center gap-1">
                  <ShieldCheck className="h-3 w-3 text-blue-600 dark:text-blue-400" />
                  Recruiter-Initiated Only
                </span>
              </div>
              <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
                Direct conversations initialized by verified recruiters regarding your profile and applications.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="h-9 w-9 rounded-full bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 flex items-center justify-center transition cursor-pointer text-gray-500 dark:text-gray-400"
            title="Close"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Policy Notice Strip */}
        <div className="bg-blue-50/70 dark:bg-blue-950/20 border-b border-blue-100 dark:border-blue-900/30 px-6 py-2.5 flex items-center justify-between text-xs text-blue-900 dark:text-blue-200 shrink-0 gap-3">
          <div className="flex items-center gap-2">
            <Info className="h-4 w-4 text-blue-600 dark:text-blue-400 shrink-0" />
            <span className="text-[11px] leading-snug">
              <strong>Recruiter Initiation Rule:</strong> Job seekers cannot send unsolicited cold messages. A recruiter must initialize the conversation based on your verified assessment score or job submittal.
            </span>
          </div>
          {onSwitchToRecruiterRole && (
            <button
              onClick={() => {
                onClose();
                onSwitchToRecruiterRole();
              }}
              className="text-[10.5px] font-bold text-blue-700 dark:text-blue-300 hover:underline shrink-0 flex items-center gap-1 cursor-pointer bg-white dark:bg-blue-900/40 px-2.5 py-1 rounded-lg border border-blue-200 dark:border-blue-800/60 shadow-xs"
            >
              Test as Recruiter <ArrowRight className="h-3 w-3" />
            </button>
          )}
        </div>

        {/* Main Body with Sidebar + Chat Stream */}
        <div className="flex-1 flex overflow-hidden">
          
          {/* Left Panel: Conversation List / Recruiter Directory */}
          <div className="w-80 sm:w-96 border-r border-gray-150 dark:border-slate-800 flex flex-col bg-white dark:bg-[#0E171B] shrink-0">
            
            {/* Tab switch inside left panel */}
            <div className="p-3 border-b border-gray-100 dark:border-slate-800 flex gap-1.5 bg-slate-50/40 dark:bg-slate-900/20">
              <button
                onClick={() => setActiveTab('conversations')}
                className={`flex-1 py-1.5 px-2 rounded-xl text-xs font-bold transition cursor-pointer text-center ${
                  activeTab === 'conversations'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800'
                }`}
              >
                Active Chats ({threads.length})
              </button>
              <button
                onClick={() => setActiveTab('recruiters')}
                className={`flex-1 py-1.5 px-2 rounded-xl text-xs font-bold transition cursor-pointer text-center ${
                  activeTab === 'recruiters'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800'
                }`}
              >
                Network Directory
              </button>
            </div>

            {/* Search Input */}
            <div className="p-3 border-b border-gray-100 dark:border-slate-800">
              <div className="relative">
                <Search className="h-3.5 w-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search recruiter or company..."
                  className="w-full pl-8 pr-3 py-1.5 text-xs rounded-xl border border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* List Content */}
            <div className="flex-1 overflow-y-auto divide-y divide-gray-50 dark:divide-slate-800/60 p-2 space-y-1">
              {activeTab === 'conversations' ? (
                threads.length === 0 ? (
                  <div className="p-6 text-center text-gray-400">
                    <MessageSquare className="h-8 w-8 mx-auto mb-2 opacity-40" />
                    <p className="text-xs font-semibold">No active recruiter chats yet</p>
                    <p className="text-[11px] text-gray-500 mt-1">
                      Recruiters will reach out once they review your verified assessment scores!
                    </p>
                  </div>
                ) : (
                  threads
                    .filter(t => 
                      t.recruiterName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                      t.recruiterCompany.toLowerCase().includes(searchQuery.toLowerCase()) ||
                      (t.jobReference?.title || '').toLowerCase().includes(searchQuery.toLowerCase())
                    )
                    .map((thread) => {
                      const isSelected = thread.id === currentThread?.id;
                      const lastMsg = thread.messages[thread.messages.length - 1];
                      return (
                        <div
                          key={thread.id}
                          onClick={() => {
                            setSelectedId(thread.id);
                            if (onSelectThread) onSelectThread(thread.id);
                          }}
                          className={`p-3 rounded-2xl cursor-pointer transition text-left border ${
                            isSelected
                              ? 'bg-blue-50/80 dark:bg-blue-950/40 border-blue-300 dark:border-blue-800 shadow-xs'
                              : 'border-transparent hover:bg-slate-50 dark:hover:bg-slate-800/40'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <div className="flex items-center gap-2">
                              {thread.recruiterAvatar ? (
                                <img 
                                  src={thread.recruiterAvatar} 
                                  alt={thread.recruiterName} 
                                  className="h-8 w-8 rounded-full object-cover border border-gray-200 dark:border-slate-700" 
                                />
                              ) : (
                                <div className="h-8 w-8 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 font-bold text-xs flex items-center justify-center">
                                  {thread.recruiterName.slice(0, 2).toUpperCase()}
                                </div>
                              )}
                              <div>
                                <h4 className="text-xs font-bold text-gray-900 dark:text-white leading-none flex items-center gap-1">
                                  {thread.recruiterName}
                                  {thread.recruiterVerified && (
                                    <ShieldCheck className="h-3 w-3 text-blue-600 dark:text-blue-400" />
                                  )}
                                </h4>
                                <span className="text-[10px] text-gray-500 dark:text-gray-400 block mt-0.5">
                                  {thread.recruiterCompany}
                                </span>
                              </div>
                            </div>
                            <span className="text-[9.5px] text-gray-400 font-mono">
                              {lastMsg?.timestamp || thread.lastMessageAt}
                            </span>
                          </div>

                          {thread.jobReference && (
                            <div className="mt-1.5 mb-1.5 bg-white/70 dark:bg-slate-900/80 px-2 py-0.5 rounded-md border border-gray-150 dark:border-slate-800 text-[10px] text-blue-700 dark:text-blue-300 font-semibold flex items-center justify-between">
                              <span className="truncate">{thread.jobReference.title}</span>
                              {thread.jobReference.rate && (
                                <span className="text-gray-500 font-normal shrink-0 ml-1">
                                  {thread.jobReference.rate}
                                </span>
                              )}
                            </div>
                          )}

                          <p className="text-[11px] text-gray-600 dark:text-gray-300 line-clamp-1 mt-0.5">
                            {lastMsg?.sender === 'seeker' ? 'You: ' : ''}{lastMsg?.text || 'New inquiry'}
                          </p>
                        </div>
                      );
                    })
                )
              ) : (
                /* Network Recruiters tab showing locked state / "Recruiter must initialize" rule */
                <div className="space-y-2 pt-1">
                  <div className="p-2.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-900/40 text-[11px] text-amber-900 dark:text-amber-200">
                    <p className="font-bold flex items-center gap-1.5">
                      <Lock className="h-3.5 w-3.5 text-amber-600 shrink-0" />
                      Candidate Cold Outbound Disabled
                    </p>
                    <p className="text-[10px] text-amber-700 dark:text-amber-300/80 mt-0.5">
                      You cannot send unsolicited messages to recruiters. Recruiters initiate contact after reviewing your scorecards.
                    </p>
                  </div>

                  {networkRecruiters.map((rec) => (
                    <div
                      key={rec.id}
                      className="p-3 rounded-2xl border border-gray-150 dark:border-slate-800 bg-white dark:bg-[#111A1F] flex flex-col gap-2"
                    >
                      <div className="flex items-center gap-2.5">
                        <img 
                          src={rec.avatar} 
                          alt={rec.name} 
                          className="h-9 w-9 rounded-full object-cover border border-gray-200 dark:border-slate-700" 
                        />
                        <div>
                          <h4 className="text-xs font-bold text-gray-900 dark:text-white flex items-center gap-1">
                            {rec.name}
                            <ShieldCheck className="h-3 w-3 text-blue-500" />
                          </h4>
                          <span className="text-[10.5px] text-gray-550 dark:text-gray-400 block leading-tight">
                            {rec.title} • {rec.company}
                          </span>
                          <span className="text-[9.5px] text-blue-600 dark:text-blue-400 font-medium">
                            Focus: {rec.specialty}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-1 border-t border-gray-100 dark:border-slate-800">
                        <span className="text-[10px] text-gray-400 flex items-center gap-1 font-medium">
                          <Lock className="h-3 w-3 text-gray-400" />
                          Awaiting Reachout
                        </span>
                        {onSimulateRecruiterInquiry && (
                          <button
                            onClick={() => {
                              onSimulateRecruiterInquiry(
                                rec.name, 
                                rec.company, 
                                'Senior React & Cloud Architect'
                              );
                              setActiveTab('conversations');
                            }}
                            className="bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 dark:hover:bg-blue-900 text-blue-700 dark:text-blue-300 text-[10px] font-bold px-2.5 py-1 rounded-lg border border-blue-200 dark:border-blue-800 transition cursor-pointer flex items-center gap-1"
                          >
                            <Sparkles className="h-3 w-3 text-blue-500" /> Simulate Inbound Inquiry
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Panel: Active Chat Stream */}
          {currentThread ? (
            <div className="flex-1 flex flex-col bg-slate-50/25 dark:bg-[#0B1115]">
              
              {/* Chat Thread Header */}
              <div className="p-3.5 sm:px-6 sm:py-3 border-b border-gray-150 dark:border-slate-800 bg-white dark:bg-[#0E171B] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {currentThread.recruiterAvatar ? (
                    <img 
                      src={currentThread.recruiterAvatar} 
                      alt={currentThread.recruiterName} 
                      className="h-10 w-10 rounded-full object-cover border-2 border-blue-500/20" 
                    />
                  ) : (
                    <div className="h-10 w-10 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 font-bold text-sm flex items-center justify-center">
                      {currentThread.recruiterName.slice(0, 2).toUpperCase()}
                    </div>
                  )}
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h4 className="text-xs sm:text-sm font-bold text-gray-900 dark:text-white">
                        {currentThread.recruiterName}
                      </h4>
                      {currentThread.recruiterVerified && (
                        <ShieldCheck className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                      )}
                      <span className="text-[10px] bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 px-1.5 py-0.2 rounded-full font-bold ml-1">
                        Active Inquirer
                      </span>
                    </div>
                    <span className="text-[11px] text-gray-500 dark:text-gray-400 block leading-tight">
                      {currentThread.recruiterTitle} • {currentThread.recruiterCompany}
                    </span>
                  </div>
                </div>

                {currentThread.jobReference && (
                  <div className="hidden sm:flex flex-col items-end text-right">
                    <span className="text-[9.5px] uppercase font-bold text-gray-400 tracking-wider">
                      Referenced Requirement
                    </span>
                    <span className="text-xs font-bold text-blue-700 dark:text-blue-300">
                      {currentThread.jobReference.title}
                    </span>
                    <span className="text-[10px] text-gray-500">
                      {currentThread.jobReference.location} {currentThread.jobReference.rate ? `• ${currentThread.jobReference.rate}` : ''}
                    </span>
                  </div>
                )}
              </div>

              {/* Initial Outreach Banner */}
              <div className="px-6 py-2 bg-emerald-50/60 dark:bg-emerald-950/20 border-b border-emerald-100 dark:border-emerald-900/30 text-[11px] text-emerald-850 dark:text-emerald-300 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                  This conversation was initiated by <strong>{currentThread.recruiterName}</strong> on {currentThread.initializedAt}.
                </span>
                <span className="text-[10px] font-mono text-emerald-700 dark:text-emerald-400">
                  Verified KyConnect Recruiter
                </span>
              </div>

              {/* Message List */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3.5">
                {currentThread.messages.map((msg) => {
                  const isSeeker = msg.sender === 'seeker';
                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${isSeeker ? 'items-end' : 'items-start'}`}
                    >
                      {msg.isInitialInquiry && (
                        <span className="text-[9.5px] font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 px-2 py-0.5 rounded-full mb-1 border border-blue-100 dark:border-blue-900/40">
                          Recruiter Initial Outreach
                        </span>
                      )}
                      
                      <div
                        className={`max-w-md sm:max-w-lg p-3.5 rounded-2xl text-xs font-medium leading-relaxed shadow-xs ${
                          isSeeker
                            ? 'bg-blue-600 text-white rounded-br-xs'
                            : 'bg-white dark:bg-[#121B20] border border-gray-150 dark:border-slate-800 text-gray-850 dark:text-gray-100 rounded-bl-xs'
                        }`}
                      >
                        {msg.text}
                      </div>

                      <div className="flex items-center gap-1.5 mt-1 text-[10px] text-gray-400 font-mono px-1">
                        <span>{msg.timestamp}</span>
                        {isSeeker && <CheckCheck className="h-3 w-3 text-blue-500" />}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Quick Reply Chips */}
              <div className="px-4 py-2 border-t border-gray-100 dark:border-slate-800/80 bg-white/50 dark:bg-slate-900/40 flex items-center gap-2 overflow-x-auto shrink-0">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider shrink-0">
                  Quick Reply:
                </span>
                <button
                  onClick={() => handleQuickReply("Yes, I am available for a discussion this week!")}
                  className="text-[10.5px] bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-950 hover:text-blue-600 dark:hover:text-blue-400 text-gray-700 dark:text-gray-300 px-2.5 py-1 rounded-full border border-gray-200 dark:border-slate-700 transition cursor-pointer shrink-0 font-medium"
                >
                  Yes, available this week
                </button>
                <button
                  onClick={() => handleQuickReply("Could you share the complete job description and client tech stack?")}
                  className="text-[10.5px] bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-950 hover:text-blue-600 dark:hover:text-blue-400 text-gray-700 dark:text-gray-300 px-2.5 py-1 rounded-full border border-gray-200 dark:border-slate-700 transition cursor-pointer shrink-0 font-medium"
                >
                  Request JD & stack
                </button>
                <button
                  onClick={() => handleQuickReply("Thank you for reaching out! What is the proposed billing rate/salary for this role?")}
                  className="text-[10.5px] bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-950 hover:text-blue-600 dark:hover:text-blue-400 text-gray-700 dark:text-gray-300 px-2.5 py-1 rounded-full border border-gray-200 dark:border-slate-700 transition cursor-pointer shrink-0 font-medium"
                >
                  Ask about rate / pay
                </button>
              </div>

              {/* Message Composer */}
              <div className="p-3 sm:p-4 bg-white dark:bg-[#0E171B] border-t border-gray-150 dark:border-slate-800 flex items-center gap-2 shrink-0">
                <input
                  type="text"
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSend();
                  }}
                  placeholder={`Reply to ${currentThread.recruiterName}...`}
                  className="flex-1 px-4 py-2.5 text-xs rounded-xl border border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-900 text-gray-850 dark:text-white focus:outline-none focus:ring-1.5 focus:ring-blue-500"
                />
                <button
                  onClick={handleSend}
                  disabled={!replyText.trim()}
                  className={`h-9 px-4 rounded-xl text-xs font-bold text-white flex items-center gap-1.5 transition cursor-pointer shadow-xs ${
                    replyText.trim()
                      ? 'bg-blue-600 hover:bg-blue-700'
                      : 'bg-gray-300 dark:bg-slate-800 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Send</span>
                </button>
              </div>

            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-gray-400">
              <MessageSquare className="h-12 w-12 stroke-[1.5] mb-3 opacity-30" />
              <h4 className="text-sm font-bold text-gray-600 dark:text-gray-300">
                Select a Recruiter Conversation
              </h4>
              <p className="text-xs text-gray-500 mt-1 max-w-xs">
                Review messages sent by recruiters regarding your profile and applications.
              </p>
            </div>
          )}

        </div>

      </div>
    </div>,
    document.body
  );
}

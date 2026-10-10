import React, { useState, useEffect, useRef } from 'react';
import { 
  MessageSquare, 
  ChevronUp, 
  ChevronDown, 
  X, 
  Minus, 
  Maximize2, 
  Search, 
  Send, 
  Paperclip, 
  Smile, 
  ArrowLeft, 
  CircleDot, 
  CheckCheck, 
  Building2, 
  Briefcase, 
  Sparkles, 
  Calendar,
  DollarSign,
  FileText,
  UserCheck
} from 'lucide-react';
import { UserRole } from '../types';

interface FloatingChatWidgetProps {
  currentRole: UserRole;
  directChatTarget: { name: string; role: string; avatarColor?: string } | null;
  onClearDirectChatTarget: () => void;
  onOpenFullChats?: () => void;
}

interface ChatMessage {
  id: string;
  sender: 'You' | 'Them';
  text: string;
  time: string;
  isQuickProposal?: boolean;
}

interface ChatThread {
  id: string;
  name: string;
  role: string;
  company: string;
  avatarUrl?: string;
  avatarColor?: string;
  isOnline: boolean;
  statusTag: string;
  unread: number;
  lastMessage: string;
  lastTime: string;
  messages: ChatMessage[];
}

const INITIAL_THREADS: ChatThread[] = [
  {
    id: 'thread-1',
    name: 'Sai Vardhan Bolla',
    role: 'Sr. Bench Sales Lead',
    company: 'Kyconnect Corp',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150',
    isOnline: true,
    statusTag: 'Hotlist Partner',
    unread: 2,
    lastMessage: "Hi! I'm interested in your candidate profiles for the AWS Architect position.",
    lastTime: '18:37',
    messages: [
      {
        id: 'm-1',
        sender: 'Them',
        text: 'Hello, I saw your candidate with 10+ years experience in AWS & Kubernetes.',
        time: '18:35'
      },
      {
        id: 'm-2',
        sender: 'You',
        text: 'Yes! He is available for immediate C2C placement. Rate is $85/hr.',
        time: '18:36'
      },
      {
        id: 'm-3',
        sender: 'Them',
        text: "Hi! I'm interested in your candidate profiles for the AWS Architect position. Can we schedule an intro call?",
        time: '18:37'
      }
    ]
  },
  {
    id: 'thread-2',
    name: 'Deepa Yadav',
    role: 'Corporate IT Recruiter',
    company: 'Apex Systems',
    avatarColor: 'bg-emerald-600',
    isOnline: true,
    statusTag: 'Direct Client',
    unread: 1,
    lastMessage: 'Can we get the updated rate confirmation for candidate HPSLS13VI?',
    lastTime: '16:20',
    messages: [
      {
        id: 'm-21',
        sender: 'Them',
        text: 'Can we get the updated rate confirmation for candidate HPSLS13VI? Client is ready for L2 technical review.',
        time: '16:20'
      }
    ]
  },
  {
    id: 'thread-3',
    name: 'Suresh Papabathini',
    role: 'Bench Sales Recruiter',
    company: 'Vedic Systems',
    avatarColor: 'bg-blue-600',
    isOnline: false,
    statusTag: 'B2B Submittal',
    unread: 0,
    lastMessage: 'Full Stack Python Developer profiles shared for your North Carolina requirement.',
    lastTime: 'May 26',
    messages: [
      {
        id: 'm-31',
        sender: 'Them',
        text: 'Full Stack Python Developer profiles shared for your North Carolina requirement. Please review and provide feedback.',
        time: 'May 26'
      }
    ]
  },
  {
    id: 'thread-4',
    name: 'Vikram Mehta',
    role: 'Talent Acquisition Partner',
    company: 'Cognizant',
    avatarColor: 'bg-indigo-600',
    isOnline: true,
    statusTag: 'Vendor Tier 1',
    unread: 0,
    lastMessage: 'Client approved the RTR proposal. Let us set up the slot.',
    lastTime: 'May 12',
    messages: [
      {
        id: 'm-41',
        sender: 'Them',
        text: 'Client approved the RTR proposal. Let us set up the slot.',
        time: 'May 12'
      }
    ]
  }
];

export default function FloatingChatWidget({
  currentRole,
  directChatTarget,
  onClearDirectChatTarget,
  onOpenFullChats
}: FloatingChatWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeThreadId, setActiveThreadId] = useState<string | null>(null);
  const [threads, setThreads] = useState<ChatThread[]>(INITIAL_THREADS);
  const [searchQuery, setSearchQuery] = useState('');
  const [inputMessage, setInputMessage] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'unread' | 'hotlist'>('all');
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chat to bottom when messages change
  useEffect(() => {
    if (activeThreadId && isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [threads, activeThreadId, isOpen]);

  // Handle directChatTarget trigger from external candidate/job cards
  useEffect(() => {
    if (directChatTarget) {
      setIsOpen(true);
      const existingThread = threads.find(
        t => t.name.toLowerCase() === directChatTarget.name.toLowerCase()
      );

      if (existingThread) {
        setActiveThreadId(existingThread.id);
      } else {
        const newThread: ChatThread = {
          id: `thread-${Date.now()}`,
          name: directChatTarget.name,
          role: directChatTarget.role,
          company: directChatTarget.role.includes('|') 
            ? directChatTarget.role.split('|')[0].trim() 
            : 'Staffing Partner',
          avatarColor: directChatTarget.avatarColor || 'bg-blue-600',
          isOnline: true,
          statusTag: 'New Conversation',
          unread: 0,
          lastMessage: 'Conversation initiated.',
          lastTime: 'Just now',
          messages: [
            {
              id: `m-init-${Date.now()}`,
              sender: 'You',
              text: `Hi ${directChatTarget.name}, reaching out regarding your profile and active requirements on KyConnect.`,
              time: 'Just now'
            }
          ]
        };
        setThreads(prev => [newThread, ...prev]);
        setActiveThreadId(newThread.id);
      }
      onClearDirectChatTarget();
    }
  }, [directChatTarget]);

  // Calculate total unread count
  const totalUnreadCount = threads.reduce((acc, t) => acc + t.unread, 0);
  const activeThread = threads.find(t => t.id === activeThreadId) || null;

  // Send message
  const handleSendMessage = () => {
    if (!inputMessage.trim() || !activeThreadId) return;

    const newMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'You',
      text: inputMessage.trim(),
      time: 'Just now'
    };

    setThreads(prev =>
      prev.map(t => {
        if (t.id === activeThreadId) {
          return {
            ...t,
            lastMessage: newMessage.text,
            lastTime: 'Just now',
            messages: [...t.messages, newMessage]
          };
        }
        return t;
      })
    );

    setInputMessage('');
  };

  // Quick Action Handler
  const handleQuickAction = (actionText: string) => {
    if (!activeThreadId) return;
    const newMessage: ChatMessage = {
      id: `quick-${Date.now()}`,
      sender: 'You',
      text: actionText,
      time: 'Just now',
      isQuickProposal: true
    };

    setThreads(prev =>
      prev.map(t => {
        if (t.id === activeThreadId) {
          return {
            ...t,
            lastMessage: actionText,
            lastTime: 'Just now',
            messages: [...t.messages, newMessage]
          };
        }
        return t;
      })
    );
  };

  // Mark thread as read when selected
  const handleSelectThread = (threadId: string) => {
    setActiveThreadId(threadId);
    setThreads(prev =>
      prev.map(t => (t.id === threadId ? { ...t, unread: 0 } : t))
    );
  };

  // Filtered threads list
  const filteredThreads = threads.filter(t => {
    const matchesSearch = 
      t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.lastMessage.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (!matchesSearch) return false;
    if (filterType === 'unread') return t.unread > 0;
    if (filterType === 'hotlist') return t.statusTag.toLowerCase().includes('hotlist') || t.statusTag.toLowerCase().includes('b2b');
    return true;
  });

  return (
    <div 
      className="fixed bottom-0 right-4 sm:right-6 z-40 select-none font-sans"
      id="floating-messenger-dock"
    >
      {/* COLLAPSED DOCK PILL (LinkedIn / Facebook style) */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center justify-between gap-3 h-11 px-4 min-w-[240px] sm:min-w-[270px] bg-white dark:bg-[#0E171B] hover:bg-gray-50 dark:hover:bg-slate-900 border border-b-0 border-gray-100 dark:border-slate-800/80 rounded-t-xl shadow-xl transition-all duration-200 cursor-pointer text-left group"
          id="collapsed-messaging-button"
        >
          <div className="flex items-center gap-2.5">
            <div className="relative flex items-center justify-center">
              <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-[10px]">
                <MessageSquare className="w-3.5 h-3.5" />
              </div>
              <span className="w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-[#0E171B] absolute -bottom-0.5 -right-0.5" />
            </div>
            <span className="text-xs font-bold text-gray-900 dark:text-white tracking-tight">
              Messaging
            </span>
            {totalUnreadCount > 0 && (
              <span className="bg-blue-600 text-white text-[9px] font-extrabold px-1.5 py-0.2 rounded-full shadow-xs animate-pulse">
                {totalUnreadCount}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 text-gray-400 dark:text-gray-500 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors">
            <ChevronUp className="w-4 h-4" />
          </div>
        </button>
      )}

      {/* EXPANDED FLOATING MESSENGER WINDOW */}
      {isOpen && (
        <div 
          className="w-[94vw] sm:w-[380px] h-[520px] max-h-[calc(100vh-80px)] flex flex-col bg-white dark:bg-[#0E171B] border border-b-0 border-gray-100 dark:border-slate-800/80 rounded-t-2xl shadow-2xl overflow-hidden transition-all duration-200 animate-fade-in"
          id="floating-messaging-card"
        >
          {/* HEADER BAR */}
          <div className="h-12 px-3.5 bg-white dark:bg-[#0E171B] border-b border-gray-100 dark:border-slate-800/80 flex items-center justify-between shrink-0">
            {activeThread ? (
              /* Conversation Header */
              <div className="flex items-center gap-2.5 min-w-0">
                <button
                  onClick={() => setActiveThreadId(null)}
                  className="p-1 rounded-md text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-800 transition cursor-pointer"
                  title="Back to all conversations"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <div className="relative shrink-0">
                  {activeThread.avatarUrl ? (
                    <img 
                      src={activeThread.avatarUrl} 
                      alt={activeThread.name} 
                      className="w-7 h-7 rounded-full object-cover"
                    />
                  ) : (
                    <div className={`w-7 h-7 rounded-full ${activeThread.avatarColor || 'bg-blue-600'} text-white flex items-center justify-center text-[10px] font-bold`}>
                      {activeThread.name.split(' ').map(n => n[0]).join('')}
                    </div>
                  )}
                  {activeThread.isOnline && (
                    <span className="w-2 h-2 rounded-full bg-emerald-500 ring-1.5 ring-white dark:ring-[#0E171B] absolute -bottom-0.5 -right-0.5" />
                  )}
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-gray-900 dark:text-white truncate flex items-center gap-1.5">
                    <span className="truncate">{activeThread.name}</span>
                  </div>
                  <div className="text-[9.5px] text-gray-500 dark:text-gray-400 truncate">
                    {activeThread.company} • {activeThread.isOnline ? 'Online' : 'Offline'}
                  </div>
                </div>
              </div>
            ) : (
              /* Thread List Header */
              <div className="flex items-center gap-2">
                <div className="relative flex items-center justify-center">
                  <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-[10px]">
                    <MessageSquare className="w-3.5 h-3.5" />
                  </div>
                  <span className="w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-[#0E171B] absolute -bottom-0.5 -right-0.5" />
                </div>
                <span className="text-xs font-bold text-gray-900 dark:text-white tracking-tight">
                  Messaging
                </span>
                {totalUnreadCount > 0 && (
                  <span className="bg-blue-600 text-white text-[9px] font-extrabold px-1.5 py-0.2 rounded-full">
                    {totalUnreadCount}
                  </span>
                )}
              </div>
            )}

            {/* Window Controls */}
            <div className="flex items-center gap-1">
              {onOpenFullChats && (
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onOpenFullChats();
                  }}
                  className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-800 transition cursor-pointer"
                  title="Expand to full screen"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-800 transition cursor-pointer"
                title="Minimize messenger"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => {
                  setIsOpen(false);
                  setActiveThreadId(null);
                }}
                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-800 transition cursor-pointer"
                title="Close messenger"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* WINDOW BODY */}
          {activeThread ? (
            /* CONVERSATION VIEW */
            <div className="flex-1 flex flex-col min-h-0 bg-[#F8FAFC] dark:bg-[#0A1014]">
              {/* Context Banner */}
              <div className="px-3.5 py-2 bg-blue-50/70 dark:bg-blue-950/30 border-b border-blue-100 dark:border-blue-900/40 flex items-center justify-between text-[10px] text-blue-800 dark:text-blue-300">
                <span className="flex items-center gap-1.5 font-medium truncate">
                  <Building2 className="w-3 h-3 text-blue-500 shrink-0" />
                  <span className="truncate">{activeThread.role} • {activeThread.company}</span>
                </span>
                <span className="px-1.5 py-0.2 rounded bg-blue-100 dark:bg-blue-900/60 font-bold shrink-0">
                  {activeThread.statusTag}
                </span>
              </div>

              {/* Messages Stream */}
              <div className="flex-1 overflow-y-auto p-3.5 space-y-2.5">
                {activeThread.messages.map(msg => {
                  const isUser = msg.sender === 'You';
                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                    >
                      <div
                        className={`max-w-[85%] rounded-2xl px-3 py-2 text-xs leading-relaxed ${
                          isUser
                            ? 'bg-blue-600 text-white rounded-br-xs shadow-xs'
                            : 'bg-white dark:bg-[#121B21] text-gray-800 dark:text-gray-200 border border-gray-150 dark:border-slate-800 rounded-bl-xs shadow-xs'
                        }`}
                      >
                        {msg.text}
                      </div>
                      <div className="flex items-center gap-1 mt-0.5 px-1 text-[8.5px] text-gray-400 dark:text-gray-500">
                        <span>{msg.time}</span>
                        {isUser && <CheckCheck className="w-2.5 h-2.5 text-blue-500" />}
                      </div>
                    </div>
                  );
                })}
                <div ref={messagesEndRef} />
              </div>

              {/* Quick Action Chips */}
              <div className="px-3 py-1.5 bg-white dark:bg-[#0E171B] border-t border-gray-100 dark:border-slate-800/80 flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
                <button
                  type="button"
                  onClick={() => handleQuickAction('Rate confirmed at $85/hr C2C.')}
                  className="flex items-center gap-1 px-2 py-1 rounded-full bg-gray-100 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-950/40 text-[9.5px] font-semibold text-gray-700 dark:text-gray-300 whitespace-nowrap transition cursor-pointer"
                >
                  <DollarSign className="w-3 h-3 text-emerald-500" />
                  Rate: $85/hr C2C
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickAction('Candidate is available for client interview this Thursday 2 PM EST.')}
                  className="flex items-center gap-1 px-2 py-1 rounded-full bg-gray-100 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-950/40 text-[9.5px] font-semibold text-gray-700 dark:text-gray-300 whitespace-nowrap transition cursor-pointer"
                >
                  <Calendar className="w-3 h-3 text-blue-500" />
                  Request Interview
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickAction('Sharing full resume and candidate hotlist details.')}
                  className="flex items-center gap-1 px-2 py-1 rounded-full bg-gray-100 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-950/40 text-[9.5px] font-semibold text-gray-700 dark:text-gray-300 whitespace-nowrap transition cursor-pointer"
                >
                  <FileText className="w-3 h-3 text-indigo-500" />
                  Share Hotlist
                </button>
              </div>

              {/* Input Bar */}
              <div className="p-2.5 bg-white dark:bg-[#0E171B] border-t border-gray-150 dark:border-slate-800 flex items-center gap-2 shrink-0">
                <div className="flex-1 relative flex items-center">
                  <input
                    type="text"
                    value={inputMessage}
                    onChange={e => setInputMessage(e.target.value)}
                    onKeyDown={e => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleSendMessage();
                      }
                    }}
                    placeholder="Write a message..."
                    className="w-full bg-gray-100 dark:bg-[#151D24] text-xs text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 rounded-xl px-3.5 py-2 pr-8 outline-none focus:ring-1 focus:ring-blue-500 transition"
                  />
                  <button
                    type="button"
                    onClick={() => setInputMessage(prev => prev + ' 👍')}
                    className="absolute right-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 cursor-pointer p-1"
                    title="Add reaction"
                  >
                    <Smile className="w-3.5 h-3.5" />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim()}
                  className={`h-8 w-8 rounded-xl flex items-center justify-center transition cursor-pointer shrink-0 ${
                    inputMessage.trim()
                      ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-xs'
                      : 'bg-gray-100 dark:bg-slate-800 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ) : (
            /* CONVERSATION LIST VIEW */
            <div className="flex-1 flex flex-col min-h-0 bg-white dark:bg-[#0E171B]">
              {/* Search Bar */}
              <div className="p-3 border-b border-gray-100 dark:border-slate-800/80">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-gray-400 dark:text-gray-500 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder="Search messages or partners..."
                    className="w-full bg-gray-50 dark:bg-[#141C22] text-xs text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 rounded-lg pl-8.5 pr-3 py-1.5 outline-none focus:ring-1 focus:ring-blue-500 transition"
                  />
                </div>

                {/* Filter Pills */}
                <div className="flex items-center gap-1.5 mt-2">
                  <button
                    onClick={() => setFilterType('all')}
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold cursor-pointer transition ${
                      filterType === 'all'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200'
                    }`}
                  >
                    All
                  </button>
                  <button
                    onClick={() => setFilterType('unread')}
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold cursor-pointer transition flex items-center gap-1 ${
                      filterType === 'unread'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200'
                    }`}
                  >
                    Unread
                    {totalUnreadCount > 0 && (
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                    )}
                  </button>
                  <button
                    onClick={() => setFilterType('hotlist')}
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold cursor-pointer transition ${
                      filterType === 'hotlist'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200'
                    }`}
                  >
                    Hotlists
                  </button>
                </div>
              </div>

              {/* Conversation Threads Scrollable List */}
              <div className="flex-1 overflow-y-auto divide-y divide-gray-100 dark:divide-slate-850">
                {filteredThreads.length === 0 ? (
                  <div className="p-8 text-center text-gray-400 dark:text-gray-500 text-xs">
                    No conversations found.
                  </div>
                ) : (
                  filteredThreads.map(thread => (
                    <button
                      key={thread.id}
                      onClick={() => handleSelectThread(thread.id)}
                      className={`w-full p-3 flex items-start gap-3 text-left hover:bg-gray-50 dark:hover:bg-slate-900/60 transition cursor-pointer group ${
                        thread.unread > 0 ? 'bg-blue-50/30 dark:bg-blue-950/15' : ''
                      }`}
                    >
                      <div className="relative shrink-0 mt-0.5">
                        {thread.avatarUrl ? (
                          <img
                            src={thread.avatarUrl}
                            alt={thread.name}
                            className="w-8 h-8 rounded-full object-cover"
                          />
                        ) : (
                          <div className={`w-8 h-8 rounded-full ${thread.avatarColor || 'bg-blue-600'} text-white flex items-center justify-center text-[11px] font-bold`}>
                            {thread.name.split(' ').map(n => n[0]).join('')}
                          </div>
                        )}
                        {thread.isOnline && (
                          <span className="w-2 h-2 rounded-full bg-emerald-500 ring-1.5 ring-white dark:ring-[#0E171B] absolute -bottom-0.5 -right-0.5" />
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-0.5">
                          <span className={`text-xs truncate ${thread.unread > 0 ? 'font-bold text-gray-900 dark:text-white' : 'font-semibold text-gray-800 dark:text-gray-200'}`}>
                            {thread.name}
                          </span>
                          <span className="text-[9px] text-gray-400 dark:text-gray-500 shrink-0 ml-1">
                            {thread.lastTime}
                          </span>
                        </div>
                        <div className="text-[10px] text-gray-500 dark:text-gray-400 truncate mb-1">
                          {thread.company}
                        </div>
                        <p className={`text-[10.5px] leading-tight truncate ${thread.unread > 0 ? 'text-gray-900 dark:text-gray-200 font-medium' : 'text-gray-500 dark:text-gray-400'}`}>
                          {thread.lastMessage}
                        </p>
                      </div>

                      {thread.unread > 0 && (
                        <div className="shrink-0 mt-2">
                          <span className="w-2 h-2 rounded-full bg-blue-600 block" />
                        </div>
                      )}
                    </button>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

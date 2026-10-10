import React, { useState, useMemo, useEffect } from 'react';
import { 
  MessageSquare, 
  Users, 
  Search, 
  MoreVertical, 
  Send, 
  Smile, 
  ExternalLink, 
  Trash2, 
  Check, 
  ChevronRight,
  CircleDot,
  Lock,
  CheckCheck,
  Building2,
  Sparkles,
  ShieldCheck,
  Info,
  Clock,
  Briefcase,
  X
} from 'lucide-react';

interface ChatPanelProps {
  onPostJobClick: () => void;
  directChatTarget: { name: string; role: string; avatarColor?: string } | null;
  onClearDirectChatTarget: () => void;
  currentRole?: 'Recruiter' | 'Bench Sales' | 'Job Seeker';
  initialSeekerThreadId?: string | null;
}

interface ChatSession {
  id: string;
  name: string;
  role: string;
  company?: string;
  messagePreview: string;
  statusTag?: string; // e.g. "Request Sent", "Recruiter-Initiated", "Pending Confirmation", "Confirmed & Active"
  time: string;
  avatarUrl?: string;
  avatarColor?: string;
  isOnline?: boolean;
  isPendingRequest?: boolean; // If true, candidate cannot chat until confirmed
  initiatedBy?: 'recruiter' | 'seeker';
  isConfirmedByRecruiter?: boolean;
  jobReference?: {
    title: string;
    rate?: string;
    location?: string;
  };
  messages: Array<{
    id: string;
    sender: 'You' | 'Them';
    text?: string;
    time: string;
    isTable?: boolean;
    tableData?: Array<{
      title: string;
      location: string;
      experience: string;
    }>;
  }>;
}

interface ChatConnection {
  id: string;
  name: string;
  company: string;
  role: string;
  avatarUrl?: string;
  avatarColor?: string;
  specialty?: string;
}

export default function ChatPanel({ 
  onPostJobClick, 
  directChatTarget, 
  onClearDirectChatTarget, 
  currentRole = 'Recruiter',
  initialSeekerThreadId 
}: ChatPanelProps) {
  // Sidebar sub-tab setting
  const [subTab, setSubTab] = useState<'chats' | 'connections'>('chats');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [connectionCount, setConnectionCount] = useState(currentRole === 'Job Seeker' ? 5 : 48);
  const [activeActionMenuId, setActiveActionMenuId] = useState<string | null>(null);

  // New Seeker Inquiry Modal State
  const [isInitiateModalOpen, setIsInitiateModalOpen] = useState(false);
  const [targetRecruiterForInquiry, setTargetRecruiterForInquiry] = useState<ChatConnection | null>(null);
  const [inquiryRoleText, setInquiryRoleText] = useState('Senior Frontend / TypeScript Engineer');
  const [inquiryNoteText, setInquiryNoteText] = useState(
    "Hi, I noticed your active requirements on KyConnect. My Core Domain Assessment is verified at 80% with proctored benchmarking. I would love to connect regarding potential alignment."
  );

  // Recruiter / Bench Sales default chat sessions
  const defaultRecruiterSessions: ChatSession[] = [
    {
      id: 'session-1',
      name: 'Sai Vardhan Bolla',
      role: 'Recruiter & Bench Sales',
      messagePreview: "Hi! I'm interested in your candidate ...",
      statusTag: 'Direct B2B',
      time: '18:37',
      avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150',
      isPendingRequest: false,
      isConfirmedByRecruiter: true,
      messages: [
        {
          id: 'm1-1',
          sender: 'You',
          text: "Hi! I'm interested in your candidate profiles. Let me know if we can coordinate.",
          time: '18:37'
        }
      ]
    },
    {
      id: 'session-2',
      name: 'Suresh Papabathini',
      role: 'Bench Sales Recruiter',
      messagePreview: 'Can we discuss about your profile ...',
      statusTag: 'Direct B2B',
      time: 'May 26',
      avatarColor: 'bg-blue-600',
      isPendingRequest: false,
      isConfirmedByRecruiter: true,
      messages: [
        {
          id: 'm2-1',
          sender: 'Them',
          isTable: true,
          tableData: [
            {
              title: 'Full Stack Python / Pyspark Developer',
              location: 'North Carolina',
              experience: '5 - 10 years'
            }
          ],
          time: 'Mar 16'
        },
        {
          id: 'm2-2',
          sender: 'Them',
          isTable: true,
          tableData: [
            {
              title: 'Python Full Stack Developer',
              location: 'North Carolina',
              experience: '8 - 15 years'
            }
          ],
          time: 'May 4'
        }
      ]
    },
    {
      id: 'session-3',
      name: 'Divya M',
      role: 'Sr Technical Recruiter',
      messagePreview: 'Broadcasted Jobs',
      time: 'May 04',
      avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
      isOnline: true,
      isConfirmedByRecruiter: true,
      messages: [
        {
          id: 'm3-1',
          sender: 'Them',
          text: 'Shared several roles for Java development in Dallas, TX. Please review our hotlist.',
          time: 'May 04'
        }
      ]
    },
    {
      id: 'session-4',
      name: 'Bhanupriya Manyam',
      role: 'Recruiter & Bench Sales',
      messagePreview: 'Broadcasted Jobs',
      time: 'Mar 26',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
      isOnline: true,
      isConfirmedByRecruiter: true,
      messages: [
        {
          id: 'm4-1',
          sender: 'Them',
          text: 'We have matching direct clients for AWS Cloud positions starting next week.',
          time: 'Mar 26'
        }
      ]
    },
    {
      id: 'session-5',
      name: 'Phani Yogesh Nama',
      role: 'Recruiter',
      messagePreview: 'Broadcasted Jobs',
      time: 'Mar 24',
      avatarColor: 'bg-blue-500',
      isConfirmedByRecruiter: true,
      messages: [
        {
          id: 'm5-1',
          sender: 'Them',
          text: 'Need immediate resume for Azure DevOps hybrid role in Chicago.',
          time: 'Mar 24'
        }
      ]
    }
  ];

  // Job Seeker specialized initial threads with explicit Recruiter-Initiated and Candidate-Initiated states
  const defaultSeekerSessions: ChatSession[] = [
    {
      id: 'thread-rec-1',
      name: 'Sarah Jenkins',
      role: 'Lead Technical Recruiter • TechStaff Apex Partners',
      company: 'TechStaff Apex Partners',
      messagePreview: 'Hi Surendra, I reviewed your verified domain assessment results...',
      statusTag: 'Recruiter-Initiated',
      time: '10:14 AM',
      avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150',
      isOnline: true,
      isPendingRequest: false,
      initiatedBy: 'recruiter',
      isConfirmedByRecruiter: true,
      jobReference: {
        title: 'Senior Frontend / TypeScript Architect',
        rate: '$145,000 / yr ($75/hr C2C)',
        location: 'San Francisco, CA (Hybrid / Remote)'
      },
      messages: [
        {
          id: 'msg-01',
          sender: 'Them',
          text: 'Hi Surendra, I reviewed your verified domain assessment results (80% score) and React architecture portfolio on KyConnect. We have an active requirement with our client Techsol Enterprises that closely aligns with your background. Are you open for a quick 15-minute alignment call this week?',
          time: '10:14 AM'
        }
      ]
    },
    {
      id: 'thread-rec-2',
      name: 'Marcus Vance',
      role: 'Senior Talent Acquisition Partner • TekSolutions Inc.',
      company: 'TekSolutions Inc.',
      messagePreview: 'Hello Surendra, your verified assessment benchmark in systems logic...',
      statusTag: 'Recruiter-Initiated',
      time: 'Yesterday',
      avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
      isOnline: true,
      isPendingRequest: false,
      initiatedBy: 'recruiter',
      isConfirmedByRecruiter: true,
      jobReference: {
        title: 'Lead UI Software Engineer',
        rate: '$160,000 / yr',
        location: 'Austin, TX (Remote)'
      },
      messages: [
        {
          id: 'msg-02',
          sender: 'Them',
          text: 'Hello Surendra, your verified assessment benchmark in systems logic and architecture caught our attention. Our client Vanguard IT has an immediate opening for a Staff UI Engineer. Could you confirm your current work authorization and availability date?',
          time: 'Yesterday'
        }
      ]
    },
    {
      id: 'thread-rec-3',
      name: 'Priya Sharma',
      role: 'Bench Delivery Director • Acetech Group Corp',
      company: 'Acetech Group Corp',
      messagePreview: 'Hi Surendra, we submitted your profile to the client hiring manager...',
      statusTag: 'Recruiter-Initiated',
      time: '2 days ago',
      avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=150',
      isOnline: false,
      isPendingRequest: false,
      initiatedBy: 'recruiter',
      isConfirmedByRecruiter: true,
      jobReference: {
        title: 'React & Next.js Specialization Expert',
        rate: '$85/hr Corp-to-Corp',
        location: 'Dallas, TX (Hybrid)'
      },
      messages: [
        {
          id: 'msg-03',
          sender: 'Them',
          text: 'Hi Surendra, we submitted your profile to the client hiring manager for the React Expert role. The client gave very positive initial feedback on your proctored assessment score and would like to conduct an interview round this week.',
          time: '2 days ago'
        }
      ]
    },
    {
      id: 'thread-rec-4',
      name: 'David Sterling',
      role: 'Director of Talent Sourcing • CloudHire Strategic',
      company: 'CloudHire Strategic',
      messagePreview: 'Inquiry submitted for Principal Cloud Architect',
      statusTag: 'Pending Confirmation',
      time: 'Just now',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
      isOnline: true,
      isPendingRequest: true,
      initiatedBy: 'seeker',
      isConfirmedByRecruiter: false,
      jobReference: {
        title: 'Principal Cloud Architect',
        rate: '$175,000 / yr',
        location: 'San Jose, CA'
      },
      messages: [
        {
          id: 'msg-04',
          sender: 'You',
          text: 'Hi David, I initiated this connection inquiry regarding the Principal Cloud Architect opening. My benchmark assessment score is 80% verified on KyConnect. Looking forward to your review.',
          time: 'Just now'
        }
      ]
    }
  ];

  const [chatSessions, setChatSessions] = useState<ChatSession[]>(() => {
    return currentRole === 'Job Seeker' ? defaultSeekerSessions : defaultRecruiterSessions;
  });

  // Connections list based on role
  const defaultRecruiterConnections: ChatConnection[] = [
    {
      id: 'conn-1',
      name: 'Vijay Yadav',
      company: 'Innovatech Staffing',
      role: 'Bench Sales Recruiter',
      avatarColor: 'bg-emerald-500'
    },
    {
      id: 'conn-2',
      name: 'Bindu P',
      company: 'Esteemit',
      role: 'Senior Recruiter',
      avatarColor: 'bg-indigo-500'
    },
    {
      id: 'conn-3',
      name: 'Preethi Chary',
      company: 'SAVYMINDS CONSULTING LLC',
      role: 'Bench Sales Manager',
      avatarColor: 'bg-teal-500'
    },
    {
      id: 'conn-4',
      name: 'Veda Vyas',
      company: 'Adroit Innovative Solutions',
      role: 'Recruiter',
      avatarColor: 'bg-blue-500'
    },
    {
      id: 'conn-5',
      name: 'Karthik V',
      company: 'BinTech Group LLC',
      role: 'Recruiter & Bench Sales',
      avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150'
    }
  ];

  const defaultSeekerConnections: ChatConnection[] = [
    {
      id: 'rec-dir-1',
      name: 'Jessica Reynolds',
      company: 'Apex Global Staffing',
      role: 'Principal Tech Recruiter',
      specialty: 'React, Cloud & TypeScript Roles',
      avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150'
    },
    {
      id: 'rec-dir-2',
      name: 'Elena Rostova',
      company: 'CloudHire Strategic',
      role: 'VP of Technical Sourcing',
      specialty: 'Enterprise Microfrontends & Full Stack',
      avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=150'
    },
    {
      id: 'rec-dir-3',
      name: 'Brian Keller',
      company: 'Vanguard IT Solutions',
      role: 'Senior Talent Partner',
      specialty: 'FinTech Software Engineering Requirements',
      avatarColor: 'bg-indigo-600'
    },
    {
      id: 'rec-dir-4',
      name: 'Samantha Wei',
      company: 'TechMatrix Partners',
      role: 'Director of Staffing',
      specialty: 'Full Stack, Next.js & Distributed Systems',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150'
    },
    {
      id: 'rec-dir-5',
      name: 'Arvind Patel',
      company: 'InfraCore Systems',
      role: 'Lead Technical Recruiter',
      specialty: 'DevOps, Cloud Platforms & React Native',
      avatarColor: 'bg-teal-600'
    }
  ];

  const [connectionsList, setConnectionsList] = useState<ChatConnection[]>(() => {
    return currentRole === 'Job Seeker' ? defaultSeekerConnections : defaultRecruiterConnections;
  });

  const [messageInput, setMessageInput] = useState('');

  // Synchronize role change
  useEffect(() => {
    if (currentRole === 'Job Seeker') {
      setChatSessions(defaultSeekerSessions);
      setConnectionsList(defaultSeekerConnections);
      setConnectionCount(defaultSeekerConnections.length);
      setActiveSessionId(initialSeekerThreadId || defaultSeekerSessions[0]?.id || null);
    } else {
      setChatSessions(defaultRecruiterSessions);
      setConnectionsList(defaultRecruiterConnections);
      setConnectionCount(defaultRecruiterConnections.length);
      setActiveSessionId(defaultRecruiterSessions[0]?.id || null);
    }
  }, [currentRole]);

  // Handle direct chat target or initial selected thread
  useEffect(() => {
    if (initialSeekerThreadId) {
      const match = chatSessions.find(s => s.id === initialSeekerThreadId);
      if (match) {
        setActiveSessionId(match.id);
      }
    } else if (!activeSessionId && chatSessions.length > 0) {
      setActiveSessionId(chatSessions[0].id);
    }
  }, [initialSeekerThreadId, chatSessions]);

  useEffect(() => {
    if (directChatTarget) {
      const searchName = directChatTarget.name.toLowerCase();
      const existing = chatSessions.find(s => 
        s.name.toLowerCase().includes(searchName) || 
        searchName.includes(s.name.toLowerCase())
      );
      
      if (existing) {
        setActiveSessionId(existing.id);
      } else {
        const newSess: ChatSession = {
          id: `sess-direct-${Date.now()}`,
          name: directChatTarget.name,
          role: directChatTarget.role || 'Recruiter Partner',
          messagePreview: 'Saw your profile on KyConnect',
          time: 'Just now',
          avatarColor: directChatTarget.avatarColor || 'bg-indigo-650',
          initiatedBy: currentRole === 'Job Seeker' ? 'seeker' : 'recruiter',
          isPendingRequest: currentRole === 'Job Seeker',
          isConfirmedByRecruiter: currentRole !== 'Job Seeker',
          statusTag: currentRole === 'Job Seeker' ? 'Pending Confirmation' : undefined,
          messages: [
            {
              id: `msg-direct-init-${Date.now()}`,
              sender: 'You',
              text: `Hi ${directChatTarget.name}! I would like to connect regarding open positions.`,
              time: 'Just now'
            }
          ]
        };
        setChatSessions(prev => [newSess, ...prev]);
        setActiveSessionId(newSess.id);
      }
      setSubTab('chats');
      onClearDirectChatTarget();
    }
  }, [directChatTarget, chatSessions, onClearDirectChatTarget, currentRole]);

  // Filtering Logic
  const filteredSessions = useMemo(() => {
    return chatSessions.filter(s => 
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      s.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.messagePreview.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [chatSessions, searchQuery]);

  const filteredConnections = useMemo(() => {
    return connectionsList.filter(c => 
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.role.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [connectionsList, searchQuery]);

  const activeSession = chatSessions.find(s => s.id === activeSessionId) || null;

  // Send message handler (only permitted when confirmed by recruiter)
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageInput.trim() || !activeSessionId) return;

    // Enforce platform rule: Job Seeker cannot chat if pending confirmation
    if (activeSession && currentRole === 'Job Seeker' && (activeSession.isPendingRequest || !activeSession.isConfirmedByRecruiter)) {
      return;
    }

    setChatSessions(prev => 
      prev.map(s => {
        if (s.id === activeSessionId) {
          const newMsg = {
            id: `msg-${Date.now()}`,
            sender: 'You' as const,
            text: messageInput.trim(),
            time: 'Just now'
          };
          return {
            ...s,
            messagePreview: messageInput.trim(),
            messages: [...s.messages, newMsg]
          };
        }
        return s;
      })
    );
    setMessageInput('');
  };

  // Recruiter Confirmation Simulation (Enables full bidirectional chat)
  const handleConfirmByRecruiter = (sessionId: string) => {
    setChatSessions(prev =>
      prev.map(s => {
        if (s.id === sessionId) {
          const acceptanceMessage = {
            id: `msg-confirm-${Date.now()}`,
            sender: 'Them' as const,
            text: `Hi Surendra, thank you for reaching out! I reviewed your verified profile and 80% benchmark assessment. I've accepted your inquiry request. We can now discuss our requirements directly.`,
            time: 'Just now'
          };
          return {
            ...s,
            isConfirmedByRecruiter: true,
            isPendingRequest: false,
            statusTag: 'Confirmed & Active',
            messagePreview: 'Recruiter confirmed inquiry request',
            messages: [...s.messages, acceptanceMessage]
          };
        }
        return s;
      })
    );
  };

  // Open Initiate Inquiry Modal for a recruiter
  const handleOpenInitiateModal = (recruiter: ChatConnection) => {
    setTargetRecruiterForInquiry(recruiter);
    setIsInitiateModalOpen(true);
  };

  // Submit Candidate Inquiry to Recruiter
  const handleSendCandidateInquiry = () => {
    if (!targetRecruiterForInquiry) return;

    const newThreadId = `thread-seeker-init-${Date.now()}`;
    const newSession: ChatSession = {
      id: newThreadId,
      name: targetRecruiterForInquiry.name,
      role: `${targetRecruiterForInquiry.role} • ${targetRecruiterForInquiry.company}`,
      company: targetRecruiterForInquiry.company,
      messagePreview: inquiryNoteText.slice(0, 50) + '...',
      statusTag: 'Pending Confirmation',
      time: 'Just now',
      avatarUrl: targetRecruiterForInquiry.avatarUrl,
      avatarColor: targetRecruiterForInquiry.avatarColor,
      isOnline: true,
      initiatedBy: 'seeker',
      isPendingRequest: true, // Candidate must await confirmation!
      isConfirmedByRecruiter: false,
      jobReference: {
        title: inquiryRoleText,
        location: 'Verified Platform Match'
      },
      messages: [
        {
          id: `msg-init-${Date.now()}`,
          sender: 'You',
          text: inquiryNoteText,
          time: 'Just now'
        }
      ]
    };

    setChatSessions(prev => [newSession, ...prev]);
    setActiveSessionId(newThreadId);
    setSubTab('chats');
    setIsInitiateModalOpen(false);
    setTargetRecruiterForInquiry(null);
  };

  const handleRemoveConnection = (id: string) => {
    setConnectionsList(prev => prev.filter(c => c.id !== id));
    setConnectionCount(prev => Math.max(0, prev - 1));
    setActiveActionMenuId(null);
  };

  return (
    <div 
      className="bg-white dark:bg-[#090D10] text-[#1E293B] dark:text-slate-200 border border-gray-200 dark:border-slate-800 rounded-lg shadow-md h-[calc(100vh-140px)] min-h-[580px] max-h-[820px] overflow-hidden flex flex-col lg:flex-row text-left font-sans animate-fade-in"
      id="recruiting-hub-chat-root"
    >
      {/* LEFT COLUMN: Search, tabs, list of cards */}
      <div 
        className="w-full lg:w-80 shrink-0 border-r border-gray-200 dark:border-slate-800 flex flex-col bg-white dark:bg-[#0D1216] h-full"
        id="chat-sidebar"
      >
        {/* Search */}
        <div className="p-4 flex flex-col gap-3">
          <div className="relative">
            <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-gray-400 dark:text-slate-500" />
            <input 
              type="text" 
              placeholder={
                subTab === 'chats' 
                  ? currentRole === 'Job Seeker' ? "Search inquiries or recruiters..." : "Search users or messages..." 
                  : currentRole === 'Job Seeker' ? "Search recruiter directory..." : "Search connections..."
              }
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#EDF2F7] dark:bg-[#161D24] text-xs py-3 pl-10 pr-4 rounded-lg border-none outline-none focus:ring-1 focus:ring-blue-500 text-gray-800 dark:text-slate-200 placeholder-gray-500 dark:placeholder-slate-400"
              id="search-input-chats-tab"
            />
          </div>

          {/* Sub-tab selection buttons in grey container */}
          <div className="flex bg-[#EEF2F6] dark:bg-[#151D24] p-1 rounded-lg" id="subtab-toggles-container">
            <button
              onClick={() => { setSubTab('chats'); setSearchQuery(''); }}
              className={`flex-1 flex items-center justify-center gap-2 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                subTab === 'chats'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-slate-100'
              }`}
              id="chat-subtab-chats"
            >
              <MessageSquare className="h-4 w-4" />
              <span>{currentRole === 'Job Seeker' ? 'Inquiries' : 'Chats'}</span>
              <span className="text-[10px] bg-black/10 dark:bg-white/10 px-1.5 py-0.2 rounded-full font-mono">
                {chatSessions.length}
              </span>
            </button>
            <button
              onClick={() => { setSubTab('connections'); setSearchQuery(''); }}
              className={`flex-1 flex items-center justify-center gap-2 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                subTab === 'connections'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-slate-100'
              }`}
              id="chat-subtab-connections"
            >
              <Users className="h-4 w-4" />
              <span>{currentRole === 'Job Seeker' ? 'Recruiters' : 'Connections'}</span>
              <span className="text-[10px] bg-slate-200/50 dark:bg-slate-700/50 px-1.5 py-0.2 rounded-full text-current font-semibold font-mono">
                {connectionCount}
              </span>
            </button>
          </div>
        </div>

        {/* Scrollable list area */}
        <div 
          className="flex-1 overflow-y-auto divide-y divide-gray-100 dark:divide-slate-800/60 no-scrollbar"
          id="chat-list-scrollable"
        >
          {subTab === 'chats' ? (
            filteredSessions.length > 0 ? (
              filteredSessions.map((session) => {
                const isActive = activeSessionId === session.id;
                const isPending = currentRole === 'Job Seeker' && (session.isPendingRequest || (session.initiatedBy === 'seeker' && !session.isConfirmedByRecruiter));
                
                return (
                  <div
                    key={session.id}
                    onClick={() => setActiveSessionId(session.id)}
                    className={`p-3.5 flex gap-3.5 items-start cursor-pointer transition relative hover:bg-slate-50/60 dark:hover:bg-slate-850/30 ${
                      isActive ? 'bg-blue-50/50 dark:bg-blue-500/10 border-l-4 border-blue-600' : ''
                    }`}
                  >
                    {/* Rounded avatar / photo */}
                    <div className="relative shrink-0 mt-0.5">
                      {session.avatarUrl ? (
                        <img 
                          src={session.avatarUrl} 
                          alt={session.name} 
                          className="h-[40px] w-[40px] rounded-full object-cover border border-gray-100 dark:border-slate-800"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className={`h-[40px] w-[40px] rounded-full ${session.avatarColor || 'bg-blue-600'} text-white flex items-center justify-center text-xs font-semibold shadow-xs`}>
                          {session.name.split(' ').map(n => n[0]).join('')}
                        </div>
                      )}

                      {/* Online Indicator Dot */}
                      {session.isOnline && (
                        <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 border-2 border-white dark:border-slate-900" />
                      )}
                    </div>

                    {/* Meta info columns */}
                    <div className="flex-1 min-w-0 pr-1">
                      <div className="flex justify-between items-start gap-1">
                        <span className="text-xs font-bold text-gray-900 dark:text-slate-100 truncate">
                          {session.name}
                        </span>
                        <span className="text-[10px] text-gray-400 dark:text-slate-500 shrink-0 font-mono">
                          {session.time}
                        </span>
                      </div>

                      <div className="text-[11px] text-gray-500 dark:text-slate-400 mt-0.5 truncate">
                        {session.role}
                      </div>

                      <div className="text-[11px] text-gray-400 dark:text-slate-500 mt-1 truncate">
                        {session.messagePreview}
                      </div>

                      {/* Status Badges for Job Seeker flow */}
                      <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                        {isPending ? (
                          <span className="text-[9px] font-bold px-1.5 py-0.2 rounded-md bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800/60 flex items-center gap-1">
                            <Lock className="h-2.5 w-2.5" /> Awaiting Confirmation
                          </span>
                        ) : session.statusTag === 'Recruiter-Initiated' ? (
                          <span className="text-[9px] font-bold px-1.5 py-0.2 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800/60 flex items-center gap-1">
                            <ShieldCheck className="h-2.5 w-2.5" /> Recruiter-Initiated
                          </span>
                        ) : session.statusTag ? (
                          <span className="text-[9px] font-bold px-1.5 py-0.2 rounded-md bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60 flex items-center gap-1">
                            <CheckCheck className="h-2.5 w-2.5" /> {session.statusTag}
                          </span>
                        ) : null}
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="p-8 text-center text-xs text-gray-400 dark:text-slate-500">
                No active conversations found
              </div>
            )
          ) : (
            filteredConnections.length > 0 ? (
              filteredConnections.map((conn) => (
                <div
                  key={conn.id}
                  className="p-3.5 flex gap-3 items-center justify-between hover:bg-slate-50/50 dark:hover:bg-slate-850/20 transition relative"
                >
                  <div className="flex gap-3 items-center min-w-0">
                    <div className="shrink-0">
                      {conn.avatarUrl ? (
                        <img 
                          src={conn.avatarUrl} 
                          alt={conn.name} 
                          className="h-10 w-10 rounded-full object-cover border border-gray-100 dark:border-slate-800"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className={`h-10 w-10 rounded-full ${conn.avatarColor || 'bg-emerald-600'} text-white flex items-center justify-center text-xs font-semibold shadow-xs`}>
                          {conn.name.split(' ').map(n => n[0]).join('')}
                        </div>
                      )}
                    </div>
                    <div className="min-w-0">
                      <span className="text-xs font-bold text-gray-900 dark:text-slate-100 block truncate">
                        {conn.name}
                      </span>
                      <span className="text-[10px] text-gray-500 dark:text-slate-400 truncate block">
                        {conn.company}
                      </span>
                      <span className="text-[10px] text-gray-400 dark:text-slate-500 truncate block mt-0.5">
                        {conn.specialty || conn.role}
                      </span>
                    </div>
                  </div>

                  {/* Actions column */}
                  <div className="flex items-center gap-2 shrink-0">
                    {currentRole === 'Job Seeker' ? (
                      <button
                        onClick={() => handleOpenInitiateModal(conn)}
                        className="bg-blue-600 hover:bg-blue-700 text-white text-[10.5px] font-bold font-sans px-2.5 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer transition shadow-2xs"
                        title="Initiate connection inquiry to recruiter"
                      >
                        <Send className="h-3 w-3" />
                        <span>Initiate</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          const newSess: ChatSession = {
                            id: `sess-conn-${conn.id}`,
                            name: conn.name,
                            role: `${conn.company} | ${conn.role}`,
                            messagePreview: 'Started a conversation',
                            statusTag: 'Direct B2B',
                            time: 'Just now',
                            avatarColor: conn.avatarColor,
                            avatarUrl: conn.avatarUrl,
                            isConfirmedByRecruiter: true,
                            isPendingRequest: false,
                            messages: [
                              {
                                id: `msg-conn-init`,
                                sender: 'Them',
                                text: `Hi there! Pleased to connect. How can I assist with your bench needs?`,
                                time: 'Just now'
                              }
                            ]
                          };
                          setChatSessions(prev => [newSess, ...prev]);
                          setActiveSessionId(newSess.id);
                          setSubTab('chats');
                        }}
                        className="bg-blue-600 hover:bg-blue-700 text-white text-[10.5px] font-bold font-sans px-3 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer transition shadow-2xs"
                      >
                        <Send className="h-3 w-3" />
                        <span>Message</span>
                      </button>
                    )}

                    <button
                      onClick={() => setActiveActionMenuId(activeActionMenuId === conn.id ? null : conn.id)}
                      className="p-1 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg text-gray-400 dark:text-slate-500 cursor-pointer"
                    >
                      <MoreVertical className="h-4 w-4" />
                    </button>

                    {activeActionMenuId === conn.id && (
                      <div className="absolute right-0 top-9 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-lg shadow-xl p-1 z-30 min-w-[150px] animate-fade-in-down">
                        <button
                          onClick={() => handleRemoveConnection(conn.id)}
                          className="w-full text-left flex items-center gap-2 p-2 rounded-lg text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 cursor-pointer transition"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Remove</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center text-xs text-gray-400 dark:text-slate-500">
                No recruiters found in directory
              </div>
            )
          )}
        </div>
      </div>

      {/* RIGHT MAIN VIEWPORT */}
      <div 
        className="flex-1 flex flex-col bg-[#F7FAFC] dark:bg-[#090D10]" 
        id="chat-main-viewport"
      >
        {activeSession ? (
          <div className="flex flex-col h-full overflow-hidden">
            {/* Header toolbar */}
            <div className="bg-white dark:bg-[#0D1216] border-b border-gray-200 dark:border-slate-800 p-3.5 shrink-0 flex items-center justify-between shadow-2xs">
              <div className="flex items-center gap-3 min-w-0">
                <div>
                  {activeSession.avatarUrl ? (
                    <img 
                      src={activeSession.avatarUrl} 
                      alt={activeSession.name} 
                      className="h-10 w-10 rounded-full object-cover border border-gray-100 dark:border-slate-800"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className={`h-10 w-10 rounded-full ${activeSession.avatarColor || 'bg-blue-600'} text-white flex items-center justify-center text-xs font-semibold shadow-xs`}>
                      {activeSession.name.split(' ').map(n => n[0]).join('')}
                    </div>
                  )}
                </div>
                <div className="min-w-0 text-left">
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-bold text-gray-900 dark:text-slate-100 truncate">{activeSession.name}</h4>
                    
                    {/* Status Badge in Header */}
                    {currentRole === 'Job Seeker' && (activeSession.isPendingRequest || (activeSession.initiatedBy === 'seeker' && !activeSession.isConfirmedByRecruiter)) ? (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800/70 flex items-center gap-1 shrink-0">
                        <Lock className="h-3 w-3" /> Awaiting Confirmation
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/70 flex items-center gap-1 shrink-0">
                        <CheckCheck className="h-3 w-3" /> {currentRole === 'Job Seeker' ? 'Confirmed & Active' : 'Direct B2B Active'}
                      </span>
                    )}
                  </div>
                  <p className="text-[10px] text-gray-500 dark:text-slate-400 truncate mt-0.5 font-sans font-medium">{activeSession.role}</p>
                </div>
              </div>

              {/* Requirement pill if attached */}
              {activeSession.jobReference && (
                <div className="hidden md:flex items-center gap-2 bg-slate-100 dark:bg-slate-850 border border-gray-200 dark:border-slate-800 px-3 py-1.5 rounded-lg text-xs">
                  <Briefcase className="h-3.5 w-3.5 text-blue-500 shrink-0" />
                  <div className="text-left">
                    <span className="text-[11px] font-bold text-gray-900 dark:text-slate-200 block truncate max-w-[240px]">
                      {activeSession.jobReference.title}
                    </span>
                    {activeSession.jobReference.rate && (
                      <span className="text-[9.5px] font-mono text-emerald-600 dark:text-emerald-400 block">
                        {activeSession.jobReference.rate}
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Chat History Viewport */}
            <div 
              className="flex-1 overflow-y-auto p-5 space-y-5 flex flex-col bg-slate-50/70 dark:bg-[#0D1114]"
              id="message-scroller"
            >
              {activeSession.messages.map((message) => (
                <div key={message.id} className="flex flex-col gap-2">
                  {/* Central Timestamp Group Badge */}
                  <div className="flex justify-center my-1">
                    <span className="text-[10px] font-bold px-2.5 py-0.5 bg-gray-200/60 dark:bg-slate-800/60 text-gray-500 dark:text-gray-400 rounded-md font-sans">
                      {message.time}
                    </span>
                  </div>

                  {/* Message Bubble content */}
                  {message.isTable ? (
                    <div className="w-full max-w-[500px] bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-lg p-4 shadow-xs text-left mx-auto hover:shadow-md transition">
                      <div className="overflow-x-auto no-scrollbar">
                        <table className="w-full text-xs">
                          <thead>
                            <tr className="border-b border-gray-100 dark:border-slate-800 text-[11px] font-bold text-gray-800 dark:text-slate-300">
                              <th className="py-2 px-1 text-left whitespace-nowrap">Job Title</th>
                              <th className="py-2 px-1 text-left whitespace-nowrap">Location</th>
                              <th className="py-2 px-1 text-left whitespace-nowrap">Experience</th>
                            </tr>
                          </thead>
                          <tbody>
                            {message.tableData?.map((row, rIdx) => (
                              <tr key={rIdx} className="text-gray-600 dark:text-slate-300 hover:bg-slate-50/60 dark:hover:bg-slate-800/10">
                                <td className="py-2 px-1 font-semibold truncate max-w-[200px] text-blue-600 dark:text-blue-400">
                                  {row.title}
                                </td>
                                <td className="py-2 px-1 truncate max-w-[120px]">{row.location}</td>
                                <td className="py-2 px-1 whitespace-nowrap">{row.experience}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ) : (
                    <div 
                      className={`flex flex-col max-w-[78%] ${
                        message.sender === 'You' ? 'self-end items-end' : 'self-start items-start'
                      }`}
                    >
                      <div 
                        className={`p-3 px-3.5 rounded-lg text-xs leading-relaxed shadow-3xs ${
                          message.sender === 'You'
                            ? 'bg-blue-600 dark:bg-blue-700 text-white'
                            : 'bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800/60 text-gray-800 dark:text-slate-200 font-medium'
                        }`}
                      >
                        {message.text}
                      </div>
                      
                      <div className="flex items-center gap-1 text-[9.5px] text-gray-400 dark:text-slate-500 mt-1 font-mono">
                        <span>{message.time}</span>
                        {message.sender === 'You' && <Check className="h-3 w-3 text-blue-500" />}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* ACTION FOOTER / LIMITATION CONTROL:
                Rule: Job seekers can only initiate; upon recruiter confirmation only can they chat.
                Recruiters and Bench Sales have seamless instant bidirectional chat. */}
            {(currentRole === 'Job Seeker' && (activeSession.isPendingRequest || (activeSession.initiatedBy === 'seeker' && !activeSession.isConfirmedByRecruiter))) ? (
              <div className="bg-amber-50/90 dark:bg-amber-950/40 border-t border-amber-200 dark:border-amber-900/60 p-4 text-left shadow-xs">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="h-8 w-8 rounded-lg bg-amber-100 dark:bg-amber-900/70 text-amber-700 dark:text-amber-300 flex items-center justify-center shrink-0 mt-0.5">
                      <Lock className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h5 className="text-xs font-bold text-gray-900 dark:text-slate-100">
                          Awaiting Recruiter Confirmation
                        </h5>
                        <span className="text-[9.5px] font-mono font-bold bg-amber-200/70 dark:bg-amber-900/80 text-amber-800 dark:text-amber-300 px-1.5 py-0.2 rounded-md">
                          Platform Policy
                        </span>
                      </div>
                      <p className="text-[11px] text-gray-600 dark:text-gray-400 mt-0.5 max-w-xl leading-relaxed">
                        You initiated this inquiry with <strong>{activeSession.name}</strong>. In KyConnect, candidate-initiated inquiries require recruiter acceptance before full bidirectional messaging is unlocked.
                      </p>
                    </div>
                  </div>

                  {/* Interactive Simulation Toggle for testing confirmation */}
                  <button
                    type="button"
                    onClick={() => handleConfirmByRecruiter(activeSession.id)}
                    className="shrink-0 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-2 px-3 rounded-lg flex items-center gap-1.5 transition shadow-xs cursor-pointer"
                    title="Simulate the recruiter accepting your request"
                  >
                    <CheckCheck className="h-3.5 w-3.5" />
                    <span>Simulate Recruiter Acceptance</span>
                  </button>
                </div>
              </div>
            ) : (
              /* Bidirectional chat unlocked (Recruiter-initiated or confirmed) */
              <form 
                onSubmit={handleSendMessage} 
                className="bg-white dark:bg-[#0D1216] border-t border-gray-200 dark:border-slate-800 p-3 flex items-center gap-3 shrink-0"
              >
                <input 
                  type="text"
                  required
                  placeholder={`Reply to ${activeSession.name}...`}
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  className="flex-1 bg-[#EDF2F7] dark:bg-[#151D24] border-none outline-none rounded-lg text-xs py-3 px-4 text-gray-800 dark:text-slate-200 focus:bg-[#E2E8F0] dark:focus:bg-[#1E2933] transition"
                  id="chat-send-message-text-input"
                />

                <button 
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg cursor-pointer shadow-xs shadow-blue-500/20 transform hover:-translate-y-0.5 transition"
                  title="Send message"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        ) : (
          /* Recruiting Hub Welcome screen / Techotlist Welcome State */
          <div className="flex-1 flex flex-col h-full bg-slate-50/50 dark:bg-[#0A0D10]/40 overflow-hidden" id="chat-hub-welcome">
            <div className="flex-1 flex items-center justify-center p-6">
              <div className="w-full max-w-lg bg-white dark:bg-[#0D1216] border border-gray-100 dark:border-slate-800/80 rounded-lg p-8 shadow-xs text-center">
                <div className="h-14 w-14 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 flex items-center justify-center mx-auto mb-4 shadow-xs">
                  <MessageSquare className="h-6 w-6" />
                </div>
                
                <h3 className="text-base font-bold text-gray-900 dark:text-white font-sans leading-tight">
                  {currentRole === 'Job Seeker' ? 'Recruiter Inquiries & Chats' : 'Recruiting Hub Messaging'}
                </h3>
                
                <p className="text-xs text-gray-500 dark:text-slate-400 mt-2 leading-relaxed max-w-sm mx-auto">
                  {currentRole === 'Job Seeker'
                    ? 'Review active recruiter-initiated inquiries, chat directly on job requirements, or initiate verified candidate inquiries.'
                    : currentRole === 'Bench Sales'
                    ? 'Onboard available professionals, establish live candidate hotlists for roles, and tap into direct marketing paths across KyConnect.'
                    : 'Post your open roles for free, tap into hotlists shared by verified marketers, and grow your network.'}
                </p>

                <div className="flex flex-col sm:flex-row gap-3 items-center justify-center mt-6">
                  {currentRole === 'Job Seeker' ? (
                    <button
                      onClick={() => { setSubTab('connections'); setSearchQuery(''); }}
                      className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold font-sans px-4 py-2.5 rounded-lg cursor-pointer transition shadow-xs flex items-center justify-center gap-1.5"
                    >
                      <Users className="h-3.5 w-3.5" />
                      <span>Browse Recruiter Directory</span>
                    </button>
                  ) : (
                    <>
                      <button
                        onClick={onPostJobClick}
                        className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold font-sans px-4 py-2.5 rounded-lg cursor-pointer transition shadow-xs"
                      >
                        {currentRole === 'Bench Sales' ? 'Onboard Candidate' : 'Post a Job'}
                      </button>
                      <button
                        onClick={() => { setSubTab('connections'); setSearchQuery(''); }}
                        className="w-full sm:w-auto bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold font-sans px-4 py-2.5 rounded-lg cursor-pointer transition shadow-xs"
                      >
                        Build your Network
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* CANDIDATE INITIATE INQUIRY MODAL (Enforces confirmation limitation) */}
      {isInitiateModalOpen && targetRecruiterForInquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white dark:bg-[#0A1630] border border-gray-200 dark:border-slate-800 rounded-lg shadow-2xl max-w-md w-full p-6 text-left animate-fade-in">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                  <Send className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900 dark:text-white">
                    Initiate Recruiter Inquiry
                  </h4>
                  <p className="text-[10.5px] text-gray-500 dark:text-gray-400">
                    To: {targetRecruiterForInquiry.name} ({targetRecruiterForInquiry.company})
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsInitiateModalOpen(false)}
                className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-slate-300 rounded-lg"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Candidate Credential Strip */}
            <div className="my-4 p-3 bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200/70 dark:border-blue-800/60 rounded-lg flex items-center gap-3">
              <Sparkles className="h-4 w-4 text-blue-600 dark:text-blue-400 shrink-0" />
              <div className="text-xs text-blue-900 dark:text-blue-300">
                <span className="font-bold">Verified Candidate Profile Attached:</span> Surendra S. (React/TypeScript Architecture, 80% Benchmark Verified).
              </div>
            </div>

            {/* Role Interest */}
            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-gray-700 dark:text-slate-300 mb-1">
                  Target Role / Specialty
                </label>
                <input
                  type="text"
                  value={inquiryRoleText}
                  onChange={(e) => setInquiryRoleText(e.target.value)}
                  className="w-full bg-[#EDF2F7] dark:bg-[#161D24] text-xs py-2.5 px-3 rounded-lg border border-gray-200 dark:border-slate-700 outline-none text-gray-800 dark:text-slate-200"
                  placeholder="e.g. Senior Frontend / TypeScript Engineer"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-700 dark:text-slate-300 mb-1">
                  Inquiry Message / Note
                </label>
                <textarea
                  rows={3}
                  value={inquiryNoteText}
                  onChange={(e) => setInquiryNoteText(e.target.value)}
                  className="w-full bg-[#EDF2F7] dark:bg-[#161D24] text-xs p-3 rounded-lg border border-gray-200 dark:border-slate-700 outline-none text-gray-800 dark:text-slate-200 resize-none"
                  placeholder="Write a concise note..."
                />
              </div>

              {/* Policy limitation notice */}
              <div className="p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 rounded-lg text-[11px] text-amber-800 dark:text-amber-300 flex items-start gap-2">
                <Info className="h-4 w-4 shrink-0 mt-0.5" />
                <p>
                  <strong>Platform Rule:</strong> You can initiate this inquiry. Once submitted, full bidirectional chat will be enabled as soon as <strong>{targetRecruiterForInquiry.name}</strong> accepts your request.
                </p>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setIsInitiateModalOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSendCandidateInquiry}
                className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-2 px-4 rounded-lg flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Send Inquiry & Connect</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

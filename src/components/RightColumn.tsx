import { useState } from 'react';
import { Sparkles, Sparkle, AlertCircle, Plus, Users, Check, Clock, UserPlus } from 'lucide-react';
import { Connection } from '../types';

interface RightColumnProps {
  connections: Connection[];
  onConnect: (id: string) => void;
  onPostJobClick: () => void;
  currentRole?: 'Recruiter' | 'Bench Sales' | 'Job Seeker';
}

export default function RightColumn({
  connections,
  onConnect,
  onPostJobClick,
  currentRole,
}: RightColumnProps) {
  const [alertsEnabled, setAlertsEnabled] = useState(true);

  return (
    <aside className="w-full lg:w-80 flex flex-col gap-5 shrink-0 transition-colors duration-250" id="right-column-sidebar">
      {/* Connections You May Like Widget */}
      <div 
        className="bg-white dark:bg-[#0E171B] rounded-2xl border border-gray-100 dark:border-slate-800 p-4 shadow-sm" 
        id="connections-recommendation-panel"
      >
        <h3 className="font-sans font-bold text-xs text-gray-800 dark:text-white border-b border-gray-50 dark:border-slate-800 pb-2.5 flex items-center gap-1.5 font-display">
          <Users className="h-4 w-4 text-blue-600" />
          Connections you may like
        </h3>

        <div className="flex flex-col gap-3.5 mt-3.5" id="connections-deck-list">
          {connections.map((conn) => (
            <div 
              key={conn.id} 
              className="flex items-center justify-between gap-2.5 bg-gray-50/40 dark:bg-slate-800/35 hover:bg-gray-50 dark:hover:bg-slate-800/60 p-2.5 rounded-xl border border-gray-100/45 dark:border-slate-800 transition"
              id={`conn-item-${conn.id}`}
            >
              <div className="flex items-center gap-2.5">
                <div className={`h-9 w-9 rounded-full ${conn.avatarColor} text-white flex items-center justify-center font-bold text-xs font-display`}>
                  {conn.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="text-left">
                  <p className="text-[11px] font-semibold text-gray-800 dark:text-white leading-none font-display">
                    {conn.name}
                  </p>
                  <p className="text-[9px] text-gray-400 mt-1 font-medium leading-none">
                    {conn.role} at <span className="font-semibold text-gray-600 dark:text-gray-305">{conn.company}</span>
                  </p>
                  <span className="inline-block mt-1 text-[8.5px] font-bold text-blue-650 dark:text-blue-400 bg-blue-50/60 dark:bg-blue-950/40 px-1 rounded">
                    {conn.isActiveHotlist} Active Hotlists
                  </span>
                </div>
              </div>

              <button
                onClick={() => onConnect(conn.id)}
                className={`py-1 px-2.5 rounded-full text-[10px] font-bold cursor-pointer transition flex items-center gap-1 shrink-0 ${
                  conn.status === 'Connect'
                    ? 'border border-blue-600 bg-blue-600 hover:bg-blue-700 text-white'
                    : conn.status === 'Pending'
                    ? 'border border-gray-300 dark:border-slate-700 bg-gray-100/80 dark:bg-slate-800 text-gray-500 dark:text-gray-400 cursor-not-allowed'
                    : 'border border-emerald-600 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400'
                }`}
                disabled={conn.status === 'Pending'}
                id={`btn-connect-${conn.id}`}
              >
                {conn.status === 'Connect' && (
                  <>
                    <UserPlus className="h-3 w-3" />
                    <span>Connect</span>
                  </>
                )}
                {conn.status === 'Pending' && (
                  <>
                    <Clock className="h-3 w-3 text-gray-400" />
                    <span>Sent</span>
                  </>
                )}
                {conn.status === 'Connected' && (
                  <>
                    <Check className="h-3 w-3 stroke-[2.5]" />
                    <span>Matched</span>
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}

import { useState } from 'react';
import { Candidate } from '../types';
import { Eye, Shield, MapPin, Briefcase, Award, ArrowUpRight } from 'lucide-react';
import VisaBadge from './common/VisaBadge';

interface HotlistBoardProps {
  candidates: Candidate[];
  onViewCandidate: (id: string) => void;
  onSaveCandidate: (id: string) => void;
}

export default function HotlistBoard({
  candidates,
  onViewCandidate,
  onSaveCandidate,
}: HotlistBoardProps) {
  // Categories matching requested types (Project Manager, Data Engineer, Java Developer, Azure Architect, Workday HCM)
  const categories = [
    { key: 'all', label: 'All Hotlists' },
    { key: 'PM', label: 'Project Managers' },
    { key: 'DE', label: 'Data Engineers' },
    { key: 'Azure', label: 'Azure Architects' },
    { key: 'Java', label: 'Java Developers' },
    { key: 'Workday', label: 'Workday HCM' },
  ];

  const [activeCategory, setActiveCategory] = useState('all');

  const getFilteredCandidates = () => {
    switch (activeCategory) {
      case 'PM':
        return candidates.filter(c => 
          c.jobTitle.toLowerCase().includes('project manager') || 
          c.jobTitle.toLowerCase().includes('agile')
        );
      case 'DE':
        return candidates.filter(c => 
          c.jobTitle.toLowerCase().includes('data engineer') || 
          c.skills.some(s => s.toLowerCase() === 'python' || s.toLowerCase() === 'spark' || s.toLowerCase() === 'snowflake')
        );
      case 'Azure':
        return candidates.filter(c => 
          c.jobTitle.toLowerCase().includes('azure') || 
          c.skills.some(s => s.toLowerCase() === 'azure' || s.toLowerCase() === 'cloud')
        );
      case 'Java':
        return candidates.filter(c => 
          c.jobTitle.toLowerCase().includes('java') || 
          c.skills.some(s => s.toLowerCase() === 'java' || s.toLowerCase() === 'spring boot')
        );
      case 'Workday':
        return candidates.filter(c => 
          c.jobTitle.toLowerCase().includes('workday')
        );
      default:
        return candidates;
    }
  };

  const filtered = getFilteredCandidates();

  return (
    <div className="bg-white dark:bg-[#0E171B] rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm overflow-hidden" id="hotlist-board-container">
      {/* Banner / Title Row */}
      <div className="bg-gradient-to-r from-[#1E293B] to-[#0F172A] dark:from-[#0E171B] dark:to-[#020617] px-5 py-4 border-b border-gray-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="font-sans font-bold text-sm text-white flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
            Active Hotlist Board
          </h3>
          <p className="text-[11px] text-gray-300 dark:text-gray-400 mt-0.5">
            Realtime Bench Hotlists categorized by specialty role structures.
          </p>
        </div>
        
        {/* Toggle Categories of Candidates */}
        <div className="flex flex-wrap gap-1 bg-gray-50/80 dark:bg-slate-900/50 p-1 rounded-xl border border-gray-100 dark:border-slate-800">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-3 py-1 text-[10px] sm:text-xs font-semibold rounded-lg cursor-pointer transition ${
                activeCategory === cat.key
                  ? 'bg-blue-600 bg-blue-600 text-white shadow-sm'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100/50 dark:hover:bg-slate-800/60'
              }`}
              id={`board-tab-${cat.key}`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Table Component */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse" id="hotlist-table">
          <thead>
            <tr className="bg-gray-50/50 dark:bg-slate-900/40 border-b border-gray-100 dark:border-slate-800">
              <th className="px-5 py-3 text-[10.5px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Candidate Profile</th>
              <th className="px-5 py-3 text-[10.5px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Specialty Role</th>
              <th className="px-5 py-3 text-[10.5px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Visa Stat</th>
              <th className="px-5 py-3 text-[10.5px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Exp & Degree</th>
              <th className="px-5 py-3 text-[10.5px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Technical Stack</th>
              <th className="px-5 py-3 text-[10.5px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-slate-800/60">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center py-10">
                  <div className="text-gray-400 dark:text-gray-550 text-xs font-medium">
                    No active bench candidates categorized under this role at present.
                  </div>
                </td>
              </tr>
            ) : (
              filtered.map((cand) => (
                <tr 
                  key={cand.id} 
                  className="hover:bg-gray-50/30 dark:hover:bg-slate-800/20 transition group"
                  id={`board-row-${cand.id}`}
                >
                  {/* Candidate Profile / Initials */}
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-full bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/60 flex flex-col items-center justify-center font-bold text-xs text-blue-600 dark:text-blue-400">
                        {cand.id.substring(0, 4)}
                      </div>
                      <div className="text-left">
                        <span className="text-[11px] font-semibold text-gray-800 dark:text-gray-300 bg-gray-100 dark:bg-slate-800 px-1.5 py-0.5 rounded block w-fit mb-0.5">
                          ID: {cand.id}
                        </span>
                        <p className="text-[10px] text-gray-440 dark:text-gray-400 flex items-center gap-1">
                          <MapPin className="h-3 w-3 text-gray-400 dark:text-gray-500 inline" />
                          {cand.location}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Job Title */}
                  <td className="px-5 py-3.5">
                    <p className="text-xs font-bold text-gray-800 dark:text-gray-200 leading-tight limit-lines-1">
                      {cand.jobTitle}
                    </p>
                    <p className="text-[10px] text-gray-400 dark:text-gray-500 font-medium whitespace-nowrap mt-0.5">
                      By {cand.postedBy.split(' ')[0]} ({cand.company.split(' ')[0]})
                    </p>
                  </td>

                  {/* Visa Status */}
                  <td className="px-5 py-3.5">
                    <VisaBadge status={cand.visaStatus} size="sm" />
                  </td>

                  {/* Experience and Education */}
                  <td className="px-5 py-3.5">
                    <div className="text-left">
                      <p className="text-xs font-bold text-gray-800 dark:text-gray-200">{cand.experienceYears} Years XP</p>
                      <p className="text-[10px] text-gray-400 dark:text-gray-500">{cand.education} Degree</p>
                    </div>
                  </td>

                  {/* Skills badges */}
                  <td className="px-5 py-3.5">
                    <div className="flex flex-wrap gap-1 max-w-[240px]">
                      {cand.skills.slice(0, 3).map((skill, index) => (
                        <span 
                          key={index}
                          className="bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 text-[10px] font-semibold px-2 py-0.5 rounded-md"
                        >
                          {skill}
                        </span>
                      ))}
                      {cand.skills.length > 3 && (
                        <span className="bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 text-[10px] font-bold px-1.5 py-0.5 rounded-md">
                          +{cand.skills.length - 3}
                        </span>
                      )}
                    </div>
                  </td>

                  {/* Action view candidate */}
                  <td className="px-5 py-3.5 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => onViewCandidate(cand.id)}
                        className="p-1 px-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-[11px] font-bold transition flex items-center gap-1 cursor-pointer"
                        id={`board-view-btn-${cand.id}`}
                      >
                        Profile
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

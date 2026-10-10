import React from 'react';
import { Search, Filter, X, RefreshCw } from 'lucide-react';

interface CandidateFilterBarProps {
  searchTerm: string;
  setSearchTerm: (val: string) => void;
  visaFilter: string;
  setVisaFilter: (val: string) => void;
  stateFilter: string;
  setStateFilter: (val: string) => void;
  experienceFilter: string;
  setExperienceFilter: (val: string) => void;
  onResetFilters?: () => void;
  totalResultsCount?: number;
}

const visaOptions = ['All', 'H1B', 'US Citizen', 'Green Card', 'OPT', 'H4 EAD'];
const stateOptions = ['All', 'VA', 'TX', 'CA', 'NY', 'IL', 'NC', 'MI'];

export const CandidateFilterBar: React.FC<CandidateFilterBarProps> = ({
  searchTerm,
  setSearchTerm,
  visaFilter,
  setVisaFilter,
  stateFilter,
  setStateFilter,
  experienceFilter,
  setExperienceFilter,
  onResetFilters,
  totalResultsCount
}) => {
  const hasActiveFilters = visaFilter !== 'All' || stateFilter !== 'All' || experienceFilter !== '' || searchTerm !== '';

  return (
    <div className="bg-white dark:bg-[#0E171B] border border-gray-150 dark:border-slate-800/80 rounded-2xl p-4 shadow-xs mb-5">
      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input 
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search candidates by title, skill (e.g. Java, React, AWS), company..."
            className="w-full pl-9 pr-8 py-2 text-xs rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-900/50 focus:bg-white dark:focus:bg-slate-900 focus:border-blue-500 text-gray-800 dark:text-white transition outline-none"
          />
          {searchTerm && (
            <button 
              type="button" 
              onClick={() => setSearchTerm('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Visa Filter */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
          <Filter className="h-3.5 w-3.5 text-gray-400 shrink-0 hidden sm:block" />
          
          <select
            value={visaFilter}
            onChange={(e) => setVisaFilter(e.target.value)}
            className="text-xs font-semibold rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50 dark:bg-slate-900 text-gray-700 dark:text-slate-300 px-3 py-2 outline-none cursor-pointer focus:border-blue-500"
          >
            <option value="All">All Visa Types</option>
            {visaOptions.filter(v => v !== 'All').map(opt => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>

          {/* State Filter */}
          <select
            value={stateFilter}
            onChange={(e) => setStateFilter(e.target.value)}
            className="text-xs font-semibold rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50 dark:bg-slate-900 text-gray-700 dark:text-slate-300 px-3 py-2 outline-none cursor-pointer focus:border-blue-500"
          >
            <option value="All">All Locations</option>
            {stateOptions.filter(s => s !== 'All').map(st => (
              <option key={st} value={st}>{st} State</option>
            ))}
          </select>

          {/* Experience Filter */}
          <select
            value={experienceFilter}
            onChange={(e) => setExperienceFilter(e.target.value)}
            className="text-xs font-semibold rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50 dark:bg-slate-900 text-gray-700 dark:text-slate-300 px-3 py-2 outline-none cursor-pointer focus:border-blue-500"
          >
            <option value="">Any Exp Yrs</option>
            <option value="5">5+ Years</option>
            <option value="8">8+ Years</option>
            <option value="12">12+ Years</option>
            <option value="15">15+ Years</option>
          </select>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={() => {
                setVisaFilter('All');
                setStateFilter('All');
                setExperienceFilter('');
                setSearchTerm('');
                if (onResetFilters) onResetFilters();
              }}
              className="p-2 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-xl transition shrink-0"
              title="Reset filters"
            >
              <RefreshCw className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {totalResultsCount !== undefined && (
        <div className="mt-2.5 pt-2.5 border-t border-gray-100 dark:border-slate-800/80 flex items-center justify-between text-[11px] text-gray-500 dark:text-gray-400">
          <span>Showing <strong className="text-gray-900 dark:text-white font-bold">{totalResultsCount}</strong> candidate hotlists</span>
          {hasActiveFilters && (
            <span className="text-blue-600 dark:text-blue-400 font-medium">Filters Applied</span>
          )}
        </div>
      )}
    </div>
  );
};

export default CandidateFilterBar;

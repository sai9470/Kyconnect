import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { 
  X, Filter, RotateCcw, Check, Sparkles, MapPin, 
  Code2, Briefcase, Building, Layers, SlidersHorizontal 
} from 'lucide-react';
import { Job } from '../types';
import { POPULAR_INTERNATIONAL_LOCATIONS } from '../data/locations';

export interface JobFilterState {
  workTypes: string[]; // 'Remote' | 'Hybrid' | 'On-site'
  locationQuery: string;
  selectedSkills: string[];
  minExp: number | null; // e.g. 0, 3, 5, 8, 10
  selectedCompanies: string[];
  employmentTypes: string[]; // 'C2C' | 'W2' | '1099' | 'Full-time'
}

export const INITIAL_JOB_FILTERS: JobFilterState = {
  workTypes: [],
  locationQuery: '',
  selectedSkills: [],
  minExp: null,
  selectedCompanies: [],
  employmentTypes: []
};

interface JobFilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  filters: JobFilterState;
  onApply: (newFilters: JobFilterState) => void;
  onReset: () => void;
  allJobs: Job[];
  currentMatchCount: number;
}

const COMMON_TECH_STACKS = [
  'Java', 'Spring Boot', 'AWS', 'Python', 'Snowflake', 
  'React', 'TypeScript', 'Node.js', 'Kubernetes', 'Docker', 
  'GCP', 'Salesforce', 'Workday', 'Cybersecurity', 'Machine Learning', 
  'PostgreSQL', 'Terraform', 'Microservices', 'GraphQL', 'SQL'
];

const POPULAR_LOCATIONS = [
  'Remote', 'Reston, VA', 'Fairfax, VA', 'Austin, TX', 
  'New York, NY', 'San Francisco, CA', 'Seattle, WA', 
  'Dallas, TX', 'Boston, MA', 'Chicago, IL'
];

const EXP_TIERS = [
  { label: 'Any Experience', value: null, sub: 'All levels' },
  { label: 'Junior / Mid (3+ yrs)', value: 3, sub: 'Solid foundation' },
  { label: 'Senior (5+ yrs)', value: 5, sub: 'Core bench profile' },
  { label: 'Staff / Lead (8+ yrs)', value: 8, sub: 'Team & tech lead' },
  { label: 'Architect (10+ yrs)', value: 10, sub: 'Enterprise advisory' }
];

export default function JobFilterModal({
  isOpen,
  onClose,
  filters,
  onApply,
  onReset,
  allJobs,
  currentMatchCount
}: JobFilterModalProps) {
  const [draft, setDraft] = useState<JobFilterState>({ ...filters });
  const [customSkillInput, setCustomSkillInput] = useState('');
  const [companySearch, setCompanySearch] = useState('');

  if (!isOpen) return null;

  // Extract unique companies from job listings
  const availableCompanies = Array.from(new Set(allJobs.map(j => j.company))).sort();
  const filteredCompanies = availableCompanies.filter(c => 
    c.toLowerCase().includes(companySearch.toLowerCase())
  );

  const toggleWorkType = (type: string) => {
    setDraft(prev => {
      const exists = prev.workTypes.includes(type);
      return {
        ...prev,
        workTypes: exists ? prev.workTypes.filter(t => t !== type) : [...prev.workTypes, type]
      };
    });
  };

  const toggleSkill = (skill: string) => {
    setDraft(prev => {
      const exists = prev.selectedSkills.some(s => s.toLowerCase() === skill.toLowerCase());
      return {
        ...prev,
        selectedSkills: exists 
          ? prev.selectedSkills.filter(s => s.toLowerCase() !== skill.toLowerCase())
          : [...prev.selectedSkills, skill]
      };
    });
  };

  const handleAddCustomSkill = (e: React.KeyboardEvent | React.MouseEvent) => {
    if ('key' in e && e.key !== 'Enter') return;
    const trimmed = customSkillInput.trim();
    if (!trimmed) return;
    if (!draft.selectedSkills.some(s => s.toLowerCase() === trimmed.toLowerCase())) {
      setDraft(prev => ({
        ...prev,
        selectedSkills: [...prev.selectedSkills, trimmed]
      }));
    }
    setCustomSkillInput('');
  };

  const toggleCompany = (comp: string) => {
    setDraft(prev => {
      const exists = prev.selectedCompanies.includes(comp);
      return {
        ...prev,
        selectedCompanies: exists
          ? prev.selectedCompanies.filter(c => c !== comp)
          : [...prev.selectedCompanies, comp]
      };
    });
  };

  const toggleEmploymentType = (emp: string) => {
    setDraft(prev => {
      const exists = prev.employmentTypes.includes(emp);
      return {
        ...prev,
        employmentTypes: exists
          ? prev.employmentTypes.filter(e => e !== emp)
          : [...prev.employmentTypes, emp]
      };
    });
  };

  const activeDraftCount = 
    draft.workTypes.length + 
    (draft.locationQuery ? 1 : 0) + 
    draft.selectedSkills.length + 
    (draft.minExp !== null ? 1 : 0) + 
    draft.selectedCompanies.length + 
    draft.employmentTypes.length;

  return createPortal(
    <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-xs overflow-y-auto animate-fade-in text-left">
      <div 
        className="bg-white dark:bg-[#0E171B] border border-gray-200 dark:border-slate-800 rounded-3xl w-full max-w-3xl max-h-[90vh] shadow-2xl flex flex-col overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
        id="job-filter-modal-container"
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-gray-150 dark:border-slate-800/80 flex items-center justify-between bg-gray-50/70 dark:bg-slate-900/40">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200/60 dark:border-blue-900/60 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
              <SlidersHorizontal className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-extrabold text-gray-900 dark:text-white font-display">
                  Filter Requirements
                </h3>
                {activeDraftCount > 0 && (
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-blue-600 text-white">
                    {activeDraftCount} active
                  </span>
                )}
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                Refine active C2C/W2 openings by location, tech stack, experience, and partner company.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="h-8 w-8 rounded-xl flex items-center justify-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-800 transition cursor-pointer"
            id="close-filter-modal-btn"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Filter Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-7 custom-scrollbar text-xs">
          {/* Section 1: Location & Work Mode */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <label className="font-bold text-gray-900 dark:text-slate-150 flex items-center gap-1.5 uppercase tracking-wider text-[11px]">
                <MapPin className="h-3.5 w-3.5 text-blue-500" />
                Workplace & Location
              </label>
              {draft.workTypes.length > 0 && (
                <button
                  onClick={() => setDraft(prev => ({ ...prev, workTypes: [] }))}
                  className="text-[10px] font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                >
                  Clear workplace
                </button>
              )}
            </div>

            <div className="grid grid-cols-3 gap-2.5 mb-3">
              {[
                { id: 'Remote', label: 'Remote', desc: 'Work anywhere' },
                { id: 'Hybrid', label: 'Hybrid', desc: '1-3 days on-site' },
                { id: 'On-site', label: 'On-site', desc: '100% Client facility' }
              ].map(opt => {
                const isSelected = draft.workTypes.includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => toggleWorkType(opt.id)}
                    className={`p-3 rounded-xl border text-left transition cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-950/40 text-blue-900 dark:text-blue-200'
                        : 'border-gray-200 dark:border-slate-800 hover:border-gray-300 dark:hover:border-slate-700 bg-gray-50/40 dark:bg-slate-900/30 text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs">{opt.label}</span>
                      {isSelected && <Check className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />}
                    </div>
                    <span className="text-[10px] text-gray-400 mt-1">{opt.desc}</span>
                  </button>
                );
              })}
            </div>

            {/* Location Search Input & Popular International Pills */}
            <div className="mt-2 space-y-2">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Filter by city, state/region, or country (e.g. Toronto, London, Bengaluru, TX)..."
                  value={draft.locationQuery}
                  onChange={(e) => setDraft(prev => ({ ...prev, locationQuery: e.target.value }))}
                  className="w-full pl-8 pr-8 py-2 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-900/50 text-gray-900 dark:text-white outline-none focus:bg-white dark:focus:bg-slate-900 focus:border-blue-600 text-xs"
                />
                <MapPin className="h-3.5 w-3.5 text-gray-400 absolute left-2.5 top-2.5" />
                {draft.locationQuery && (
                  <button
                    type="button"
                    onClick={() => setDraft(prev => ({ ...prev, locationQuery: '' }))}
                    className="absolute right-2.5 top-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div>
                <span className="text-[10px] font-bold text-gray-400 block mb-1.5 uppercase">Quick International Regions:</span>
                <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto custom-scrollbar pr-1">
                  {POPULAR_INTERNATIONAL_LOCATIONS.map(loc => {
                    const isActive = draft.locationQuery.toLowerCase() === loc.toLowerCase();
                    return (
                      <button
                        key={loc}
                        type="button"
                        onClick={() => setDraft(prev => ({
                          ...prev,
                          locationQuery: isActive ? '' : loc
                        }))}
                        className={`px-2.5 py-1 rounded-lg border text-[11px] font-medium transition cursor-pointer ${
                          isActive
                            ? 'bg-blue-600 border-blue-600 text-white font-bold'
                            : 'bg-white dark:bg-slate-900 border-gray-200 dark:border-slate-800 text-gray-600 dark:text-gray-400 hover:border-blue-400'
                        }`}
                      >
                        {loc}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Tech Stack & Skills */}
          <div className="pt-4 border-t border-gray-100 dark:border-slate-800/80">
            <div className="flex items-center justify-between mb-2.5">
              <label className="font-bold text-gray-900 dark:text-slate-150 flex items-center gap-1.5 uppercase tracking-wider text-[11px]">
                <Code2 className="h-3.5 w-3.5 text-emerald-500" />
                Tech Stack & Core Skills ({draft.selectedSkills.length})
              </label>
              {draft.selectedSkills.length > 0 && (
                <button
                  onClick={() => setDraft(prev => ({ ...prev, selectedSkills: [] }))}
                  className="text-[10px] font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                >
                  Clear all skills
                </button>
              )}
            </div>

            {/* Custom Skill Input */}
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                placeholder="Type any technology or framework (e.g. Kafka, Azure, Next.js) and press Enter..."
                value={customSkillInput}
                onChange={(e) => setCustomSkillInput(e.target.value)}
                onKeyDown={handleAddCustomSkill}
                className="flex-1 px-3.5 py-2 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-900/50 text-gray-900 dark:text-white outline-none focus:bg-white dark:focus:bg-slate-900 focus:border-blue-600 text-xs"
              />
              <button
                type="button"
                onClick={handleAddCustomSkill}
                className="px-4 py-2 bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 text-gray-700 dark:text-gray-200 font-bold rounded-xl transition cursor-pointer"
              >
                Add
              </button>
            </div>

            {/* Popular Multi-select Stack Pills */}
            <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto p-1 bg-gray-50/50 dark:bg-slate-900/30 rounded-xl border border-gray-100 dark:border-slate-850">
              {COMMON_TECH_STACKS.map(tech => {
                const isSelected = draft.selectedSkills.some(s => s.toLowerCase() === tech.toLowerCase());
                return (
                  <button
                    key={tech}
                    type="button"
                    onClick={() => toggleSkill(tech)}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-700 dark:text-emerald-300 font-bold shadow-xs'
                        : 'bg-white dark:bg-slate-900 border-gray-200 dark:border-slate-800 text-gray-700 dark:text-gray-300 hover:border-gray-300 dark:hover:border-slate-700'
                    }`}
                  >
                    {isSelected && <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />}
                    {tech}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 3: Years of Experience (YOE) */}
          <div className="pt-4 border-t border-gray-100 dark:border-slate-800/80">
            <div className="flex items-center justify-between mb-2.5">
              <label className="font-bold text-gray-900 dark:text-slate-150 flex items-center gap-1.5 uppercase tracking-wider text-[11px]">
                <Layers className="h-3.5 w-3.5 text-indigo-500" />
                Minimum Experience Level (YOE)
              </label>
              {draft.minExp !== null && (
                <button
                  onClick={() => setDraft(prev => ({ ...prev, minExp: null }))}
                  className="text-[10px] font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                >
                  Reset experience
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
              {EXP_TIERS.map(tier => {
                const isSelected = draft.minExp === tier.value;
                return (
                  <button
                    key={tier.label}
                    type="button"
                    onClick={() => setDraft(prev => ({ ...prev, minExp: tier.value }))}
                    className={`p-2.5 rounded-xl border text-left transition cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'border-indigo-500 bg-indigo-50/50 dark:bg-indigo-950/40 text-indigo-900 dark:text-indigo-200'
                        : 'border-gray-200 dark:border-slate-800 hover:border-gray-300 dark:hover:border-slate-700 bg-gray-50/30 dark:bg-slate-900/30 text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[11px] leading-tight">{tier.label}</span>
                      {isSelected && <Check className="h-3 w-3 text-indigo-600 dark:text-indigo-400 shrink-0" />}
                    </div>
                    <span className="text-[9px] text-gray-400 mt-1">{tier.sub}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 4: Company & Partner */}
          <div className="pt-4 border-t border-gray-100 dark:border-slate-800/80">
            <div className="flex items-center justify-between mb-2.5">
              <label className="font-bold text-gray-900 dark:text-slate-150 flex items-center gap-1.5 uppercase tracking-wider text-[11px]">
                <Building className="h-3.5 w-3.5 text-purple-500" />
                Hiring Partner & Agency ({draft.selectedCompanies.length})
              </label>
              {draft.selectedCompanies.length > 0 && (
                <button
                  onClick={() => setDraft(prev => ({ ...prev, selectedCompanies: [] }))}
                  className="text-[10px] font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                >
                  Clear companies
                </button>
              )}
            </div>

            <div className="mb-2.5">
              <input
                type="text"
                placeholder="Search hiring companies..."
                value={companySearch}
                onChange={(e) => setCompanySearch(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-900/50 text-gray-900 dark:text-white outline-none focus:bg-white dark:focus:bg-slate-900 focus:border-blue-600 text-xs"
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-36 overflow-y-auto p-1">
              {filteredCompanies.map(comp => {
                const isSelected = draft.selectedCompanies.includes(comp);
                return (
                  <button
                    key={comp}
                    type="button"
                    onClick={() => toggleCompany(comp)}
                    className={`px-3 py-2 rounded-xl border text-left transition cursor-pointer flex items-center justify-between ${
                      isSelected
                        ? 'bg-purple-50 dark:bg-purple-950/40 border-purple-500 text-purple-900 dark:text-purple-200 font-bold'
                        : 'bg-white dark:bg-slate-900 border-gray-200 dark:border-slate-800 text-gray-700 dark:text-gray-300 hover:border-gray-300'
                    }`}
                  >
                    <span className="truncate text-[11px]">{comp}</span>
                    {isSelected && <Check className="h-3.5 w-3.5 text-purple-600 dark:text-purple-400 shrink-0 ml-1" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 5: Employment & Contract Type */}
          <div className="pt-4 border-t border-gray-100 dark:border-slate-800/80">
            <div className="flex items-center justify-between mb-2.5">
              <label className="font-bold text-gray-900 dark:text-slate-150 flex items-center gap-1.5 uppercase tracking-wider text-[11px]">
                <Briefcase className="h-3.5 w-3.5 text-amber-500" />
                Contract Engagement Type
              </label>
              {draft.employmentTypes.length > 0 && (
                <button
                  onClick={() => setDraft(prev => ({ ...prev, employmentTypes: [] }))}
                  className="text-[10px] font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                >
                  Clear engagement
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              {['C2C', 'W2', '1099', 'Full-time'].map(type => {
                const isSelected = draft.employmentTypes.includes(type);
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => toggleEmploymentType(type)}
                    className={`px-4 py-2 rounded-xl border text-xs font-bold transition cursor-pointer flex items-center gap-2 ${
                      isSelected
                        ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-500 text-amber-900 dark:text-amber-200'
                        : 'bg-white dark:bg-slate-900 border-gray-200 dark:border-slate-800 text-gray-700 dark:text-gray-300 hover:border-gray-300'
                    }`}
                  >
                    {isSelected && <Check className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />}
                    {type}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-gray-50 dark:bg-slate-900/60 border-t border-gray-150 dark:border-slate-800 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              setDraft({ ...INITIAL_JOB_FILTERS });
              onReset();
            }}
            className="flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200 transition cursor-pointer px-3 py-2 rounded-xl hover:bg-gray-100 dark:hover:bg-slate-800"
            id="reset-all-filters-btn"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset All
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-bold text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-xl transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                onApply(draft);
                onClose();
              }}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition cursor-pointer shadow-md shadow-blue-600/20 flex items-center gap-1.5"
              id="apply-job-filters-btn"
            >
              <Filter className="h-3.5 w-3.5" />
              Apply Filters
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

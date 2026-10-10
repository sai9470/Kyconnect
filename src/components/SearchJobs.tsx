import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, MapPin, Building, Eye, Users, FileText, ArrowRight, 
  Sparkles, Filter, CheckCircle, ArrowUpDown, SlidersHorizontal, 
  X, ChevronDown, Check, Briefcase, Layers, DollarSign, RotateCcw
} from 'lucide-react';
import { Job, Candidate } from '../types';
import SubmitCandidateModal, { CandidateSubmissionItem } from './SubmitCandidateModal';
import JobFilterModal, { JobFilterState, INITIAL_JOB_FILTERS } from './JobFilterModal';

interface SearchJobsProps {
  initialJobs: Job[];
  candidates: Candidate[];
  initialFilterCandidate?: Candidate | null;
  onClearCandidateFilter?: () => void;
}

type SortOptionKey = 'match' | 'recent' | 'views' | 'apps' | 'expDesc' | 'expAsc' | 'title' | 'company';

const SORT_OPTIONS: { id: SortOptionKey; label: string; shortLabel: string }[] = [
  { id: 'match', label: 'Best Match Score (90%+ First)', shortLabel: 'Match Score' },
  { id: 'recent', label: 'Date Posted (Newest First)', shortLabel: 'Newest' },
  { id: 'expDesc', label: 'Experience (Highest YOE First)', shortLabel: 'YOE: High → Low' },
  { id: 'expAsc', label: 'Experience (Lowest YOE First)', shortLabel: 'YOE: Low → High' },
  { id: 'views', label: 'Most Viewed Requirements', shortLabel: 'Most Viewed' },
  { id: 'apps', label: 'Most Applications / Submissions', shortLabel: 'Most Applied' },
  { id: 'title', label: 'Job Title (A to Z)', shortLabel: 'Title A-Z' },
  { id: 'company', label: 'Company Name (A to Z)', shortLabel: 'Company A-Z' }
];

export default function SearchJobs({ 
  initialJobs, 
  candidates, 
  initialFilterCandidate,
  onClearCandidateFilter 
}: SearchJobsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [locationTerm, setLocationTerm] = useState('');
  const [selectedJob, setSelectedJob] = useState<Job | null>(initialJobs[0] || null);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [aiMatchedCandidate, setAiMatchedCandidate] = useState<Candidate | null>(initialFilterCandidate || null);

  // Filter Pop-up Modal State
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [filters, setFilters] = useState<JobFilterState>({ ...INITIAL_JOB_FILTERS });

  // Sync when initialFilterCandidate arrives (e.g. user clicked "AI Picks" on My Hotlist)
  useEffect(() => {
    if (initialFilterCandidate) {
      setAiMatchedCandidate(initialFilterCandidate);
      const candSkills = initialFilterCandidate.skills || [];
      // Pick top skills matching the candidate
      setFilters({
        ...INITIAL_JOB_FILTERS,
        selectedSkills: candSkills.slice(0, 3),
        minExp: Math.max(0, (initialFilterCandidate.experienceYears || 5) - 3)
      });
      setSearchTerm('');
      setLocationTerm('');
      setSortBy('match');
    }
  }, [initialFilterCandidate]);

  // Sort State & Popover
  const [sortBy, setSortBy] = useState<SortOptionKey>('match');
  const [isSortMenuOpen, setIsSortMenuOpen] = useState(false);
  const sortMenuRef = useRef<HTMLDivElement>(null);

  // Close sort menu on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (sortMenuRef.current && !sortMenuRef.current.contains(event.target as Node)) {
        setIsSortMenuOpen(false);
      }
    }
    if (isSortMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isSortMenuOpen]);

  // Calculate dynamic match score for any job against aiMatchedCandidate if active
  const getJobMatchScore = (job: Job) => {
    if (!aiMatchedCandidate) return job.matchScore || 90;
    const candSkills = (aiMatchedCandidate.skills || []).map(s => s.toLowerCase());
    const jobSkills = (job.skills || []).map(s => s.toLowerCase());

    const skillMatches = jobSkills.filter(js => candSkills.some(cs => cs.includes(js) || js.includes(cs))).length;
    const titleWords = aiMatchedCandidate.jobTitle.toLowerCase().split(/\s+/);
    const jobTitleLower = job.title.toLowerCase();
    const titleMatch = titleWords.some(w => w.length > 2 && jobTitleLower.includes(w));

    let score = 76;
    if (titleMatch) score += 12;
    score += Math.min(11, skillMatches * 4);

    if (aiMatchedCandidate.experienceYears && job.experienceYears) {
      if (aiMatchedCandidate.experienceYears >= job.experienceYears) {
        score += 2;
      }
    }
    return Math.min(99, score);
  };

  // Active filters count
  const activeFiltersCount = 
    filters.workTypes.length + 
    (filters.locationQuery ? 1 : 0) + 
    filters.selectedSkills.length + 
    (filters.minExp !== null ? 1 : 0) + 
    filters.selectedCompanies.length + 
    filters.employmentTypes.length;

  // Filter & Sort Logic
  const filteredAndSortedJobs = React.useMemo(() => {
    let result = initialJobs.filter(job => {
      // 1. Text Search (Title, Company, or Skills)
      if (searchTerm) {
        const query = searchTerm.toLowerCase();
        const matchesTitle = job.title.toLowerCase().includes(query);
        const matchesCompany = job.company.toLowerCase().includes(query);
        const matchesSkills = job.skills?.some(s => s.toLowerCase().includes(query));
        if (!matchesTitle && !matchesCompany && !matchesSkills) return false;
      }

      // 2. Location Input (from top search bar)
      if (locationTerm) {
        const locQuery = locationTerm.toLowerCase();
        const matchesLocation = job.location.toLowerCase().includes(locQuery);
        const matchesWorkType = job.workType?.toLowerCase().includes(locQuery);
        if (!matchesLocation && !matchesWorkType) return false;
      }

      // 3. Workplace Mode filter (Remote, Hybrid, On-site)
      if (filters.workTypes.length > 0) {
        if (!job.workType || !filters.workTypes.includes(job.workType)) {
          // If workType is not explicitly tagged, also check location text for "Remote"
          const isJobRemote = job.location.toLowerCase().includes('remote');
          if (!(filters.workTypes.includes('Remote') && isJobRemote)) {
            return false;
          }
        }
      }

      // 4. Location Query from Filter pop-up
      if (filters.locationQuery) {
        const query = filters.locationQuery.toLowerCase();
        const matches = job.location.toLowerCase().includes(query) || (job.workType && job.workType.toLowerCase().includes(query));
        if (!matches) return false;
      }

      // 5. Tech Stack & Skills
      if (filters.selectedSkills.length > 0) {
        const hasSkill = filters.selectedSkills.some(skill => {
          const sLower = skill.toLowerCase();
          return (
            job.skills?.some(s => s.toLowerCase().includes(sLower)) ||
            job.title.toLowerCase().includes(sLower)
          );
        });
        if (!hasSkill) return false;
      }

      // 6. Experience (YOE)
      if (filters.minExp !== null) {
        const jobExp = job.experienceYears || (job.title.toLowerCase().includes('senior') ? 7 : job.title.toLowerCase().includes('architect') ? 10 : 4);
        if (jobExp < filters.minExp) return false;
      }

      // 7. Company filter
      if (filters.selectedCompanies.length > 0) {
        if (!filters.selectedCompanies.includes(job.company)) return false;
      }

      // 8. Employment / Contract Type (C2C, W2, etc.)
      if (filters.employmentTypes.length > 0) {
        const matchesType = filters.employmentTypes.some(type => 
          job.employmentType?.toLowerCase().includes(type.toLowerCase())
        );
        if (!matchesType) return false;
      }

      return true;
    });

    // Sort result
    return result.sort((a, b) => {
      switch (sortBy) {
        case 'match':
          return getJobMatchScore(b) - getJobMatchScore(a);
        case 'recent':
          return new Date(b.datePosted).getTime() - new Date(a.datePosted).getTime();
        case 'expDesc':
          return (b.experienceYears || 5) - (a.experienceYears || 5);
        case 'expAsc':
          return (a.experienceYears || 5) - (b.experienceYears || 5);
        case 'views':
          return b.views - a.views;
        case 'apps':
          return b.applications - a.applications;
        case 'title':
          return a.title.localeCompare(b.title);
        case 'company':
          return a.company.localeCompare(b.company);
        default:
          return 0;
      }
    });
  }, [initialJobs, searchTerm, locationTerm, filters, sortBy, aiMatchedCandidate]);

  // Ensure selected job is always visible in the filtered list
  useEffect(() => {
    if (filteredAndSortedJobs.length > 0) {
      if (!selectedJob || !filteredAndSortedJobs.some(j => j.id === selectedJob.id)) {
        setSelectedJob(filteredAndSortedJobs[0]);
      }
    } else {
      setSelectedJob(null);
    }
  }, [filteredAndSortedJobs]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleSubmitCandidate = (submissions: CandidateSubmissionItem[] | string, details: any) => {
    setShowSubmitModal(false);
    if (Array.isArray(submissions)) {
      if (submissions.length === 1) {
        const item = submissions[0];
        showToast(`Successfully submitted ${item.candidateTitle} (${item.candidateId}) at $${item.payRate}/hr with verified RTR.`);
      } else {
        showToast(`Successfully submitted ${submissions.length} bench candidates (${submissions.map(s => `${s.candidateId} at $${s.payRate}/hr`).join(', ')}) with verified RTR.`);
      }
    } else {
      showToast(`Successfully submitted candidate ${submissions} at $${details?.payRate || '75'}/hr with approved RTR.`);
    }
  };

  const handleClearAIFilter = () => {
    setAiMatchedCandidate(null);
    setFilters({ ...INITIAL_JOB_FILTERS });
    setSearchTerm('');
    setLocationTerm('');
    if (onClearCandidateFilter) {
      onClearCandidateFilter();
    }
    showToast('Cleared AI Candidate filter. Showing all available requirements.');
  };

  const handleResetAllFilters = () => {
    setSearchTerm('');
    setLocationTerm('');
    setFilters({ ...INITIAL_JOB_FILTERS });
    if (aiMatchedCandidate) {
      setAiMatchedCandidate(null);
      if (onClearCandidateFilter) {
        onClearCandidateFilter();
      }
    }
  };

  const activeSortObj = SORT_OPTIONS.find(s => s.id === sortBy) || SORT_OPTIONS[0];

  return (
    <div className="flex flex-col gap-5 animate-fade-in text-left">
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#0F172A] border border-gray-800 text-white text-xs font-bold py-3 px-5 rounded-xl shadow-2xl flex items-center gap-2.5 animate-slide-in">
          <div className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold font-display text-gray-900 dark:text-white">Search Requirements</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Find active C2C/W2 jobs and submit your bench candidates directly.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-slate-850 px-3 py-1.5 rounded-xl">
            <span className="font-bold text-blue-600 dark:text-blue-400">{filteredAndSortedJobs.length}</span> Active Requirements
          </span>
        </div>
      </div>

      {/* AI Picks Banner (when navigating from My Hotlist with candidate profile) */}
      {aiMatchedCandidate && (
        <div 
          className="bg-gradient-to-r from-teal-500/10 via-cyan-500/10 to-blue-500/10 border border-teal-500/30 dark:border-teal-500/20 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs animate-fade-in" 
          id="ai-candidate-matching-banner"
        >
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-teal-500 to-cyan-500 text-white flex items-center justify-center shrink-0 shadow-sm">
              <Sparkles className="h-5 w-5 fill-white stroke-none" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-black text-gray-900 dark:text-white font-mono bg-white dark:bg-slate-900 px-2 py-0.5 rounded-md border border-teal-500/20 shadow-2xs">
                  {aiMatchedCandidate.id}
                </span>
                <span className="text-xs font-bold text-gray-900 dark:text-white">{aiMatchedCandidate.jobTitle}</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-teal-500/15 text-teal-700 dark:text-teal-300 border border-teal-500/30">
                  AI Picks Active
                </span>
              </div>
              <p className="text-[11.5px] text-gray-600 dark:text-gray-300 mt-1 font-sans">
                Filtered requirements matching candidate skills: <span className="font-semibold text-teal-700 dark:text-teal-300">{aiMatchedCandidate.skills.join(', ')}</span> • <span className="font-medium">{aiMatchedCandidate.experienceYears}+ Yrs XP</span> • <span className="font-medium">Visa: {aiMatchedCandidate.visaStatus}</span>
              </p>
            </div>
          </div>
          <button
            onClick={handleClearAIFilter}
            className="self-start sm:self-center px-3 py-1.5 rounded-xl text-xs font-bold bg-white dark:bg-[#0E171B] border border-gray-200 dark:border-slate-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-900 cursor-pointer transition select-none flex items-center gap-1.5 shadow-xs shrink-0"
            id="clear-ai-candidate-filter-btn"
          >
            <X className="h-3.5 w-3.5" />
            <span>Clear AI Filter</span>
          </button>
        </div>
      )}

      {/* Main Content Area: Left Column (Frozen Search/Sort/Filter + Scrollable List), Right Column (Widened Job Detail Card) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Column: Width-Matched Frozen Search Bar & Scrollable Jobs List */}
        <div className="lg:col-span-5 flex flex-col gap-3 min-w-0">
          {/* Frozen Search, Sort & Filter Bar */}
          <div 
            className="sticky top-20 z-20 bg-white dark:bg-[#0E171B] rounded-2xl p-3 shadow-sm space-y-2.5"
            id="frozen-search-filter-dock"
          >
            {/* Top Row: Search Input */}
            <div className="relative">
              <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">
                <Search className="h-3.5 w-3.5" />
              </span>
              <input
                type="text"
                placeholder="Search title, skills, company..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full text-xs pl-8.5 pr-7 py-2 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50/60 dark:bg-slate-900/60 text-gray-900 dark:text-white outline-none focus:bg-white dark:focus:bg-slate-900 focus:border-blue-600 transition"
                id="search-requirements-query-input"
              />
              {searchTerm && (
                <button 
                  onClick={() => setSearchTerm('')}
                  className="absolute inset-y-0 right-2.5 flex items-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Bottom Row: Location + Sort + Filters */}
            <div className="flex items-center gap-2">
              {/* Location Input */}
              <div className="flex-1 relative min-w-0">
                <span className="absolute inset-y-0 left-2.5 flex items-center text-gray-400">
                  <MapPin className="h-3.5 w-3.5" />
                </span>
                <input
                  type="text"
                  placeholder="City, State, Remote..."
                  value={locationTerm}
                  onChange={(e) => setLocationTerm(e.target.value)}
                  className="w-full text-xs pl-7.5 pr-6 py-2 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50/60 dark:bg-slate-900/60 text-gray-900 dark:text-white outline-none focus:bg-white dark:focus:bg-slate-900 focus:border-blue-600 transition"
                  id="search-requirements-location-input"
                />
                {locationTerm && (
                  <button 
                    onClick={() => setLocationTerm('')}
                    className="absolute inset-y-0 right-2 flex items-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
              </div>

              {/* Sort Dropdown */}
              <div className="relative shrink-0" ref={sortMenuRef}>
                <button 
                  type="button"
                  onClick={() => setIsSortMenuOpen(!isSortMenuOpen)}
                  className={`flex items-center gap-1 px-2.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer border ${
                    sortBy !== 'match'
                      ? 'bg-blue-50 dark:bg-blue-950/40 border-blue-300 dark:border-blue-800 text-blue-700 dark:text-blue-300'
                      : 'bg-gray-50 dark:bg-slate-800 border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700'
                  }`}
                  id="job-sort-dropdown-btn"
                  title="Sort requirements"
                >
                  <ArrowUpDown className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                  <span className="font-extrabold text-[11px] max-w-[80px] sm:max-w-[100px] truncate">{activeSortObj.shortLabel}</span>
                  <ChevronDown className={`h-3 w-3 transition-transform ${isSortMenuOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Sort Popover Menu */}
                {isSortMenuOpen && (
                  <div 
                    className="absolute right-0 mt-1.5 w-60 bg-white dark:bg-[#0E171B] border border-gray-200 dark:border-slate-800 rounded-2xl shadow-xl z-50 p-1.5 animate-in fade-in zoom-in-95 duration-100"
                    id="job-sort-options-menu"
                  >
                    <div className="px-3 py-1.5 text-[9.5px] font-bold text-gray-400 uppercase tracking-wider border-b border-gray-100 dark:border-slate-800 mb-1">
                      Sort By
                    </div>
                    <div className="space-y-0.5">
                      {SORT_OPTIONS.map((opt) => {
                        const isSelected = sortBy === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => {
                              setSortBy(opt.id);
                              setIsSortMenuOpen(false);
                            }}
                            className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl text-xs text-left transition cursor-pointer ${
                              isSelected
                                ? 'bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 font-bold'
                                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800/80'
                            }`}
                          >
                            <span className="truncate">{opt.label}</span>
                            {isSelected && <Check className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400 shrink-0 ml-2" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Filter Modal Trigger */}
              <button 
                type="button"
                onClick={() => setIsFilterModalOpen(true)}
                className={`flex items-center gap-1 px-2.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer border shrink-0 ${
                  activeFiltersCount > 0
                    ? 'bg-blue-600 hover:bg-blue-700 text-white border-blue-600 shadow-xs'
                    : 'bg-gray-50 dark:bg-slate-800 border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700'
                }`}
                id="open-filter-modal-btn"
              >
                <Filter className="h-3.5 w-3.5" />
                <span>Filters</span>
                {activeFiltersCount > 0 && (
                  <span className="px-1.5 py-0.2 rounded-full bg-white text-blue-700 text-[9px] font-black">
                    {activeFiltersCount}
                  </span>
                )}
              </button>
            </div>

            {/* Active Filters Pill Row */}
            {(activeFiltersCount > 0 || searchTerm || locationTerm) && (
              <div className="pt-2 border-t border-gray-100 dark:border-slate-800/80 flex flex-wrap items-center gap-1.5 text-xs max-h-24 overflow-y-auto pr-1">
                {searchTerm && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-gray-100 dark:bg-slate-800 text-gray-800 dark:text-gray-200 text-[10.5px] font-semibold border border-gray-200 dark:border-slate-700">
                    "{searchTerm}"
                    <button onClick={() => setSearchTerm('')} className="hover:text-red-500">
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                )}

                {locationTerm && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-gray-100 dark:bg-slate-800 text-gray-800 dark:text-gray-200 text-[10.5px] font-semibold border border-gray-200 dark:border-slate-700">
                    Loc: {locationTerm}
                    <button onClick={() => setLocationTerm('')} className="hover:text-red-500">
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                )}

                {filters.workTypes.map(wt => (
                  <span key={wt} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-[10.5px] font-semibold border border-blue-200 dark:border-blue-900/60">
                    {wt}
                    <button 
                      onClick={() => setFilters(prev => ({ ...prev, workTypes: prev.workTypes.filter(t => t !== wt) }))}
                      className="hover:text-red-500"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}

                {filters.selectedSkills.map(skill => (
                  <span key={skill} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-[10.5px] font-semibold border border-emerald-200 dark:border-emerald-900/60">
                    {skill}
                    <button 
                      onClick={() => setFilters(prev => ({ ...prev, selectedSkills: prev.selectedSkills.filter(s => s !== skill) }))}
                      className="hover:text-red-500"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}

                <button
                  onClick={handleResetAllFilters}
                  className="inline-flex items-center gap-1 px-1.5 py-0.5 text-[10.5px] font-bold text-red-600 dark:text-red-400 hover:underline cursor-pointer"
                  id="clear-active-filters-btn"
                >
                  <RotateCcw className="h-2.5 w-2.5" /> Clear
                </button>
              </div>
            )}
          </div>

          {/* Scrollable Requirements Cards Stream (Only jobs list scrolls) */}
          <div 
            className="space-y-2.5 overflow-y-auto pr-1 max-h-[calc(100vh-270px)] min-h-[480px] overscroll-contain"
            id="scrollable-requirements-stream"
          >
            {filteredAndSortedJobs.length === 0 ? (
              <div className="bg-white dark:bg-[#0E171B] border border-dashed border-gray-200 dark:border-slate-800 rounded-2xl p-8 text-center">
                <div className="h-10 w-10 rounded-xl bg-gray-100 dark:bg-slate-850 flex items-center justify-center mx-auto text-gray-400 mb-2">
                  <Search className="h-5 w-5" />
                </div>
                <h4 className="text-sm font-bold text-gray-900 dark:text-white">No matching requirements</h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Try adjusting keywords or clearing active filters.
                </p>
                <button
                  onClick={handleResetAllFilters}
                  className="mt-3 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition cursor-pointer inline-flex items-center gap-1.5"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset Filters
                </button>
              </div>
            ) : (
              filteredAndSortedJobs.map((job) => {
                const isSelected = selectedJob?.id === job.id;
                const matchScore = getJobMatchScore(job);
                
                return (
                  <div
                    key={job.id}
                    onClick={() => setSelectedJob(job)}
                    className={`p-3.5 sm:p-4 rounded-2xl cursor-pointer transition text-left relative overflow-hidden shadow-xs hover:shadow-sm ${
                      isSelected
                        ? 'bg-blue-50/25 dark:bg-blue-950/30 ring-1.5 ring-blue-500/50 dark:ring-blue-500/40'
                        : 'bg-white dark:bg-[#0E171B]'
                    }`}
                  >
                    <div className="flex justify-between items-start gap-2.5">
                      <div className="space-y-1.5 flex-1 min-w-0">
                        <div>
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <h4 className="font-bold text-xs sm:text-sm text-gray-900 dark:text-white line-clamp-1">
                              {job.title}
                            </h4>
                            {job.workType && (
                              <span className={`text-[9.5px] font-bold px-1.5 py-0.2 rounded-md border shrink-0 ${
                                job.workType === 'Remote'
                                  ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/60'
                                  : job.workType === 'Hybrid'
                                  ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800/60'
                                  : 'bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800/60'
                              }`}>
                                {job.workType}
                              </span>
                            )}
                            {job.employmentType && (
                              <span className="text-[9.5px] font-bold px-1.5 py-0.2 rounded-md bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-slate-700 shrink-0">
                                {job.employmentType}
                              </span>
                            )}
                          </div>

                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 mt-1 text-[11px] text-gray-500 dark:text-gray-400">
                            <span className="font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-1 truncate">
                              <Building className="h-3 w-3 text-gray-400 shrink-0" /> 
                              <span className="truncate">{job.company}</span>
                            </span>
                            <span className="flex items-center gap-0.5">
                              <MapPin className="h-3 w-3 text-gray-400 shrink-0" /> {job.location}
                            </span>
                            {job.experienceYears && (
                              <span className="flex items-center gap-0.5 font-medium text-indigo-600 dark:text-indigo-400">
                                <Layers className="h-3 w-3 shrink-0" /> {job.experienceYears}+ YOE
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Tech Stack Pills */}
                        {job.skills && job.skills.length > 0 && (
                          <div className="flex flex-wrap gap-1 pt-0.5">
                            {job.skills.slice(0, 4).map(skill => (
                              <span
                                key={skill}
                                className="px-1.5 py-0.2 rounded text-[10px] font-medium bg-gray-100 dark:bg-slate-800/80 text-gray-700 dark:text-slate-300 border border-gray-200/60 dark:border-slate-750"
                              >
                                {skill}
                              </span>
                            ))}
                            {job.skills.length > 4 && (
                              <span className="text-[9.5px] font-semibold text-gray-400 px-1">
                                +{job.skills.length - 4}
                              </span>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Right-side Score and Rate */}
                      <div className="flex flex-col items-end shrink-0">
                        <div className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/60 text-emerald-700 dark:text-emerald-300">
                          <Sparkles className="h-2.5 w-2.5" />
                          <span className="text-xs font-black">{matchScore}%</span>
                          <span className="text-[8.5px] font-bold uppercase tracking-wider hidden sm:inline">Match</span>
                        </div>
                        {job.rate && (
                          <span className="text-[11px] font-bold text-gray-900 dark:text-white mt-1">
                            {job.rate}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right Column: Selected Job Full Details (Widened & Fits Entirely in View on Typical Desktop) */}
        <div className="lg:col-span-7 sticky top-20">
          {selectedJob ? (
            <div 
              className="bg-white dark:bg-[#0E171B] rounded-2xl p-4 sm:p-5 shadow-sm space-y-3"
              id="selected-job-detail-card"
            >
              {/* Job Header: Title, Company, Location & Bench Match Score */}
              <div className="flex justify-between items-start gap-4">
                <div className="min-w-0 flex-1">
                  <h3 className="text-base sm:text-lg font-extrabold text-gray-900 dark:text-white leading-snug">
                    {selectedJob.title}
                  </h3>
                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    <span className="text-xs font-bold text-gray-700 dark:text-gray-300">
                      {selectedJob.company}
                    </span>
                    <span className="text-gray-300 dark:text-gray-700">•</span>
                    <span className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-gray-400" /> {selectedJob.location}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-end shrink-0 pl-2">
                  <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400 leading-none">
                    {getJobMatchScore(selectedJob)}%
                  </span>
                  <span className="text-[9px] font-bold text-gray-400 uppercase tracking-wide mt-0.5">
                    {aiMatchedCandidate ? `AI Match (${aiMatchedCandidate.id})` : 'Bench Match'}
                  </span>
                </div>
              </div>

              {/* Horizontal 4-Column Quick Specs Grid (Takes advantage of widened card) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-2.5 rounded-xl bg-gray-50/80 dark:bg-slate-900/60 text-xs">
                <div>
                  <span className="text-[9.5px] font-bold text-gray-400 uppercase block tracking-tight">Work Arrangement</span>
                  <span className="font-bold text-gray-900 dark:text-white mt-0.5 block truncate">
                    {selectedJob.workType || 'Remote / Flexible'}
                  </span>
                </div>
                <div>
                  <span className="text-[9.5px] font-bold text-gray-400 uppercase block tracking-tight">Contract / Terms</span>
                  <span className="font-bold text-gray-900 dark:text-white mt-0.5 block truncate">
                    {selectedJob.employmentType || 'C2C / W2'}
                  </span>
                </div>
                <div>
                  <span className="text-[9.5px] font-bold text-gray-400 uppercase block tracking-tight">Target Rate</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400 mt-0.5 block truncate">
                    {selectedJob.rate || '$80 - $95/hr'}
                  </span>
                </div>
                <div>
                  <span className="text-[9.5px] font-bold text-gray-400 uppercase block tracking-tight">Experience Required</span>
                  <span className="font-bold text-indigo-600 dark:text-indigo-400 mt-0.5 block truncate">
                    {selectedJob.experienceYears ? `${selectedJob.experienceYears}+ Years` : '5+ Years'}
                  </span>
                </div>
              </div>

              {/* Required Tech Stack & Skills */}
              {selectedJob.skills && selectedJob.skills.length > 0 && (
                <div>
                  <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                    Required Tech Stack & Skills
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedJob.skills.map(skill => (
                      <span
                        key={skill}
                        className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border border-blue-200/60 dark:border-blue-900/60"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Job Description (Scrollable viewport so entire card remains in view) */}
              <div className="pt-2 border-t border-gray-100/70 dark:border-slate-800/50">
                <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">
                  Job Description
                </h4>
                <div className="text-xs text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line max-h-36 sm:max-h-44 overflow-y-auto pr-1">
                  {selectedJob.jobDescription || 
                    `We are looking for an experienced professional to join our team. The ideal candidate will have a strong background in software development and be able to work independently as well as collaboratively with cross-functional teams.\n\nRequirements:\n- ${selectedJob.experienceYears || 5}+ years of hands-on experience\n- Proficiency in ${selectedJob.skills ? selectedJob.skills.slice(0, 3).join(', ') : 'modern tech stacks'}\n- Strong problem-solving skills and communication\n- Client submittals require active Right to Represent (RTR).`
                  }
                </div>
              </div>

              {/* Assigned Recruiter & Quick Submittal Action (Directly in view without page scrolling) */}
              <div className="pt-2 border-t border-gray-100/70 dark:border-slate-800/50 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="h-8 w-8 bg-indigo-100 dark:bg-indigo-900/50 rounded-full flex items-center justify-center shrink-0">
                    <span className="text-xs font-bold text-indigo-700 dark:text-indigo-400">
                      {selectedJob.recruiterDetails?.name ? selectedJob.recruiterDetails.name.charAt(0) : 'R'}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <h5 className="text-xs font-bold text-gray-900 dark:text-white flex items-center gap-1 truncate">
                      <span className="truncate">{selectedJob.recruiterDetails?.name || 'Recruiter Name'}</span>
                      {(selectedJob.recruiterDetails?.verified !== false) && (
                        <CheckCircle className="h-3 w-3 text-blue-500 shrink-0" />
                      )}
                    </h5>
                    <p className="text-[11px] text-gray-500 truncate">{selectedJob.recruiterDetails?.company || selectedJob.company}</p>
                  </div>
                </div>

                <button
                  onClick={() => setShowSubmitModal(true)}
                  className="px-4 py-2.5 flex items-center justify-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition cursor-pointer shadow-md shadow-blue-600/20 shrink-0"
                  id="submit-candidate-to-job-btn"
                >
                  <CheckCircle className="h-3.5 w-3.5" />
                  <span>Submit Candidate</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white dark:bg-[#0E171B] rounded-2xl p-8 shadow-sm text-center text-gray-400">
              Select a requirement to preview full specifications
            </div>
          )}
        </div>
      </div>

      {/* Filter Pop-up Modal */}
      <JobFilterModal
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        filters={filters}
        onApply={(newFilters) => setFilters(newFilters)}
        onReset={() => setFilters({ ...INITIAL_JOB_FILTERS })}
        allJobs={initialJobs}
        currentMatchCount={filteredAndSortedJobs.length}
      />

      {/* Submit Candidate Modal */}
      {showSubmitModal && selectedJob && (
        <SubmitCandidateModal
          job={selectedJob}
          candidates={candidates}
          onClose={() => setShowSubmitModal(false)}
          onSubmit={handleSubmitCandidate}
          initialCandidateId={aiMatchedCandidate?.id}
        />
      )}
    </div>
  );
}

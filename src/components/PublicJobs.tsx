import React, { useEffect, useMemo, useState } from 'react';
import { Search, MapPin, Briefcase, Calendar, Eye, Users, FileText, ArrowRight, Sparkles, Filter, Building } from 'lucide-react';
import { Job } from '../types';
import { resources } from '../api';

interface PublicJobsProps {
  initialJobs: Job[];
  onNavigateToAuth: (mode: 'login' | 'signup') => void;
}

// Additional high-quality public jobs to populate the directory beautifully
const EXTENDED_PUBLIC_JOBS: Job[] = [
  {
    id: "pjob-1",
    title: "Senior Java Spring Boot Engineer",
    company: "Enterprise Partner A",
    location: "Reston, VA (Hybrid)",
    views: 142,
    applications: 28,
    status: "Active",
    datePosted: "1d ago"
  },
  {
    id: "pjob-2",
    title: "AWS Cloud Infrastructure Architect",
    company: "Digital Staffing B",
    location: "Fairfax, VA (Onsite)",
    views: 89,
    applications: 14,
    status: "Active",
    datePosted: "2d ago"
  },
  {
    id: "pjob-3",
    title: "Senior React / TypeScript Front End Developer",
    company: "Vertex Systems Inc.",
    location: "Remote (US)",
    views: 245,
    applications: 53,
    status: "Active",
    datePosted: "3h ago"
  },
  {
    id: "pjob-4",
    title: "Data Engineer (PySpark, Snowflake, dbt)",
    company: "Apex Global Consulting",
    location: "Dallas, TX (Hybrid)",
    views: 112,
    applications: 19,
    status: "Active",
    datePosted: "5h ago"
  },
  {
    id: "pjob-5",
    title: "Workday Security & Integration Specialist",
    company: "Global Consulting C",
    location: "Dallas, TX (Remote-first)",
    views: 64,
    applications: 7,
    status: "Active",
    datePosted: "3d ago"
  },
  {
    id: "pjob-6",
    title: "Site Reliability Engineer (SRE) - Kubernetes/Terraform",
    company: "Cloudscale Partners",
    location: "San Jose, CA (Hybrid)",
    views: 130,
    applications: 22,
    status: "Active",
    datePosted: "1w ago"
  },
  {
    id: "pjob-7",
    title: "Senior Business Analyst (Healthcare domain)",
    company: "Innovate Tech D",
    location: "Chicago, IL (Onsite)",
    views: 74,
    applications: 11,
    status: "Active",
    datePosted: "4d ago"
  },
  {
    id: "pjob-8",
    title: "Golang Backend Developer",
    company: "Fintech Horizon Lab",
    location: "New York, NY (Remote)",
    views: 189,
    applications: 41,
    status: "Active",
    datePosted: "5d ago"
  }
];

export default function PublicJobs({ initialJobs, onNavigateToAuth }: PublicJobsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [locationTerm, setLocationTerm] = useState('');
  const [apiJobs, setApiJobs] = useState<Job[]>([]);
  const catalog = useMemo(
    () => [...apiJobs, ...EXTENDED_PUBLIC_JOBS, ...initialJobs],
    [apiJobs, initialJobs],
  );
  const [selectedJob, setSelectedJob] = useState<Job | null>(EXTENDED_PUBLIC_JOBS[0]);

  useEffect(() => {
    void resources
      .publicJobs()
      .then((rows) => {
        const mapped = rows.map((j: any) => ({
          id: j.id,
          title: j.title,
          company: 'KyConnect Network',
          location: j.location || 'Remote',
          views: 0,
          applications: 0,
          status: j.status || 'Active',
          datePosted: 'API',
        })) as Job[];
        setApiJobs(mapped);
        if (mapped[0]) setSelectedJob(mapped[0]);
      })
      .catch(() => undefined);
  }, []);

  // Filter jobs based on search parameters
  const filteredJobs = catalog.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          job.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = job.location.toLowerCase().includes(locationTerm.toLowerCase());
    return matchesSearch && matchesLocation;
  });

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8 sm:py-12 animate-fade-in text-left" id="public-jobs-container">
      {/* Header section with branding background */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-blue-900 to-indigo-950 dark:from-[#0A121A] dark:to-[#111A24] p-8 sm:p-12 mb-10 text-white shadow-xl border border-blue-800/20 dark:border-slate-800/40">
        <div className="absolute top-0 right-0 h-48 w-48 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 bg-blue-500/20 border border-blue-400/30 text-blue-200 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider select-none mb-4">
            <Sparkles className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />
            Live Client Requirements
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight leading-tight">
            Explore Active Hot Requirements
          </h1>
          <p className="text-sm text-blue-150/90 mt-3 font-sans leading-relaxed max-w-xl">
            Browse through verified direct jobs and prime vendor requirements posted by top staffing networks on Kyconnect. Log in to apply or negotiate billing rates directly.
          </p>
        </div>
      </div>

      {/* Search and Filters box */}
      <div className="bg-white dark:bg-[#0E171B] rounded-2xl p-4 sm:p-5 shadow-sm mb-8 flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <span className="absolute inset-y-0 left-3.5 flex items-center text-gray-400">
            <Search className="h-4 w-4" />
          </span>
          <input
            type="text"
            placeholder="Search by Job Title, Skills or Company name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full text-xs pl-10 pr-3 py-3 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-900/50 text-gray-900 dark:text-white outline-none focus:bg-white dark:focus:bg-slate-900 focus:border-blue-600 focus:ring-1 focus:ring-blue-500"
          />
        </div>
        <div className="w-full md:w-64 relative">
          <span className="absolute inset-y-0 left-3.5 flex items-center text-gray-400">
            <MapPin className="h-4 w-4" />
          </span>
          <input
            type="text"
            placeholder="Location, State or Remote..."
            value={locationTerm}
            onChange={(e) => setLocationTerm(e.target.value)}
            className="w-full text-xs pl-10 pr-3 py-3 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-900/50 text-gray-900 dark:text-white outline-none focus:bg-white dark:focus:bg-slate-900 focus:border-blue-600 focus:ring-1 focus:ring-blue-500"
          />
        </div>
        <button
          onClick={() => {
            setSearchTerm('');
            setLocationTerm('');
          }}
          className="px-4 py-3 bg-gray-100 hover:bg-gray-200 dark:bg-slate-800 dark:hover:bg-slate-750 text-gray-700 dark:text-gray-300 rounded-xl text-xs font-bold transition cursor-pointer"
        >
          Reset Filters
        </button>
      </div>

      {/* Main Grid Layout for Job Search directory */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Jobs List - 7 cols on lg screens */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex justify-between items-center select-none">
            <h3 className="text-sm font-extrabold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Available Opportunities ({filteredJobs.length})
            </h3>
            <span className="text-[11px] font-medium text-gray-400">
              Showing active requirements
            </span>
          </div>

          {filteredJobs.length === 0 ? (
            <div className="bg-white dark:bg-[#0E171B] rounded-2xl p-10 text-center shadow-xs">
              <p className="text-sm text-gray-500 dark:text-gray-400">No jobs found matching your search criteria.</p>
              <button 
                onClick={() => { setSearchTerm(''); setLocationTerm(''); }}
                className="mt-3 text-xs font-bold text-blue-600 hover:underline"
              >
                Clear search terms
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredJobs.map((job) => (
                <div
                  key={job.id}
                  onClick={() => setSelectedJob(job)}
                  className={`p-5 rounded-2xl cursor-pointer transition text-left relative overflow-hidden shadow-xs hover:shadow-sm ${
                    selectedJob?.id === job.id
                      ? 'bg-blue-50/15 dark:bg-blue-950/20 ring-1.5 ring-blue-500/50 dark:ring-blue-500/40'
                      : 'bg-white dark:bg-[#0E171B]'
                  }`}
                >
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <h4 className="font-bold text-sm text-gray-900 dark:text-white group-hover:text-blue-600 transition">
                        {job.title}
                      </h4>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1.5 text-xs text-gray-500 dark:text-gray-400">
                        <span className="font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-1">
                          <Building className="h-3.5 w-3.5 text-gray-400" />
                          {job.company}
                        </span>
                        <span className="text-gray-300 dark:text-slate-800">•</span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-gray-400 shrink-0" />
                          {job.location}
                        </span>
                      </div>
                    </div>
                    <span className="text-[10px] bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 font-bold px-2.5 py-0.5 rounded-full uppercase shrink-0">
                      Active
                    </span>
                  </div>

                  <div className="flex items-center justify-between mt-4 pt-3.5 border-t border-gray-100/60 dark:border-slate-900/60 text-[11px] text-gray-400">
                    <div className="flex gap-4">
                      <span className="flex items-center gap-1">
                        <Eye className="h-3.5 w-3.5" />
                        {job.views} views
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="h-3.5 w-3.5" />
                        {job.applications} applicants
                      </span>
                    </div>
                    <span className="font-mono text-[10px]">{job.datePosted}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Selected Job Detail Panel - 5 cols on lg screens */}
        <div className="lg:col-span-5">
          {selectedJob ? (
            <div className="bg-white dark:bg-[#0E171B] rounded-2xl p-6 sm:p-8 shadow-sm sticky top-24 text-left">
              <div className="space-y-4">
                <div className="pb-4 border-b border-gray-100/70 dark:border-slate-800/50">
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 px-2.5 py-0.5 rounded-full uppercase mb-3">
                    Premium Placement
                  </span>
                  <h3 className="text-lg font-extrabold text-gray-900 dark:text-white font-display leading-snug">
                    {selectedJob.title}
                  </h3>
                  <p className="text-xs font-bold text-gray-600 dark:text-gray-300 mt-1">
                    {selectedJob.company}
                  </p>
                  <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    {selectedJob.location}
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="text-[11px] font-extrabold text-gray-400 uppercase tracking-wider">
                    Position Briefing
                  </h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed font-sans">
                    We are seeking a qualified contractor or full-time professional to join our team. Ideal candidate should possess extensive industry knowledge and be capable of working within modern development environments.
                  </p>
                </div>

                <div className="bg-blue-50/50 dark:bg-blue-950/10 border border-blue-100/50 dark:border-blue-900/20 rounded-xl p-4">
                  <h4 className="text-[11.5px] font-bold text-blue-900 dark:text-blue-300 mb-1 flex items-center gap-1">
                    <Sparkles className="h-4 w-4 text-amber-500 fill-amber-500" />
                    Connect & Submit Directly
                  </h4>
                  <p className="text-[11px] text-blue-800 dark:text-blue-400 leading-normal font-sans">
                    Through Kyconnect's B2B direct networking architecture, you can submit your candidates or apply directly without paying any platform agency fees.
                  </p>
                </div>

                <div className="pt-4 space-y-2.5">
                  <button
                    onClick={() => onNavigateToAuth('signup')}
                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs py-3 rounded-xl transition cursor-pointer shadow-md shadow-blue-500/10"
                  >
                    Register to Apply
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => onNavigateToAuth('login')}
                    className="w-full border border-gray-200 dark:border-slate-800 text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-850 font-bold text-xs py-3 rounded-xl transition cursor-pointer"
                  >
                    Sign In with Account
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-gray-50 dark:bg-[#0A1012] border border-dashed border-gray-200 dark:border-slate-800 rounded-2xl p-8 text-center text-gray-400">
              Select a requirement to review full description and submit candidates.
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

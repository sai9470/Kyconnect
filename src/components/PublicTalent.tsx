import React, { useState } from 'react';
import { Search, MapPin, Award, ShieldCheck, Briefcase, FileText, ArrowRight, Sparkles, Filter, Check, Star, BadgeCheck } from 'lucide-react';
import { Candidate } from '../types';
import VisaBadge from './common/VisaBadge';

interface PublicTalentProps {
  initialCandidates: Candidate[];
  onNavigateToAuth: (mode: 'login' | 'signup') => void;
}

// Beautiful extended candidates list for the public talent directory
const EXTENDED_PUBLIC_TALENT: Candidate[] = [
  {
    id: "HPSLS13VI",
    visaStatus: "H1B",
    jobTitle: "Senior Lead Software Engineer",
    location: "Reston, Virginia",
    experienceYears: 13,
    education: "Masters",
    skills: ["Java", "Microservices", "Spring Boot", "Aws", "Restful Apis"],
    postedBy: "Recruiter A",
    postedByInitials: "RA",
    company: "Enterprise Partner A",
    companyInitials: "EA",
    timestamp: "13h ago",
    isSaved: false,
    notes: ""
  },
  {
    id: "SKACE29VA",
    visaStatus: "US Citizen",
    jobTitle: "Azure Cloud Enterprise Architect, TOGAF Trained",
    location: "Fairfax, VA",
    experienceYears: 29,
    education: "Bachelors",
    skills: ["Angular", "Azure", "C#", "Sharepoint", ".net"],
    postedBy: "Recruiter B",
    postedByInitials: "RB",
    company: "Digital Staffing B",
    companyInitials: "DB",
    timestamp: "2w ago",
    isSaved: false,
    notes: ""
  },
  {
    id: "VSWHC20TX",
    visaStatus: "Green Card",
    jobTitle: "Workday HCM Consultant",
    location: "Dallas, TX",
    experienceYears: 20,
    education: "Masters",
    skills: ["Informatica Powercenter", "Workday Hcm", "Eib", "Workday Studio", "Raas"],
    postedBy: "Recruiter C",
    postedByInitials: "RC",
    company: "Global Consulting C",
    companyInitials: "GC",
    timestamp: "10h ago",
    isSaved: false,
    notes: ""
  },
  {
    id: "YRBA5MI",
    visaStatus: "OPT",
    jobTitle: "Senior Business Analyst",
    location: "Addison, MI",
    experienceYears: 5,
    education: "Masters",
    skills: ["Power Bi", "Sdlc", "Gap Analysis", "Agile", "SQL"],
    postedBy: "Recruiter D",
    postedByInitials: "RD",
    company: "Innovate Tech D",
    companyInitials: "ID",
    timestamp: "3d ago",
    isSaved: true,
    notes: ""
  },
  {
    id: "PKNFS6IL",
    visaStatus: "OPT",
    jobTitle: ".NET Full Stack Developer",
    location: "Springfield, IL",
    experienceYears: 6,
    education: "Bachelors",
    skills: ["Javascript", "Angular", "C#", "SQL Server", "ASP.NET MVC"],
    postedBy: "Recruiter E",
    postedByInitials: "RE",
    company: "Synergy Partners E",
    companyInitials: "SE",
    timestamp: "5d ago",
    isSaved: false,
    notes: ""
  },
  {
    id: "SDFRE14NY",
    visaStatus: "US Citizen",
    jobTitle: "Senior React / Node.js Fullstack Developer",
    location: "New York, NY",
    experienceYears: 14,
    education: "Bachelors",
    skills: ["React", "Node.js", "Express", "PostgreSQL", "Tailwind CSS"],
    postedBy: "Recruiter F",
    postedByInitials: "RF",
    company: "Alpha Tech Group",
    companyInitials: "AT",
    timestamp: "2d ago",
    isSaved: false,
    notes: ""
  },
  {
    id: "YTRDE8CA",
    visaStatus: "H1B",
    jobTitle: "DevOps / Infrastructure Automation Engineer",
    location: "Los Angeles, CA",
    experienceYears: 8,
    education: "Bachelors",
    skills: ["Docker", "Kubernetes", "AWS", "Terraform", "CI/CD"],
    postedBy: "Recruiter G",
    postedByInitials: "RG",
    company: "Gamma Software Lab",
    companyInitials: "GS",
    timestamp: "4d ago",
    isSaved: false,
    notes: ""
  }
];

export default function PublicTalent({ initialCandidates, onNavigateToAuth }: PublicTalentProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [visaFilter, setVisaFilter] = useState('');
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(EXTENDED_PUBLIC_TALENT[0]);

  // Filter candidates based on search
  const filteredCandidates = EXTENDED_PUBLIC_TALENT.filter(candidate => {
    const matchesSearch = candidate.jobTitle.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          candidate.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase())) ||
                          candidate.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesVisa = visaFilter === '' || candidate.visaStatus === visaFilter;
    return matchesSearch && matchesVisa;
  });

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8 sm:py-12 animate-fade-in text-left" id="public-talent-container">
      {/* Header section */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-emerald-900 to-teal-950 dark:from-[#081514] dark:to-[#0C1A1A] p-8 sm:p-12 mb-10 text-white shadow-xl border border-emerald-800/20 dark:border-slate-800/40">
        <div className="absolute top-0 right-0 h-48 w-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider select-none mb-4">
            <BadgeCheck className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />
            Verified Bench Consultants
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight leading-tight">
            Find Ready-to-Start Tech Talent
          </h1>
          <p className="text-sm text-emerald-150/90 mt-3 font-sans leading-relaxed max-w-xl">
            Directly access available bench professionals marketed by verified Prime Vendors and Recruiters. Contact partner agencies instantly to satisfy immediate consulting roles.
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
            placeholder="Search by Job title, skills (e.g. Java, React) or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full text-xs pl-10 pr-3 py-3 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-900/50 text-gray-900 dark:text-white outline-none focus:bg-white dark:focus:bg-slate-900 focus:border-blue-600 focus:ring-1 focus:ring-blue-500"
          />
        </div>
        
        {/* Visa Filter Dropdown */}
        <div className="w-full md:w-56">
          <select
            value={visaFilter}
            onChange={(e) => setVisaFilter(e.target.value)}
            className="w-full text-xs px-3.5 py-3 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-900/50 text-gray-900 dark:text-white outline-none focus:bg-white dark:focus:bg-slate-900 focus:border-blue-600 focus:ring-1 focus:ring-blue-500 font-sans font-medium"
          >
            <option value="">All Work Authorization</option>
            <option value="US Citizen">US Citizen</option>
            <option value="Green Card">Green Card</option>
            <option value="H1B">H1B</option>
            <option value="OPT">OPT</option>
            <option value="H4 EAD">H4 EAD</option>
          </select>
        </div>

        <button
          onClick={() => {
            setSearchTerm('');
            setVisaFilter('');
          }}
          className="px-4 py-3 bg-gray-100 hover:bg-gray-200 dark:bg-slate-800 dark:hover:bg-slate-750 text-gray-700 dark:text-gray-300 rounded-xl text-xs font-bold transition cursor-pointer"
        >
          Reset Filters
        </button>
      </div>

      {/* Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Talent List - 7 cols on lg */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex justify-between items-center select-none">
            <h3 className="text-sm font-extrabold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Ready-to-Start Bench Talent ({filteredCandidates.length})
            </h3>
            <span className="text-[11px] font-medium text-gray-400">
              Showing hotlisted profiles
            </span>
          </div>

          {filteredCandidates.length === 0 ? (
            <div className="bg-white dark:bg-[#0E171B] rounded-2xl p-10 text-center shadow-xs">
              <p className="text-sm text-gray-500 dark:text-gray-400">No candidates found matching your filters.</p>
              <button 
                onClick={() => { setSearchTerm(''); setVisaFilter(''); }}
                className="mt-3 text-xs font-bold text-blue-600 hover:underline"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredCandidates.map((candidate) => (
                <div
                  key={candidate.id}
                  onClick={() => setSelectedCandidate(candidate)}
                  className={`p-5 rounded-2xl cursor-pointer transition text-left relative overflow-hidden shadow-xs hover:shadow-sm ${
                    selectedCandidate?.id === candidate.id
                      ? 'bg-emerald-50/15 dark:bg-emerald-950/20 ring-1.5 ring-emerald-500/50 dark:ring-emerald-500/40'
                      : 'bg-white dark:bg-[#0E171B]'
                  }`}
                >
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-sm text-gray-900 dark:text-white transition">
                          {candidate.jobTitle}
                        </h4>
                        <VisaBadge status={candidate.visaStatus} size="sm" />
                      </div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1.5 text-xs text-gray-500 dark:text-gray-400">
                        <span className="font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-1">
                          {candidate.experienceYears} Years Exp
                        </span>
                        <span className="text-gray-300 dark:text-slate-800">•</span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-gray-400 shrink-0" />
                          {candidate.location}
                        </span>
                      </div>
                    </div>
                    
                    {/* Display reference initials */}
                    <div className="h-9 w-9 bg-emerald-100 dark:bg-emerald-950/60 rounded-xl flex items-center justify-center text-emerald-800 dark:text-emerald-300 font-bold text-xs">
                      {candidate.id.slice(0, 3)}
                    </div>
                  </div>

                  {/* Skills tags */}
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {candidate.skills.slice(0, 4).map((skill, index) => (
                      <span
                        key={index}
                        className="text-[10px] font-medium bg-gray-50 dark:bg-slate-900 text-gray-600 dark:text-gray-350 px-2 py-0.5 rounded-md"
                      >
                        {skill}
                      </span>
                    ))}
                    {candidate.skills.length > 4 && (
                      <span className="text-[10px] font-medium text-gray-400 dark:text-gray-500">
                        +{candidate.skills.length - 4} more
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between mt-4 pt-3.5 border-t border-gray-100/60 dark:border-slate-900/60 text-[11px] text-gray-400">
                    <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                      Verified Provider: {candidate.company}
                    </span>
                    <span className="font-mono text-[10px]">{candidate.timestamp}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Selected Talent Detail Panel - 5 cols */}
        <div className="lg:col-span-5">
          {selectedCandidate ? (
            <div className="bg-white dark:bg-[#0E171B] rounded-2xl p-6 sm:p-8 shadow-sm sticky top-24 text-left">
              <div className="space-y-5">
                
                <div className="pb-4 border-b border-gray-100/70 dark:border-slate-800/50">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-0.5 rounded-full uppercase">
                      Immediate Placement
                    </span>
                    <span className="text-[10px] font-bold bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 px-2.5 py-0.5 rounded-full uppercase">
                      {selectedCandidate.visaStatus}
                    </span>
                  </div>
                  
                  <h3 className="text-lg font-extrabold text-gray-900 dark:text-white font-display leading-snug">
                    {selectedCandidate.jobTitle}
                  </h3>
                  <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-gray-500">
                    <span className="font-bold text-gray-700 dark:text-gray-300">
                      {selectedCandidate.experienceYears} Years Experience
                    </span>
                    <span>•</span>
                    <span className="font-semibold text-gray-700 dark:text-gray-300">
                      {selectedCandidate.education} Degree
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1.5 flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    {selectedCandidate.location}
                  </p>
                </div>

                {/* Skills Section */}
                <div className="space-y-2">
                  <h4 className="text-[11px] font-extrabold text-gray-400 uppercase tracking-wider">
                    Core Competencies
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedCandidate.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="text-xs bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-850 text-gray-700 dark:text-gray-300 px-2.5 py-1 rounded-lg font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-emerald-50/50 dark:bg-emerald-950/10 border border-emerald-100/50 dark:border-emerald-900/20 rounded-xl p-4">
                  <h4 className="text-[11.5px] font-bold text-emerald-900 dark:text-emerald-300 mb-1 flex items-center gap-1">
                    <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    B2B Compliance Guaranteed
                  </h4>
                  <p className="text-[11px] text-emerald-800 dark:text-emerald-400 leading-normal font-sans">
                    All candidates listed in this talent pool have undergone rigorous profile vetting and visa documentation verification with their respective employers.
                  </p>
                </div>

                <div className="pt-2 space-y-2.5">
                  <button
                    onClick={() => onNavigateToAuth('signup')}
                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-xs py-3 rounded-xl transition cursor-pointer shadow-md shadow-emerald-500/10"
                  >
                    Register to Request Resume
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => onNavigateToAuth('login')}
                    className="w-full border border-gray-200 dark:border-slate-800 text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-850 font-bold text-xs py-3 rounded-xl transition cursor-pointer"
                  >
                    Sign In to Contact Provider
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-gray-50 dark:bg-[#0A1012] border border-dashed border-gray-200 dark:border-slate-800 rounded-2xl p-8 text-center text-gray-400">
              Select a candidate from the directory to inspect skills and work status.
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

import { useState, FormEvent, useEffect, KeyboardEvent } from 'react';
import { createPortal } from 'react-dom';
import { 
  Briefcase, 
  MapPin, 
  Sparkles, 
  Check, 
  X, 
  Plus, 
  Minus, 
  Bold, 
  Italic, 
  Link2, 
  List, 
  ListOrdered, 
  Quote, 
  Undo, 
  Redo,
  Globe,
  Coins,
  Save,
  Users,
  Eye,
  Calendar,
  Layers,
  Building,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { Job } from '../types';
import { INTERNATIONAL_LOCATIONS_DATA, CountryLocationData } from '../data/locations';

interface JobDetailsModalProps {
  job: Job;
  onClose: () => void;
  onUpdateJob: (job: Job) => void;
  onViewApplicants?: (job: Job) => void;
}

const RECOMMENDED_SKILLS_FOR_TITLES: Array<{ keywords: string[]; skills: string[] }> = [
  { keywords: ['react', 'frontend', 'ui', 'typescript'], skills: ['React', 'TypeScript', 'Tailwind CSS', 'Redux', 'Jest', 'Vite'] },
  { keywords: ['python', 'pyspark', 'data', 'django', 'snowflake'], skills: ['Python', 'PySpark', 'AWS', 'Django', 'SQL', 'Docker', 'ETL', 'Snowflake'] },
  { keywords: ['java', 'spring', 'backend'], skills: ['Java', 'Spring Boot', 'Microservices', 'PostgreSQL', 'Docker', 'Kubernetes'] },
  { keywords: ['cloud', 'aws', 'azure', 'devops'], skills: ['AWS', 'Terraform', 'CI/CD', 'Jenkins', 'Docker', 'Kubernetes', 'Linux'] },
  { keywords: ['workday', 'security', 'hcm'], skills: ['Workday', 'Security Groups', 'HCM', 'Integration', 'SOX', 'Reporting'] },
  { keywords: ['project', 'manager', 'scrum', 'agile', 'pmp'], skills: ['Agile', 'Scrum', 'Jira', 'PMP', 'Stakeholder Management', 'Risk Analysis'] },
  { keywords: ['full stack', 'fullstack', 'node'], skills: ['React', 'Node.js', 'Express', 'TypeScript', 'MongoDB', 'AWS', 'GraphQL'] }
];

// Helper to determine initial location breakdown from string
function parseInitialLocation(locationStr: string): { country: string; state: string; city: string } {
  if (!locationStr) {
    return { country: 'United States', state: 'Select States', city: 'Select cities' };
  }

  const lower = locationStr.toLowerCase();

  // Country detection
  let detectedCountry = 'United States';
  if (lower.includes('(ca)') || lower.includes('canada') || lower.includes('toronto') || lower.includes('vancouver') || lower.includes('ontario')) {
    detectedCountry = 'Canada';
  } else if (lower.includes('(uk)') || lower.includes('england') || lower.includes('london') || lower.includes('united kingdom') || lower.includes('manchester')) {
    detectedCountry = 'United Kingdom';
  } else if (lower.includes('(in)') || lower.includes('india') || lower.includes('bengaluru') || lower.includes('bangalore') || lower.includes('hyderabad') || lower.includes('pune')) {
    detectedCountry = 'India';
  } else if (lower.includes('(au)') || lower.includes('australia') || lower.includes('sydney') || lower.includes('melbourne')) {
    detectedCountry = 'Australia';
  } else if (lower.includes('(de)') || lower.includes('germany') || lower.includes('berlin') || lower.includes('munich')) {
    detectedCountry = 'Germany';
  } else if (lower.includes('(sg)') || lower.includes('singapore')) {
    detectedCountry = 'Singapore';
  } else if (lower.includes('(ae)') || lower.includes('dubai') || lower.includes('uae') || lower.includes('emirates')) {
    detectedCountry = 'United Arab Emirates';
  }

  const countryData = INTERNATIONAL_LOCATIONS_DATA[detectedCountry] || INTERNATIONAL_LOCATIONS_DATA['United States'];
  let detectedState = 'Select States';
  let detectedCity = 'Select cities';

  // Check state match in countryData
  for (const [stName, stData] of Object.entries(countryData.states)) {
    const stCode = stData.code.toLowerCase();
    const stNameLower = stName.toLowerCase();
    if (lower.includes(stCode) || lower.includes(stNameLower)) {
      detectedState = stName;
      // Now check city
      for (const cityName of stData.cities) {
        if (lower.includes(cityName.toLowerCase())) {
          detectedCity = cityName;
          break;
        }
      }
      break;
    }
  }

  return { country: detectedCountry, state: detectedState, city: detectedCity };
}

// Helper to determine initial pay values
function parseInitialPay(rateStr?: string, countryData?: CountryLocationData): { payType: 'Hourly' | 'Annual' | 'Monthly'; minRate: number; maxRate: number } {
  const fallback = {
    payType: 'Hourly' as const,
    minRate: countryData?.payRanges.hourly.defaultMin || 65,
    maxRate: countryData?.payRanges.hourly.defaultMax || 95
  };

  if (!rateStr) return fallback;

  let payType: 'Hourly' | 'Annual' | 'Monthly' = 'Hourly';
  if (rateStr.includes('/yr') || rateStr.includes('/year') || rateStr.toLowerCase().includes('salary') || rateStr.toLowerCase().includes('annual')) {
    payType = 'Annual';
  } else if (rateStr.includes('/mo') || rateStr.includes('/month')) {
    payType = 'Monthly';
  } else if (rateStr.includes('/hr') || rateStr.includes('/hour') || rateStr.includes('/day')) {
    payType = 'Hourly';
  }

  // Extract numbers
  const cleaned = rateStr.replace(/,/g, '');
  const matches = cleaned.match(/\d+/g);
  if (matches && matches.length >= 2) {
    const num1 = parseInt(matches[0], 10);
    const num2 = parseInt(matches[1], 10);
    if (num1 > 10000 && payType === 'Hourly') payType = 'Annual';
    return {
      payType,
      minRate: Math.min(num1, num2),
      maxRate: Math.max(num1, num2)
    };
  } else if (matches && matches.length === 1) {
    const num = parseInt(matches[0], 10);
    if (num > 10000 && payType === 'Hourly') payType = 'Annual';
    return {
      payType,
      minRate: num,
      maxRate: Math.round(num * 1.25)
    };
  }

  return fallback;
}

export default function JobDetailsModal({ job, onClose, onUpdateJob, onViewApplicants }: JobDetailsModalProps) {
  const initialLoc = parseInitialLocation(job.location);
  const initialCountryData = INTERNATIONAL_LOCATIONS_DATA[job.country || initialLoc.country] || INTERNATIONAL_LOCATIONS_DATA['United States'];
  const initialPay = parseInitialPay(job.rate, initialCountryData);

  // Essential Information
  const [title, setTitle] = useState(job.title || '');
  const [companyName, setCompanyName] = useState(job.company || '');
  const [jobType, setJobType] = useState<'Onsite' | 'Remote' | 'Hybrid'>(
    (job.workType as any) || (job.location.toLowerCase().includes('remote') ? 'Remote' : job.location.toLowerCase().includes('hybrid') ? 'Hybrid' : 'Onsite')
  );
  const [contractType, setContractType] = useState<string>(
    job.employmentType?.toUpperCase().includes('W2') ? 'W2' : 
    job.employmentType?.toUpperCase().includes('C2H') ? 'C2H' : 
    job.employmentType?.toUpperCase().includes('1099') ? '1099' : 
    job.employmentType?.toUpperCase().includes('FULL') ? 'FULLTIME' : 'C2C'
  );
  
  // Location Hierarchy
  const [selectedCountry, setSelectedCountry] = useState<string>(job.country || initialLoc.country);
  const [selectedState, setSelectedState] = useState<string>(job.state || initialLoc.state);
  const [selectedCity, setSelectedCity] = useState<string>(job.city || initialLoc.city);
  const [availableStates, setAvailableStates] = useState<string[]>([]);
  const [availableCities, setAvailableCities] = useState<string[]>([]);
  const [zipcode, setZipcode] = useState(job.zipcode || '');

  // Experience Range
  const [minExp, setMinExp] = useState<number>(job.minExp ?? (job.experienceYears ? Math.max(0, job.experienceYears - 2) : 3));
  const [maxExp, setMaxExp] = useState<number>(job.maxExp ?? (job.experienceYears ? job.experienceYears + 2 : 7));

  // Description
  const defaultDesc = job.jobDescription || 
    `We are seeking a talented and proactive ${job.title} to join ${job.company || 'our enterprise client team'}. ` +
    `In this role, you will collaborate with cross-functional architects, developers, and stakeholders to deliver high-performance, ` +
    `scalable, and secure business solutions. Key focus areas include system design, core API integrations, technical problem solving, ` +
    `and agile sprint delivery. Ideal candidates possess strong technical proficiency in ${(job.skills || []).slice(0, 4).join(', ') || 'modern software engineering standards'}.`;
  
  const [description, setDescription] = useState(defaultDesc);

  // Skills
  const [skills, setSkills] = useState<string[]>(job.skills && job.skills.length > 0 ? job.skills : ['Java', 'Spring Boot', 'SQL', 'AWS']);
  const [skillInput, setSkillInput] = useState('');

  // Position Parameters
  const [openings, setOpenings] = useState<string>(String(job.openings || '1'));
  const [visaStatus, setVisaStatus] = useState<string>(job.visaStatus || 'Any Visa Status / Citizen');
  const [status, setStatus] = useState<'Active' | 'Draft' | 'On Hold' | 'Closed' | 'Filled'>(job.status || 'Active');

  // Compensation
  const [payType, setPayType] = useState<'Hourly' | 'Annual' | 'Monthly'>(job.payType || initialPay.payType);
  const [minRate, setMinRate] = useState<number>(job.minRate || initialPay.minRate);
  const [maxRate, setMaxRate] = useState<number>(job.maxRate || initialPay.maxRate);

  // Notification and error
  const [errorText, setErrorText] = useState('');
  const [saveSuccess, setSaveSuccess] = useState(false);

  const activeCountryData: CountryLocationData = INTERNATIONAL_LOCATIONS_DATA[selectedCountry] || INTERNATIONAL_LOCATIONS_DATA['United States'];
  const activeCurrency = activeCountryData.currency;

  // React to Country change
  useEffect(() => {
    const states = Object.keys(activeCountryData.states || {});
    setAvailableStates(states);
    
    // Only reset state/city if the currently selected state doesn't exist in the new country
    if (!activeCountryData.states[selectedState]) {
      setSelectedState('Select States');
      setSelectedCity('Select cities');
      setAvailableCities([]);
    } else {
      setAvailableCities(activeCountryData.states[selectedState].cities || []);
    }
  }, [selectedCountry]);

  // React to State change
  useEffect(() => {
    if (selectedState !== 'Select States' && activeCountryData.states[selectedState]) {
      setAvailableCities(activeCountryData.states[selectedState].cities || []);
    } else {
      setAvailableCities([]);
    }
  }, [selectedState]);

  // React to PayType change
  const handlePayTypeChange = (newType: 'Hourly' | 'Annual' | 'Monthly') => {
    setPayType(newType);
    const rangeConfig = activeCountryData.payRanges[newType === 'Hourly' ? 'hourly' : newType === 'Annual' ? 'annual' : 'monthly'];
    setMinRate(rangeConfig.defaultMin);
    setMaxRate(rangeConfig.defaultMax);
  };

  // Auto fill skills
  const handleAutoFillSkills = () => {
    if (!title.trim()) {
      setSkills(['AWS', 'Docker', 'Java', 'Spring Boot', 'React', 'SQL']);
      return;
    }
    const lower = title.toLowerCase();
    const matched = RECOMMENDED_SKILLS_FOR_TITLES.find(item => 
      item.keywords.some(kw => lower.includes(kw))
    );
    if (matched) {
      setSkills(Array.from(new Set([...skills, ...matched.skills])));
    } else {
      setSkills(Array.from(new Set([...skills, 'React', 'TypeScript', 'Node.js', 'AWS', 'SQL'])));
    }
  };

  const handleAddSkill = () => {
    const val = skillInput.trim();
    if (val && !skills.includes(val)) {
      setSkills(prev => [...prev, val]);
      setSkillInput('');
    }
  };

  const handleSkillKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      handleAddSkill();
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setSkills(prev => prev.filter(s => s !== skillToRemove));
  };

  // Form submission
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorText('');

    if (!title.trim()) {
      setErrorText('Please enter a valid job title.');
      return;
    }

    if (!companyName.trim()) {
      setErrorText('Please enter a valid company name.');
      return;
    }

    if (description.trim().length < 50) {
      setErrorText('Job description must be at least 50 characters.');
      return;
    }

    // Format location string
    let finalLocation = '';
    if (selectedState !== 'Select States' && activeCountryData.states[selectedState]) {
      const cityPart = selectedCity !== 'Select cities' ? `${selectedCity}, ` : '';
      const stateObj = activeCountryData.states[selectedState];
      const stateCode = stateObj?.code || selectedState;
      finalLocation = `${cityPart}${stateCode} (${activeCountryData.code}) • ${jobType}`;
    } else {
      finalLocation = `${jobType} (${activeCountryData.code})`;
    }

    const payPeriod = payType === 'Hourly' ? '/hr' : payType === 'Annual' ? '/yr' : '/mo';
    const formattedRate = `${activeCurrency.symbol}${minRate.toLocaleString()} - ${activeCurrency.symbol}${maxRate.toLocaleString()} ${payPeriod}`;

    const updatedJob: Job = {
      ...job,
      title: title.trim(),
      company: companyName.trim(),
      location: finalLocation,
      status: status,
      workType: jobType,
      employmentType: contractType,
      rate: formattedRate,
      experienceYears: minExp || 3,
      jobDescription: description.trim(),
      skills: skills,
      country: selectedCountry,
      state: selectedState,
      city: selectedCity,
      zipcode: zipcode.trim(),
      minExp,
      maxExp,
      openings,
      visaStatus,
      payType,
      minRate,
      maxRate
    };

    onUpdateJob(updatedJob);
    setSaveSuccess(true);
    setTimeout(() => {
      onClose();
    }, 900);
  };

  return createPortal(
    <div className="fixed inset-0 z-[99999] flex items-center justify-center p-2 sm:p-4 md:p-6 bg-slate-950/80 backdrop-blur-md select-none overflow-y-auto">
      <div 
        className="relative w-full max-w-4xl max-h-[92vh] rounded-2xl md:rounded-3xl bg-white dark:bg-[#0E171B] shadow-2xl border border-gray-200 dark:border-slate-800 flex flex-col overflow-hidden animate-slide-in text-left my-auto"
        id="edit-job-modal-container"
      >
        {/* Top Header: Deep Blue / Slate Gradient Banner */}
        <div className="bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-900 text-white p-5 md:p-6 flex items-center justify-between border-b border-blue-500/20 shrink-0">
          <div className="flex items-center gap-3.5">
            <div className="h-11 w-11 shrink-0 rounded-2xl bg-white/10 dark:bg-black/20 border border-white/20 flex items-center justify-center shadow-md backdrop-blur-xs">
              <Briefcase className="h-5 w-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg md:text-xl font-extrabold tracking-tight font-display">
                  Edit Job Requirement
                </h2>
                <span className="px-2 py-0.5 rounded-full text-[10.5px] font-mono font-bold bg-white/15 text-white border border-white/20">
                  REQ-{job.id.replace('job-', '')}
                </span>
              </div>
              <p className="text-xs text-blue-100/90 mt-0.5 font-medium">
                Update requirement parameters, compensation, and candidate criteria
              </p>
            </div>
          </div>

          <button 
            type="button"
            onClick={onClose}
            className="h-8 w-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition cursor-pointer border border-white/10"
            title="Close modal"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Requisition Telemetry & Status Strip */}
        <div className="bg-gray-50/90 dark:bg-slate-900/60 border-b border-gray-200 dark:border-slate-800 px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs shrink-0">
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400 font-mono text-[11px]">
              <Calendar className="h-3.5 w-3.5 text-gray-400" />
              <span>Posted: <strong className="text-gray-800 dark:text-slate-200">{job.datePosted || 'Active'}</strong></span>
            </div>
            <div className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400 font-mono text-[11px]">
              <Eye className="h-3.5 w-3.5 text-blue-500" />
              <span>Views: <strong className="text-gray-800 dark:text-slate-200">{job.views}</strong></span>
            </div>
            <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-mono text-[11px]">
              <Users className="h-3.5 w-3.5" />
              <span>Applications: <strong>{job.applications}</strong></span>
              {onViewApplicants && (
                <button
                  type="button"
                  onClick={() => onViewApplicants(job)}
                  className="ml-1 text-[10.5px] text-blue-600 dark:text-blue-400 underline font-sans font-bold hover:text-blue-700 cursor-pointer"
                >
                  View Applicants Pipeline
                </button>
              )}
            </div>
          </div>

          {/* Quick Status Select */}
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider font-mono">
              Status:
            </span>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as any)}
              className={`text-xs font-bold px-2.5 py-1 rounded-lg border outline-none cursor-pointer ${
                status === 'Active'
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border-emerald-300 dark:border-emerald-800'
                  : status === 'Draft'
                  ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 border-amber-300 dark:border-amber-800'
                  : status === 'On Hold'
                  ? 'bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-400 border-purple-300 dark:border-purple-800'
                  : 'bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-slate-700'
              }`}
            >
              <option value="Active">Active</option>
              <option value="Draft">Draft</option>
              <option value="On Hold">On Hold</option>
              <option value="Filled">Filled</option>
              <option value="Closed">Closed</option>
            </select>
          </div>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto custom-scrollbar p-6 md:p-8 space-y-7">
          {errorText && (
            <div className="bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 text-rose-700 dark:text-rose-300 rounded-xl p-3.5 text-xs font-semibold flex items-center gap-2">
              <X className="h-4 w-4 text-rose-500 shrink-0" />
              <span>{errorText}</span>
            </div>
          )}

          {saveSuccess && (
            <div className="bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 text-emerald-700 dark:text-emerald-300 rounded-xl p-3.5 text-xs font-semibold flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
              <span>Job requirement parameters updated successfully! Closing modal...</span>
            </div>
          )}

          {/* ================= SECTION 1: ESSENTIAL INFORMATION ================= */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 pb-2 border-b border-gray-200 dark:border-slate-800">
              <span className="h-6 w-6 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center font-mono">
                1
              </span>
              <h3 className="text-xs font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-widest font-sans">
                Essential Information
              </h3>
            </div>

            {/* Title & Company Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-bold text-gray-700 dark:text-slate-300">
                    Job Title <span className="text-rose-500 font-bold">*</span>
                  </label>
                  <button
                    type="button"
                    onClick={handleAutoFillSkills}
                    className="text-[10.5px] text-blue-600 dark:text-blue-400 hover:underline font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <Sparkles className="h-3 w-3" />
                    Auto-Fill Skills
                  </button>
                </div>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Senior Java Spring Boot Engineer"
                  className="w-full text-xs font-medium text-gray-900 dark:text-white rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-3 outline-none focus:border-blue-500 transition shadow-2xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-slate-300 mb-1.5">
                  Company / Client Partner <span className="text-rose-500 font-bold">*</span>
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="e.g. Enterprise Partner A"
                    className="w-full text-xs font-medium text-gray-900 dark:text-white rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-3 pl-9 outline-none focus:border-blue-500 transition shadow-2xs"
                  />
                  <Building className="h-4 w-4 text-gray-400 absolute left-3 top-3" />
                </div>
              </div>
            </div>

            {/* Workplace Type & Contract Type Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Job Workplace Type */}
              <div className="border border-gray-200 dark:border-slate-800 rounded-xl p-3 bg-gray-50/50 dark:bg-slate-900/30">
                <label className="block text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2 font-mono">
                  Workplace Type <span className="text-rose-500 font-bold">*</span>
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['Onsite', 'Remote', 'Hybrid'] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setJobType(type)}
                      className={`py-2 px-3 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                        jobType === type
                          ? 'bg-blue-600 text-white shadow-xs'
                          : 'bg-white dark:bg-slate-900 text-gray-700 dark:text-slate-300 border border-gray-200 dark:border-slate-800 hover:border-blue-400'
                      }`}
                    >
                      <span className={`h-2 w-2 rounded-full ${jobType === type ? 'bg-white' : 'bg-gray-300 dark:bg-slate-700'}`} />
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Contract Type */}
              <div className="border border-gray-200 dark:border-slate-800 rounded-xl p-3 bg-gray-50/50 dark:bg-slate-900/30">
                <label className="block text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2 font-mono">
                  Contract / Tax Term <span className="text-rose-500 font-bold">*</span>
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {['C2C', 'C2H', 'W2', '1099', 'FULLTIME'].map((cType) => (
                    <button
                      key={cType}
                      type="button"
                      onClick={() => setContractType(cType)}
                      className={`flex-1 py-2 px-2.5 rounded-lg text-xs font-bold transition text-center cursor-pointer ${
                        contractType === cType
                          ? 'bg-blue-600 text-white shadow-xs'
                          : 'bg-white dark:bg-slate-900 text-gray-700 dark:text-slate-300 border border-gray-200 dark:border-slate-800 hover:border-blue-400'
                      }`}
                    >
                      {cType}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Location Controls: Country, State, City, Zip */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              {/* Country */}
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5 font-mono flex items-center gap-1">
                  <Globe className="h-3 w-3 text-blue-500" />
                  Country <span className="text-rose-500 font-bold">*</span>
                </label>
                <select
                  value={selectedCountry}
                  onChange={(e) => setSelectedCountry(e.target.value)}
                  className="w-full text-xs text-gray-800 dark:text-slate-100 rounded-xl border border-gray-200 dark:border-slate-800 py-2.5 px-3 outline-none focus:border-blue-500 bg-white dark:bg-slate-900"
                >
                  {Object.keys(INTERNATIONAL_LOCATIONS_DATA).map((country) => (
                    <option key={country} value={country} className="bg-white dark:bg-slate-900 text-gray-800 dark:text-slate-100">
                      {country} ({INTERNATIONAL_LOCATIONS_DATA[country].currency.code})
                    </option>
                  ))}
                </select>
              </div>

              {/* State / Region */}
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5 font-mono">
                  State / Region <span className="text-rose-500 font-bold">*</span>
                </label>
                <select
                  value={selectedState}
                  onChange={(e) => setSelectedState(e.target.value)}
                  className="w-full text-xs text-gray-800 dark:text-slate-100 rounded-xl border border-gray-200 dark:border-slate-800 py-2.5 px-3 outline-none focus:border-blue-500 bg-white dark:bg-slate-900"
                >
                  <option value="Select States" disabled className="text-gray-400">Select Region</option>
                  {availableStates.map((state) => (
                    <option key={state} value={state} className="bg-white dark:bg-slate-900 text-gray-800 dark:text-slate-100">
                      {state} {activeCountryData.states[state]?.code ? `(${activeCountryData.states[state].code})` : ''}
                    </option>
                  ))}
                </select>
              </div>

              {/* City */}
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5 font-mono">
                  City <span className="text-gray-400 font-medium">(Optional)</span>
                </label>
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  disabled={selectedState === 'Select States'}
                  className="w-full text-xs text-gray-800 dark:text-slate-100 rounded-xl border border-gray-200 dark:border-slate-800 py-2.5 px-3 outline-none focus:border-blue-500 bg-white dark:bg-slate-900 disabled:bg-gray-100 dark:disabled:bg-slate-800 disabled:text-gray-400 cursor-pointer"
                >
                  <option value="Select cities" className="text-gray-400">
                    {selectedState === 'Select States' ? 'Choose state' : 'All / Primary Cities'}
                  </option>
                  {availableCities.map((city) => (
                    <option key={city} value={city} className="bg-white dark:bg-slate-900 text-gray-800 dark:text-slate-100">
                      {city}
                    </option>
                  ))}
                </select>
              </div>

              {/* Postal / Zipcode */}
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5 font-mono">
                  Postal / Zip
                </label>
                <input
                  type="text"
                  value={zipcode}
                  onChange={(e) => setZipcode(e.target.value)}
                  placeholder="e.g. 20190"
                  className="w-full text-xs text-gray-800 dark:text-slate-100 rounded-xl border border-gray-200 dark:border-slate-800 py-2.5 px-3 outline-none focus:border-blue-500 bg-white dark:bg-slate-900"
                />
              </div>
            </div>

            {/* Experience Range Row */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-slate-300 mb-1.5">
                  Experience Min (Years) <span className="text-rose-500 font-bold">*</span>
                </label>
                <div className="flex items-center bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl px-2 h-10">
                  <button
                    type="button"
                    onClick={() => setMinExp(prev => Math.max(0, prev - 1))}
                    className="p-1 hover:bg-gray-200 dark:hover:bg-slate-800 rounded-md text-gray-500 cursor-pointer"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="flex-1 text-center text-xs font-extrabold text-gray-800 dark:text-slate-200 font-mono">
                    {minExp} yrs
                  </span>
                  <button
                    type="button"
                    onClick={() => setMinExp(prev => prev + 1)}
                    className="p-1 hover:bg-gray-200 dark:hover:bg-slate-800 rounded-md text-gray-500 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-slate-300 mb-1.5">
                  Experience Max (Years) <span className="text-rose-500 font-bold">*</span>
                </label>
                <div className="flex items-center bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl px-2 h-10">
                  <button
                    type="button"
                    onClick={() => setMaxExp(prev => Math.max(minExp, prev - 1))}
                    className="p-1 hover:bg-gray-200 dark:hover:bg-slate-800 rounded-md text-gray-500 cursor-pointer"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="flex-1 text-center text-xs font-extrabold text-gray-800 dark:text-slate-200 font-mono">
                    {maxExp} yrs
                  </span>
                  <button
                    type="button"
                    onClick={() => setMaxExp(prev => prev + 1)}
                    className="p-1 hover:bg-gray-200 dark:hover:bg-slate-800 rounded-md text-gray-500 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* ================= SECTION 2: JOB DESCRIPTION & SKILLS ================= */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 pb-2 border-b border-gray-200 dark:border-slate-800">
              <span className="h-6 w-6 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center font-mono">
                2
              </span>
              <h3 className="text-xs font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-widest font-sans">
                Job Description & Skills
              </h3>
            </div>

            {/* Description Textarea with Toolbar */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-xs font-bold text-gray-700 dark:text-slate-300">
                  Job Description <span className="text-rose-500 font-bold">*</span>
                </label>
                <span className={`text-[10.5px] font-mono leading-none ${description.length >= 100 ? 'text-gray-400 dark:text-slate-500' : 'text-rose-600 font-bold'}`}>
                  {description.length} characters
                </span>
              </div>

              <div className="border border-gray-200 dark:border-slate-800 rounded-xl overflow-hidden focus-within:border-blue-500 transition">
                {/* Editor Bar */}
                <div className="bg-gray-50 dark:bg-slate-900/60 border-b border-gray-200 dark:border-slate-800 p-2 flex flex-wrap items-center gap-1.5 select-none text-gray-500 dark:text-gray-400 text-xs">
                  <span className="text-xs font-semibold px-2 py-0.5 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-md text-gray-700 dark:text-slate-300">
                    Paragraph
                  </span>
                  <span className="h-4 w-px bg-gray-200 dark:bg-slate-750" />
                  <button 
                    type="button" 
                    onClick={() => setDescription(prev => `${prev}\n**Key Responsibilities:**\n- `)}
                    className="p-1.5 hover:bg-gray-200 dark:hover:bg-slate-800 rounded-md transition" 
                    title="Bold Responsibilities"
                  >
                    <Bold className="h-3.5 w-3.5" />
                  </button>
                  <button 
                    type="button" 
                    onClick={() => setDescription(prev => `${prev}\n*Qualifications:* `)}
                    className="p-1.5 hover:bg-gray-200 dark:hover:bg-slate-800 rounded-md transition" 
                    title="Italic"
                  >
                    <Italic className="h-3.5 w-3.5" />
                  </button>
                  <button 
                    type="button" 
                    onClick={() => setDescription(prev => `${prev}\n- Required skill: `)}
                    className="p-1.5 hover:bg-gray-200 dark:hover:bg-slate-800 rounded-md transition" 
                    title="Bullet List"
                  >
                    <List className="h-3.5 w-3.5" />
                  </button>
                  <button 
                    type="button" 
                    onClick={() => setDescription(prev => `${prev}\n1. `)}
                    className="p-1.5 hover:bg-gray-200 dark:hover:bg-slate-800 rounded-md transition" 
                    title="Numbered List"
                  >
                    <ListOrdered className="h-3.5 w-3.5" />
                  </button>
                  <button 
                    type="button" 
                    onClick={() => setDescription(prev => `${prev}\n> Project Context: `)}
                    className="p-1.5 hover:bg-gray-200 dark:hover:bg-slate-800 rounded-md transition" 
                    title="Quote"
                  >
                    <Quote className="h-3.5 w-3.5" />
                  </button>
                </div>

                <textarea
                  required
                  rows={6}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe key responsibilities, technical architecture, and requirement specifics..."
                  className="w-full text-xs font-medium bg-white dark:bg-slate-950 p-3.5 outline-none resize-y placeholder-gray-400 dark:placeholder-gray-500 text-gray-800 dark:text-slate-100 leading-relaxed font-sans"
                />
              </div>
            </div>

            {/* Required Skills */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-gray-700 dark:text-slate-300">
                  Required Skill Set <span className="text-rose-500 font-bold">*</span>
                </label>
                <button
                  type="button"
                  onClick={handleAutoFillSkills}
                  className="bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 text-white text-[10.5px] font-bold py-1 px-3 rounded-lg flex items-center gap-1 shadow-xs cursor-pointer"
                >
                  <Sparkles className="h-3 w-3" />
                  <span>Auto-Fill Skills</span>
                </button>
              </div>

              {/* Skills Input and Pills */}
              <div className="border border-gray-200 dark:border-slate-800 rounded-xl p-3 bg-gray-50/40 dark:bg-slate-900/30 space-y-2.5">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    onKeyDown={handleSkillKeyDown}
                    placeholder="Type skill & press Enter (e.g. AWS, Docker, React)..."
                    className="flex-1 text-xs px-3 py-2 rounded-lg border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-gray-900 dark:text-white outline-none focus:border-blue-500"
                  />
                  <button
                    type="button"
                    onClick={handleAddSkill}
                    className="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg cursor-pointer transition"
                  >
                    Add Skill
                  </button>
                </div>

                {/* Badges */}
                <div className="flex flex-wrap gap-1.5 min-h-[32px] items-center">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-900/50"
                    >
                      {skill}
                      <button
                        type="button"
                        onClick={() => handleRemoveSkill(skill)}
                        className="hover:text-rose-500 cursor-pointer"
                        title={`Remove ${skill}`}
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                  {skills.length === 0 && (
                    <span className="text-xs text-gray-400 italic">No skills added yet. Type above or click Auto-Fill.</span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* ================= SECTION 3: POSITION PARAMETERS & COMPENSATION ================= */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 pb-2 border-b border-gray-200 dark:border-slate-800">
              <span className="h-6 w-6 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center font-mono">
                3
              </span>
              <h3 className="text-xs font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-widest font-sans">
                Position Parameters & Compensation
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Number of Openings */}
              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-slate-300 mb-1.5">
                  Number of Openings
                </label>
                <input
                  type="text"
                  value={openings}
                  onChange={(e) => setOpenings(e.target.value)}
                  placeholder="e.g. 1"
                  className="w-full text-xs font-medium text-gray-900 dark:text-white rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-3 outline-none focus:border-blue-500 shadow-2xs font-mono"
                />
              </div>

              {/* Work Authorization / Visa Status */}
              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-slate-300 mb-1.5">
                  Work Authorization / Visa Status
                </label>
                <select
                  value={visaStatus}
                  onChange={(e) => setVisaStatus(e.target.value)}
                  className="w-full text-xs font-medium text-gray-900 dark:text-white rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-3 outline-none focus:border-blue-500 shadow-2xs cursor-pointer"
                >
                  <option value="Any Visa Status / Citizen">Any Visa Status / Citizen</option>
                  <option value="US Citizen / Green Card Only">US Citizen / Green Card Only</option>
                  <option value="H1B / H4 EAD / C2C Eligible">H1B / H4 EAD / C2C Eligible</option>
                  <option value="OPT / CPT Eligible">OPT / CPT Eligible</option>
                  <option value="Work Permit / Dependent">Work Permit / Dependent</option>
                </select>
              </div>
            </div>

            {/* Compensation & Currency Box */}
            <div className="border border-gray-200 dark:border-slate-800 rounded-xl p-4 bg-gray-50/50 dark:bg-slate-900/30 space-y-3.5">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <span className="text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest font-mono flex items-center gap-1.5">
                  <Coins className="h-3.5 w-3.5 text-blue-500" />
                  Target Compensation ({activeCurrency.code} — {activeCurrency.symbol})
                </span>
                <div className="flex gap-1">
                  {(['Hourly', 'Annual', 'Monthly'] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => handlePayTypeChange(type)}
                      className={`text-xs px-3 py-1 rounded-md font-bold cursor-pointer transition ${
                        payType === type
                          ? 'bg-blue-600 text-white shadow-xs'
                          : 'bg-white dark:bg-slate-900 text-gray-600 dark:text-slate-400 border border-gray-200 dark:border-slate-800'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 dark:text-slate-400 mb-1">
                    Min Rate ({activeCurrency.symbol})
                  </label>
                  <div className="flex items-center bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl px-2 h-10 shadow-2xs">
                    <button
                      type="button"
                      onClick={() => {
                        const step = activeCountryData.payRanges[payType === 'Hourly' ? 'hourly' : payType === 'Annual' ? 'annual' : 'monthly'].step;
                        setMinRate(prev => Math.max(0, prev - step));
                      }}
                      className="p-1 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-md text-gray-500 cursor-pointer"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="flex-1 text-center text-xs font-bold text-gray-900 dark:text-white font-mono">
                      {activeCurrency.symbol}{minRate.toLocaleString()}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        const step = activeCountryData.payRanges[payType === 'Hourly' ? 'hourly' : payType === 'Annual' ? 'annual' : 'monthly'].step;
                        setMinRate(prev => prev + step);
                      }}
                      className="p-1 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-md text-gray-500 cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-500 dark:text-slate-400 mb-1">
                    Max Rate ({activeCurrency.symbol})
                  </label>
                  <div className="flex items-center bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl px-2 h-10 shadow-2xs">
                    <button
                      type="button"
                      onClick={() => {
                        const step = activeCountryData.payRanges[payType === 'Hourly' ? 'hourly' : payType === 'Annual' ? 'annual' : 'monthly'].step;
                        setMaxRate(prev => Math.max(minRate, prev - step));
                      }}
                      className="p-1 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-md text-gray-500 cursor-pointer"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="flex-1 text-center text-xs font-bold text-gray-900 dark:text-white font-mono">
                      {activeCurrency.symbol}{maxRate.toLocaleString()}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        const step = activeCountryData.payRanges[payType === 'Hourly' ? 'hourly' : payType === 'Annual' ? 'annual' : 'monthly'].step;
                        setMaxRate(prev => prev + step);
                      }}
                      className="p-1 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-md text-gray-500 cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sticky Modal Footer Actions */}
          <div className="pt-4 border-t border-gray-200 dark:border-slate-800 flex items-center justify-between gap-3 sticky bottom-0 bg-white/95 dark:bg-[#0E171B]/95 backdrop-blur-sm py-2">
            <button
              type="button"
              onClick={onClose}
              className="bg-white dark:bg-slate-900 hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-700 dark:text-gray-300 text-xs font-bold px-5 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 transition cursor-pointer"
            >
              Cancel
            </button>

            <div className="flex items-center gap-2">
              {onViewApplicants && (
                <button
                  type="button"
                  onClick={() => onViewApplicants(job)}
                  className="bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 text-xs font-bold px-4 py-2.5 rounded-xl border border-emerald-200 dark:border-emerald-800/60 transition cursor-pointer flex items-center gap-1.5"
                >
                  <Users className="h-3.5 w-3.5" />
                  <span>Applicants ({job.applications})</span>
                </button>
              )}
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-6 py-2.5 rounded-xl transition cursor-pointer shadow-md shadow-blue-500/20 flex items-center gap-2 font-display"
              >
                <Save className="h-4 w-4" />
                <span>Save Changes</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}

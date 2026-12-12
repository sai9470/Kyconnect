import React, { useState, useEffect } from 'react';
import { 
  Briefcase, 
  Sparkles, 
  Info, 
  X, 
  Check, 
  Minus, 
  Plus, 
  Bold, 
  Italic, 
  Link2, 
  List, 
  ListOrdered, 
  Quote, 
  Undo, 
  Redo,
  Globe,
  Coins
} from 'lucide-react';
import { Job } from '../types';
import { INTERNATIONAL_LOCATIONS_DATA, CountryLocationData } from '../data/locations';

interface CreateJobPostingProps {
  onPostJob: (job: Omit<Job, 'id' | 'views' | 'applications' | 'datePosted'>) => void;
  onCancel: () => void;
}

const RECOMMENDED_SKILLS_FOR_TITLES: Array<{ keywords: string[]; skills: string[] }> = [
  { keywords: ['react', 'frontend', 'ui', 'typescript'], skills: ['React', 'TypeScript', 'Tailwind CSS', 'Redux', 'Jest', 'Vite'] },
  { keywords: ['python', 'pyspark', 'data', 'django'], skills: ['Python', 'PySpark', 'AWS', 'Django', 'SQL', 'Docker', 'ETL'] },
  { keywords: ['java', 'spring', 'backend'], skills: ['Java', 'Spring Boot', 'Microservices', 'PostgreSQL', 'Docker', 'Kubernetes'] },
  { keywords: ['cloud', 'aws', 'azure', 'devops'], skills: ['AWS', 'Terraform', 'CI/CD', 'Jenkins', 'Docker', 'Kubernetes', 'Linux'] },
];

export default function CreateJobPosting({ onPostJob, onCancel }: CreateJobPostingProps) {
  // Country, State, City location state
  const [selectedCountry, setSelectedCountry] = useState<string>('United States');
  const [selectedState, setSelectedState] = useState('Select States');
  const [selectedCity, setSelectedCity] = useState('Select cities');
  const [availableStates, setAvailableStates] = useState<string[]>([]);
  const [availableCities, setAvailableCities] = useState<string[]>([]);

  // State variables matching the screenshot 1 and 2
  const [title, setTitle] = useState('');
  const [jobType, setJobType] = useState('Onsite');
  const [contractType, setContractType] = useState('Select');
  const [minExp, setMinExp] = useState(0);
  const [maxExp, setMaxExp] = useState(0);
  const [description, setDescription] = useState('');
  
  // State variables for skill management
  const [skills, setSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState('');
  
  // More state fields from screenshot 2
  const [zipcode, setZipcode] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [openings, setOpenings] = useState('');
  const [visaStatus, setVisaStatus] = useState('Select Visa Status');
  const [payType, setPayType] = useState<'Hourly' | 'Annual' | 'Monthly'>('Hourly');
  const [minRate, setMinRate] = useState(65);
  const [maxRate, setMaxRate] = useState(95);

  // Success state for inline notification
  const [success, setSuccess] = useState(false);
  const [errorText, setErrorText] = useState('');

  // Active country details
  const activeCountryData: CountryLocationData = INTERNATIONAL_LOCATIONS_DATA[selectedCountry] || INTERNATIONAL_LOCATIONS_DATA['United States'];
  const activeCurrency = activeCountryData.currency;

  // React to Country change: update state list and reset selected state/city & set country-appropriate default pay
  useEffect(() => {
    const states = Object.keys(activeCountryData.states || {});
    setAvailableStates(states);
    setSelectedState('Select States');
    setSelectedCity('Select cities');
    setAvailableCities([]);

    // Update default pay based on country & payType
    const rangeConfig = activeCountryData.payRanges[payType === 'Hourly' ? 'hourly' : payType === 'Annual' ? 'annual' : 'monthly'];
    setMinRate(rangeConfig.defaultMin);
    setMaxRate(rangeConfig.defaultMax);
  }, [selectedCountry]);

  // React to State change: update city list and reset selected city
  useEffect(() => {
    if (selectedState !== 'Select States' && activeCountryData.states[selectedState]) {
      setAvailableCities(activeCountryData.states[selectedState].cities || []);
      setSelectedCity('Select cities');
    } else {
      setAvailableCities([]);
      setSelectedCity('Select cities');
    }
  }, [selectedState]);

  // React to PayType switch: adjust numbers to scale
  const handlePayTypeChange = (newType: 'Hourly' | 'Annual' | 'Monthly') => {
    setPayType(newType);
    const rangeConfig = activeCountryData.payRanges[newType === 'Hourly' ? 'hourly' : newType === 'Annual' ? 'annual' : 'monthly'];
    setMinRate(rangeConfig.defaultMin);
    setMaxRate(rangeConfig.defaultMax);
  };

  // Handle auto-filling appropriate skills based on typed job title
  const handleAutoFillSkills = () => {
    if (!title.trim()) {
      // General fallbacks
      setSkills(['AWS', 'Docker', 'Java', 'Spring Boot', 'React', 'SQL']);
      return;
    }
    
    const lowercaseTitle = title.toLowerCase();
    const matched = RECOMMENDED_SKILLS_FOR_TITLES.find(item => 
      item.keywords.some(kw => lowercaseTitle.includes(kw))
    );

    if (matched) {
      setSkills(matched.skills);
    } else {
      setSkills(['React', 'Node.js', 'AWS', 'SQL', 'TypeScript']);
    }
  };

  // Add individual skill upon Enter or Comma
  const handleSkillKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const val = skillInput.trim();
      if (val && !skills.includes(val)) {
        setSkills(prev => [...prev, val]);
        setSkillInput('');
      }
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setSkills(prev => prev.filter(s => s !== skillToRemove));
  };

  // Form Submit handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!title.trim()) {
      setErrorText('Please enter a valid Job Title.');
      return;
    }
    if (contractType === 'Select') {
      setErrorText('Please choose a Contract Type.');
      return;
    }
    if (selectedState === 'Select States') {
      setErrorText('Please select a State / Region.');
      return;
    }
    if (description.length < 150) {
      setErrorText(`Description must be at least 150 characters (currently ${description.length} chars).`);
      return;
    }

    // Build international location label (e.g. "Toronto, ON (Canada) - Onsite" or "Reston, VA (US) - Hybrid")
    const stateObj = activeCountryData.states[selectedState];
    const stateCode = stateObj?.code || selectedState;
    const cityPart = selectedCity !== 'Select cities' ? `${selectedCity}, ` : '';
    const locLabel = `${cityPart}${stateCode} (${activeCountryData.code || selectedCountry}) • ${jobType}`;

    // Format standardized rate string
    const payPeriod = payType === 'Hourly' ? '/hr' : payType === 'Annual' ? '/yr' : '/mo';
    const formattedRate = `${activeCurrency.symbol}${minRate.toLocaleString()} - ${activeCurrency.symbol}${maxRate.toLocaleString()} ${payPeriod}`;

    try {
      const { resources } = await import('../api');
      await resources.createJob({
        title: title.trim(),
        location: locLabel,
        employment_type: contractType,
        min_rate: minRate,
        max_rate: maxRate,
        description,
        is_public: true,
        status: 'Active',
      });
    } catch {
      /* keep local post even if API down */
    }

    onPostJob({
      title: title.trim(),
      company: companyName.trim() || 'Kyconnect Client Partners',
      location: locLabel,
      status: 'Active',
      workType: jobType as any,
      employmentType: contractType,
      rate: formattedRate,
      skills: skills.length > 0 ? skills : undefined,
      experienceYears: minExp || 3,
      jobDescription: description.trim()
    });

    setSuccess(true);
    setErrorText('');

    // Clear after success
    setTimeout(() => {
      onCancel();
    }, 1800);
  };

  return (
    <div className="bg-white dark:bg-[#090D10] text-[#1E293B] dark:text-slate-200 border border-gray-200 dark:border-slate-800 rounded-3xl shadow-xl overflow-hidden font-sans text-left animate-fade-in" id="full-create-job-page-container">
      
      {/* 1. Deep Blue Gradient Header exactly matching screenshot */}
      <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800 text-white p-6 md:p-8 flex items-center gap-4 border-b border-blue-500/10">
        <div className="h-14 w-14 shrink-0 rounded-2xl bg-white/10 dark:bg-black/10 border border-white/20 flex items-center justify-center shadow-lg backdrop-blur-xs">
          <Briefcase className="h-7 w-7 text-white" />
        </div>
        <div>
          <h2 className="text-xl md:text-2xl font-extrabold tracking-tight">Create Job Posting</h2>
          <p className="text-xs md:text-sm text-blue-100/90 mt-1 font-medium font-sans">
            Fill out the details below to publish your job
          </p>
        </div>
      </div>

      {/* Form Content body container wrapper */}
      <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6">
        
        {/* Inline Feedback Banner */}
        {errorText && (
          <div className="bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/45 text-rose-700 dark:text-rose-300 rounded-xl p-4 text-xs font-semibold flex items-center gap-2">
            <X className="h-4.5 w-4.5 text-rose-500" />
            <span>{errorText}</span>
          </div>
        )}

        {success ? (
          <div className="text-center py-16 px-6 bg-slate-50 dark:bg-slate-900/30 rounded-2xl border border-dashed border-gray-200 dark:border-slate-800 animate-pulse">
            <div className="h-16 w-16 bg-emerald-100 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="h-8 w-8 stroke-[3]" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Job Requirement Published!</h3>
            <p className="text-xs text-gray-500 mt-1">
              Your requirement has been saved and matched using Staffflow AI. Redirecting back to jobs list...
            </p>
          </div>
        ) : (
          <>
            {/* Number badge and section header */}
            <div className="flex items-center gap-2.5 pb-2.5 border-b border-blue-600/10">
              <span className="h-6 w-6 rounded-full bg-blue-605 bg-blue-600 text-white text-xs font-bold flex items-center justify-center font-mono">
                1
              </span>
              <h3 className="text-sm font-extrabold text-blue-700 dark:text-blue-400 uppercase tracking-widest font-sans">
                Essential Information
              </h3>
            </div>

            {/* Layout Fields Matrix */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Job Title */}
              <div className="md:col-span-1">
                <label className="block text-xs font-bold text-gray-700 dark:text-slate-350 mb-1.5">
                  Job Title <span className="text-rose-500 font-bold">*</span>
                </label>
                <input
                  type="text"
                  required
                  maxLength={100}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter Job Title"
                  className="w-full text-xs font-semibold rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-3 px-4 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 text-gray-800 dark:text-slate-100 transition"
                />
                <span className="text-[10px] text-gray-400 dark:text-slate-500 font-mono mt-1 block">
                  {title.length}/100
                </span>
              </div>

              {/* Job Type Dropdown */}
              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-slate-350 mb-1.5">
                  Job Type <span className="text-rose-500 font-bold">*</span>
                </label>
                <select
                  required
                  value={jobType}
                  onChange={(e) => setJobType(e.target.value)}
                  className="w-full text-xs font-semibold rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-3 px-3.5 outline-none focus:border-blue-500 text-gray-800 dark:text-slate-100"
                >
                  <option value="Onsite" className="bg-white dark:bg-slate-900 text-gray-800 dark:text-slate-100">Onsite</option>
                  <option value="Remote" className="bg-white dark:bg-slate-900 text-gray-800 dark:text-slate-100">Remote</option>
                  <option value="Hybrid" className="bg-white dark:bg-slate-900 text-gray-800 dark:text-slate-100">Hybrid</option>
                </select>
              </div>

              {/* Contract Type Dropdown */}
              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-slate-350 mb-1.5">
                  Contract Type <span className="text-rose-500 font-bold">*</span>
                </label>
                <select
                  required
                  value={contractType}
                  onChange={(e) => setContractType(e.target.value)}
                  className="w-full text-xs font-semibold rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-3 px-3.5 outline-none focus:border-blue-500 text-gray-800 dark:text-slate-100"
                >
                  <option value="Select" disabled className="bg-white dark:bg-slate-900 text-gray-400 dark:text-gray-500">Select</option>
                  <option value="C2C" className="bg-white dark:bg-slate-900 text-gray-800 dark:text-slate-100">C2C</option>
                  <option value="W2" className="bg-white dark:bg-slate-900 text-gray-800 dark:text-slate-100">W2</option>
                  <option value="1099" className="bg-white dark:bg-slate-900 text-gray-800 dark:text-slate-100">1099</option>
                  <option value="C2H" className="bg-white dark:bg-slate-900 text-gray-800 dark:text-slate-100">C2H</option>
                  <option value="FULLTIME" className="bg-white dark:bg-slate-900 text-gray-800 dark:text-slate-100">Full-Time</option>
                </select>
              </div>

            </div>

            {/* Country, State & Experience counters */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

              {/* Country Selection */}
              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-slate-350 mb-1.5 flex items-center gap-1">
                  <Globe className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                  Country <span className="text-rose-500 font-bold">*</span>
                </label>
                <select
                  required
                  value={selectedCountry}
                  onChange={(e) => setSelectedCountry(e.target.value)}
                  className="w-full text-xs font-semibold rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-3 px-3 outline-none focus:border-blue-500 text-gray-800 dark:text-slate-100"
                >
                  {Object.keys(INTERNATIONAL_LOCATIONS_DATA).map(countryName => (
                    <option key={countryName} value={countryName} className="bg-white dark:bg-slate-900 text-gray-800 dark:text-slate-100">
                      {countryName} ({INTERNATIONAL_LOCATIONS_DATA[countryName].currency.code})
                    </option>
                  ))}
                </select>
              </div>

              {/* State / Province / Region */}
              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-slate-350 mb-1.5">
                  State / Region <span className="text-rose-500 font-bold">*</span>
                </label>
                <select
                  required
                  value={selectedState}
                  onChange={(e) => setSelectedState(e.target.value)}
                  className="w-full text-xs font-semibold rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-3 px-3 outline-none focus:border-blue-500 text-gray-800 dark:text-slate-100"
                >
                  <option value="Select States" disabled className="bg-white dark:bg-slate-900 text-gray-400 dark:text-gray-500">
                    Select State / Region
                  </option>
                  {availableStates.map(stateName => (
                    <option key={stateName} value={stateName} className="bg-white dark:bg-slate-900 text-gray-800 dark:text-slate-100">
                      {stateName} {activeCountryData.states[stateName]?.code ? `(${activeCountryData.states[stateName].code})` : ''}
                    </option>
                  ))}
                </select>
              </div>

              {/* Experience (Min) */}
              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-slate-350 mb-1.5">
                  Experience (Min) <span className="text-rose-500 font-bold">*</span>
                </label>
                <div className="flex items-center bg-[#F7FAFC] dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl px-2 h-11">
                  <button
                    type="button"
                    onClick={() => setMinExp(prev => Math.max(0, prev - 1))}
                    className="p-1 px-1.5 hover:bg-gray-150 dark:hover:bg-slate-800 rounded-lg text-gray-500 cursor-pointer"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="flex-1 text-center text-xs font-extrabold text-gray-800 dark:text-slate-200">
                    {minExp}
                  </span>
                  <button
                    type="button"
                    onClick={() => setMinExp(prev => prev + 1)}
                    className="p-1 px-1.5 hover:bg-gray-150 dark:hover:bg-slate-800 rounded-lg text-gray-500 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Experience (Max) */}
              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-slate-350 mb-1.5">
                  Experience (Max) <span className="text-rose-500 font-bold">*</span>
                </label>
                <div className="flex items-center bg-[#F7FAFC] dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl px-2 h-11">
                  <button
                    type="button"
                    onClick={() => setMaxExp(prev => Math.max(0, prev - 1))}
                    className="p-1 px-1.5 hover:bg-gray-150 dark:hover:bg-slate-800 rounded-lg text-gray-500 cursor-pointer"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="flex-1 text-center text-xs font-extrabold text-gray-800 dark:text-slate-200">
                    {maxExp}
                  </span>
                  <button
                    type="button"
                    onClick={() => setMaxExp(prev => prev + 1)}
                    className="p-1 px-1.5 hover:bg-gray-150 dark:hover:bg-slate-800 rounded-lg text-gray-550 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

            </div>

            {/* Job Description with rich formatting header exactly like screenshot */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-xs font-bold text-gray-700 dark:text-slate-350">
                  Job Description <span className="text-rose-500 font-bold">*</span>
                </label>
                <span className={`text-[10.5px] font-mono leading-none ${description.length >= 150 ? 'text-gray-400 dark:text-slate-500' : 'text-rose-550 text-rose-600 font-bold'}`}>
                  {description.length} / 150 min characters
                </span>
              </div>

              <div className="border border-gray-200 dark:border-slate-800 rounded-xl overflow-hidden focus-within:border-blue-500">
                {/* Simulated Text Formatting Bar from screenshot */}
                <div className="bg-gray-50 dark:bg-slate-900/60 border-b border-gray-200 dark:border-slate-804/60 p-2 flex flex-wrap items-center gap-1.5 select-none text-gray-550 dark:text-gray-400">
                  <span className="text-xs font-semibold px-2 py-1 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-md shadow-3xs cursor-pointer text-gray-600 dark:text-slate-300">
                    Paragraph
                  </span>
                  <span className="h-4 w-px bg-gray-200 dark:bg-slate-750" />
                  <button type="button" className="p-1.5 hover:bg-gray-200 dark:hover:bg-slate-800 rounded-md transition" title="Bold">
                    <Bold className="h-3.5 w-3.5" />
                  </button>
                  <button type="button" className="p-1.5 hover:bg-gray-200 dark:hover:bg-slate-800 rounded-md transition" title="Italic">
                    <Italic className="h-3.5 w-3.5" />
                  </button>
                  <button type="button" className="p-1.5 hover:bg-gray-200 dark:hover:bg-slate-800 rounded-md transition" title="Add Link">
                    <Link2 className="h-3.5 w-3.5" />
                  </button>
                  <button type="button" className="p-1.5 hover:bg-gray-200 dark:hover:bg-slate-800 rounded-md transition" title="Bullet List">
                    <List className="h-3.5 w-3.5" />
                  </button>
                  <button type="button" className="p-1.5 hover:bg-gray-200 dark:hover:bg-slate-800 rounded-md transition" title="Numbered List">
                    <ListOrdered className="h-3.5 w-3.5" />
                  </button>
                  <button type="button" className="p-1.5 hover:bg-gray-200 dark:hover:bg-slate-800 rounded-md transition" title="Blockquote">
                    <Quote className="h-3.5 w-3.5" />
                  </button>
                  <span className="h-4 w-px bg-gray-200 dark:bg-slate-750" />
                  <button type="button" className="p-1.5 hover:bg-gray-200 dark:hover:bg-slate-800 rounded-md transition" title="Undo">
                    <Undo className="h-3.5 w-3.5" />
                  </button>
                  <button type="button" className="p-1.5 hover:bg-gray-200 dark:hover:bg-slate-800 rounded-md transition" title="Redo">
                    <Redo className="h-3.5 w-3.5" />
                  </button>
                </div>

                <textarea
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Briefly describe responsibilities, tech stack, and project details."
                  className="w-full text-xs font-medium bg-white dark:bg-slate-950 p-4 h-32 outline-none resize-none placeholder-gray-400 dark:placeholder-gray-500 text-gray-800 dark:text-slate-100"
                />
              </div>
            </div>

            {/* Required Skill Set */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-gray-700 dark:text-slate-350">
                  Required Skill Set <span className="text-rose-500 font-bold">*</span>
                </label>

                {/* Sparkling Auto fill button exactly like screenshot */}
                <button
                  type="button"
                  onClick={handleAutoFillSkills}
                  className="bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600 hover:opacity-95 text-white text-[10.5px] font-bold py-1.5 px-3.5 rounded-xl cursor-pointer flex items-center gap-1 shadow-md shadow-blue-500/10 active:scale-95 transition-all"
                  id="auto-fill-skills-button"
                >
                  <Sparkles className="h-3 w-3 animate-pulse text-white" />
                  <span>Auto-Fill Skills</span>
                </button>
              </div>

              {/* soft blue informative memo banner */}
              <div className="bg-sky-50 dark:bg-sky-950/20 border border-sky-100 dark:border-sky-900/40 rounded-xl p-3 flex items-start gap-2.5 mb-3 select-none text-left leading-relaxed">
                <Info className="h-4.5 w-4.5 text-sky-500 dark:text-sky-400 shrink-0 mt-0.5" />
                <p className="text-[10.5px] text-sky-800 dark:text-sky-300 font-medium">
                  <span className="font-bold">Note:</span> After typing a skill, press <span className="font-extrabold bg-sky-100 dark:bg-sky-900 px-1.5 py-0.5 rounded text-sky-900 dark:text-sky-200">Enter</span> to add it.
                </p>
              </div>

              {/* Skills Interactive Tag Field */}
              <div className="border border-gray-200 dark:border-slate-800 rounded-xl p-3 flex flex-wrap gap-2 focus-within:border-blue-500 bg-white dark:bg-slate-950 min-h-[50px]">
                {skills.map(skill => (
                  <span 
                    key={skill} 
                    className="flex items-center gap-1 text-[11px] font-bold bg-blue-50 dark:bg-blue-950/50 text-blue-750 dark:text-blue-300 border border-blue-100 dark:border-blue-900/60 pr-1 pl-2.5 py-1 rounded-lg shadow-3xs"
                  >
                    <span>{skill}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveSkill(skill)}
                      className="p-0.5 hover:bg-blue-100 dark:hover:bg-blue-900/70 text-blue-550 dark:text-blue-400 hover:text-rose-500 rounded-md cursor-pointer transition"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
                
                <input
                  type="text"
                  placeholder="Enter Skills"
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyDown={handleSkillKeyDown}
                  className="flex-1 text-xs font-semibold outline-none py-1 min-w-[120px] bg-transparent text-gray-850 dark:text-slate-100 placeholder-gray-400 dark:placeholder-gray-500"
                />
              </div>
            </div>

            {/* Grid for Extra information: City, Zip Code, End Client */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-3.5 border-t border-gray-100 dark:border-slate-800/60">
              
              {/* City Selection */}
              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-slate-350 mb-1.5">
                  City
                </label>
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  disabled={selectedState === 'Select States'}
                  className="w-full text-xs font-semibold rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-3 px-3.5 outline-none focus:border-blue-500 text-gray-800 dark:text-slate-100 disabled:bg-gray-100 dark:disabled:bg-slate-950/40 disabled:text-gray-400"
                >
                  <option value="Select cities" disabled className="bg-white dark:bg-slate-900 text-gray-400 dark:text-gray-500">
                    {selectedState === 'Select States' ? 'Select state first' : 'Select city'}
                  </option>
                  {availableCities.map(city => (
                    <option key={city} value={city} className="bg-white dark:bg-slate-900 text-gray-800 dark:text-slate-100">
                      {city}
                    </option>
                  ))}
                </select>
              </div>

              {/* Zip code input */}
              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-slate-350 mb-1.5">
                  Postal / Zip Code
                </label>
                <input
                  type="text"
                  value={zipcode}
                  onChange={(e) => setZipcode(e.target.value)}
                  placeholder="Postal / Zip code"
                  className="w-full text-xs font-semibold rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-3 px-4 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 text-gray-800 dark:text-slate-100 transition"
                />
              </div>

            </div>

            {/* Grid for End Client, Openings, Visa Status */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

              {/* End Client / Implementation Partner */}
              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-slate-350 mb-1.5">
                  End Client / Implementation Partner
                </label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Enter Company Name"
                  className="w-full text-xs font-semibold rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-3 px-4 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 text-gray-800 dark:text-slate-100 transition"
                />
              </div>

              {/* No. of Openings */}
              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-slate-350 mb-1.5">
                  No. of Openings
                </label>
                <input
                  type="number"
                  value={openings}
                  onChange={(e) => setOpenings(e.target.value)}
                  placeholder="No. of Openings"
                  className="w-full text-xs font-semibold rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-3 px-4 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 text-gray-850 dark:text-slate-100 transition"
                />
              </div>

              {/* Visa Status / Work Auth */}
              <div>
                <label className="block text-xs font-bold text-gray-700 dark:text-slate-350 mb-1.5">
                  Work Authorization / Visa Status
                </label>
                <select
                  value={visaStatus}
                  onChange={(e) => setVisaStatus(e.target.value)}
                  className="w-full text-xs font-semibold rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-3 px-3.5 outline-none focus:border-blue-500 text-gray-800 dark:text-slate-100"
                >
                  <option value="Select Visa Status" disabled className="bg-white dark:bg-slate-900 text-gray-400 dark:text-gray-500">Select Work Authorization</option>
                  <option value="Any" className="bg-white dark:bg-slate-900 text-gray-800 dark:text-slate-100">Any Status / Local Citizen</option>
                  <option value="Citizen / Permanent Resident" className="bg-white dark:bg-slate-900 text-gray-800 dark:text-slate-100">Citizen / Permanent Resident</option>
                  <option value="US Citizen" className="bg-white dark:bg-slate-900 text-gray-800 dark:text-slate-100">US Citizen</option>
                  <option value="Green Card" className="bg-white dark:bg-slate-900 text-gray-800 dark:text-slate-100">Green Card (US)</option>
                  <option value="H1B" className="bg-white dark:bg-slate-900 text-gray-800 dark:text-slate-100">H1B / H4 EAD</option>
                  <option value="OPT" className="bg-white dark:bg-slate-900 text-gray-800 dark:text-slate-100">OPT / CPT</option>
                  <option value="Work Permit / Dependent" className="bg-white dark:bg-slate-900 text-gray-800 dark:text-slate-100">Work Permit / Dependent Visa</option>
                </select>
              </div>

            </div>

            {/* Pay rate controls */}
            <div className="space-y-4 pt-3.5 border-t border-gray-100 dark:border-slate-800/60">
              
              {/* Compensation Structure & Currency Info */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="max-w-md w-full">
                  <label className="block text-xs font-bold text-gray-700 dark:text-slate-350 mb-1.5 flex items-center gap-1.5">
                    <Coins className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                    Compensation Schedule
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['Hourly', 'Annual', 'Monthly'] as const).map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => handlePayTypeChange(type)}
                        className={`py-2 px-3 text-xs font-bold rounded-xl border transition cursor-pointer text-center ${
                          payType === type
                            ? 'bg-blue-50 dark:bg-blue-950/40 border-blue-500 text-blue-700 dark:text-blue-400 shadow-xs'
                            : 'bg-white dark:bg-slate-900 border-gray-200 dark:border-slate-800 text-gray-600 dark:text-slate-400 hover:border-gray-300'
                        }`}
                      >
                        {type === 'Hourly' ? 'Per Hour' : type === 'Annual' ? 'Per Year' : 'Per Month'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Active Currency Badge */}
                <div className="flex items-center gap-2 self-start sm:self-auto bg-gray-50 dark:bg-slate-900/80 border border-gray-200 dark:border-slate-800 px-3 py-2 rounded-xl text-xs font-semibold text-gray-700 dark:text-slate-300">
                  <span className="font-mono font-bold text-blue-600 dark:text-blue-400 text-sm">{activeCurrency.symbol}</span>
                  <span>{activeCurrency.code} — {activeCurrency.name}</span>
                </div>
              </div>

              {/* Pay Rate Range Border Box */}
              <div className="border border-gray-200 dark:border-slate-800 rounded-2xl p-4 md:p-5 bg-gray-50/25 dark:bg-slate-950/20 text-left">
                <div className="flex items-center justify-between mb-3.5">
                  <span className="block text-xs font-bold text-blue-700 dark:text-blue-400 uppercase tracking-wider font-sans">
                    Pay Rate Range ({activeCurrency.symbol} / {payType === 'Hourly' ? 'hr' : payType === 'Annual' ? 'yr' : 'mo'})
                  </span>
                  <span className="text-[11px] font-medium text-gray-500 dark:text-slate-400">
                    Step: {activeCurrency.symbol}{activeCountryData.payRanges[payType === 'Hourly' ? 'hourly' : payType === 'Annual' ? 'annual' : 'monthly'].step.toLocaleString()}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Minimum */}
                  <div>
                    <label className="block text-[11px] font-bold text-gray-550 dark:text-slate-400 mb-1.5">
                      Minimum ({activeCurrency.symbol})
                    </label>
                    <div className="flex items-center bg-white dark:bg-slate-900 border border-gray-250 dark:border-slate-800 rounded-xl px-2 h-11">
                      <button
                        type="button"
                        onClick={() => {
                          const step = activeCountryData.payRanges[payType === 'Hourly' ? 'hourly' : payType === 'Annual' ? 'annual' : 'monthly'].step;
                          setMinRate(prev => Math.max(0, prev - step));
                        }}
                        className="p-1 px-1.5 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg text-gray-500 cursor-pointer"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="flex-1 text-center text-xs font-extrabold text-gray-900 dark:text-slate-200">
                        {activeCurrency.symbol}{minRate.toLocaleString()}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          const step = activeCountryData.payRanges[payType === 'Hourly' ? 'hourly' : payType === 'Annual' ? 'annual' : 'monthly'].step;
                          setMinRate(prev => prev + step);
                        }}
                        className="p-1 px-1.5 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg text-gray-500 cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Maximum */}
                  <div>
                    <label className="block text-[11px] font-bold text-gray-550 dark:text-slate-400 mb-1.5">
                      Maximum ({activeCurrency.symbol})
                    </label>
                    <div className="flex items-center bg-white dark:bg-slate-900 border border-gray-250 dark:border-slate-800 rounded-xl px-2 h-11">
                      <button
                        type="button"
                        onClick={() => {
                          const step = activeCountryData.payRanges[payType === 'Hourly' ? 'hourly' : payType === 'Annual' ? 'annual' : 'monthly'].step;
                          setMaxRate(prev => Math.max(0, prev - step));
                        }}
                        className="p-1 px-1.5 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg text-gray-500 cursor-pointer"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="flex-1 text-center text-xs font-extrabold text-gray-900 dark:text-slate-200">
                        {activeCurrency.symbol}{maxRate.toLocaleString()}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          const step = activeCountryData.payRanges[payType === 'Hourly' ? 'hourly' : payType === 'Annual' ? 'annual' : 'monthly'].step;
                          setMaxRate(prev => prev + step);
                        }}
                        className="p-1 px-1.5 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg text-gray-500 cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                </div>
              </div>

            </div>

            {/* Bottom action buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-gray-100 dark:border-slate-800">
              <button
                type="submit"
                className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-8 py-3.5 rounded-xl cursor-pointer shadow-md shadow-blue-500/10 hover:shadow-lg hover:shadow-blue-500/15 transition duration-150 text-center font-display uppercase tracking-wider"
              >
                Post
              </button>
              
              <button
                type="button"
                onClick={onCancel}
                className="w-full sm:w-auto bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 text-gray-700 dark:text-slate-200 text-xs font-bold px-8 py-3.5 rounded-xl cursor-pointer transition text-center font-display uppercase tracking-wider"
              >
                Save to Drafts
              </button>
            </div>
          </>
        )}

      </form>
    </div>
  );
}

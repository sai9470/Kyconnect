import { useState, FormEvent, useEffect } from 'react';
import { X, Send, CheckCircle, Globe, Coins, Minus, Plus } from 'lucide-react';
import { Job } from '../types';
import { INTERNATIONAL_LOCATIONS_DATA, CountryLocationData } from '../data/locations';

interface PostJobModalProps {
  onClose: () => void;
  onPostJob: (job: Omit<Job, 'id' | 'views' | 'applications' | 'datePosted'>) => void;
}

export default function PostJobModal({
  onClose,
  onPostJob,
}: PostJobModalProps) {
  // Input fields
  const [title, setTitle] = useState('');
  const [jobType, setJobType] = useState<'Remote' | 'Onsite' | 'Hybrid'>('Remote');
  const [contractType, setContractType] = useState<'C2C' | 'C2H' | 'W2' | '1099' | 'FULLTIME'>('C2C');
  
  // International location state
  const [selectedCountry, setSelectedCountry] = useState<string>('United States');
  const [selectedState, setSelectedState] = useState<string>('Select States');
  const [selectedCity, setSelectedCity] = useState('Select Cities');
  const [availableStates, setAvailableStates] = useState<string[]>([]);
  const [citiesList, setCitiesList] = useState<string[]>([]);
  
  // Compensation & Pay
  const [payType, setPayType] = useState<'Hourly' | 'Annual' | 'Monthly'>('Hourly');
  const [minRate, setMinRate] = useState(65);
  const [maxRate, setMaxRate] = useState(95);

  const [minExp, setMinExp] = useState('');
  const [maxExp, setMaxExp] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<'Active' | 'Draft' | 'On Hold'>('Active');
  
  const [success, setSuccess] = useState(false);

  const activeCountryData: CountryLocationData = INTERNATIONAL_LOCATIONS_DATA[selectedCountry] || INTERNATIONAL_LOCATIONS_DATA['United States'];
  const activeCurrency = activeCountryData.currency;

  // React to Country change: update state list and defaults
  useEffect(() => {
    const states = Object.keys(activeCountryData.states || {});
    setAvailableStates(states);
    setSelectedState('Select States');
    setSelectedCity('Select Cities');
    setCitiesList([]);

    const rangeConfig = activeCountryData.payRanges[payType === 'Hourly' ? 'hourly' : payType === 'Annual' ? 'annual' : 'monthly'];
    setMinRate(rangeConfig.defaultMin);
    setMaxRate(rangeConfig.defaultMax);
  }, [selectedCountry]);

  // Update cities when state changes
  useEffect(() => {
    if (selectedState !== 'Select States' && activeCountryData.states[selectedState]) {
      setCitiesList(activeCountryData.states[selectedState].cities || []);
      setSelectedCity('Select Cities');
    } else {
      setCitiesList([]);
      setSelectedCity('Select Cities');
    }
  }, [selectedState]);

  const handlePayTypeChange = (newType: 'Hourly' | 'Annual' | 'Monthly') => {
    setPayType(newType);
    const rangeConfig = activeCountryData.payRanges[newType === 'Hourly' ? 'hourly' : newType === 'Annual' ? 'annual' : 'monthly'];
    setMinRate(rangeConfig.defaultMin);
    setMaxRate(rangeConfig.defaultMax);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title) return;

    // Create a realistic formatted international location
    let finalLocation = '';
    if (selectedState !== 'Select States') {
      const cityPart = selectedCity !== 'Select Cities' ? `${selectedCity}, ` : '';
      const stateObj = activeCountryData.states[selectedState];
      const stateCode = stateObj?.code || selectedState;
      finalLocation = `${cityPart}${stateCode} (${activeCountryData.code || selectedCountry}) • ${jobType}`;
    } else {
      finalLocation = `${jobType} (${activeCountryData.code || selectedCountry})`;
    }

    const payPeriod = payType === 'Hourly' ? '/hr' : payType === 'Annual' ? '/yr' : '/mo';
    const formattedRate = `${activeCurrency.symbol}${minRate.toLocaleString()} - ${activeCurrency.symbol}${maxRate.toLocaleString()} ${payPeriod}`;

    onPostJob({
      title,
      company: 'Kyconnect Client Partners',
      location: finalLocation,
      status: status,
      workType: jobType,
      employmentType: contractType,
      rate: formattedRate,
      experienceYears: minExp ? parseInt(minExp, 10) : 3,
      jobDescription: description.trim()
    });

    setSuccess(true);
    setTimeout(() => {
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs select-none" id="post-job-modal-layer">
      <div 
        className="relative w-full max-w-xl rounded-2xl bg-white dark:bg-[#0E171B] shadow-2xl border border-gray-200 dark:border-slate-800 flex flex-col overflow-hidden animate-slide-in max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
        id="post-job-modal-card"
      >
        {/* Modal Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-5 right-5 h-8 w-8 rounded-full bg-gray-50 dark:bg-slate-800 hover:bg-gray-100 dark:hover:bg-slate-700 flex items-center justify-center cursor-pointer transition text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white z-10"
          id="close-post-job-frame-btn"
          title="Close Modal"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Success screen overlay */}
        {success ? (
          <div className="flex flex-col items-center justify-center py-20 px-8 text-center" id="quick-post-success-splash">
            <div className="h-16 w-16 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-450 flex items-center justify-center mb-4 border border-emerald-200 dark:border-emerald-900/60 shadow-sm animate-bounce">
              <CheckCircle className="h-9 w-9" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Quick Job Posted Successfully!</h3>
            <p className="text-xs text-gray-400 mt-1 max-w-sm">
              Your requirement is now visible to matched talent and recruitment partners across the dashboard network.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col h-full overflow-y-auto">
            
            {/* Header Title Section from Screenshot */}
            <div className="p-6 pb-4 border-b border-gray-50 dark:border-slate-800 text-left">
              <h2 className="text-xl font-extrabold text-gray-900 dark:text-white font-sans tracking-tight font-display">
                Post Quick Job
              </h2>
              <p className="text-xs text-blue-600 dark:text-blue-400 font-medium mt-1">
                Takes less than 1 min to post • Instantly visible to 25K+ professionals
              </p>
            </div>

            {/* Form Fields Body Container */}
            <div className="p-6 flex flex-col gap-5 text-left overflow-y-auto max-h-[58vh]">
              
              {/* Job Title Input */}
              <div>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Senior Full Stack Developer"
                  className="w-full text-xs font-semibold rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-3 px-4 outline-none focus:border-blue-500 focus:bg-gray-50/10 placeholder-gray-400 dark:placeholder-gray-500 transition text-gray-900 dark:text-white"
                />
              </div>

              {/* Job Type Options */}
              <div>
                <label className="block text-[10px] font-sans font-bold text-gray-400 uppercase tracking-widest mb-2 font-mono">
                  Job Type <span className="text-rose-500 font-bold">*</span>
                </label>
                <div className="flex gap-2 flex-wrap">
                  {(['Remote', 'Onsite', 'Hybrid'] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setJobType(type)}
                      className={`px-4.5 py-2 rounded-full text-xs font-semibold border transition cursor-pointer select-none ${
                        jobType === type
                          ? 'bg-blue-600 border-blue-600 text-white shadow-sm shadow-blue-500/10 font-bold'
                          : 'bg-white dark:bg-slate-900 border-gray-200 dark:border-slate-800 hover:border-gray-300 dark:hover:border-slate-700 text-gray-700 dark:text-gray-300'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Contract Type Options */}
              <div>
                <label className="block text-[10px] font-sans font-bold text-gray-400 uppercase tracking-widest mb-2 font-mono">
                  Contract Type <span className="text-rose-500 font-bold">*</span>
                </label>
                <div className="flex gap-2 flex-wrap">
                  {(['C2C', 'C2H', 'W2', '1099', 'FULLTIME'] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setContractType(type)}
                      className={`px-4.5 py-2 rounded-full text-xs font-semibold border transition cursor-pointer select-none ${
                        contractType === type
                          ? 'bg-blue-600 border-blue-600 text-white shadow-sm shadow-blue-500/10 font-bold'
                          : 'bg-white dark:bg-slate-900 border-gray-200 dark:border-slate-800 hover:border-gray-300 dark:hover:border-slate-700 text-gray-700 dark:text-gray-300'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Location Controls: Country, State and City */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {/* Country */}
                <div>
                  <label className="block text-[10px] font-sans font-bold text-gray-400 uppercase tracking-widest mb-2 font-mono flex items-center gap-1">
                    <Globe className="h-3 w-3 text-blue-500" />
                    Country <span className="text-rose-500 font-bold">*</span>
                  </label>
                  <select
                    required
                    value={selectedCountry}
                    onChange={(e) => setSelectedCountry(e.target.value)}
                    className="w-full text-xs text-gray-800 dark:text-slate-100 rounded-xl border border-gray-200 dark:border-slate-800 py-3 px-3 outline-none focus:border-blue-500 bg-white dark:bg-slate-900"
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
                  <label className="block text-[10px] font-sans font-bold text-gray-400 uppercase tracking-widest mb-2 font-mono">
                    State / Region <span className="text-rose-500 font-bold">*</span>
                  </label>
                  <select
                    required
                    value={selectedState}
                    onChange={(e) => setSelectedState(e.target.value)}
                    className="w-full text-xs text-gray-800 dark:text-slate-100 rounded-xl border border-gray-200 dark:border-slate-800 py-3 px-3 outline-none focus:border-blue-500 bg-white dark:bg-slate-900"
                  >
                    <option value="Select States" disabled className="bg-white dark:bg-slate-900 text-gray-450 dark:text-gray-500">Select Region</option>
                    {availableStates.map((state) => (
                      <option key={state} value={state} className="bg-white dark:bg-slate-900 text-gray-800 dark:text-slate-100">
                        {state} {activeCountryData.states[state]?.code ? `(${activeCountryData.states[state].code})` : ''}
                      </option>
                    ))}
                  </select>
                </div>

                {/* City */}
                <div>
                  <label className="block text-[10px] font-sans font-bold text-gray-400 uppercase tracking-widest mb-2 font-mono">
                    Cities <span className="text-gray-400 font-medium">(Optional)</span>
                  </label>
                  <select
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                    disabled={selectedState === 'Select States'}
                    className="w-full text-xs text-gray-800 dark:text-slate-100 rounded-xl border border-gray-200 dark:border-slate-800 py-3 px-3 outline-none focus:border-blue-500 bg-white dark:bg-slate-900 disabled:bg-gray-50 dark:disabled:bg-slate-950/40 disabled:text-gray-400 dark:disabled:text-gray-600"
                  >
                    <option value="Select Cities" className="bg-white dark:bg-slate-900 text-gray-450 dark:text-gray-500">
                      {selectedState === 'Select States' ? 'Choose state' : 'All Cities'}
                    </option>
                    {citiesList.map((city) => (
                      <option key={city} value={city} className="bg-white dark:bg-slate-900 text-gray-800 dark:text-slate-100">{city}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Compensation Schedule & Range */}
              <div className="border border-gray-200 dark:border-slate-800 rounded-xl p-3.5 bg-gray-50/40 dark:bg-slate-950/20 text-left space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-sans font-bold text-gray-500 dark:text-slate-400 uppercase tracking-widest font-mono flex items-center gap-1.5">
                    <Coins className="h-3.5 w-3.5 text-blue-500" />
                    Target Compensation ({activeCurrency.code} — {activeCurrency.symbol})
                  </span>
                  <div className="flex gap-1">
                    {(['Hourly', 'Annual', 'Monthly'] as const).map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => handlePayTypeChange(type)}
                        className={`text-[10px] px-2 py-0.5 rounded-md font-bold cursor-pointer transition ${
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

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 dark:text-slate-400 mb-1">
                      Min Rate ({activeCurrency.symbol})
                    </label>
                    <div className="flex items-center bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-lg px-2 h-9">
                      <button
                        type="button"
                        onClick={() => {
                          const step = activeCountryData.payRanges[payType === 'Hourly' ? 'hourly' : payType === 'Annual' ? 'annual' : 'monthly'].step;
                          setMinRate(prev => Math.max(0, prev - step));
                        }}
                        className="p-1 hover:bg-gray-100 dark:hover:bg-slate-800 rounded text-gray-500 cursor-pointer"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="flex-1 text-center text-xs font-bold text-gray-900 dark:text-white">
                        {activeCurrency.symbol}{minRate.toLocaleString()}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          const step = activeCountryData.payRanges[payType === 'Hourly' ? 'hourly' : payType === 'Annual' ? 'annual' : 'monthly'].step;
                          setMinRate(prev => prev + step);
                        }}
                        className="p-1 hover:bg-gray-100 dark:hover:bg-slate-800 rounded text-gray-500 cursor-pointer"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 dark:text-slate-400 mb-1">
                      Max Rate ({activeCurrency.symbol})
                    </label>
                    <div className="flex items-center bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-lg px-2 h-9">
                      <button
                        type="button"
                        onClick={() => {
                          const step = activeCountryData.payRanges[payType === 'Hourly' ? 'hourly' : payType === 'Annual' ? 'annual' : 'monthly'].step;
                          setMaxRate(prev => Math.max(0, prev - step));
                        }}
                        className="p-1 hover:bg-gray-100 dark:hover:bg-slate-800 rounded text-gray-500 cursor-pointer"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="flex-1 text-center text-xs font-bold text-gray-900 dark:text-white">
                        {activeCurrency.symbol}{maxRate.toLocaleString()}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          const step = activeCountryData.payRanges[payType === 'Hourly' ? 'hourly' : payType === 'Annual' ? 'annual' : 'monthly'].step;
                          setMaxRate(prev => prev + step);
                        }}
                        className="p-1 hover:bg-gray-100 dark:hover:bg-slate-800 rounded text-gray-500 cursor-pointer"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Experience Range Row */}
              <div>
                <label className="block text-[10px] font-sans font-bold text-gray-400 uppercase tracking-widest mb-2 font-mono">
                  Experience Range (Years) <span className="text-rose-500 font-bold">*</span>
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="number"
                    required
                    value={minExp}
                    onChange={(e) => setMinExp(e.target.value)}
                    placeholder="Min (e.g. 2)"
                    className="w-full text-xs rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-3 px-4 outline-none focus:border-blue-500 placeholder-gray-400 dark:placeholder-gray-500 text-gray-900 dark:text-white"
                  />
                  <input
                    type="number"
                    required
                    value={maxExp}
                    onChange={(e) => setMaxExp(e.target.value)}
                    placeholder="Max (e.g. 8)"
                    className="w-full text-xs rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-3 px-4 outline-none focus:border-blue-500 placeholder-gray-400 dark:placeholder-gray-500 text-gray-900 dark:text-white"
                  />
                </div>
              </div>

              {/* Job Description TextArea */}
              <div>
                <div className="flex flex-col mb-2 text-left">
                  <label className="block text-[10px] font-sans font-bold text-gray-400 uppercase tracking-widest font-mono">
                    Job Description <span className="text-rose-500 font-bold">*</span>
                  </label>
                  <p className="text-[10px] text-gray-400 mt-0.5 font-medium leading-tight">
                    Tip: Even a short description works. You can edit the job later.
                  </p>
                </div>
                <textarea
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe job responsibilities and requirements..."
                  className="w-full text-xs border border-gray-200 dark:border-slate-800 hover:border-gray-300 dark:hover:border-slate-700 bg-white dark:bg-slate-900 rounded-xl p-4 h-24 outline-none resize-none focus:border-blue-500 transition text-gray-900 dark:text-white"
                />
              </div>

            </div>


              {/* VMS Distribution Toggle */}
              <div className="flex items-center gap-3 bg-indigo-50 dark:bg-indigo-950/20 p-4 rounded-xl border border-indigo-100 dark:border-indigo-900/30 text-left mt-6">
                <input type="checkbox" id="vms-sync" className="w-4 h-4 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500" />
                <label htmlFor="vms-sync" className="text-sm font-bold text-indigo-900 dark:text-indigo-300 cursor-pointer">
                  Syndicate to VMS/Multi-board <span className="text-[10px] font-normal block text-indigo-700 dark:text-indigo-400">Push this requirement to external vendor management systems automatically.</span>
                </label>
              </div>

              {/* Screening Questions Toggle */}
              <div className="flex items-center gap-3 bg-blue-50 dark:bg-blue-950/20 p-4 rounded-xl border border-blue-100 dark:border-blue-900/30 text-left mt-4 mb-2">
                <input type="checkbox" id="screening-q" className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" />
                <label htmlFor="screening-q" className="text-sm font-bold text-blue-900 dark:text-blue-300 cursor-pointer">
                  Add Knockout / Screening Questions <span className="text-[10px] font-normal block text-blue-700 dark:text-blue-400">Require candidates to answer mandatory questions before submission.</span>
                </label>
              </div>
            {/* Footer Form Bar */}
            <div className="p-6 border-t border-gray-100 dark:border-slate-800/60 flex items-center justify-between bg-gray-50/50 dark:bg-slate-950/40">
              <div className="flex items-center gap-3 text-xs">
                <span className="text-[10px] text-gray-400 font-medium hidden sm:inline">
                  <span className="text-rose-500 font-bold font-mono">*</span> Required fields
                </span>
                <div className="flex items-center gap-2 border-l border-gray-200 dark:border-slate-700 pl-3">
                  <label className="font-bold text-gray-600 dark:text-gray-300">Status:</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as any)}
                    className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white rounded-lg px-2 py-1 outline-none focus:border-blue-500 font-medium cursor-pointer"
                  >
                    <option value="Active">Active</option>
                    <option value="Draft">Draft</option>
                    <option value="On Hold">On Hold</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="bg-white dark:bg-slate-900 hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-700 dark:text-gray-300 text-xs font-bold px-5 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 transition cursor-pointer select-none"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-5 py-2.5 rounded-xl transition cursor-pointer shadow-md shadow-blue-500/10 flex items-center gap-1.5 select-none font-display"
                >
                  <Send className="h-3.5 w-3.5" />
                  Save {status} Job
                </button>
              </div>
            </div>

          </form>
        )}
      </div>
    </div>
  );
}

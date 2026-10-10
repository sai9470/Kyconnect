import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  Check, 
  AlertCircle, 
  UserCheck, 
  Globe, 
  ChevronDown, 
  Save, 
  Briefcase, 
  FileText,
  BadgeCheck
} from 'lucide-react';
import { Candidate, VisaStatus } from '../types';

interface EditCandidateProps {
  candidate: Candidate | null;
  onSaveCandidate: (updatedCandidate: Candidate) => void;
  onCancel: () => void;
}

const STATES_DATA: Record<string, string[]> = {
  'Virginia': ['Reston', 'Richmond', 'Arlington', 'McLean', 'Fairfax'],
  'California': ['San Francisco', 'San Jose', 'Los Angeles', 'San Diego', 'Palo Alto'],
  'Texas': ['Dallas', 'Houston', 'Austin', 'Plano', 'Irving', 'Frisco', 'Addison'],
  'New York': ['New York City', 'Albany', 'Buffalo', 'Rochester', 'Syracuse'],
  'Illinois': ['Chicago', 'Naperville', 'Schaumburg', 'Evanston', 'Springfield'],
  'Michigan': ['Detroit', 'Ann Arbor', 'Addison', 'Grand Rapids', 'Lansing'],
};

const VISA_STATUSES: VisaStatus[] = ['H1B', 'US Citizen', 'Green Card', 'OPT', 'H4 EAD', 'L2'];

export default function EditCandidate({ candidate, onSaveCandidate, onCancel }: EditCandidateProps) {
  // Parse initial location into city and state
  const parseLocation = (locStr: string = '') => {
    const parts = locStr.split(',').map(s => s.trim());
    if (parts.length >= 2) {
      // Find matching state name or abbreviation
      const cityPart = parts[0];
      const statePart = parts[1];
      const foundState = Object.keys(STATES_DATA).find(
        s => s.toLowerCase() === statePart.toLowerCase() || 
             (statePart.toUpperCase() === 'TX' && s === 'Texas') ||
             (statePart.toUpperCase() === 'VA' && s === 'Virginia') ||
             (statePart.toUpperCase() === 'CA' && s === 'California') ||
             (statePart.toUpperCase() === 'NY' && s === 'New York') ||
             (statePart.toUpperCase() === 'IL' && s === 'Illinois') ||
             (statePart.toUpperCase() === 'MI' && s === 'Michigan')
      ) || 'Texas';
      return { city: cityPart, state: foundState };
    }
    return { city: 'Dallas', state: 'Texas' };
  };

  const initialLoc = parseLocation(candidate?.location || '');

  // Form states initialized from candidate prop
  const [candidateId, setCandidateId] = useState(candidate?.id || '');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('(214) 555-0192');
  const [phoneCountry, setPhoneCountry] = useState('+1');
  const [jobTitle, setJobTitle] = useState(candidate?.jobTitle || '');
  const [experience, setExperience] = useState(String(candidate?.experienceYears || '8'));
  const [visaStatus, setVisaStatus] = useState<VisaStatus>(
    (candidate?.visaStatus as VisaStatus) || 'H1B'
  );
  const [linkedin, setLinkedin] = useState('');
  const [selectedState, setSelectedState] = useState(initialLoc.state);
  const [selectedCity, setSelectedCity] = useState(initialLoc.city);
  const [zipcode, setZipcode] = useState('75001');
  const [primarySkills, setPrimarySkills] = useState((candidate?.skills || []).join(', '));
  const [secondarySkills, setSecondarySkills] = useState('Git, Agile, Docker, CI/CD, REST APIs');
  const [openToRelocate, setOpenToRelocate] = useState('Yes');
  const [preferredJobType, setPreferredJobType] = useState('C2C / W2');
  const [education, setEducation] = useState(candidate?.education || 'Bachelors');
  const [expectedRate, setExpectedRate] = useState('75');
  const [isHotlisted, setIsHotlisted] = useState(candidate?.isHotlisted !== false);
  const [notes, setNotes] = useState(candidate?.notes || '');

  const [showSuccessNotification, setShowSuccessNotification] = useState(false);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);

  useEffect(() => {
    if (candidate) {
      setCandidateId(candidate.id);
      setJobTitle(candidate.jobTitle);
      setExperience(String(candidate.experienceYears));
      setVisaStatus((candidate.visaStatus as VisaStatus) || 'H1B');
      setPrimarySkills((candidate.skills || []).join(', '));
      setEducation(candidate.education || 'Bachelors');
      setIsHotlisted(candidate.isHotlisted !== false);
      setNotes(candidate.notes || '');

      const parsed = parseLocation(candidate.location);
      setSelectedState(parsed.state);
      setSelectedCity(parsed.city);

      // Guess firstName / lastName from notes or default based on ID
      if (candidate.notes && candidate.notes.includes('Candidate ')) {
        const match = candidate.notes.match(/Candidate\s+([A-Za-z]+)\s+([A-Za-z]+)/);
        if (match) {
          setFirstName(match[1]);
          setLastName(match[2]);
        } else {
          setFirstName('Bench');
          setLastName(`Talent ${candidate.id.substring(0, 4)}`);
        }
      } else {
        setFirstName('Candidate');
        setLastName(candidate.id);
      }
      setEmail(`${candidate.id.toLowerCase()}@astrolitebench.com`);
      setLinkedin(`https://linkedin.com/in/bench-candidate-${candidate.id.toLowerCase()}`);
    }
  }, [candidate]);

  const handleSave = () => {
    const errors: string[] = [];
    if (!jobTitle.trim()) errors.push('Candidate Job Title is required');
    if (!experience.trim() || isNaN(Number(experience))) errors.push('Valid Experience Years is required');
    if (!visaStatus) errors.push('Visa Status is required');
    if (!selectedState) errors.push('State is required');
    if (!primarySkills.trim()) errors.push('Primary Skills are required');

    if (errors.length > 0) {
      setValidationErrors(errors);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setValidationErrors([]);
    setShowSuccessNotification(true);

    const formattedSkills = primarySkills
      .split(',')
      .map(s => s.trim())
      .filter(Boolean);

    const updatedCandidate: Candidate = {
      ...(candidate || {}),
      id: candidateId || candidate?.id || 'CAND-' + Math.floor(Math.random() * 9000),
      jobTitle: jobTitle.trim(),
      experienceYears: parseInt(experience, 10) || 0,
      visaStatus: visaStatus,
      location: `${selectedCity || 'Dallas'}, ${selectedState || 'Texas'}`,
      skills: formattedSkills,
      education: education,
      isHotlisted: isHotlisted,
      notes: notes.trim() || `Candidate updated. Expected Rate: $${expectedRate}/hr. Preferred Type: ${preferredJobType}. Relocate: ${openToRelocate}.`,
      postedBy: candidate?.postedBy || 'Surendra',
      postedByInitials: candidate?.postedByInitials || 'SK',
      company: candidate?.company || 'AstroLite Partners',
      companyInitials: candidate?.companyInitials || 'AP',
      timestamp: 'Updated just now'
    };

    setTimeout(() => {
      onSaveCandidate(updatedCandidate);
    }, 1000);
  };

  const activeCities = selectedState ? STATES_DATA[selectedState] || ['Dallas', 'Plano', 'Austin'] : [];

  return (
    <div className="bg-[#F8FAFC] dark:bg-[#080D10] min-h-screen text-gray-800 dark:text-gray-100 flex flex-col items-center justify-start pb-16 w-full max-w-5xl mx-auto font-sans" id="edit-candidate-section">
      {/* Success Notification Modal */}
      {showSuccessNotification && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs animate-fade-in" id="edit-success-dialog-bg">
          <div className="bg-white dark:bg-[#0E171B] p-6 rounded-2xl shadow-2xl max-w-sm w-full mx-4 border border-gray-100 dark:border-slate-800 text-center animate-scale-up">
            <div className="h-16 w-16 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-100/50 dark:border-emerald-900/40">
              <Check className="h-8 w-8 stroke-[3]" />
            </div>
            <h3 className="text-lg font-bold text-gray-950 dark:text-white">Candidate Details Updated!</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
              Profile changes for <strong>{candidateId}</strong> ({jobTitle}) have been saved to your bench hotlist.
            </p>
            <div className="mt-4 flex h-2 w-full bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500 animate-[pulse_1s_infinite] w-full" />
            </div>
          </div>
        </div>
      )}

      {/* Breadcrumb row & Back button */}
      <div className="w-full flex items-center justify-between mb-5 select-none" id="edit-breadcrumbs">
        <button 
          onClick={onCancel}
          className="flex items-center gap-1.5 text-xs font-bold text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-white transition cursor-pointer p-2 rounded-xl hover:bg-white dark:hover:bg-slate-900 border border-gray-200/60 dark:border-slate-800 shadow-2xs"
          title="Back to Hotlist"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Hotlist</span>
        </button>
        <div className="flex items-center gap-2">
          <span className="text-[10px] uppercase tracking-wider font-mono bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-400 px-3 py-1 rounded-full font-bold border border-blue-200/50 dark:border-blue-900/50">
            Candidate ID: {candidateId || 'N/A'}
          </span>
          <span className="text-[10px] uppercase tracking-wider font-mono bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 px-2.5 py-1 rounded-full font-bold border border-emerald-200/50 dark:border-emerald-900/50">
            Bench Sales Mode
          </span>
        </div>
      </div>

      {/* Validation Errors Alert Banner */}
      {validationErrors.length > 0 && (
        <div className="w-full bg-rose-50 dark:bg-rose-950/25 border-l-4 border-rose-500 p-4 rounded-xl mb-6 text-left animate-slide-in">
          <div className="flex items-start gap-2.5">
            <AlertCircle className="h-5 w-5 text-rose-500 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-rose-900 dark:text-rose-200">Please correct the following fields:</p>
              <ul className="list-disc list-inside text-[11px] text-rose-700 dark:text-rose-300 mt-1.5 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1">
                {validationErrors.map((err, i) => (
                  <li key={i}>{err}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Main Form Container Card */}
      <div className="w-full bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800/80 rounded-2xl shadow-sm p-6 sm:p-8 flex flex-col gap-6 text-left" id="edit-candidate-card">
        
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-100 dark:border-slate-800/60" id="edit-header-row">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 bg-gradient-to-tr from-cyan-500 to-blue-600 text-white font-mono font-extrabold text-lg flex items-center justify-center rounded-2xl shadow-sm">
              {candidateId ? candidateId.substring(0, 2) : 'CD'}
            </div>
            
            <div className="text-left">
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-black text-gray-950 dark:text-white tracking-tight">
                  Edit Candidate Profile
                </h2>
                <span className="text-xs font-mono font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 px-2 py-0.5 rounded-md border border-blue-200/50">
                  {candidateId}
                </span>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                Update skills, visa authorizations, location, and billing expectations for bench marketing
              </p>
            </div>
          </div>

          {/* Hotlist Toggle Switch in Header */}
          <div className="flex items-center gap-3 bg-gray-50 dark:bg-slate-900/60 p-2 rounded-xl border border-gray-100 dark:border-slate-800">
            <span className="text-xs font-bold text-gray-700 dark:text-gray-300">Hotlist Active:</span>
            <button
              type="button"
              onClick={() => setIsHotlisted(!isHotlisted)}
              className={`w-11 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-200 ${
                isHotlisted ? 'bg-emerald-500' : 'bg-gray-300 dark:bg-slate-700'
              }`}
            >
              <div
                className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ${
                  isHotlisted ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
            <span className="text-[11px] font-bold text-gray-500">
              {isHotlisted ? 'Hotlisted' : 'Onboarded'}
            </span>
          </div>
        </div>

        {/* Section 1: Candidate Identification */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-gray-400 dark:text-gray-500">
            <UserCheck className="h-4 w-4 text-blue-500" />
            <span>Candidate Identification & Contact</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                Candidate ID <span className="text-rose-500">*</span>
              </label>
              <input 
                type="text" 
                value={candidateId} 
                onChange={(e) => setCandidateId(e.target.value.toUpperCase())}
                className="w-full px-3.5 py-2.5 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl text-xs font-mono font-bold text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                First Name
              </label>
              <input 
                type="text" 
                value={firstName} 
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="e.g. Mohd"
                className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl text-xs text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                Last Name
              </label>
              <input 
                type="text" 
                value={lastName} 
                onChange={(e) => setLastName(e.target.value)}
                placeholder="e.g. Idris"
                className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl text-xs text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                Direct Email (Confidential Internal)
              </label>
              <input 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)}
                placeholder="candidate@bench.com"
                className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl text-xs text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                Contact Phone
              </label>
              <input 
                type="text" 
                value={phone} 
                onChange={(e) => setPhone(e.target.value)}
                placeholder="(214) 555-0123"
                className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl text-xs text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          </div>
        </div>

        <div className="h-px bg-gray-100 dark:bg-slate-800/60" />

        {/* Section 2: Role, Experience & Visa */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-gray-400 dark:text-gray-500">
            <Briefcase className="h-4 w-4 text-blue-500" />
            <span>Role Specifications & Legal Authorization</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                Primary Job Title / Requisition Specialization <span className="text-rose-500">*</span>
              </label>
              <input 
                type="text" 
                value={jobTitle} 
                onChange={(e) => setJobTitle(e.target.value)}
                placeholder="e.g. Senior AWS Cloud Solutions Architect"
                className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl text-xs font-bold text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                Total Years of Experience <span className="text-rose-500">*</span>
              </label>
              <input 
                type="number" 
                value={experience} 
                onChange={(e) => setExperience(e.target.value)}
                min="0"
                max="40"
                className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl text-xs font-bold text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                Visa Status <span className="text-rose-500">*</span>
              </label>
              <select
                value={visaStatus}
                onChange={(e) => setVisaStatus(e.target.value as VisaStatus)}
                className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl text-xs font-bold text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer"
              >
                {VISA_STATUSES.map(vs => (
                  <option key={vs} value={vs}>{vs}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                Education Level
              </label>
              <select
                value={education}
                onChange={(e) => setEducation(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl text-xs text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer"
              >
                <option value="Bachelors">Bachelors Degree</option>
                <option value="Masters">Masters Degree</option>
                <option value="PhD / Doctorate">PhD / Doctorate</option>
                <option value="Diploma">Diploma / Associate</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                Target Pay Rate ($/hr C2C)
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-400">$</span>
                <input 
                  type="text" 
                  value={expectedRate} 
                  onChange={(e) => setExpectedRate(e.target.value)}
                  placeholder="75"
                  className="w-full pl-7 pr-12 py-2.5 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl text-xs font-mono font-bold text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                />
                <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[10px] font-bold text-gray-400">/hr</span>
              </div>
            </div>
          </div>
        </div>

        <div className="h-px bg-gray-100 dark:bg-slate-800/60" />

        {/* Section 3: Location & Mobility */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-gray-400 dark:text-gray-500">
            <Globe className="h-4 w-4 text-blue-500" />
            <span>Location & Work Preferences</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                State <span className="text-rose-500">*</span>
              </label>
              <select
                value={selectedState}
                onChange={(e) => {
                  setSelectedState(e.target.value);
                  const cities = STATES_DATA[e.target.value] || [];
                  if (cities.length > 0) setSelectedCity(cities[0]);
                }}
                className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl text-xs text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer"
              >
                {Object.keys(STATES_DATA).map(st => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                City <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                placeholder="e.g. Dallas"
                className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl text-xs text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                Relocation Availability
              </label>
              <select
                value={openToRelocate}
                onChange={(e) => setOpenToRelocate(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl text-xs text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer"
              >
                <option value="Yes">Yes (Open to Relocate)</option>
                <option value="Remote Only">Remote Only</option>
                <option value="No">No (Local Only)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
                Work Arrangement
              </label>
              <select
                value={preferredJobType}
                onChange={(e) => setPreferredJobType(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl text-xs text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer"
              >
                <option value="C2C / W2">C2C / W2 (Both)</option>
                <option value="C2C Only">Corp-to-Corp (C2C Only)</option>
                <option value="W2 Contract">W2 Contract Only</option>
                <option value="Full-Time Direct">Full-Time Direct</option>
              </select>
            </div>
          </div>
        </div>

        <div className="h-px bg-gray-100 dark:bg-slate-800/60" />

        {/* Section 4: Skills Matrix & Notes */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-gray-400 dark:text-gray-500">
            <BadgeCheck className="h-4 w-4 text-blue-500" />
            <span>Technical Skills Matrix & Internal Notes</span>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
              Primary Core Skills (Comma-separated for AI Matching) <span className="text-rose-500">*</span>
            </label>
            <input 
              type="text" 
              value={primarySkills} 
              onChange={(e) => setPrimarySkills(e.target.value)}
              placeholder="e.g. Workday, HCM, Integration, Security Groups, Reporting"
              className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl text-xs font-medium text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <p className="text-[11px] text-gray-400 dark:text-gray-500 mt-1">
              These keywords drive automatic AI Job Matching and RTR submittal rankings.
            </p>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">
              Internal Bench Marketing Notes & Summary
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add interview preferences, security clearances, immediate client feedback, or recruiter notes..."
              className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl text-xs text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none resize-none font-sans"
            />
          </div>
        </div>

        {/* Form Action Controls */}
        <div className="pt-4 border-t border-gray-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="w-full sm:w-auto px-5 py-2.5 border border-gray-200 dark:border-slate-800 text-gray-700 dark:text-gray-300 rounded-xl text-xs font-bold hover:bg-gray-50 dark:hover:bg-slate-900 cursor-pointer transition select-none"
          >
            Cancel & Discard
          </button>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={handleSave}
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white text-xs font-bold py-2.5 px-6 rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-blue-500/20 transition-all select-none"
              id="save-candidate-changes-btn"
            >
              <Save className="h-4 w-4" />
              <span>Save Candidate Details</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

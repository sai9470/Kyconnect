import React, { useState } from 'react';
import { 
  Sparkles, 
  Upload, 
  UserPlus, 
  ArrowLeft, 
  Check, 
  AlertCircle, 
  X, 
  Globe, 
  ChevronDown,
  Send,
  ShieldCheck,
  Clock
} from 'lucide-react';
import { Candidate, ApprovedBenchCandidate, EmployerCandidateApproval } from '../types';

interface OnboardCandidateProps {
  onOnboardCandidate: (candidate: Candidate) => void;
  onSubmitForApproval?: (approvalItem: EmployerCandidateApproval) => void;
  onCancel: () => void;
  initialData?: ApprovedBenchCandidate | null;
}

const STATES_DATA = {
  'Virginia': ['Reston', 'Richmond', 'Arlington', 'McLean', 'Fairfax'],
  'California': ['San Francisco', 'San Jose', 'Los Angeles', 'San Diego', 'Palo Alto'],
  'Texas': ['Dallas', 'Houston', 'Austin', 'Plano', 'Irving'],
  'New York': ['New York City', 'Albany', 'Buffalo', 'Rochester', 'Syracuse'],
  'Illinois': ['Chicago', 'Naperville', 'Schaumburg', 'Evanston', 'Springfield'],
};

const VISA_STATUSES = ['H1B', 'US Citizen', 'Green Card', 'OPT', 'H4 EAD', 'L2'] as const;

export default function OnboardCandidate({ onOnboardCandidate, onSubmitForApproval, onCancel, initialData }: OnboardCandidateProps) {
  // Candidate form states pre-populated if assigned by Account Manager
  const [firstName, setFirstName] = useState(initialData?.firstName || '');
  const [lastName, setLastName] = useState(initialData?.lastName || '');
  const [email, setEmail] = useState(initialData?.email || '');
  const [phone, setPhone] = useState(initialData?.phone || '');
  const [phoneCountry, setPhoneCountry] = useState('+1');
  const [jobTitle, setJobTitle] = useState(initialData?.jobTitle || '');
  const [experience, setExperience] = useState(initialData ? String(initialData.experienceYears) : '');
  const [visaStatus, setVisaStatus] = useState<typeof VISA_STATUSES[number] | ''>((initialData?.visaStatus as any) || '');
  const [linkedin, setLinkedin] = useState('');
  const [selectedState, setSelectedState] = useState(initialData?.state || '');
  const [selectedCity, setSelectedCity] = useState(initialData?.city || '');
  const [zipcode, setZipcode] = useState('');
  const [primarySkills, setPrimarySkills] = useState(initialData?.primarySkills || '');
  const [secondarySkills, setSecondarySkills] = useState(initialData?.secondarySkills || '');
  const [openToRelocate, setOpenToRelocate] = useState('Yes');
  const [preferredJobType, setPreferredJobType] = useState('Select');
  const [education, setEducation] = useState(initialData?.education || 'Select');
  const [targetBillRate, setTargetBillRate] = useState('$85/hr');
  const [submissionNotes, setSubmissionNotes] = useState('');

  // Interactive states
  const [isDragOver, setIsDragOver] = useState(false);
  const [isImageUploaded, setIsImageUploaded] = useState(false);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [showSuccessNotification, setShowSuccessNotification] = useState(false);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);

  // Auto-fill template matching Screenshot 1 and 2
  const handleAutoFillForm = () => {
    setFirstName('Mohd');
    setLastName('Idris');
    setEmail('mohd.idris@gmail.com');
    setPhone('(201) 555-0123');
    setJobTitle('Senior AWS/DevOps Solution Architect');
    setExperience('12');
    setVisaStatus('H1B');
    setLinkedin('https://linkedin.com/in/mohd-idris-aws');
    setSelectedState('Texas');
    setSelectedCity('Dallas');
    setZipcode('75252');
    setPrimarySkills('AWS, Kubernetes, Terraform, Docker, Python, DevSecOps');
    setSecondarySkills('Ansible, GitLab CI/CD, Prometheus, Grafana, Linux Shell');
    setOpenToRelocate('Yes');
    setPreferredJobType('Onsite/Hybrid/Remote');
    setEducation('Masters');
    setTargetBillRate('$90/hr');
    setSubmissionNotes('Candidate has excellent hands-on multi-cluster EKS background. Ready for Employer Admin screening call.');
    setIsImageUploaded(true);
    // Add initials placeholder or a neat symbol
    setAvatarPreview('MI');
  };

  // Drag and Drop simulation
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      // Simulate file upload parsing and auto-fill
      handleAutoFillForm();
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleAutoFillForm();
    }
  };

  // Submit / Save validations
  const handleSave = () => {
    const errors: string[] = [];
    if (!firstName.trim()) errors.push('First Name is required');
    if (!lastName.trim()) errors.push('Last Name is required');
    if (!email.trim()) errors.push('Email Contact ID is required');
    if (!jobTitle.trim()) errors.push('Candidate Job Title is required');
    if (!experience.trim()) errors.push('Experience Years is required');
    if (!visaStatus) errors.push('Visa Status is required');
    if (!selectedState) errors.push('State is required');
    if (selectedState && !selectedCity) errors.push('City is required');
    if (!primarySkills.trim()) errors.push('Candidate Primary Skills are required');

    if (errors.length > 0) {
      setValidationErrors(errors);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setValidationErrors([]);
    setShowSuccessNotification(true);

    const formatSkills = primarySkills
      .split(',')
      .map(s => s.trim())
      .filter(s => s !== '');

    // Form approval payload for Employer Admin review
    const approvalItem: EmployerCandidateApproval = {
      id: `CAND-AP-${Math.floor(10 + Math.random() * 90)}`,
      name: `${firstName.trim()} ${lastName.trim()}`,
      email: email.trim(),
      phone: `${phoneCountry} ${phone.trim()}`,
      jobTitle: jobTitle.trim(),
      experienceYears: parseInt(experience, 10) || 0,
      visaStatus: visaStatus,
      location: `${selectedCity}, ${selectedState}`,
      skills: formatSkills,
      source: 'Bench Sales',
      submittedBy: 'Surendra K (Bench Sales)',
      submittedDate: 'Just now',
      status: 'Pending Approval',
      assignedBenchSalesRecruiter: 'Surendra K',
      adminAssessmentNotes: submissionNotes || 'Submitted by Bench Sales for Employer Admin gap review and phone screening.',
      interviewCallNotes: '',
      gapsIdentified: '',
      gapsFilledNotes: '',
      billRate: targetBillRate || '$85/hr',
      payRate: '$65/hr',
      resumeSnippet: `${jobTitle} with ${experience}+ years experience in ${formatSkills.slice(0, 4).join(', ')}. Relocation: ${openToRelocate}.`,
      communicationRating: 0,
      technicalRating: 0,
      lastUpdated: 'Just now'
    };

    if (onSubmitForApproval) {
      onSubmitForApproval(approvalItem);
    }

    void import('../api').then(({ resources }) =>
      resources
        .onboardCandidate({
          full_name: approvalItem.name || `${firstName} ${lastName}`.trim() || 'Candidate',
          job_title: jobTitle,
          email,
          location: `${selectedCity}, ${selectedState}`,
          visa_status: visaStatus,
          experience_years: parseInt(experience, 10) || 0,
          education: education !== 'Select' ? education : 'Bachelors',
          skills: formatSkills,
          is_hotlisted: false,
          notes: submissionNotes,
        })
        .catch(() => undefined),
    );

    // Form standard candidate record
    const newCandidate: Candidate = {
      id: Math.random().toString(36).substring(2, 6).toUpperCase() + Math.random().toString(36).substring(2, 5).toUpperCase(),
      visaStatus: visaStatus as any,
      jobTitle: jobTitle,
      location: `${selectedCity}, ${selectedState}`,
      experienceYears: parseInt(experience, 10) || 0,
      education: education !== 'Select' ? education : 'Bachelors',
      skills: formatSkills,
      postedBy: 'Surendra',
      postedByInitials: 'SK',
      company: 'AstroLite Partners',
      companyInitials: 'AP',
      timestamp: 'Just now',
      isSaved: false,
      isHotlisted: false, // Starts as pending/onboarded until approved
      notes: `Submitted to Employer Admin for approval. Email: ${email}. Secondary Skills: ${secondarySkills}. Open to relocate: ${openToRelocate}.`,
    };

    setTimeout(() => {
      onOnboardCandidate(newCandidate);
    }, 1400);
  };

  const activeCities = selectedState ? STATES_DATA[selectedState as keyof typeof STATES_DATA] || [] : [];

  return (
    <div className="bg-[#F8FAFC] dark:bg-[#080D10] min-h-screen text-gray-800 dark:text-gray-100 flex flex-col items-center justify-start pb-12 w-full max-w-5xl mx-auto" id="onboard-candidate-section">
      {/* Interactive Success Overlay */}
      {showSuccessNotification && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs animate-fade-in" id="success-dialog-bg">
          <div className="bg-white dark:bg-[#0A1630] p-6 rounded-2xl shadow-xl max-w-md w-full mx-4 border border-slate-200 dark:border-[#1A2C4E] text-center animate-scale-up" id="success-dialog">
            <div className="h-16 w-16 bg-blue-50 dark:bg-blue-950/40 text-[#2445A6] dark:text-[#1DCBF2] rounded-full flex items-center justify-center mx-auto mb-4 border border-blue-200 dark:border-blue-900/40">
              <Check className="h-8 w-8 stroke-[3]" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white font-sans">
              Profile Sent to Employer Admin!
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
              <strong>{firstName} {lastName}</strong> has been routed to the <strong>Employer Admin</strong> for approval, career gap analysis, and phone assessment.
            </p>
            <div className="mt-3 p-2.5 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/40 rounded-xl text-[11px] text-blue-700 dark:text-cyan-300 font-medium">
              ✓ Once Employer Admin approves, the candidate will be unlocked and moved to your active Hotlist / Onboarded list.
            </div>
            <div className="mt-4 flex h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-[#2445A6] dark:bg-[#1DCBF2] animate-[pulse_1.2s_infinite] w-full" />
            </div>
          </div>
        </div>
      )}

      {/* Breadcrumb row & Back button */}
      <div className="w-full flex items-center justify-between mb-5 select-none" id="onboard-breadcrumbs">
        <button 
          onClick={onCancel}
          className="flex items-center gap-1.5 text-xs font-bold text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-white transition cursor-pointer p-2 rounded-lg hover:bg-white dark:hover:bg-slate-900 border border-transparent hover:border-gray-100 dark:hover:border-slate-800"
          title="Back to Hotlist"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Grid</span>
        </button>
        <span className="text-[10px] uppercase tracking-wider font-mono bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-400 px-3 py-1 rounded-full font-bold">
          Role: Bench Sales Recruiter
        </span>
      </div>

      {/* Account Manager Pre-Approval Banner */}
      {initialData && (
        <div className="w-full bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800/60 p-4 rounded-2xl mb-4 text-left flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 animate-fade-in">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 font-bold">
              ✓
            </div>
            <div>
              <div className="flex items-center gap-2">
                <p className="text-xs font-bold text-emerald-900 dark:text-emerald-200">
                  Pre-Approved Candidate Handed Off by Account Manager ({initialData.accountManager})
                </p>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-200/60 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300">
                  Assessment: {initialData.assessmentScore}/100 Passed
                </span>
              </div>
              <p className="text-[11px] text-emerald-700 dark:text-emerald-400 mt-0.5">
                Baseline profile data, verified skills, and contact information have been auto-populated. Confirm details to publish to your active marketing hotlist.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Custom Form Error Banner */}
      {validationErrors.length > 0 && (
        <div className="w-full bg-rose-50 dark:bg-rose-950/25 border-l-4 border-rose-500 p-4 rounded-xl mb-6 text-left animate-slide-in" id="error-alert-banner">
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

      {/* Main Container Card */}
      <div className="w-full bg-white dark:bg-[#0E171B] border border-gray-100 dark:border-slate-800/80 rounded-2xl shadow-sm p-6 sm:p-8 flex flex-col gap-6 text-left" id="onboard-card">
        
        {/* Card Header matching Screenshot 2 */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-100 dark:border-slate-800/60" id="onboard-header-row">
          <div className="flex items-center gap-4">
            {/* Visual Avatar Square */}
            <div className="h-16 w-16 bg-blue-50 dark:bg-slate-800/60 rounded-xl border border-blue-100/40 dark:border-slate-700 font-sans flex flex-col items-center justify-center cursor-pointer hover:border-blue-500 hover:bg-blue-50/20 transition relative overflow-hidden" title="Upload Candidate Photo" id="photo-box">
              {avatarPreview ? (
                <div className="h-full w-full bg-gradient-to-tr from-cyan-400 to-blue-500 text-white font-extrabold text-lg flex items-center justify-center uppercase">
                  {avatarPreview}
                </div>
              ) : (
                <>
                  <Upload className="h-5 w-5 text-gray-400 dark:text-gray-500 mb-1" />
                  <span className="text-[9px] text-gray-400 dark:text-gray-500 font-bold uppercase leading-none">Upload Image</span>
                </>
              )}
            </div>
            
            <div className="text-left font-sans">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white tracking-tight flex items-center gap-2">
                Onboard New Candidate
              </h2>
              <p className="text-xs text-gray-505 dark:text-gray-400 mt-0.5">
                Complete the form below to add a new candidate to your Hotlist
              </p>
            </div>
          </div>

          {/* Right visual circle avatar accent */}
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gray-50 dark:bg-slate-850/80 text-gray-505 dark:text-gray-400 border border-gray-100 dark:border-slate-800/60 self-start sm:self-center" id="header-circle-badge">
            <UserPlus className="h-5 w-5 text-blue-500" />
          </div>
        </div>

        {/* Action Header Button: Auto fill */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4" id="auto-fill-control-row">
          <button
            type="button"
            onClick={handleAutoFillForm}
            className="bg-[#06B6D4] hover:bg-[#0891B2] text-white text-xs font-bold py-2.5 px-4.5 rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-cyan-500/10 active:scale-[0.98] transition-all self-start"
            id="autofill-sparkles-cta"
          >
            <Sparkles className="h-4 w-4 fill-white" />
            <span>Auto-Fill Form from Resume</span>
          </button>
        </div>

        {/* Drag & Drop Resume Upload Panel */}
        <div 
          onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
          onDragLeave={() => setIsDragOver(false)}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center text-center transition cursor-pointer relative ${
            isDragOver 
              ? 'border-blue-600 bg-blue-50/20 dark:bg-blue-950/10' 
              : 'border-slate-200 dark:border-slate-800 hover:border-gray-300 dark:hover:border-slate-700 bg-gray-50/40 dark:bg-slate-850/10'
          }`}
          id="resume-drag-container"
        >
          <input 
            type="file" 
            accept=".pdf,.doc,.docx" 
            className="absolute inset-0 opacity-0 cursor-pointer" 
            onChange={handleFileUpload}
            title="Upload Resume PDF/Word"
          />
          <div className="h-10 w-10 rounded-full bg-blue-50 dark:bg-blue-950/40 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-2">
            <Upload className="h-5 w-5" />
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-sans font-bold text-xs px-4.5 py-2 rounded-xl shadow-md cursor-pointer transition">
            Upload Resume
          </button>
          <p className="text-[10px] text-gray-450 dark:text-gray-500 font-medium mt-2 uppercase tracking-wider font-sans">
            Drag and Drop a file here to Upload
          </p>
        </div>

        {/* Sub-Header Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 font-sans" id="form-grid">
          
          {/* Field: First Name */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-bold text-gray-505 dark:text-gray-400 uppercase tracking-wider">Candidate First Name <span className="text-red-500">*</span></label>
            <input 
              type="text" 
              placeholder="Enter First Name"
              className="w-full rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2.5 text-xs placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-blue-105 outline-none focus:border-blue-600"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
          </div>

          {/* Field: Last Name */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-bold text-gray-505 dark:text-gray-400 uppercase tracking-wider">Candidate Last Name <span className="text-red-500">*</span></label>
            <input 
              type="text" 
              placeholder="Enter Last Name"
              className="w-full rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2.5 text-xs placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-blue-105 outline-none focus:border-blue-600"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>

          {/* Field: Email */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-bold text-gray-505 dark:text-gray-400 uppercase tracking-wider">Email Contact ID <span className="text-red-500">*</span></label>
            <input 
              type="email" 
              placeholder="Enter Email Contact ID"
              className="w-full rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2.5 text-xs placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-blue-105 outline-none focus:border-blue-600"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* Field: Phone Number with visual custom dropdown country code */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-bold text-gray-505 dark:text-gray-400 uppercase tracking-wider">Phone Number</label>
            <div className="relative flex items-center w-full">
              {/* Fake selective Dropdown for the country code exactly matching Screenshot 2 */}
              <div className="absolute left-2.5 flex items-center gap-1.5 border-r border-gray-150 dark:border-slate-800 pr-2.5 py-0.5 select-none">
                <span className="text-[11px] font-bold">🇺🇸 {phoneCountry}</span>
                <ChevronDown className="h-3 w-3 text-gray-400 shrink-0 cursor-pointer" onClick={() => setShowCountryDropdown(!showCountryDropdown)} />
              </div>
              <input 
                type="text" 
                placeholder="(201) 555-0123"
                className="w-full rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 pl-20 pr-4 py-2.5 text-xs placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-blue-105 outline-none focus:border-blue-600"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
          </div>

          {/* Field: Job Title */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-bold text-gray-505 dark:text-gray-400 uppercase tracking-wider">Candidate Job Title <span className="text-red-500">*</span></label>
            <input 
              type="text" 
              placeholder="Enter Job Title"
              className="w-full rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2.5 text-xs placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-blue-105 outline-none focus:border-blue-600"
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
            />
          </div>

          {/* Field: Experience (Years) */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-bold text-gray-505 dark:text-gray-400 uppercase tracking-wider">Candidate Experience <span className="text-red-500">*</span></label>
            <input 
              type="number" 
              placeholder="Enter Experience"
              className="w-full rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2.5 text-xs placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-blue-105 outline-none focus:border-blue-600"
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
            />
          </div>

          {/* Field: Visa Status Dropdown */}
          <div className="flex flex-col gap-1.5 relative">
            <label className="text-[11px] font-bold text-gray-505 dark:text-gray-400 uppercase tracking-wider">Visa Status <span className="text-red-500">*</span></label>
            <div className="relative">
              <select 
                title="Select Your Visa Status"
                className="w-full rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2.5 text-xs outline-none focus:ring-2 focus:ring-blue-105 appearance-none focus:border-blue-600 cursor-pointer"
                value={visaStatus}
                onChange={(e) => setVisaStatus(e.target.value as any)}
              >
                <option value="">Select Your Visa Status</option>
                {VISA_STATUSES.map(vs => (
                  <option key={vs} value={vs}>{vs}</option>
                ))}
              </select>
              {visaStatus && (
                <button 
                  onClick={() => setVisaStatus('')} 
                  className="absolute right-8 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-white"
                  title="Clear Value"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
              <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 pointer-events-none text-gray-400" />
            </div>
          </div>

          {/* Field: Linkedin Profile */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-bold text-gray-505 dark:text-gray-400 uppercase tracking-wider">Candidate Linkedin Link</label>
            <input 
              type="url" 
              placeholder="Enter Linkedin Profile URL"
              className="w-full rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2.5 text-xs placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-blue-105 outline-none focus:border-blue-600"
              value={linkedin}
              onChange={(e) => setLinkedin(e.target.value)}
            />
          </div>

          {/* Location details: State, City, Zip in a flexible grid layout row */}
          <div className="col-span-1 md:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-4" id="address-block">
            {/* StateDropdown */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold text-gray-505 dark:text-gray-400 uppercase tracking-wider">Candidate State <span className="text-red-500">*</span></label>
              <div className="relative">
                <select 
                  title="Select State"
                  className="w-full rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2.5 text-xs outline-none focus:ring-2 focus:ring-blue-105 appearance-none focus:border-blue-600 cursor-pointer"
                  value={selectedState}
                  onChange={(e) => {
                    setSelectedState(e.target.value);
                    setSelectedCity(''); // Reset City!
                  }}
                >
                  <option value="">Select State</option>
                  {Object.keys(STATES_DATA).map(st => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
                {selectedState && (
                  <button 
                    onClick={() => { setSelectedState(''); setSelectedCity(''); }} 
                    className="absolute right-8 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-white"
                    title="Clear Value"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
                <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 pointer-events-none text-gray-400" />
              </div>
            </div>

            {/* City Dropdown */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold text-gray-505 dark:text-gray-400 uppercase tracking-wider">Candidate City <span className="text-red-500">*</span></label>
              <div className="relative">
                <select 
                  title="Select City"
                  disabled={!selectedState}
                  className="w-full rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 disabled:opacity-50 px-4 py-2.5 text-xs outline-none focus:ring-2 focus:ring-blue-105 appearance-none focus:border-blue-600 cursor-pointer"
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                >
                  <option value="">Select a City</option>
                  {activeCities.map(city => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
                {selectedCity && (
                  <button 
                    onClick={() => setSelectedCity('')} 
                    className="absolute right-8 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-white"
                    title="Clear Value"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
                <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 pointer-events-none text-gray-400" />
              </div>
              {!selectedState && (
                <span className="text-[10px] text-rose-500 mt-1 select-none font-semibold block animate-pulse">
                  Please select State to get city results
                </span>
              )}
            </div>

            {/* Zipcode */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold text-gray-505 dark:text-gray-400 uppercase tracking-wider">Candidate Zip Code</label>
              <input 
                type="text" 
                placeholder="Zipcode"
                className="w-full rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2.5 text-xs placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-blue-105 outline-none focus:border-blue-600"
                value={zipcode}
                onChange={(e) => setZipcode(e.target.value)}
              />
            </div>
          </div>

          {/* Field: Primary Skills */}
          <div className="col-span-1 md:col-span-2 flex flex-col gap-1.5">
            <label className="text-[11px] font-bold text-gray-505 dark:text-gray-400 uppercase tracking-wider">Candidate Primary Skills <span className="text-red-500">*</span></label>
            <input 
              type="text" 
              placeholder="List the skills separated by comma (e.g. AWS, Terraform, Docker)"
              className="w-full rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2.5 text-xs placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-blue-105 outline-none focus:border-blue-600"
              value={primarySkills}
              onChange={(e) => setPrimarySkills(e.target.value)}
            />
          </div>

          {/* Field: Secondary Skills */}
          <div className="col-span-1 md:col-span-2 flex flex-col gap-1.5">
            <label className="text-[11px] font-bold text-gray-505 dark:text-gray-400 uppercase tracking-wider">Candidate Secondary Skills</label>
            <input 
              type="text" 
              placeholder="List secondary skills separated by comma (e.g. Jenkins, Linux, Python)"
              className="w-full rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2.5 text-xs placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-blue-105 outline-none focus:border-blue-600"
              value={secondarySkills}
              onChange={(e) => setSecondarySkills(e.target.value)}
            />
          </div>

          {/* Row of 3 Dropdowns: relocation, preferred job type, education */}
          <div className="col-span-1 md:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-4" id="preferences-row">
            {/* Relocate */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold text-gray-505 dark:text-gray-400 uppercase tracking-wider">Open to relocate</label>
              <div className="relative">
                <select 
                  title="Open to relocate"
                  className="w-full rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2.5 text-xs outline-none focus:ring-2 focus:ring-blue-105 appearance-none focus:border-blue-600 cursor-pointer"
                  value={openToRelocate}
                  onChange={(e) => setOpenToRelocate(e.target.value)}
                >
                  <option value="Select">Are you willing to relocate?</option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                  <option value="Depends">Depends / Only Remote</option>
                </select>
                <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 pointer-events-none text-gray-400" />
              </div>
            </div>

            {/* Preferred Job Type */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold text-gray-505 dark:text-gray-400 uppercase tracking-wider">Preferred Job Type</label>
              <div className="relative">
                <select 
                  title="Preferred Job Type"
                  className="w-full rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2.5 text-xs outline-none focus:ring-2 focus:ring-blue-105 appearance-none focus:border-blue-600 cursor-pointer"
                  value={preferredJobType}
                  onChange={(e) => setPreferredJobType(e.target.value)}
                >
                  <option value="Select">Onsite/Hybrid/Remote</option>
                  <option value="Contract">Contract</option>
                  <option value="Full-Time">Full-Time</option>
                  <option value="Contract-to-Hire">Contract-to-Hire</option>
                </select>
                <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 pointer-events-none text-gray-400" />
              </div>
            </div>

            {/* Education */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold text-gray-505 dark:text-gray-400 uppercase tracking-wider">Educational Qualification</label>
              <div className="relative">
                <select 
                  title="Educational Qualification"
                  className="w-full rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2.5 text-xs outline-none focus:ring-2 focus:ring-blue-105 appearance-none focus:border-blue-600 cursor-pointer"
                  value={education}
                  onChange={(e) => setEducation(e.target.value)}
                >
                  <option value="Select">Select your highest level education</option>
                  <option value="Bachelors">Bachelors Degree</option>
                  <option value="Masters">Masters Degree</option>
                  <option value="Doctorate">Doctorate (PhD)</option>
                  <option value="Associate">Associate Degree</option>
                  <option value="None">None / High School</option>
                </select>
                <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 pointer-events-none text-gray-400" />
              </div>
            </div>
          </div>

          {/* Additional Rates & Note to Employer Admin */}
          <div className="col-span-1 md:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-blue-50/50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/40 rounded-2xl">
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                Target Bill Rate
              </label>
              <input 
                type="text"
                placeholder="e.g. $85/hr"
                value={targetBillRate}
                onChange={(e) => setTargetBillRate(e.target.value)}
                className="w-full rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2.5 text-xs text-gray-900 dark:text-white outline-none focus:border-blue-600"
              />
            </div>

            <div className="sm:col-span-2 flex flex-col gap-1.5">
              <label className="text-[11px] font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                Notes for Employer Admin (Gap / Phone Screening)
              </label>
              <input 
                type="text"
                placeholder="Add notes for Admin review (e.g. AWS certified, 8-month gap explained over call)..."
                value={submissionNotes}
                onChange={(e) => setSubmissionNotes(e.target.value)}
                className="w-full rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-2.5 text-xs text-gray-900 dark:text-white outline-none focus:border-blue-600"
              />
            </div>
          </div>

        </div>

        {/* Employer Admin Approval Flow Notice */}
        <div className="mx-6 p-3.5 bg-blue-500/10 border border-blue-500/20 rounded-2xl text-left flex items-start gap-3 mt-2">
          <ShieldCheck className="h-5 w-5 text-[#2445A6] dark:text-[#1DCBF2] shrink-0 mt-0.5" />
          <div className="text-xs">
            <p className="font-bold text-slate-900 dark:text-white font-sans">
              Employer Admin Review & Approval Flow
            </p>
            <p className="text-slate-600 dark:text-slate-300 mt-0.5">
              When you submit, this candidate profile is sent to the <strong>Employer Admin</strong> for phone assessment, gap filling, and skills validation. Once the Admin approves, the candidate will automatically move into your active <strong>Hotlist</strong> or <strong>Onboarded</strong> list.
            </p>
          </div>
        </div>

        {/* Action Button */}
        <div className="flex items-center justify-center gap-3 pt-4 border-t border-gray-100 dark:border-slate-800/60 mt-4 px-6" id="action-footer">
          <button
            type="button"
            onClick={onCancel}
            className="text-xs font-bold text-gray-500 hover:text-gray-800 dark:hover:text-white px-5 py-2.5 transition cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="bg-[#2445A6] hover:bg-[#1C388C] text-white text-xs font-bold py-2.5 px-6 rounded-xl cursor-pointer shadow-md shadow-blue-500/20 active:scale-[0.98] transition-all flex items-center gap-2"
            id="onboard-save-btn"
          >
            <Send className="h-4 w-4" />
            <span>Send Profile to Employer Admin for Approval</span>
          </button>
        </div>

      </div>
    </div>
  );
}

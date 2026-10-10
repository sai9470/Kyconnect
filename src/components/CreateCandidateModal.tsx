import { useState, FormEvent } from 'react';
import { createPortal } from 'react-dom';
import { 
  X, 
  Plus, 
  Check, 
  UserPlus, 
  Briefcase, 
  Mail, 
  Phone, 
  MapPin, 
  Tag, 
  FileText,
  DollarSign
} from 'lucide-react';
import { EmployerCandidateApproval } from '../types';

interface CreateCandidateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCandidateCreated: (newCandidate: EmployerCandidateApproval) => void;
  creatorRole?: 'Employer Admin' | 'Bench Sales';
}

export default function CreateCandidateModal({
  isOpen,
  onClose,
  onCandidateCreated,
  creatorRole = 'Employer Admin'
}: CreateCandidateModalProps) {
  if (!isOpen) return null;

  const [name, setName] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [experienceYears, setExperienceYears] = useState(8);
  const [visaStatus, setVisaStatus] = useState('H1B');
  const [location, setLocation] = useState('Dallas, TX (Open to Remote)');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [billRate, setBillRate] = useState('$85/hr');
  const [payRate, setPayRate] = useState('$65/hr');
  const [skills, setSkills] = useState<string[]>(['Java', 'Spring Boot', 'AWS', 'Microservices', 'Kubernetes']);
  const [newSkill, setNewSkill] = useState('');
  const [assignedBenchSales, setAssignedBenchSales] = useState('Surendra K');
  const [adminNotes, setAdminNotes] = useState('');
  const [gapsIdentified, setGapsIdentified] = useState('');
  const [gapsFilledNotes, setGapsFilledNotes] = useState('');
  const [communicationRating, setCommunicationRating] = useState(5);
  const [technicalRating, setTechnicalRating] = useState(4.8);

  const handleAddSkill = () => {
    if (!newSkill.trim()) return;
    if (!skills.includes(newSkill.trim())) {
      setSkills(prev => [...prev, newSkill.trim()]);
    }
    setNewSkill('');
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setSkills(prev => prev.filter(s => s !== skillToRemove));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !jobTitle.trim()) return;

    const newCand: EmployerCandidateApproval = {
      id: `CAND-AP-${Math.floor(10 + Math.random() * 90)}`,
      name: name.trim(),
      email: email.trim() || `${name.toLowerCase().replace(/\s+/g, '.')}@candidatepool.net`,
      phone: phone.trim() || '(555) 321-7890',
      jobTitle: jobTitle.trim(),
      experienceYears: Number(experienceYears) || 5,
      visaStatus: visaStatus,
      location: location.trim(),
      skills: skills,
      source: creatorRole === 'Bench Sales' ? 'Bench Sales' : 'Employer Admin',
      submittedBy: creatorRole === 'Bench Sales' ? 'Rajesh V (Bench Sales)' : 'Amanda Smith (Employer Admin)',
      submittedDate: 'Just now',
      status: creatorRole === 'Employer Admin' ? 'Approved' : 'Pending Approval',
      assignedBenchSalesRecruiter: assignedBenchSales,
      adminAssessmentNotes: adminNotes || (creatorRole === 'Employer Admin' ? 'Profile directly created and validated by Employer Admin.' : 'Submitted by Bench Sales for Employer Admin verification.'),
      interviewCallNotes: adminNotes,
      gapsIdentified: gapsIdentified,
      gapsFilledNotes: gapsFilledNotes,
      billRate: billRate,
      payRate: payRate,
      resumeSnippet: `${jobTitle} with ${experienceYears}+ years hands-on production experience in ${skills.slice(0, 4).join(', ')}.`,
      communicationRating: communicationRating,
      technicalRating: technicalRating,
      lastUpdated: 'Just now'
    };

    onCandidateCreated(newCand);
    onClose();
  };

  const modalContent = (
    <div 
      className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/60 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="bg-white dark:bg-[#0A1630] border border-slate-200 dark:border-[#1A2C4E] rounded-2xl w-full max-w-3xl max-h-[92vh] overflow-y-auto shadow-2xl flex flex-col text-left transition-colors duration-250 my-auto"
        onClick={e => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-white/95 dark:bg-[#0A1630]/95 backdrop-blur-md px-5 py-4 border-b border-slate-200 dark:border-[#1A2C4E] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-[#2445A6]/10 dark:bg-cyan-500/10 text-[#2445A6] dark:text-[#1DCBF2] flex items-center justify-center border border-[#2445A6]/20 dark:border-cyan-500/20 font-bold shrink-0">
              <UserPlus className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white font-sans leading-tight">
                {creatorRole === 'Employer Admin' ? 'Add Candidate as Employer Admin' : 'Submit Candidate for Admin Approval'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-sans mt-0.5">
                {creatorRole === 'Employer Admin' 
                  ? 'Candidate will be created, assessment notes attached, and assigned to Bench Sales' 
                  : 'Profile will be submitted to Employer Admin for review and phone screening'}
              </p>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-[#1A2C4E] transition"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 flex flex-col gap-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[11px] font-mono font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1">
                Candidate Full Name *
              </label>
              <input 
                type="text"
                required
                placeholder="e.g. Senthil Kumar"
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full text-xs font-semibold px-3 py-2 bg-slate-50 dark:bg-[#070B19] border border-slate-300 dark:border-[#1A2C4E] rounded-lg text-slate-900 dark:text-white focus:outline-hidden"
              />
            </div>

            <div>
              <label className="text-[11px] font-mono font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1">
                Target Role / Job Title *
              </label>
              <input 
                type="text"
                required
                placeholder="e.g. Senior Cloud DevOps Engineer"
                value={jobTitle}
                onChange={e => setJobTitle(e.target.value)}
                className="w-full text-xs font-semibold px-3 py-2 bg-slate-50 dark:bg-[#070B19] border border-slate-300 dark:border-[#1A2C4E] rounded-lg text-slate-900 dark:text-white focus:outline-hidden"
              />
            </div>

            <div>
              <label className="text-[10px] font-mono font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1">
                Total Experience (Years)
              </label>
              <input 
                type="number"
                value={experienceYears}
                onChange={e => setExperienceYears(Number(e.target.value))}
                className="w-full text-xs px-3 py-2 bg-slate-50 dark:bg-[#070B19] border border-slate-300 dark:border-[#1A2C4E] rounded-lg text-slate-900 dark:text-white focus:outline-hidden"
              />
            </div>

            <div>
              <label className="text-[10px] font-mono font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1">
                Visa Status
              </label>
              <select 
                value={visaStatus}
                onChange={e => setVisaStatus(e.target.value)}
                className="w-full text-xs px-2.5 py-2 bg-slate-50 dark:bg-[#070B19] border border-slate-300 dark:border-[#1A2C4E] rounded-lg text-slate-900 dark:text-white focus:outline-hidden"
              >
                <option value="US Citizen">US Citizen</option>
                <option value="Green Card">Green Card</option>
                <option value="H1B">H1B</option>
                <option value="OPT EAD">OPT EAD</option>
                <option value="H4 EAD">H4 EAD</option>
                <option value="L2">L2</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] font-mono font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1">
                Email
              </label>
              <input 
                type="email"
                placeholder="candidate@example.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full text-xs px-3 py-2 bg-slate-50 dark:bg-[#070B19] border border-slate-300 dark:border-[#1A2C4E] rounded-lg text-slate-900 dark:text-white focus:outline-hidden"
              />
            </div>

            <div>
              <label className="text-[10px] font-mono font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1">
                Location
              </label>
              <input 
                type="text"
                placeholder="e.g. Austin, TX (Hybrid)"
                value={location}
                onChange={e => setLocation(e.target.value)}
                className="w-full text-xs px-3 py-2 bg-slate-50 dark:bg-[#070B19] border border-slate-300 dark:border-[#1A2C4E] rounded-lg text-slate-900 dark:text-white focus:outline-hidden"
              />
            </div>

            <div>
              <label className="text-[10px] font-mono font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1">
                Target Bill Rate
              </label>
              <input 
                type="text"
                placeholder="$85/hr"
                value={billRate}
                onChange={e => setBillRate(e.target.value)}
                className="w-full text-xs px-3 py-2 bg-slate-50 dark:bg-[#070B19] border border-slate-300 dark:border-[#1A2C4E] rounded-lg text-slate-900 dark:text-white focus:outline-hidden"
              />
            </div>

            <div>
              <label className="text-[10px] font-mono font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1">
                Assign to Bench Sales Recruiter
              </label>
              <select 
                value={assignedBenchSales}
                onChange={e => setAssignedBenchSales(e.target.value)}
                className="w-full text-xs font-semibold px-2.5 py-2 bg-slate-50 dark:bg-[#070B19] border border-slate-300 dark:border-[#1A2C4E] rounded-lg text-slate-900 dark:text-white focus:outline-hidden"
              >
                <option value="Surendra K">Surendra K (Lead Bench Sales)</option>
                <option value="Rajesh V">Rajesh V (Bench Sales Recruiter)</option>
                <option value="Elena Rostova">Elena Rostova (Bench Sales Specialist)</option>
                <option value="Vikram Nair">Vikram Nair (Bench Sales Associate)</option>
              </select>
            </div>
          </div>

          {/* Skills Tag Input */}
          <div>
            <label className="text-xs font-bold text-slate-900 dark:text-white block mb-1">
              Skills & Tech Stack
            </label>
            <div className="flex flex-wrap gap-1.5 p-2.5 bg-slate-50 dark:bg-[#070B19] border border-slate-200 dark:border-[#1A2C4E] rounded-xl mb-2">
              {skills.map((skill, idx) => (
                <span 
                  key={idx}
                  className="inline-flex items-center gap-1 text-[11px] font-medium bg-white dark:bg-[#0A1630] px-2 py-0.5 rounded border border-slate-200 dark:border-[#1A2C4E]"
                >
                  {skill}
                  <button type="button" onClick={() => handleRemoveSkill(skill)} className="text-slate-400 hover:text-rose-500">
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <input 
                type="text"
                placeholder="Add skill (e.g. AWS, Docker, React, Python)..."
                value={newSkill}
                onChange={e => setNewSkill(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddSkill();
                  }
                }}
                className="flex-1 text-xs px-3 py-2 bg-slate-50 dark:bg-[#070B19] border border-slate-300 dark:border-[#1A2C4E] rounded-lg text-slate-900 dark:text-white focus:outline-hidden"
              />
              <button 
                type="button"
                onClick={handleAddSkill}
                className="px-3 py-2 bg-slate-200 dark:bg-[#1A2C4E] text-xs font-bold rounded-lg cursor-pointer hover:bg-slate-300 dark:hover:bg-[#1A2C4E]/70"
              >
                Add
              </button>
            </div>
          </div>

          {/* Admin Call Assessment & Gap Notes */}
          <div>
            <label className="text-xs font-bold text-slate-900 dark:text-white block mb-1">
              Assessment / Call Notes & Gap Fill Details
            </label>
            <textarea 
              rows={3}
              value={adminNotes}
              onChange={e => setAdminNotes(e.target.value)}
              placeholder="Enter assessment notes from candidate interview / call, gap explanations, or specific marketing instructions for Bench Sales..."
              className="w-full text-xs p-3 bg-slate-50 dark:bg-[#070B19] border border-slate-300 dark:border-[#1A2C4E] rounded-lg text-slate-900 dark:text-white focus:outline-hidden resize-none"
            />
          </div>

          <div className="sticky bottom-0 bg-white/95 dark:bg-[#0A1630]/95 backdrop-blur-md pt-3 border-t border-slate-200 dark:border-[#1A2C4E] flex items-center justify-end gap-2.5">
            <button 
              type="button"
              onClick={onClose}
              className="text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-white px-4 py-2"
            >
              Cancel
            </button>
            <button 
              type="submit"
              className="px-4 py-2 bg-[#2445A6] hover:bg-[#1C388C] text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-md cursor-pointer transition"
            >
              <Check className="h-4 w-4" />
              {creatorRole === 'Employer Admin' ? 'Create & Approve Candidate' : 'Submit for Admin Approval'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}

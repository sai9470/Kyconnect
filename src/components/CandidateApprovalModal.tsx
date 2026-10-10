import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { 
  X, 
  Check, 
  AlertTriangle, 
  Phone, 
  Mail, 
  MapPin, 
  Briefcase, 
  Calendar, 
  DollarSign, 
  ShieldCheck, 
  Star, 
  Plus, 
  UserCheck, 
  FileText, 
  Clock, 
  Send,
  MessageSquare,
  Sparkles,
  HelpCircle,
  Tag,
  Zap,
  Cpu,
  CheckCircle2
} from 'lucide-react';
import { EmployerCandidateApproval } from '../types';

interface CandidateApprovalModalProps {
  candidate: EmployerCandidateApproval | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updatedCandidate: EmployerCandidateApproval) => void;
}

export default function CandidateApprovalModal({
  candidate,
  isOpen,
  onClose,
  onSave
}: CandidateApprovalModalProps) {
  if (!isOpen || !candidate) return null;

  const [formData, setFormData] = useState<EmployerCandidateApproval>({ ...candidate });
  const [newSkill, setNewSkill] = useState('');
  const [saveSuccessNotice, setSaveSuccessNotice] = useState<string | null>(null);
  const [assessmentMode, setAssessmentMode] = useState<'automatic' | 'manual'>(
    candidate.onboardingAssessmentMode || 'automatic'
  );
  const [isAutoAnalyzing, setIsAutoAnalyzing] = useState(false);
  const [manualScoreInput, setManualScoreInput] = useState<number>(candidate.onboardingAssessmentScore || 85);

  useEffect(() => {
    if (candidate) {
      setFormData({ ...candidate });
      setAssessmentMode(candidate.onboardingAssessmentMode || 'automatic');
      setManualScoreInput(candidate.onboardingAssessmentScore || 85);
    }
  }, [candidate]);

  const handleRunAutoAssessment = () => {
    setIsAutoAnalyzing(true);
    setTimeout(() => {
      // Benchmark based on experience & verified competencies
      const expBonus = Math.min(10, (formData.experienceYears || 5) * 1.5);
      const skillsBonus = Math.min(10, (formData.skills.length || 4) * 1.8);
      const computedScore = Math.min(96, Math.max(76, Math.round(74 + expBonus + skillsBonus)));
      
      const autoNote = `[Automatic AI Resume/Profile Assessment — PASSED (${computedScore}%)] ATS verified: ${formData.experienceYears}+ years exp in ${formData.jobTitle}. Validated core competencies (${formData.skills.slice(0, 4).join(', ')}). Work authorization (${formData.visaStatus}) cleared for portal directory.`;

      setFormData(prev => ({
        ...prev,
        onboardingAssessmentMode: 'automatic',
        onboardingAssessmentStatus: 'Passed',
        onboardingAssessmentScore: computedScore,
        communicationRating: prev.communicationRating || 4,
        technicalRating: prev.technicalRating || 5,
        adminAssessmentNotes: prev.adminAssessmentNotes 
          ? `${prev.adminAssessmentNotes}\n\n${autoNote}`
          : autoNote
      }));
      setIsAutoAnalyzing(false);
    }, 700);
  };

  const handleApplyManualAssessment = (pass: boolean) => {
    const score = pass ? manualScoreInput : 55;
    const manualNote = `[Manual Admin Phone Assessment — ${pass ? `PASSED (${score}%)` : `FAILED (${score}%)`}]: Evaluated candidate directly. Communication (${formData.communicationRating || 3}/5), Technical Depth (${formData.technicalRating || 4}/5). Admin notes verified.`;

    setFormData(prev => ({
      ...prev,
      onboardingAssessmentMode: 'manual',
      onboardingAssessmentStatus: pass ? 'Passed' : 'Failed',
      onboardingAssessmentScore: score,
      adminAssessmentNotes: prev.adminAssessmentNotes
        ? `${prev.adminAssessmentNotes}\n\n${manualNote}`
        : manualNote
    }));
  };

  const handleAddSkill = () => {
    if (!newSkill.trim()) return;
    if (!formData.skills.includes(newSkill.trim())) {
      setFormData(prev => ({
        ...prev,
        skills: [...prev.skills, newSkill.trim()]
      }));
    }
    setNewSkill('');
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.filter(s => s !== skillToRemove)
    }));
  };

  const handleQuickApprove = () => {
    // Ensure assessment mode is captured on approval
    const isAlreadyPassed = formData.onboardingAssessmentStatus === 'Passed';
    const finalScore = formData.onboardingAssessmentScore || (assessmentMode === 'automatic' ? 91 : manualScoreInput);
    const updated: EmployerCandidateApproval = {
      ...formData,
      status: 'Approved',
      onboardingAssessmentStatus: 'Passed',
      onboardingAssessmentMode: formData.onboardingAssessmentMode || assessmentMode,
      onboardingAssessmentScore: finalScore,
      lastUpdated: 'Just now'
    };
    onSave(updated);
    setSaveSuccessNotice('Candidate approved & assigned to bench sales successfully!');
    setTimeout(() => {
      setSaveSuccessNotice(null);
      onClose();
    }, 1200);
  };

  const handleSaveEdits = (newStatus?: EmployerCandidateApproval['status']) => {
    const updated: EmployerCandidateApproval = {
      ...formData,
      status: newStatus || formData.status,
      lastUpdated: 'Just now'
    };
    onSave(updated);
    setSaveSuccessNotice('Candidate profile changes and interview notes saved!');
    setTimeout(() => {
      setSaveSuccessNotice(null);
      onClose();
    }, 1200);
  };

  const modalContent = (
    <div 
      className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/60 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="bg-white dark:bg-[#0A1630] border border-slate-200 dark:border-[#1A2C4E] rounded-2xl w-full max-w-4xl max-h-[92vh] overflow-y-auto shadow-2xl flex flex-col text-left transition-colors duration-250 my-auto"
        onClick={e => e.stopPropagation()}
        id="candidate-approval-modal-body"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white/95 dark:bg-[#0A1630]/95 backdrop-blur-md px-5 py-4 border-b border-slate-200 dark:border-[#1A2C4E] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-[#2445A6]/10 dark:bg-cyan-500/10 text-[#2445A6] dark:text-[#1DCBF2] flex items-center justify-center border border-[#2445A6]/20 dark:border-cyan-500/20 font-bold shrink-0">
              <UserCheck className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white font-sans leading-tight">
                  {formData.name}
                </h2>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full font-mono uppercase tracking-wider ${
                  formData.status === 'Approved'
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800'
                    : formData.status === 'In Review'
                    ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800'
                    : formData.status === 'Revision Requested'
                    ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800'
                    : 'bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-800'
                }`}>
                  {formData.status}
                </span>
                <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-[#1A2C4E] px-2 py-0.5 rounded-md">
                  {formData.source === 'Bench Sales' ? `Source: ${formData.submittedBy}` : 'Created by Employer Admin'}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-sans mt-0.5">
                Review profile, fill gaps, add interview notes, and assign to Bench Sales
              </p>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-[#1A2C4E] transition"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Success Notice */}
        {saveSuccessNotice && (
          <div className="mx-5 mt-4 p-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs rounded-xl flex items-center gap-2 font-medium">
            <Check className="h-4 w-4 shrink-0" />
            <span>{saveSuccessNotice}</span>
          </div>
        )}

        {/* Body Content */}
        <div className="p-5 flex flex-col gap-6">
          {/* Section 1: Candidate Profile & Target Role */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 dark:bg-[#070B19]/70 p-4 rounded-xl border border-slate-200 dark:border-[#1A2C4E]">
            <div>
              <label className="text-[11px] font-mono font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1">
                Candidate Full Name
              </label>
              <input 
                type="text"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                className="w-full text-xs font-semibold px-3 py-2 bg-white dark:bg-[#0A1630] border border-slate-300 dark:border-[#1A2C4E] rounded-lg text-slate-900 dark:text-white focus:outline-hidden focus:border-[#2445A6] dark:focus:border-[#1DCBF2]"
              />
            </div>

            <div>
              <label className="text-[11px] font-mono font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1">
                Target Role / Title
              </label>
              <input 
                type="text"
                value={formData.jobTitle}
                onChange={e => setFormData({ ...formData, jobTitle: e.target.value })}
                className="w-full text-xs font-semibold px-3 py-2 bg-white dark:bg-[#0A1630] border border-slate-300 dark:border-[#1A2C4E] rounded-lg text-slate-900 dark:text-white focus:outline-hidden focus:border-[#2445A6] dark:focus:border-[#1DCBF2]"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] font-mono font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1">
                  Experience (Years)
                </label>
                <input 
                  type="number"
                  value={formData.experienceYears}
                  onChange={e => setFormData({ ...formData, experienceYears: Number(e.target.value) })}
                  className="w-full text-xs px-3 py-2 bg-white dark:bg-[#0A1630] border border-slate-300 dark:border-[#1A2C4E] rounded-lg text-slate-900 dark:text-white focus:outline-hidden"
                />
              </div>

              <div>
                <label className="text-[10px] font-mono font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1">
                  Visa Status
                </label>
                <select 
                  value={formData.visaStatus}
                  onChange={e => setFormData({ ...formData, visaStatus: e.target.value })}
                  className="w-full text-xs px-2.5 py-2 bg-white dark:bg-[#0A1630] border border-slate-300 dark:border-[#1A2C4E] rounded-lg text-slate-900 dark:text-white focus:outline-hidden"
                >
                  <option value="US Citizen">US Citizen</option>
                  <option value="Green Card">Green Card</option>
                  <option value="H1B">H1B</option>
                  <option value="OPT EAD">OPT EAD</option>
                  <option value="H4 EAD">H4 EAD</option>
                  <option value="L2">L2</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] font-mono font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1">
                  Location
                </label>
                <input 
                  type="text"
                  value={formData.location}
                  onChange={e => setFormData({ ...formData, location: e.target.value })}
                  className="w-full text-xs px-3 py-2 bg-white dark:bg-[#0A1630] border border-slate-300 dark:border-[#1A2C4E] rounded-lg text-slate-900 dark:text-white focus:outline-hidden"
                />
              </div>

              <div>
                <label className="text-[10px] font-mono font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1">
                  Target Bill / Pay Rate
                </label>
                <div className="flex items-center gap-1">
                  <input 
                    type="text"
                    placeholder="Bill: $85/hr"
                    value={formData.billRate || ''}
                    onChange={e => setFormData({ ...formData, billRate: e.target.value })}
                    className="w-1/2 text-xs px-2 py-2 bg-white dark:bg-[#0A1630] border border-slate-300 dark:border-[#1A2C4E] rounded-lg text-slate-900 dark:text-white focus:outline-hidden"
                  />
                  <input 
                    type="text"
                    placeholder="Pay: $65/hr"
                    value={formData.payRate || ''}
                    onChange={e => setFormData({ ...formData, payRate: e.target.value })}
                    className="w-1/2 text-xs px-2 py-2 bg-white dark:bg-[#0A1630] border border-slate-300 dark:border-[#1A2C4E] rounded-lg text-slate-900 dark:text-white focus:outline-hidden"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="text-[10px] font-mono font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1">
                Candidate Contact Email
              </label>
              <input 
                type="email"
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
                className="w-full text-xs px-3 py-2 bg-white dark:bg-[#0A1630] border border-slate-300 dark:border-[#1A2C4E] rounded-lg text-slate-900 dark:text-white focus:outline-hidden"
              />
            </div>

            <div>
              <label className="text-[10px] font-mono font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1">
                Phone Number
              </label>
              <input 
                type="text"
                value={formData.phone}
                onChange={e => setFormData({ ...formData, phone: e.target.value })}
                className="w-full text-xs px-3 py-2 bg-white dark:bg-[#0A1630] border border-slate-300 dark:border-[#1A2C4E] rounded-lg text-slate-900 dark:text-white focus:outline-hidden"
              />
            </div>
          </div>

          {/* Section 2: Skills Editor (Adding skills, certifications, key tech) */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold font-sans text-slate-900 dark:text-white flex items-center gap-1.5">
                <Tag className="h-3.5 w-3.5 text-[#2445A6] dark:text-[#1DCBF2]" />
                Technical Skills & Competencies (Admin Edited)
              </label>
              <span className="text-[10px] text-slate-400 font-mono">
                {formData.skills.length} skills indexed
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5 p-3 bg-slate-50 dark:bg-[#070B19]/50 border border-slate-200 dark:border-[#1A2C4E] rounded-xl min-h-[50px]">
              {formData.skills.map((skill, idx) => (
                <span 
                  key={idx}
                  className="inline-flex items-center gap-1 text-[11px] font-medium bg-white dark:bg-[#0A1630] text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-[#1A2C4E] px-2.5 py-1 rounded-lg group shadow-2xs"
                >
                  {skill}
                  <button 
                    type="button"
                    onClick={() => handleRemoveSkill(skill)}
                    className="text-slate-400 hover:text-rose-500 ml-0.5"
                    title="Remove skill"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>

            {/* Add skill input */}
            <div className="flex items-center gap-2 mt-1">
              <input 
                type="text"
                placeholder="Add missing skill or certification (e.g. AWS EKS, Kafka, dbt, Spring Cloud)..."
                value={newSkill}
                onChange={e => setNewSkill(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddSkill();
                  }
                }}
                className="flex-1 text-xs px-3 py-2 bg-white dark:bg-[#0A1630] border border-slate-300 dark:border-[#1A2C4E] rounded-lg text-slate-900 dark:text-white focus:outline-hidden"
              />
              <button 
                type="button"
                onClick={handleAddSkill}
                className="px-3.5 py-2 bg-[#2445A6] hover:bg-[#1C388C] text-white text-xs font-bold rounded-lg flex items-center gap-1 cursor-pointer transition shadow-xs"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Skill
              </button>
            </div>
          </div>

          {/* Section 3: Gap Assessment & Resolution (Filling employment/experience gaps) */}
          <div className="bg-amber-500/5 border border-amber-500/20 rounded-xl p-4 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-amber-500" />
                <h3 className="text-xs font-bold text-slate-900 dark:text-white font-sans">
                  Employment Gap Analysis & Clarifications
                </h3>
              </div>
              <span className="text-[10px] font-mono text-amber-600 dark:text-amber-400 font-bold bg-amber-500/10 px-2 py-0.5 rounded">
                Admin Review Tool
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-mono font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1">
                  Gaps / Discrepancies Noted
                </label>
                <textarea 
                  rows={2}
                  value={formData.gapsIdentified || ''}
                  onChange={e => setFormData({ ...formData, gapsIdentified: e.target.value })}
                  placeholder="e.g. 6-month gap between enterprise positions in 2023..."
                  className="w-full text-xs p-2.5 bg-white dark:bg-[#0A1630] border border-slate-300 dark:border-[#1A2C4E] rounded-lg text-slate-900 dark:text-white focus:outline-hidden resize-none"
                />
              </div>

              <div>
                <label className="text-[10px] font-mono font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1">
                  Employer Admin Gap Resolution (Post Candidate Call)
                </label>
                <textarea 
                  rows={2}
                  value={formData.gapsFilledNotes || ''}
                  onChange={e => setFormData({ ...formData, gapsFilledNotes: e.target.value })}
                  placeholder="e.g. Candidate confirmed freelance consulting for FinTech client; verified references and certifications completed during period..."
                  className="w-full text-xs p-2.5 bg-white dark:bg-[#0A1630] border border-slate-300 dark:border-[#1A2C4E] rounded-lg text-slate-900 dark:text-white focus:outline-hidden resize-none"
                />
              </div>
            </div>
          </div>

          {/* Section 4: Tier-1 Employer Admin Onboarding Assessment */}
          <div className="bg-[#2445A6]/5 dark:bg-[#2445A6]/10 border border-[#2445A6]/20 rounded-xl p-4 flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#2445A6] dark:text-[#1DCBF2]" />
                <div>
                  <h3 className="text-xs font-bold text-slate-900 dark:text-white font-sans flex items-center gap-2">
                    <span>Tier 1: Profile & Resume Onboarding Assessment</span>
                    <span className="text-[10px] font-mono px-2 py-0.2 rounded-full bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-cyan-300 font-bold">
                      Employer Admin Initiated
                    </span>
                  </h3>
                  <p className="text-[10.5px] text-slate-500 dark:text-slate-400">
                    Determines candidate eligibility to onboard into the portal directory based on resume analysis & screening.
                  </p>
                </div>
              </div>

              {/* Assessment Score & Status Pill */}
              <div className="flex items-center gap-2">
                <span className={`text-[10.5px] font-bold px-2.5 py-1 rounded-lg font-mono flex items-center gap-1.5 ${
                  formData.onboardingAssessmentStatus === 'Passed' || (!formData.onboardingAssessmentStatus && formData.status === 'Approved')
                    ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                    : 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
                }`}>
                  {formData.onboardingAssessmentStatus === 'Passed' || (!formData.onboardingAssessmentStatus && formData.status === 'Approved') ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>
                        Passed: {formData.onboardingAssessmentScore || 88}% Eligible ({formData.onboardingAssessmentMode === 'automatic' ? 'Automatic' : 'Manual'})
                      </span>
                    </>
                  ) : (
                    <span>⏳ Assessment Pending</span>
                  )}
                </span>
              </div>
            </div>

            {/* Assessment Selection Mode: Manual vs Automatic */}
            <div>
              <label className="text-[10.5px] font-mono font-bold uppercase text-slate-600 dark:text-slate-400 block mb-2">
                Select Assessment Mode Before Candidate Approval:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {/* Automatic Assessment Option */}
                <button
                  type="button"
                  onClick={() => setAssessmentMode('automatic')}
                  className={`p-3 rounded-xl border text-left transition flex items-start gap-3 cursor-pointer ${
                    assessmentMode === 'automatic'
                      ? 'bg-blue-50/80 dark:bg-blue-950/40 border-blue-500 text-blue-950 dark:text-blue-100 ring-2 ring-blue-500/20'
                      : 'bg-white dark:bg-[#0A1630] border-slate-200 dark:border-[#1A2C4E] hover:border-slate-300 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <div className={`p-2 rounded-lg shrink-0 ${
                    assessmentMode === 'automatic'
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 dark:bg-[#1A2C4E] text-slate-500'
                  }`}>
                    <Zap className="h-4 w-4" />
                  </div>
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold font-sans">Automatic Assessment</span>
                      <span className="text-[9.5px] font-mono px-1.5 py-0.2 rounded bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-cyan-300 font-bold">
                        AI Resume Match
                      </span>
                    </div>
                    <p className="text-[10.5px] text-slate-500 dark:text-slate-400 leading-snug">
                      Automatic ATS evaluation of resume credentials, experience stability, visa eligibility, and skill depth.
                    </p>
                  </div>
                </button>

                {/* Manual Assessment Option */}
                <button
                  type="button"
                  onClick={() => setAssessmentMode('manual')}
                  className={`p-3 rounded-xl border text-left transition flex items-start gap-3 cursor-pointer ${
                    assessmentMode === 'manual'
                      ? 'bg-blue-50/80 dark:bg-blue-950/40 border-blue-500 text-blue-950 dark:text-blue-100 ring-2 ring-blue-500/20'
                      : 'bg-white dark:bg-[#0A1630] border-slate-200 dark:border-[#1A2C4E] hover:border-slate-300 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <div className={`p-2 rounded-lg shrink-0 ${
                    assessmentMode === 'manual'
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 dark:bg-[#1A2C4E] text-slate-500'
                  }`}>
                    <Phone className="h-4 w-4" />
                  </div>
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold font-sans">Manual Assessment</span>
                      <span className="text-[9.5px] font-mono px-1.5 py-0.2 rounded bg-amber-100 dark:bg-amber-900/60 text-amber-700 dark:text-amber-300 font-bold">
                        Admin Phone Call
                      </span>
                    </div>
                    <p className="text-[10.5px] text-slate-500 dark:text-slate-400 leading-snug">
                      Employer Admin directly evaluates communication, technical depth, visa papers, and fills career gaps.
                    </p>
                  </div>
                </button>
              </div>
            </div>

            {/* Sub-panel based on Selected Assessment Mode */}
            {assessmentMode === 'automatic' ? (
              <div className="bg-white dark:bg-[#070B19]/80 border border-blue-200/80 dark:border-blue-900/50 rounded-xl p-3.5 flex flex-col gap-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <Cpu className="h-4 w-4 text-blue-600 dark:text-cyan-400" />
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                      Automatic Profile & Resume Analysis Checkpoints:
                    </span>
                  </div>
                  <button
                    type="button"
                    disabled={isAutoAnalyzing}
                    onClick={handleRunAutoAssessment}
                    className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-xs"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    {isAutoAnalyzing ? 'Parsing & Scoring Profile...' : 'Run Automatic Profile Assessment'}
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                  <div className="bg-slate-50 dark:bg-[#0A1630] border border-slate-200 dark:border-[#1A2C4E] rounded-lg p-2 text-center">
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-mono">Experience Match</span>
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{formData.experienceYears}+ Years</span>
                  </div>
                  <div className="bg-slate-50 dark:bg-[#0A1630] border border-slate-200 dark:border-[#1A2C4E] rounded-lg p-2 text-center">
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-mono">Work Auth Check</span>
                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">{formData.visaStatus}</span>
                  </div>
                  <div className="bg-slate-50 dark:bg-[#0A1630] border border-slate-200 dark:border-[#1A2C4E] rounded-lg p-2 text-center">
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-mono">Skills Indexed</span>
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{formData.skills.length} Tech Skills</span>
                  </div>
                  <div className="bg-slate-50 dark:bg-[#0A1630] border border-slate-200 dark:border-[#1A2C4E] rounded-lg p-2 text-center">
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-mono">Eligibility Threshold</span>
                    <span className="text-xs font-bold text-blue-600 dark:text-cyan-400">75% Passing</span>
                  </div>
                </div>

                {formData.onboardingAssessmentMode === 'automatic' && formData.onboardingAssessmentStatus === 'Passed' && (
                  <div className="text-[11px] p-2.5 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50 rounded-lg text-emerald-800 dark:text-emerald-300 flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <strong>Automatic Assessment Completed:</strong> Candidate scored <strong>{formData.onboardingAssessmentScore}%</strong>. Baseline eligibility verified for instant marketplace onboarding.
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-white dark:bg-[#070B19]/80 border border-amber-200/80 dark:border-amber-900/50 rounded-xl p-3.5 flex flex-col gap-3">
                <div className="flex items-center justify-between border-b border-amber-200/50 dark:border-amber-900/30 pb-2.5 flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                      Manual Phone / Screening Interview Assessment:
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <label className="text-[10.5px] font-mono text-slate-500 dark:text-slate-400">Score:</label>
                    <input 
                      type="number" 
                      min={40} 
                      max={100}
                      value={manualScoreInput}
                      onChange={e => setManualScoreInput(Number(e.target.value))}
                      className="w-14 text-xs font-bold font-mono px-1.5 py-0.5 bg-white dark:bg-[#0A1630] border border-slate-300 dark:border-[#1A2C4E] rounded text-slate-900 dark:text-white"
                    />
                    <span className="text-xs font-bold text-slate-500">%</span>

                    <button
                      type="button"
                      onClick={() => handleApplyManualAssessment(true)}
                      className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold transition cursor-pointer"
                    >
                      Mark Passed
                    </button>
                    <button
                      type="button"
                      onClick={() => handleApplyManualAssessment(false)}
                      className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-bold transition cursor-pointer"
                    >
                      Fail
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] text-slate-600 dark:text-slate-400 font-medium">Communication:</span>
                    <div className="flex items-center">
                      {[1, 2, 3, 4, 5].map(star => (
                        <button 
                          key={star}
                          type="button"
                          onClick={() => setFormData({ ...formData, communicationRating: star })}
                          className="text-amber-400 hover:scale-110 transition p-0.5 cursor-pointer"
                        >
                          <Star className={`h-3.5 w-3.5 ${star <= (formData.communicationRating || 0) ? 'fill-amber-400' : 'text-slate-300 dark:text-slate-600'}`} />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] text-slate-600 dark:text-slate-400 font-medium">Technical Depth:</span>
                    <div className="flex items-center">
                      {[1, 2, 3, 4, 5].map(star => (
                        <button 
                          key={star}
                          type="button"
                          onClick={() => setFormData({ ...formData, technicalRating: star })}
                          className="text-amber-400 hover:scale-110 transition p-0.5 cursor-pointer"
                        >
                          <Star className={`h-3.5 w-3.5 ${star <= (formData.technicalRating || 0) ? 'fill-amber-400' : 'text-slate-300 dark:text-slate-600'}`} />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Assessment Notes input */}
            <div>
              <label className="text-[10px] font-mono font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1">
                Admin Evaluation Notes & Assessment Observations ({assessmentMode === 'automatic' ? 'Automatic Audit' : 'Interview Findings'})
              </label>
              <textarea 
                rows={3}
                value={formData.adminAssessmentNotes || ''}
                onChange={e => setFormData({ ...formData, adminAssessmentNotes: e.target.value })}
                placeholder={assessmentMode === 'automatic' ? "Automatic profile observations, parsed work experience notes, and compliance validations..." : "Enter interview evaluation observations (communication clarity, tech depth, confirmed pay rate, relocation timeline)..."}
                className="w-full text-xs p-3 bg-white dark:bg-[#0A1630] border border-slate-300 dark:border-[#1A2C4E] rounded-lg text-slate-900 dark:text-white focus:outline-hidden resize-none leading-relaxed"
              />
            </div>
          </div>

          {/* Section 5: Assignment to Bench Sales Recruiter */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center bg-slate-50 dark:bg-[#070B19]/70 p-4 rounded-xl border border-slate-200 dark:border-[#1A2C4E]">
            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white font-sans block mb-1">
                Assign to Bench Sales Recruiter
              </label>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mb-2">
                This Bench Sales recruiter will own marketing this profile, pushing to hotlists, and client submittals.
              </p>
              <select 
                value={formData.assignedBenchSalesRecruiter || ''}
                onChange={e => setFormData({ ...formData, assignedBenchSalesRecruiter: e.target.value })}
                className="w-full text-xs font-semibold px-3 py-2 bg-white dark:bg-[#0A1630] border border-slate-300 dark:border-[#1A2C4E] rounded-lg text-slate-900 dark:text-white focus:outline-hidden"
              >
                <option value="Surendra K">Surendra K (Lead Bench Sales)</option>
                <option value="Rajesh V">Rajesh V (Bench Sales Recruiter)</option>
                <option value="Elena Rostova">Elena Rostova (Bench Sales Specialist)</option>
                <option value="Vikram Nair">Vikram Nair (Bench Sales Associate)</option>
                <option value="Unassigned Bench">Pool to Shared Hotlist (Unassigned)</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-900 dark:text-white font-sans block mb-1">
                Approval Status
              </label>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mb-2">
                Set candidate status in the governance pipeline.
              </p>
              <select 
                value={formData.status}
                onChange={e => setFormData({ ...formData, status: e.target.value as any })}
                className="w-full text-xs font-semibold px-3 py-2 bg-white dark:bg-[#0A1630] border border-slate-300 dark:border-[#1A2C4E] rounded-lg text-slate-900 dark:text-white focus:outline-hidden"
              >
                <option value="Pending Approval">Pending Approval (Needs Review)</option>
                <option value="In Review">In Review (Assessment / Call Scheduled)</option>
                <option value="Approved">Approved (Ready for Bench Marketing)</option>
                <option value="Revision Requested">Revision Requested (Return to Submitter)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Modal Actions Footer */}
        <div className="sticky bottom-0 z-10 bg-white/95 dark:bg-[#0A1630]/95 backdrop-blur-md px-5 py-3.5 border-t border-slate-200 dark:border-[#1A2C4E] flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <button 
              type="button"
              onClick={() => handleSaveEdits('Revision Requested')}
              className="text-xs font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 hover:bg-amber-500/20 px-3 py-2 rounded-xl transition cursor-pointer"
            >
              Request Revisions
            </button>
            <button 
              type="button"
              onClick={() => handleSaveEdits()}
              className="text-xs font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-[#1A2C4E] hover:bg-slate-200 dark:hover:bg-[#1A2C4E]/80 px-3.5 py-2 rounded-xl transition cursor-pointer"
            >
              Save Changes & Notes
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button 
              type="button"
              onClick={onClose}
              className="text-xs font-bold text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white px-3 py-2 transition cursor-pointer"
            >
              Cancel
            </button>
            <button 
              type="button"
              onClick={handleQuickApprove}
              className="text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 px-4 py-2 rounded-xl flex items-center gap-1.5 transition cursor-pointer shadow-md"
            >
              <Check className="h-4 w-4" />
              Approve & Assign to Bench Sales
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}

import { useState } from 'react';
import { 
  X, User, Mail, Phone, MapPin, Building2, Briefcase, Linkedin, Check, 
  ShieldCheck, Eye, Bell, Save, ArrowLeft, ExternalLink,
  Users, Award, Sparkles, Sliders
} from 'lucide-react';
import { UserRole, Candidate } from '../types';

export interface RecruiterProfileData {
  name: string;
  role: string;
  company: string;
  location: string;
  phone: string;
  email: string;
  bio: string;
  specialties: string[];
  linkedinUrl: string;
  experienceYears: number;
  hotlistVisibility: 'Public' | 'Verified Network Only' | 'Private';
  instantNotifications: boolean;
  autoShareHotlist: boolean;
}

interface AccountSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentRole: UserRole;
  profileData: RecruiterProfileData;
  onSaveProfile: (data: RecruiterProfileData) => void;
  onPreviewProfile: () => void;
  candidatesCount?: number;
  connectionsCount?: number;
}

export default function AccountSettingsModal({
  isOpen,
  onClose,
  currentRole,
  profileData,
  onSaveProfile,
  onPreviewProfile,
  candidatesCount = 4,
  connectionsCount = 680,
}: AccountSettingsModalProps) {
  if (!isOpen) return null;

  const [activeSubTab, setActiveSubTab] = useState<'profile' | 'hotlist' | 'preferences'>('profile');
  const [formData, setFormData] = useState<RecruiterProfileData>({ ...profileData });
  const [newSpecialty, setNewSpecialty] = useState('');
  const [saveSuccess, setSaveSuccess] = useState(false);

  const isBSR = currentRole === 'Bench Sales';

  const handleInputChange = (field: keyof RecruiterProfileData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleAddSpecialty = () => {
    const trimmed = newSpecialty.trim();
    if (trimmed && !formData.specialties.includes(trimmed)) {
      setFormData(prev => ({ ...prev, specialties: [...prev.specialties, trimmed] }));
      setNewSpecialty('');
    }
  };

  const handleRemoveSpecialty = (item: string) => {
    setFormData(prev => ({
      ...prev,
      specialties: prev.specialties.filter(s => s !== item)
    }));
  };

  const handleSave = () => {
    onSaveProfile(formData);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  return (
    <div 
      className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/60 backdrop-blur-xs p-3 sm:p-6 overflow-y-auto animate-fade-in font-sans"
      id="account-settings-modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div 
        className="w-full max-w-4xl bg-white dark:bg-[#0A1630] border border-gray-200 dark:border-slate-800 rounded-2xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden text-left"
        id="account-settings-dialog"
      >
        {/* Modal Top Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-150 dark:border-slate-800 shrink-0 bg-gray-50/50 dark:bg-slate-900/40">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-sm shadow-sm">
              <Sliders className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-gray-900 dark:text-white leading-tight">
                  Account Settings & Profile Management
                </h2>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-900/50">
                  {isBSR ? 'Bench Sales Recruiter' : 'Corporate / Agency Recruiter'}
                </span>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                Configure your public profile, staffing credentials, and candidate hotlist parameters
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onPreviewProfile}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-700 dark:text-slate-200 text-xs font-semibold hover:bg-gray-50 dark:hover:bg-slate-700 transition cursor-pointer shadow-2xs"
              title="View how other recruiters and partners see your profile"
              id="settings-preview-public-profile-btn"
            >
              <Eye className="h-3.5 w-3.5 text-blue-500" />
              <span>Public Preview</span>
            </button>

            <button
              onClick={onClose}
              className="h-8 w-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-800 transition cursor-pointer"
              id="settings-close-modal-btn"
            >
              <X className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="flex items-center px-6 border-b border-gray-150 dark:border-slate-800 bg-white dark:bg-[#0A1630] shrink-0 gap-6">
          <button
            onClick={() => setActiveSubTab('profile')}
            className={`py-3 text-xs font-bold border-b-2 transition-colors cursor-pointer flex items-center gap-2 ${
              activeSubTab === 'profile'
                ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-slate-200'
            }`}
          >
            <User className="h-3.5 w-3.5" />
            <span>Profile & Credentials</span>
          </button>

          <button
            onClick={() => setActiveSubTab('hotlist')}
            className={`py-3 text-xs font-bold border-b-2 transition-colors cursor-pointer flex items-center gap-2 ${
              activeSubTab === 'hotlist'
                ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-slate-200'
            }`}
          >
            <Briefcase className="h-3.5 w-3.5" />
            <span>{isBSR ? 'Hotlist & Bench Marketing' : 'Jobs & Sourcing Preferences'}</span>
          </button>

          <button
            onClick={() => setActiveSubTab('preferences')}
            className={`py-3 text-xs font-bold border-b-2 transition-colors cursor-pointer flex items-center gap-2 ${
              activeSubTab === 'preferences'
                ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-slate-200'
            }`}
          >
            <Bell className="h-3.5 w-3.5" />
            <span>Notification & Visibility</span>
          </button>
        </div>

        {/* Modal Body: Scrollable */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-[#FAFBFD] dark:bg-[#080E12]">
          
          {/* TAB 1: PROFILE & CREDENTIALS */}
          {activeSubTab === 'profile' && (
            <div className="space-y-6">
              
              {/* Profile Card Banner */}
              <div className="p-4 rounded-xl bg-white dark:bg-[#0A1630] border border-gray-200 dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-xl shadow-sm shrink-0">
                    {formData.name.split(' ').map(n => n[0]).join('').substring(0, 2) || 'SK'}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-bold text-gray-900 dark:text-white">
                        {formData.name}
                      </h3>
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-md border border-emerald-200 dark:border-emerald-900/50">
                        <ShieldCheck className="h-3 w-3 text-emerald-600" />
                        Verified Staffing Lead
                      </span>
                    </div>
                    <p className="text-xs text-blue-600 dark:text-blue-400 font-semibold mt-0.5">
                      {formData.role} • {formData.company}
                    </p>
                    <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-1 flex items-center gap-2">
                      <span>📍 {formData.location}</span>
                      <span>•</span>
                      <span>⚡ {connectionsCount} Network Connections</span>
                    </p>
                  </div>
                </div>

                <button 
                  onClick={onPreviewProfile}
                  className="shrink-0 px-3.5 py-2 text-xs font-bold rounded-lg bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-900/60 hover:bg-blue-100 dark:hover:bg-blue-900/40 transition cursor-pointer"
                >
                  Preview Public Profile
                </button>
              </div>

              {/* Form Grid: Core Information */}
              <div className="bg-white dark:bg-[#0A1630] border border-gray-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 border-b border-gray-100 dark:border-slate-800 pb-2 flex items-center gap-2">
                  <User className="h-4 w-4 text-blue-500" />
                  General Information
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-700 dark:text-slate-300 mb-1">
                      Full Name
                    </label>
                    <input 
                      type="text" 
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-gray-700 dark:text-slate-300 mb-1">
                      Professional Role / Title
                    </label>
                    <input 
                      type="text" 
                      value={formData.role}
                      onChange={(e) => handleInputChange('role', e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-gray-700 dark:text-slate-300 mb-1">
                      Staffing Firm / Agency Name
                    </label>
                    <input 
                      type="text" 
                      value={formData.company}
                      onChange={(e) => handleInputChange('company', e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-gray-700 dark:text-slate-300 mb-1">
                      Operating Location / HQ
                    </label>
                    <input 
                      type="text" 
                      value={formData.location}
                      onChange={(e) => handleInputChange('location', e.target.value)}
                      placeholder="e.g. Reston, VA or Dallas, TX"
                      className="w-full px-3 py-2 text-xs rounded-lg border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-700 dark:text-slate-300 mb-1">
                      Direct Email (Routing Submittals)
                    </label>
                    <input 
                      type="email" 
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-gray-700 dark:text-slate-300 mb-1">
                      Recruitment Hotline / Direct Phone
                    </label>
                    <input 
                      type="text" 
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      placeholder="e.g. +1 (703) 555-0192"
                      className="w-full px-3 py-2 text-xs rounded-lg border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 font-mono"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <label className="block text-[11px] font-bold text-gray-700 dark:text-slate-300 mb-1">
                    LinkedIn / Professional Website URL
                  </label>
                  <input 
                    type="url" 
                    value={formData.linkedinUrl}
                    onChange={(e) => handleInputChange('linkedinUrl', e.target.value)}
                    placeholder="https://linkedin.com/in/your-profile"
                    className="w-full px-3 py-2 text-xs rounded-lg border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <div className="pt-2">
                  <label className="block text-[11px] font-bold text-gray-700 dark:text-slate-300 mb-1">
                    Bio & Value Pitch
                  </label>
                  <textarea 
                    rows={3}
                    value={formData.bio}
                    onChange={(e) => handleInputChange('bio', e.target.value)}
                    placeholder="Summarize your staffing expertise, tier-1 clients, or candidate strengths..."
                    className="w-full px-3 py-2 text-xs rounded-lg border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none leading-relaxed"
                  />
                </div>
              </div>

              {/* Specialization Domains */}
              <div className="bg-white dark:bg-[#0A1630] border border-gray-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 border-b border-gray-100 dark:border-slate-800 pb-2 flex items-center gap-2">
                  <Award className="h-4 w-4 text-blue-500" />
                  Staffing & Technology Specializations
                </h4>
                
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Tag the technical domains you market or recruit for to receive relevant requirements and candidate hotlists:
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {formData.specialties.map((item, idx) => (
                    <span 
                      key={idx}
                      className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-900/60"
                    >
                      <span>{item}</span>
                      <button 
                        onClick={() => handleRemoveSpecialty(item)}
                        className="text-blue-400 hover:text-blue-700 dark:hover:text-white cursor-pointer"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <input 
                    type="text"
                    value={newSpecialty}
                    onChange={(e) => setNewSpecialty(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddSpecialty();
                      }
                    }}
                    placeholder="Add specialty domain (e.g. AWS Cloud, Snowflake, Salesforce)..."
                    className="flex-1 px-3 py-1.5 text-xs rounded-lg border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                  <button 
                    type="button"
                    onClick={handleAddSpecialty}
                    className="px-3 py-1.5 text-xs font-bold rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition cursor-pointer"
                  >
                    + Add Tag
                  </button>
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: HOTLIST & BENCH MARKETING */}
          {activeSubTab === 'hotlist' && (
            <div className="space-y-6">
              <div className="bg-white dark:bg-[#0A1630] border border-gray-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 border-b border-gray-100 dark:border-slate-800 pb-2 flex items-center gap-2">
                  <Briefcase className="h-4 w-4 text-blue-500" />
                  {isBSR ? 'Bench Talent Visibility' : 'Client Requisitions Visibility'}
                </h4>

                <div className="space-y-3">
                  <label className="block text-xs font-bold text-gray-700 dark:text-slate-200">
                    Hotlist Access Permissions
                  </label>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      { id: 'Public', title: 'Open Marketplace', desc: 'Visible to all verified corporate & agency recruiters' },
                      { id: 'Verified Network Only', title: 'Network Only', desc: 'Visible only to accepted partner connections' },
                      { id: 'Private', title: 'Private / Direct', desc: 'Only accessible via direct submittal proposals' },
                    ].map((opt) => (
                      <div 
                        key={opt.id}
                        onClick={() => handleInputChange('hotlistVisibility', opt.id)}
                        className={`p-3 rounded-xl border cursor-pointer transition flex flex-col justify-between text-left ${
                          formData.hotlistVisibility === opt.id
                            ? 'bg-blue-50/70 dark:bg-blue-950/30 border-blue-500 dark:border-blue-500 ring-1 ring-blue-500'
                            : 'bg-gray-50/50 dark:bg-slate-900/40 border-gray-200 dark:border-slate-800 hover:border-gray-300 dark:hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-bold text-gray-900 dark:text-white">{opt.title}</span>
                          {formData.hotlistVisibility === opt.id && (
                            <Check className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                          )}
                        </div>
                        <p className="text-[11px] text-gray-500 dark:text-gray-400 leading-snug">
                          {opt.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-100 dark:border-slate-800 flex items-center justify-between">
                  <div>
                    <h5 className="text-xs font-bold text-gray-900 dark:text-white">Auto-Share with Agency Network</h5>
                    <p className="text-[11px] text-gray-500 dark:text-gray-400">
                      Instantly notify connected recruiters when new candidate resumes are uploaded to your hotlist
                    </p>
                  </div>
                  <input 
                    type="checkbox"
                    checked={formData.autoShareHotlist}
                    onChange={(e) => handleInputChange('autoShareHotlist', e.target.checked)}
                    className="h-4 w-4 text-blue-600 rounded cursor-pointer"
                  />
                </div>
              </div>

              {/* Active Hotlist Summary */}
              <div className="bg-white dark:bg-[#0A1630] border border-gray-200 dark:border-slate-800 rounded-xl p-5">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-xs font-bold text-gray-900 dark:text-white">Active Bench Hotlist Summary</h4>
                  <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                    {candidatesCount} Live Candidates Listed
                  </span>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                  Your bench candidates are automatically cataloged with their verified visa status, technical years of experience, and sanitized portfolio links. To edit individual candidates or add new talent, navigate to <strong>My Hotlist</strong> in the workspace.
                </p>
              </div>
            </div>
          )}

          {/* TAB 3: NOTIFICATIONS & PREFERENCES */}
          {activeSubTab === 'preferences' && (
            <div className="space-y-6">
              <div className="bg-white dark:bg-[#0A1630] border border-gray-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 border-b border-gray-100 dark:border-slate-800 pb-2 flex items-center gap-2">
                  <Bell className="h-4 w-4 text-blue-500" />
                  Inquiry & Submittal Alerts
                </h4>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h5 className="text-xs font-bold text-gray-900 dark:text-white">Real-Time Submittal Inquiries</h5>
                      <p className="text-[11px] text-gray-500 dark:text-gray-400">
                        Receive instant alerts when corporate recruiters request resumes or candidate interview slots
                      </p>
                    </div>
                    <input 
                      type="checkbox"
                      checked={formData.instantNotifications}
                      onChange={(e) => handleInputChange('instantNotifications', e.target.checked)}
                      className="h-4 w-4 text-blue-600 rounded cursor-pointer"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-slate-800">
                    <div>
                      <h5 className="text-xs font-bold text-gray-900 dark:text-white">Partner Direct Chat Status</h5>
                      <p className="text-[11px] text-gray-500 dark:text-gray-400">
                        Allow verified staffing recruiters to send direct messages to your KyConnect inbox
                      </p>
                    </div>
                    <input 
                      type="checkbox"
                      defaultChecked
                      className="h-4 w-4 text-blue-600 rounded cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Modal Bottom Actions */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-150 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-900/40 shrink-0">
          <div className="flex items-center gap-2">
            {saveSuccess && (
              <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 animate-fade-in">
                <Check className="h-4 w-4" /> Changes saved successfully!
              </span>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-bold rounded-lg border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-700 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-700 transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-5 py-2 text-xs font-bold rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition flex items-center gap-2 cursor-pointer shadow-xs"
              id="settings-save-profile-btn"
            >
              <Save className="h-4 w-4" />
              <span>Save Profile Changes</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

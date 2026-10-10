import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { 
  X, 
  Check, 
  Sparkles, 
  Zap, 
  ShieldCheck, 
  Users, 
  Building2, 
  Briefcase, 
  DollarSign, 
  ArrowRight, 
  CheckCircle2, 
  HelpCircle,
  Clock,
  Layers,
  Star,
  Sliders
} from 'lucide-react';

interface PricingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialRole?: 'Employer Admin' | 'Recruiter' | 'Bench Sales';
  onSelectPlan?: (planName: string, billingPeriod: string, price: string) => void;
}

export default function PricingModal({
  isOpen,
  onClose,
  initialRole = 'Employer Admin',
  onSelectPlan
}: PricingModalProps) {
  if (!isOpen) return null;

  // Billing state
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'quarterly' | 'half_yearly' | 'yearly'>('yearly');
  const [currency, setCurrency] = useState<'INR' | 'USD'>('INR');
  const [roleView, setRoleView] = useState<'Employer Admin' | 'Recruiter' | 'Bench Sales'>(initialRole);
  
  // Interactive Calculator State (Recruiter)
  const [sliderSeats, setSliderSeats] = useState<number>(5);
  const [selectedPlanSuccess, setSelectedPlanSuccess] = useState<string | null>(null);

  // Conversion rate (1 USD = 85 INR)
  const formatPrice = (amountINR: number) => {
    if (amountINR === 0) return currency === 'INR' ? '₹0' : '$0';
    
    if (currency === 'USD') {
      const amountUSD = Math.round(amountINR / 85);
      return `$${amountUSD.toLocaleString()}`;
    }
    return `₹${amountINR.toLocaleString('en-IN')}`;
  };

  // Pricing calculations for Recruiter
  // If Users (N) = 1: 0
  // If Users (N) >= 2: N * 1,199 + 18% GST
  const calculateRecruiterPrice = (seats: number) => {
    if (seats <= 1) {
      return {
        subtotal: 0,
        gst: 0,
        totalMonthly: 0,
        candidateAdds: 2000,
        hasApi: false
      };
    }
    const subtotal = seats * 1199;
    const gst = Math.round(subtotal * 0.18);
    const totalMonthly = subtotal + gst;
    
    // Apply billing cycle discounts on monthly rates
    let finalMonthly = totalMonthly;
    if (billingCycle === 'quarterly') finalMonthly = Math.round(totalMonthly * 0.95);
    else if (billingCycle === 'half_yearly') finalMonthly = Math.round(totalMonthly * 0.90);
    else if (billingCycle === 'yearly') finalMonthly = Math.round(totalMonthly * 0.80);

    return {
      subtotal,
      gst,
      totalMonthly: finalMonthly,
      candidateAdds: seats * 2000,
      hasApi: true
    };
  };

  const recruiterCalc = calculateRecruiterPrice(sliderSeats);

  const handleChoosePlan = (planName: string, priceStr: string) => {
    setSelectedPlanSuccess(`Selected ${planName} (${billingCycle} billing)!`);
    if (onSelectPlan) {
      onSelectPlan(planName, billingCycle, priceStr);
    }
    setTimeout(() => {
      setSelectedPlanSuccess(null);
      onClose();
    }, 1500);
  };

  const modalContent = (
    <div 
      className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/60 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="bg-white dark:bg-[#0A1630] border border-slate-200 dark:border-[#1A2C4E] rounded-3xl w-full max-w-6xl max-h-[94vh] overflow-y-auto shadow-2xl flex flex-col text-left transition-colors duration-250 my-auto"
        onClick={e => e.stopPropagation()}
        id="pricing-modal-root"
      >
        {/* Sticky Header with Toggles */}
        <div className="sticky top-0 z-20 bg-white/95 dark:bg-[#0A1630]/95 backdrop-blur-md px-6 py-4 border-b border-slate-200 dark:border-[#1A2C4E] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-cyan-300 px-2 py-0.5 rounded-full">
                Simple, transparent pricing
              </span>
              <span className="text-[10px] font-mono text-slate-400">
                KyConnect Enterprise Marketplace
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold font-sans text-slate-900 dark:text-white mt-1">
              Select Your KyConnect Subscription Plan
            </h2>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            {/* Currency Switcher */}
            <div className="bg-slate-100 dark:bg-[#1A2C4E] p-0.5 rounded-xl flex items-center border border-slate-200 dark:border-slate-700">
              <button
                type="button"
                onClick={() => setCurrency('INR')}
                className={`px-2.5 py-1 text-xs font-bold rounded-lg transition cursor-pointer ${
                  currency === 'INR'
                    ? 'bg-white dark:bg-[#0A1630] text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                ₹ INR
              </button>
              <button
                type="button"
                onClick={() => setCurrency('USD')}
                className={`px-2.5 py-1 text-xs font-bold rounded-lg transition cursor-pointer ${
                  currency === 'USD'
                    ? 'bg-white dark:bg-[#0A1630] text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                $ USD
              </button>
            </div>

            {/* Billing Frequencies */}
            <div className="bg-slate-100 dark:bg-[#1A2C4E] p-0.5 rounded-xl flex items-center border border-slate-200 dark:border-slate-700 overflow-x-auto">
              <button
                type="button"
                onClick={() => setBillingCycle('monthly')}
                className={`px-2.5 py-1 text-xs font-bold rounded-lg transition whitespace-nowrap cursor-pointer ${
                  billingCycle === 'monthly'
                    ? 'bg-white dark:bg-[#0A1630] text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle('quarterly')}
                className={`px-2.5 py-1 text-xs font-bold rounded-lg transition whitespace-nowrap cursor-pointer ${
                  billingCycle === 'quarterly'
                    ? 'bg-white dark:bg-[#0A1630] text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                Quarterly
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle('half_yearly')}
                className={`px-2.5 py-1 text-xs font-bold rounded-lg transition whitespace-nowrap cursor-pointer ${
                  billingCycle === 'half_yearly'
                    ? 'bg-white dark:bg-[#0A1630] text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                Half Yearly
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle('yearly')}
                className={`px-3 py-1 text-xs font-bold rounded-lg transition whitespace-nowrap flex items-center gap-1 cursor-pointer ${
                  billingCycle === 'yearly'
                    ? 'bg-[#2445A6] text-white shadow-xs'
                    : 'text-slate-700 dark:text-slate-200 hover:text-[#2445A6]'
                }`}
              >
                <span>Yearly</span>
                <span className="text-[9px] bg-emerald-500 text-white font-mono px-1 py-0.2 rounded font-black">
                  SAVE 20%
                </span>
              </button>
            </div>

            {/* Close modal */}
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-[#1A2C4E] text-slate-400 hover:text-slate-700 dark:hover:text-white transition cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Role Switcher Tabs */}
        <div className="bg-slate-50 dark:bg-[#070B19]/70 px-6 py-2.5 border-b border-slate-200 dark:border-[#1A2C4E] flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-bold text-slate-500 font-mono mr-1">ROLE PLANS:</span>
            <button
              onClick={() => setRoleView('Employer Admin')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                roleView === 'Employer Admin'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-white dark:bg-[#1A2C4E] text-slate-700 dark:text-slate-300 hover:bg-slate-100'
              }`}
            >
              <Building2 className="h-3.5 w-3.5" />
              <span>Employer Admin (Team Bundles)</span>
            </button>

            <button
              onClick={() => setRoleView('Recruiter')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                roleView === 'Recruiter'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-white dark:bg-[#1A2C4E] text-slate-700 dark:text-slate-300 hover:bg-slate-100'
              }`}
            >
              <Briefcase className="h-3.5 w-3.5" />
              <span>Recruiter Plans (ATS & CRM)</span>
            </button>

            <button
              onClick={() => setRoleView('Bench Sales')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                roleView === 'Bench Sales'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-white dark:bg-[#1A2C4E] text-slate-700 dark:text-slate-300 hover:bg-slate-100'
              }`}
            >
              <Users className="h-3.5 w-3.5" />
              <span>Bench Sales (Marketing & Hotlists)</span>
            </button>
          </div>

          <div className="text-[11px] text-slate-500 font-sans hidden sm:block">
            {roleView === 'Employer Admin' && 'Combines Recruiter & Bench Sales licenses under 1 company'}
            {roleView === 'Recruiter' && 'Free for 1 user. ₹1,199/user/month for teams of 2 or more'}
            {roleView === 'Bench Sales' && 'Direct client connections & candidate hotlist marketing'}
          </div>
        </div>

        {/* Notification Toast */}
        {selectedPlanSuccess && (
          <div className="mx-6 mt-4 p-3 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs rounded-xl flex items-center gap-2 font-bold animate-fade-in">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            <span>{selectedPlanSuccess}</span>
          </div>
        )}

        <div className="p-6 space-y-8">
          {/* ========================================================================= */}
          {/* VIEW A: EMPLOYER ADMIN TEAM BUNDLES                                       */}
          {/* ========================================================================= */}
          {roleView === 'Employer Admin' && (
            <div className="space-y-6">
              <div className="text-center max-w-2xl mx-auto space-y-1.5">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400">
                  Full Company Governance
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-sans text-slate-900 dark:text-white">
                  Unified Recruiter & Bench Sales Team Bundles
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Equip both your Recruitment sourcing team and your Bench Sales marketing team with shared candidate pools, internal approval workflows, and centralized company invoicing.
                </p>
              </div>

              {/* 3 Tier Grid Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {/* 5 Member Team Bundle */}
                <div className="bg-white dark:bg-[#070B19] border border-slate-200 dark:border-[#1A2C4E] rounded-2xl p-5 shadow-xs flex flex-col justify-between hover:border-slate-300 dark:hover:border-slate-600 transition">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-mono font-bold uppercase text-slate-400">Small Staffing Firm</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-[#1A2C4E] text-slate-700 dark:text-slate-300 font-mono">
                        5 Member Team
                      </span>
                    </div>
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white">Starter Team</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      Ideal for emerging IT staffing firms with 5 mixed recruiters and bench sales reps.
                    </p>

                    <div className="mt-4 pb-4 border-b border-slate-100 dark:border-[#1A2C4E]">
                      <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-extrabold font-mono text-slate-900 dark:text-white">
                          {billingCycle === 'yearly' ? formatPrice(52000) : formatPrice(5499)}
                        </span>
                        <span className="text-xs text-slate-400">
                          {billingCycle === 'yearly' ? '/ year' : '/ month'}
                        </span>
                      </div>
                      <span className="text-[10.5px] text-slate-500 font-sans mt-0.5 block">
                        Includes up to 5 combined user seats (Recruiter + Bench Sales)
                      </span>
                    </div>

                    <div className="space-y-2.5 text-xs text-slate-600 dark:text-slate-300 my-4">
                      <div className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                        <span>Up to <strong>5 blended seats</strong> (e.g. 3 Recruiters, 2 Bench)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                        <span><strong>10,000 candidate adds / month</strong> shared pool</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                        <span>Employer Admin Candidate Phone & AI Approval Workflow</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                        <span>Unlimited job postings for recruiters</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                        <span>REST API access for ATS/HRIS integrations</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleChoosePlan('Starter Team (5 Seats)', billingCycle === 'yearly' ? formatPrice(52000) : formatPrice(5499))}
                    className="w-full py-2.5 px-4 rounded-xl bg-slate-100 dark:bg-[#1A2C4E] hover:bg-slate-200 dark:hover:bg-[#1A2C4E]/80 text-slate-800 dark:text-slate-200 font-bold text-xs transition cursor-pointer text-center"
                  >
                    Select 5-Seat Plan
                  </button>
                </div>

                {/* 10 Member Team Bundle (Popular) */}
                <div className="bg-white dark:bg-[#070B19] border-2 border-blue-500 rounded-2xl p-5 shadow-lg flex flex-col justify-between relative">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white font-mono text-[10px] font-black px-3 py-0.5 rounded-full uppercase tracking-wider shadow-sm">
                    Most Popular Team Choice
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2 pt-1">
                      <span className="text-xs font-mono font-bold uppercase text-blue-600 dark:text-cyan-400">Growing Staffing Agency</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-cyan-300 font-mono">
                        10 Member Team
                      </span>
                    </div>
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white">Growth Team</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      For established staffing agencies requiring scalable hotlist distribution and high-volume recruiting.
                    </p>

                    <div className="mt-4 pb-4 border-b border-slate-100 dark:border-[#1A2C4E]">
                      <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-extrabold font-mono text-blue-600 dark:text-cyan-400">
                          {billingCycle === 'yearly' ? formatPrice(95000) : formatPrice(9999)}
                        </span>
                        <span className="text-xs text-slate-400">
                          {billingCycle === 'yearly' ? '/ year' : '/ month'}
                        </span>
                      </div>
                      <span className="text-[10.5px] text-slate-500 font-sans mt-0.5 block">
                        Includes up to 10 combined user seats
                      </span>
                    </div>

                    <div className="space-y-2.5 text-xs text-slate-600 dark:text-slate-300 my-4">
                      <div className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                        <span>Up to <strong>10 blended seats</strong> (e.g. 6 Recruiters, 4 Bench)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                        <span><strong>20,000 candidate adds / month</strong></span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                        <span>Full Admin Assessment & Tier-1 Portal Approval Gate</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                        <span>100 direct client inquiries / month for bench sales</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                        <span>Dedicated Priority Matching Algorithm for submissions</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                        <span>REST API & Automated ATS/HRIS bi-directional sync</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleChoosePlan('Growth Team (10 Seats)', billingCycle === 'yearly' ? formatPrice(95000) : formatPrice(9999))}
                    className="w-full py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition cursor-pointer text-center shadow-md"
                  >
                    Select 10-Seat Growth Plan
                  </button>
                </div>

                {/* Enterprise Team Bundle */}
                <div className="bg-white dark:bg-[#070B19] border border-slate-200 dark:border-[#1A2C4E] rounded-2xl p-5 shadow-xs flex flex-col justify-between hover:border-slate-300 dark:hover:border-slate-600 transition">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-mono font-bold uppercase text-purple-600 dark:text-purple-400">Enterprise Multi-Branch</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-100 dark:bg-purple-900/60 text-purple-700 dark:text-purple-300 font-mono">
                        Unlimited Seats
                      </span>
                    </div>
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white">Enterprise Agency</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      For large staffing enterprises managing 100s of bench consultants and corporate MSP vendor programs.
                    </p>

                    <div className="mt-4 pb-4 border-b border-slate-100 dark:border-[#1A2C4E]">
                      <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-extrabold font-mono text-purple-600 dark:text-purple-400">
                          {billingCycle === 'yearly' ? formatPrice(240000) : formatPrice(24999)}
                        </span>
                        <span className="text-xs text-slate-400">
                          {billingCycle === 'yearly' ? '/ year' : '/ month'}
                        </span>
                      </div>
                      <span className="text-[10.5px] text-slate-500 font-sans mt-0.5 block">
                        Custom seat quotas & consolidated billing
                      </span>
                    </div>

                    <div className="space-y-2.5 text-xs text-slate-600 dark:text-slate-300 my-4">
                      <div className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                        <span><strong>Unlimited Recruiter & Bench Sales seats</strong></span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                        <span>Custom candidate adds quota (unlimited storage)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                        <span>Dedicated Account Manager & Platform Admin SLA</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                        <span>Priority Right-to-Represent (RTR) arbitration</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                        <span>Net-30 / Net-45 corporate invoice billing</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleChoosePlan('Enterprise Agency', billingCycle === 'yearly' ? formatPrice(240000) : formatPrice(24999))}
                    className="w-full py-2.5 px-4 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs transition cursor-pointer text-center shadow-md"
                  >
                    Contact Enterprise Sales
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* VIEW B: RECRUITER PLANS (ATS & CRM)                                       */}
          {/* ========================================================================= */}
          {roleView === 'Recruiter' && (
            <div className="space-y-8">
              {/* Recruiter Hero & Value Prop */}
              <div className="text-center max-w-3xl mx-auto space-y-2">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-cyan-300 px-2.5 py-0.5 rounded-full">
                  Simple, transparent pricing
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold font-sans text-slate-900 dark:text-white">
                  Free for 1 user. Pay when you grow.
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  AI recruitment, CRM, ATS, and talent pool — free forever for solo recruiters. ₹1,199/user/month + 18% GST for teams of 2 or more.
                </p>

                {/* 4 Trust Badges */}
                <div className="flex items-center justify-center gap-4 flex-wrap pt-2">
                  <div className="flex items-center gap-1.5 text-xs text-slate-700 dark:text-slate-300 font-medium">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    <span>No credit card required</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-700 dark:text-slate-300 font-medium">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    <span>2,000 adds/month per seat</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-700 dark:text-slate-300 font-medium">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    <span>Unlimited AI searches</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-700 dark:text-slate-300 font-medium">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    <span>REST API on paid plans</span>
                  </div>
                </div>
              </div>

              {/* 4 Preset Tier Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* SOLO */}
                <div className="bg-white dark:bg-[#070B19] border border-slate-200 dark:border-[#1A2C4E] rounded-2xl p-4.5 flex flex-col justify-between shadow-xs">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase text-slate-400">Target: Solo Recruiters</span>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white mt-1">SOLO</h4>
                    <div className="mt-3 pb-3 border-b border-slate-100 dark:border-[#1A2C4E]">
                      <div className="text-xl font-bold font-mono text-slate-900 dark:text-white">
                        {formatPrice(0)} <span className="text-xs text-slate-400 font-normal">/ month</span>
                      </div>
                      <p className="text-[10.5px] text-slate-500 mt-0.5">Free forever · No credit card</p>
                    </div>
                    <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-2 my-3">
                      <li className="flex items-center gap-1.5">
                        <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                        <span><strong>1 user seat</strong> included</span>
                      </li>
                      <li className="flex items-center gap-1.5">
                        <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                        <span><strong>2,000 candidate adds</strong> / mo</span>
                      </li>
                      <li className="flex items-center gap-1.5">
                        <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                        <span>Unlimited AI searches</span>
                      </li>
                      <li className="flex items-center gap-1.5 text-slate-400">
                        <X className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                        <span>REST API (Disabled)</span>
                      </li>
                    </ul>
                  </div>
                  <button
                    onClick={() => handleChoosePlan('Solo Recruiter Plan', '₹0 / month')}
                    className="w-full py-2 rounded-xl bg-slate-100 dark:bg-[#1A2C4E] hover:bg-slate-200 text-slate-800 dark:text-slate-200 text-xs font-bold transition cursor-pointer"
                  >
                    Start Free Solo
                  </button>
                </div>

                {/* SMALL TEAM */}
                <div className="bg-white dark:bg-[#070B19] border border-slate-200 dark:border-[#1A2C4E] rounded-2xl p-4.5 flex flex-col justify-between shadow-xs">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase text-slate-400">Target: Small Teams</span>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white mt-1">SMALL TEAM</h4>
                    <div className="mt-3 pb-3 border-b border-slate-100 dark:border-[#1A2C4E]">
                      <div className="text-xl font-bold font-mono text-slate-900 dark:text-white">
                        {formatPrice(2830)} <span className="text-xs text-slate-400 font-normal">/ month</span>
                      </div>
                      <p className="text-[10.5px] text-slate-500 mt-0.5">Incl. 18% GST (2 seats)</p>
                    </div>
                    <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-2 my-3">
                      <li className="flex items-center gap-1.5">
                        <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                        <span><strong>2 user seats</strong> included</span>
                      </li>
                      <li className="flex items-center gap-1.5">
                        <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                        <span><strong>4,000 candidate adds</strong> / mo</span>
                      </li>
                      <li className="flex items-center gap-1.5">
                        <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                        <span>Direct Hiring Manager Chat</span>
                      </li>
                      <li className="flex items-center gap-1.5 text-blue-600 dark:text-cyan-400 font-bold">
                        <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                        <span>REST API Unlocked</span>
                      </li>
                    </ul>
                  </div>
                  <button
                    onClick={() => handleChoosePlan('Small Team Plan', '₹2,830 / month')}
                    className="w-full py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition cursor-pointer"
                  >
                    Select Small Team
                  </button>
                </div>

                {/* GROWING TEAM */}
                <div className="bg-white dark:bg-[#070B19] border-2 border-blue-500 rounded-2xl p-4.5 flex flex-col justify-between shadow-md relative">
                  <div className="absolute -top-2.5 right-3 bg-blue-600 text-white font-mono text-[9px] font-black px-2 py-0.5 rounded-full uppercase">
                    Popular
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase text-blue-600 dark:text-cyan-400">Target: Growing Agencies</span>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white mt-1">GROWING TEAM</h4>
                    <div className="mt-3 pb-3 border-b border-slate-100 dark:border-[#1A2C4E]">
                      <div className="text-xl font-bold font-mono text-blue-600 dark:text-cyan-400">
                        {formatPrice(7074)} <span className="text-xs text-slate-400 font-normal">/ month</span>
                      </div>
                      <p className="text-[10.5px] text-slate-500 mt-0.5">Incl. 18% GST (5 seats)</p>
                    </div>
                    <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-2 my-3">
                      <li className="flex items-center gap-1.5">
                        <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                        <span><strong>5 user seats</strong> included</span>
                      </li>
                      <li className="flex items-center gap-1.5">
                        <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                        <span><strong>10,000 candidate adds</strong> / mo</span>
                      </li>
                      <li className="flex items-center gap-1.5">
                        <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                        <span>Unlimited Job Requisitions</span>
                      </li>
                      <li className="flex items-center gap-1.5 text-blue-600 dark:text-cyan-400 font-bold">
                        <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                        <span>REST API & Webhooks</span>
                      </li>
                    </ul>
                  </div>
                  <button
                    onClick={() => handleChoosePlan('Growing Team Plan', '₹7,074 / month')}
                    className="w-full py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition cursor-pointer"
                  >
                    Select Growing Team
                  </button>
                </div>

                {/* AGENCY */}
                <div className="bg-white dark:bg-[#070B19] border border-slate-200 dark:border-[#1A2C4E] rounded-2xl p-4.5 flex flex-col justify-between shadow-xs">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase text-slate-400">Target: Large Agencies</span>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white mt-1">AGENCY</h4>
                    <div className="mt-3 pb-3 border-b border-slate-100 dark:border-[#1A2C4E]">
                      <div className="text-xl font-bold font-mono text-slate-900 dark:text-white">
                        {formatPrice(14148)} <span className="text-xs text-slate-400 font-normal">/ month</span>
                      </div>
                      <p className="text-[10.5px] text-slate-500 mt-0.5">Incl. 18% GST (10 seats)</p>
                    </div>
                    <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-2 my-3">
                      <li className="flex items-center gap-1.5">
                        <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                        <span><strong>10 user seats</strong> included</span>
                      </li>
                      <li className="flex items-center gap-1.5">
                        <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                        <span><strong>20,000 candidate adds</strong> / mo</span>
                      </li>
                      <li className="flex items-center gap-1.5">
                        <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                        <span>Advanced Pipeline Health Analytics</span>
                      </li>
                      <li className="flex items-center gap-1.5 text-blue-600 dark:text-cyan-400 font-bold">
                        <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                        <span>Priority Support & API Access</span>
                      </li>
                    </ul>
                  </div>
                  <button
                    onClick={() => handleChoosePlan('Agency 10-Seat Plan', '₹14,148 / month')}
                    className="w-full py-2 rounded-xl bg-slate-100 dark:bg-[#1A2C4E] hover:bg-slate-200 text-slate-800 dark:text-slate-200 text-xs font-bold transition cursor-pointer"
                  >
                    Select Agency Plan
                  </button>
                </div>
              </div>

              {/* Interactive Plan Calculator ("Build Your Plan") */}
              <div className="bg-slate-50 dark:bg-[#070B19] border border-slate-200 dark:border-[#1A2C4E] rounded-3xl p-6 shadow-sm">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                  {/* Left Column: Copy & Rules */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-blue-600 dark:text-cyan-400 font-mono text-xs font-bold">
                      <Sliders className="h-4 w-4" />
                      <span>Interactive Plan Calculator</span>
                    </div>
                    <h4 className="text-2xl font-bold font-sans text-slate-900 dark:text-white">
                      One price. Full platform.
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      Start solo on the free plan for core ATS and CRM — dashboard only, no REST API. Add seats from 2 users to unlock the full platform, including REST API access for ATS and HRIS integrations.
                    </p>

                    <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-[#1A2C4E] text-xs">
                      <div className="p-3 bg-white dark:bg-[#0A1630] rounded-xl border border-slate-200 dark:border-[#1A2C4E]">
                        <strong className="text-slate-900 dark:text-white block font-sans">Free forever (1 user):</strong>
                        <span className="text-slate-500 dark:text-slate-400 text-[11.5px]">
                          2,000 candidate adds/month · Unlimited AI searches · No card required · Dashboard only · No REST API.
                        </span>
                      </div>
                      <div className="p-3 bg-white dark:bg-[#0A1630] rounded-xl border border-slate-200 dark:border-[#1A2C4E]">
                        <strong className="text-slate-900 dark:text-white block font-sans">Teams (2 to 100 users):</strong>
                        <span className="text-slate-500 dark:text-slate-400 text-[11.5px]">
                          ₹1,199 /user/month (ex-GST) + 18% GST · 2,000 adds per seat · REST API access included.
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500">
                        Need more than 100 seats?{' '}
                        <button 
                          onClick={() => handleChoosePlan('Enterprise Custom (>100 Seats)', 'Custom Quota')}
                          className="text-blue-600 dark:text-cyan-400 font-bold hover:underline cursor-pointer"
                        >
                          Contact sales for custom volume rates →
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Dynamic Calculation Card */}
                  <div className="bg-white dark:bg-[#0A1630] border-2 border-blue-500/80 rounded-2xl p-6 shadow-md space-y-5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-blue-600 dark:text-cyan-400 uppercase">
                        KyConnect Calculator
                      </span>
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-cyan-300 font-bold">
                        {sliderSeats} {sliderSeats === 1 ? 'User Seat' : 'User Seats'}
                      </span>
                    </div>

                    {/* Range Slider */}
                    <div>
                      <div className="flex items-center justify-between text-xs font-bold mb-2">
                        <label className="text-slate-900 dark:text-white">Select Number of Recruiter Seats:</label>
                        <span className="text-blue-600 dark:text-cyan-400 font-mono text-sm">{sliderSeats} Seats</span>
                      </div>
                      <input 
                        type="range"
                        min="1"
                        max="100"
                        value={sliderSeats}
                        onChange={e => setSliderSeats(Number(e.target.value))}
                        className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
                      />
                      <div className="flex justify-between text-[10px] font-mono text-slate-400 mt-1">
                        <span>1 Seat (Free)</span>
                        <span>25</span>
                        <span>50</span>
                        <span>75</span>
                        <span>100 Seats</span>
                      </div>
                    </div>

                    {/* Dynamic Pricing Output */}
                    <div className="p-4 bg-slate-50 dark:bg-[#070B19] rounded-xl border border-slate-200 dark:border-[#1A2C4E] space-y-2">
                      <div className="flex justify-between text-xs text-slate-600 dark:text-slate-300 font-sans">
                        <span>Base Subtotal (ex-GST):</span>
                        <span className="font-mono font-bold">{formatPrice(recruiterCalc.subtotal)} / mo</span>
                      </div>
                      <div className="flex justify-between text-xs text-slate-600 dark:text-slate-300 font-sans">
                        <span>GST (18%):</span>
                        <span className="font-mono font-bold">{formatPrice(recruiterCalc.gst)} / mo</span>
                      </div>
                      <div className="flex justify-between items-baseline pt-2 border-t border-slate-200 dark:border-[#1A2C4E]">
                        <span className="text-sm font-bold text-slate-900 dark:text-white">Total Plan Price:</span>
                        <div className="text-right">
                          <span className="text-2xl font-extrabold font-mono text-blue-600 dark:text-cyan-400">
                            {formatPrice(recruiterCalc.totalMonthly)}
                          </span>
                          <span className="text-xs text-slate-400 block font-sans">/ month (billed {billingCycle})</span>
                        </div>
                      </div>
                    </div>

                    {/* Dynamic Checklist */}
                    <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-700 dark:text-slate-300 pt-1">
                      <div className="flex items-center gap-1.5">
                        <Check className="h-3 w-3 text-emerald-500 shrink-0" />
                        <span>{recruiterCalc.candidateAdds.toLocaleString()} Candidate adds/mo</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Check className="h-3 w-3 text-emerald-500 shrink-0" />
                        <span>Resume parsing & extraction</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Check className="h-3 w-3 text-emerald-500 shrink-0" />
                        <span>Kanban pipeline views</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Check className="h-3 w-3 text-emerald-500 shrink-0" />
                        <span>1,000 screening credits</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Check className="h-3 w-3 text-emerald-500 shrink-0" />
                        <span>Email & Video screening</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        {recruiterCalc.hasApi ? (
                          <span className="text-blue-600 dark:text-cyan-400 font-bold flex items-center gap-1">
                            <Check className="h-3 w-3 text-emerald-500 shrink-0" />
                            REST API Included
                          </span>
                        ) : (
                          <span className="text-slate-400 flex items-center gap-1">
                            <X className="h-3 w-3 text-slate-400 shrink-0" />
                            REST API (2+ users only)
                          </span>
                        )}
                      </div>
                    </div>

                    <button
                      onClick={() => handleChoosePlan(`Recruiter Custom (${sliderSeats} Seats)`, `${formatPrice(recruiterCalc.totalMonthly)} / mo`)}
                      className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition cursor-pointer text-center shadow-md flex items-center justify-center gap-1.5"
                    >
                      <span>Get started with {sliderSeats} Seats</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <p className="text-[10px] text-slate-400 text-center font-sans">
                      + 18% GST on subscription charges · Billed {billingCycle} · Cancel anytime
                    </p>
                  </div>
                </div>
              </div>

              {/* Feature Matrix & Core Capabilities */}
              <div className="bg-white dark:bg-[#0A1630] border border-slate-200 dark:border-[#1A2C4E] rounded-2xl p-6 shadow-xs space-y-4">
                <h4 className="text-base font-bold text-slate-900 dark:text-white font-sans flex items-center gap-2">
                  <Layers className="h-4 w-4 text-blue-600" />
                  <span>Feature Matrix & Platform Capabilities</span>
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans">
                  <div className="p-3.5 rounded-xl border border-slate-200 dark:border-[#1A2C4E] bg-slate-50 dark:bg-[#070B19] space-y-1.5">
                    <strong className="text-slate-900 dark:text-white block font-sans">
                      Included on Every Plan (Free & Paid):
                    </strong>
                    <ul className="space-y-1 text-slate-600 dark:text-slate-300">
                      <li>• Unlimited AI match searches</li>
                      <li>• Candidate CRM & pipeline management</li>
                      <li>• Job & client management</li>
                      <li>• Resume parsing & storage</li>
                      <li>• Team collaboration tools & CSV/Excel export</li>
                      <li>• Custom pipeline statuses & analytics dashboards</li>
                    </ul>
                  </div>

                  <div className="p-3.5 rounded-xl border border-blue-200 dark:border-blue-900/40 bg-blue-50/50 dark:bg-blue-950/20 space-y-1.5">
                    <strong className="text-blue-900 dark:text-blue-200 block font-sans">
                      Paid-Only Features (Unlocked at 2+ Users):
                    </strong>
                    <ul className="space-y-1 text-slate-600 dark:text-slate-300">
                      <li>• <strong>REST API Access:</strong> Full read/write API access for custom integrations with external ATS and HRIS software</li>
                      <li>• Bi-directional sync of candidates, jobs, and applications</li>
                      <li>• Team-wide shared candidate database</li>
                      <li>• Priority SLA and dedicated onboarding support</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* VIEW C: BENCH SALES PLANS (HOTLIST MARKETING & DEPLOYMENT)               */}
          {/* ========================================================================= */}
          {roleView === 'Bench Sales' && (
            <div className="space-y-6">
              <div className="text-center max-w-2xl mx-auto space-y-1.5">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  Talent Bench Marketing
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-sans text-slate-900 dark:text-white">
                  Market Your Hotlist & Deploy Bench Consultants Faster
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Onboard bench candidates with required Employer Admin approval, distribute verified hotlists to 100s of corporate recruiters, and manage client MSA contracts.
                </p>
              </div>

              {/* 3 Bench Sales Tier Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {/* Free Plan */}
                <div className="bg-white dark:bg-[#070B19] border border-slate-200 dark:border-[#1A2C4E] rounded-2xl p-5 shadow-xs flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-mono font-bold uppercase text-slate-400">Entry Tier</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-[#1A2C4E] text-slate-700 dark:text-slate-300 font-mono">
                        Always Free
                      </span>
                    </div>
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white">Free Plan</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      No credit card required. Essential hotlist starter tools.
                    </p>

                    <div className="mt-4 pb-4 border-b border-slate-100 dark:border-[#1A2C4E]">
                      <div className="text-2xl font-extrabold font-mono text-slate-900 dark:text-white">
                        {formatPrice(0)}
                      </div>
                      <span className="text-[10.5px] text-slate-500 font-sans mt-0.5 block">
                        Tagline: No credit card required
                      </span>
                    </div>

                    <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300 my-4">
                      <div className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                        <span><strong>10 Job Postings</strong></span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                        <span><strong>25 Profile Accesses</strong></span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                        <span>Standard candidate onboarding queue</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleChoosePlan('Bench Sales Free Plan', '₹0')}
                    className="w-full py-2.5 px-4 rounded-xl bg-slate-100 dark:bg-[#1A2C4E] hover:bg-slate-200 text-slate-800 dark:text-slate-200 font-bold text-xs transition cursor-pointer text-center"
                  >
                    Current Free Tier
                  </button>
                </div>

                {/* Premium Plan (Popular) */}
                <div className="bg-white dark:bg-[#070B19] border-2 border-emerald-500 rounded-2xl p-5 shadow-lg flex flex-col justify-between relative">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-600 text-white font-mono text-[10px] font-black px-3 py-0.5 rounded-full uppercase tracking-wider shadow-sm">
                    Most Popular
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2 pt-1">
                      <span className="text-xs font-mono font-bold uppercase text-emerald-600 dark:text-emerald-400">Professional Hotlist</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 font-mono">
                        Discounted 20%
                      </span>
                    </div>
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white">Premium Plan</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      Full hiring and client deployment suite for active bench placement agencies.
                    </p>

                    <div className="mt-4 pb-4 border-b border-slate-100 dark:border-[#1A2C4E]">
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-extrabold font-mono text-emerald-600 dark:text-emerald-400">
                          {billingCycle === 'yearly' ? formatPrice(144000) : formatPrice(14999)}
                        </span>
                        <span className="text-xs text-slate-400 line-through">
                          {billingCycle === 'yearly' ? formatPrice(180000) : formatPrice(18750)}
                        </span>
                        <span className="text-xs text-slate-400">
                          {billingCycle === 'yearly' ? '/ year' : '/ month'}
                        </span>
                      </div>
                      <span className="text-[10.5px] text-emerald-600 dark:text-emerald-400 font-bold font-sans mt-0.5 block">
                        ₹144,000 / year (Discounted from ₹180,000 / year)
                      </span>
                    </div>

                    <div className="space-y-3 text-xs my-4">
                      <div>
                        <strong className="text-slate-900 dark:text-white text-[11.5px] block mb-1 font-mono uppercase text-emerald-700 dark:text-emerald-300">
                          Hiring Features:
                        </strong>
                        <ul className="space-y-1 text-slate-600 dark:text-slate-300 pl-1">
                          <li>• Job Posting (Unlimited)</li>
                          <li>• Find Consultant on demand</li>
                          <li>• Hire Bench on Contract</li>
                        </ul>
                      </div>
                      <div>
                        <strong className="text-slate-900 dark:text-white text-[11.5px] block mb-1 font-mono uppercase text-blue-700 dark:text-blue-300">
                          Find Clients Features:
                        </strong>
                        <ul className="space-y-1 text-slate-600 dark:text-slate-300 pl-1">
                          <li>• Deploy Bench & syndication</li>
                          <li>• Connect with <strong>50 clients / month</strong></li>
                          <li>• Bench Campaign outreach</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleChoosePlan('Bench Sales Premium', billingCycle === 'yearly' ? formatPrice(144000) : formatPrice(14999))}
                    className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition cursor-pointer text-center shadow-md"
                  >
                    Select Premium Plan
                  </button>
                </div>

                {/* Enterprise Plan */}
                <div className="bg-white dark:bg-[#070B19] border border-slate-200 dark:border-[#1A2C4E] rounded-2xl p-5 shadow-xs flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-mono font-bold uppercase text-purple-600 dark:text-purple-400">Enterprise High-Scale</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-100 dark:bg-purple-900/60 text-purple-700 dark:text-purple-300 font-mono">
                        Full Assistance
                      </span>
                    </div>
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white">Enterprise Plan</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      Includes dedicated recruiter assistance & sales assistance teams.
                    </p>

                    <div className="mt-4 pb-4 border-b border-slate-100 dark:border-[#1A2C4E]">
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-extrabold font-mono text-purple-600 dark:text-purple-400">
                          {billingCycle === 'yearly' ? formatPrice(384000) : formatPrice(39999)}
                        </span>
                        <span className="text-xs text-slate-400 line-through">
                          {billingCycle === 'yearly' ? formatPrice(480000) : formatPrice(50000)}
                        </span>
                        <span className="text-xs text-slate-400">
                          {billingCycle === 'yearly' ? '/ year' : '/ month'}
                        </span>
                      </div>
                      <span className="text-[10.5px] text-purple-600 dark:text-purple-400 font-bold font-sans mt-0.5 block">
                        ₹384,000 / year (Discounted from ₹480,000 / year)
                      </span>
                    </div>

                    <div className="space-y-3 text-xs my-4">
                      <div>
                        <strong className="text-slate-900 dark:text-white text-[11.5px] block mb-1 font-mono uppercase text-purple-700 dark:text-purple-300">
                          Hiring Assistance:
                        </strong>
                        <ul className="space-y-1 text-slate-600 dark:text-slate-300 pl-1 text-[11px]">
                          <li>• Dedicated Recruiter Assistance</li>
                          <li>• Preferred Candidate Sharing</li>
                          <li>• Identifying Vendors & Coordination</li>
                          <li>• Screen Candidates & Schedule Interviews</li>
                          <li>• On-Boarding Assistance</li>
                        </ul>
                      </div>
                      <div>
                        <strong className="text-slate-900 dark:text-white text-[11.5px] block mb-1 font-mono uppercase text-blue-700 dark:text-blue-300">
                          Find Clients Features:
                        </strong>
                        <ul className="space-y-1 text-slate-600 dark:text-slate-300 pl-1 text-[11px]">
                          <li>• Dedicated Sales Assistant</li>
                          <li>• Preferred Lead Sharing & Qualification</li>
                          <li>• Client Coordination & Proposal Assistance</li>
                          <li>• Follow-up Support</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleChoosePlan('Bench Sales Enterprise', billingCycle === 'yearly' ? formatPrice(384000) : formatPrice(39999))}
                    className="w-full py-2.5 px-4 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs transition cursor-pointer text-center shadow-md"
                  >
                    Select Enterprise Plan
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}

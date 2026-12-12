import { useState } from 'react';
import { 
  CreditCard, 
  Users, 
  Check, 
  ShieldCheck, 
  Sparkles, 
  Download, 
  Plus, 
  Minus, 
  CheckCircle2, 
  ArrowRight,
  Receipt,
  HelpCircle,
  Clock,
  Layers,
  Building2,
  Briefcase,
  ExternalLink,
  Sliders,
  DollarSign
} from 'lucide-react';
import { INITIAL_SUBSCRIPTION_DATA } from '../data';
import PricingModal from './PricingModal';
import { resources } from '../api';
import { IntegrationPlaceholder } from '../ui';

interface EmployerSubscriptionProps {
  onNavigateToTeam?: () => void;
}

export default function EmployerSubscription({ onNavigateToTeam }: EmployerSubscriptionProps) {
  const [subData, setSubData] = useState(INITIAL_SUBSCRIPTION_DATA);
  const [seatsToAdd, setSeatsToAdd] = useState(3);
  const [isAddingSeats, setIsAddingSeats] = useState(false);
  const [isPricingModalOpen, setIsPricingModalOpen] = useState(false);
  const [pricingModalInitialRole, setPricingModalInitialRole] = useState<'Employer Admin' | 'Recruiter' | 'Bench Sales'>('Employer Admin');
  const [toastNotice, setToastNotice] = useState<string | null>(null);
  const [showStripeStub, setShowStripeStub] = useState(false);

  // In-page pricing view state
  const [inlineBillingCycle, setInlineBillingCycle] = useState<'monthly' | 'quarterly' | 'half_yearly' | 'yearly'>('yearly');
  const [inlineCurrency, setInlineCurrency] = useState<'INR' | 'USD'>('INR');

  const showToast = (msg: string) => {
    setToastNotice(msg);
    setTimeout(() => setToastNotice(null), 3500);
  };

  const formatPrice = (amountINR: number) => {
    if (amountINR === 0) return inlineCurrency === 'INR' ? '₹0' : '$0';
    if (inlineCurrency === 'USD') {
      const amountUSD = Math.round(amountINR / 85);
      return `$${amountUSD.toLocaleString()}`;
    }
    return `₹${amountINR.toLocaleString('en-IN')}`;
  };

  const handleConfirmAddSeats = () => {
    const newTotal = subData.totalSeats + seatsToAdd;
    const newAvail = subData.availableSeats + seatsToAdd;
    setSubData(prev => ({
      ...prev,
      totalSeats: newTotal,
      availableSeats: newAvail
    }));
    setIsAddingSeats(false);
    showToast(`Added ${seatsToAdd} new seats to your subscription! Total seats: ${newTotal}.`);
  };

  const handleDownloadInvoice = (invId: string) => {
    showToast(`Downloading receipt ${invId} (PDF)...`);
  };

  const handlePlanSelectedFromModal = (planName: string, billingPeriod: string, price: string) => {
    setSubData(prev => ({
      ...prev,
      planName,
      billingCycle: `${billingPeriod.toUpperCase()} BILLING`,
      price
    }));
    showToast(`Your subscription has been switched to ${planName} (${billingPeriod})!`);
  };

  const additionalCost = seatsToAdd * 89;

  return (
    <div className="w-full flex flex-col gap-6 animate-fade-in text-left" id="employer-subscription-root">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl sm:text-2xl font-bold font-sans tracking-tight text-slate-900 dark:text-white">
              Subscription & Seat Management
            </h2>
            <span className="text-[10px] bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 font-bold px-2 py-0.5 rounded-md border border-emerald-200 dark:border-emerald-800 font-mono">
              EMPLOYER ADMIN CONSOLE
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-sans">
            Manage company subscription tiers, allocate blended recruiter and bench sales seats, view invoicing, and compare pricing models.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {onNavigateToTeam && (
            <button 
              onClick={onNavigateToTeam}
              className="flex items-center gap-1.5 bg-slate-100 dark:bg-[#1A2C4E] hover:bg-slate-200 dark:hover:bg-[#1A2C4E]/80 text-slate-700 dark:text-slate-200 font-bold text-xs px-3.5 py-2 rounded-xl transition cursor-pointer"
            >
              <Users className="h-3.5 w-3.5 text-[#2445A6] dark:text-[#1DCBF2]" />
              Assign Seats in Team
            </button>
          )}

          <button
            onClick={() => {
              setPricingModalInitialRole('Employer Admin');
              setIsPricingModalOpen(true);
            }}
            className="flex items-center gap-1.5 bg-[#2445A6] hover:bg-[#1C388C] text-white font-bold text-xs px-4 py-2 rounded-xl shadow-xs transition cursor-pointer"
          >
            <Sliders className="h-3.5 w-3.5" />
            <span>Open Pricing Modal</span>
          </button>
        </div>
      </div>

      {/* Toast Notice */}
      {toastNotice && (
        <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs px-4 py-2.5 rounded-xl flex items-center justify-between animate-fade-in font-medium">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>{toastNotice}</span>
          </div>
          <button onClick={() => setToastNotice(null)} className="text-emerald-600 hover:text-emerald-900 text-[11px] font-bold">Dismiss</button>
        </div>
      )}

      {/* Top Banner: Current Plan Overview */}
      <div className="bg-gradient-to-r from-[#2445A6] via-[#1a388a] to-[#0A1630] text-white rounded-2xl p-6 shadow-md relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[10px] font-mono uppercase tracking-wider bg-white/20 text-white font-bold px-2 py-0.5 rounded">
              ACTIVE COMPANY TIER
            </span>
            <span className="text-xs text-cyan-300 font-medium">
              Renews {subData.renewalDate}
            </span>
          </div>
          <h3 className="text-2xl font-bold font-sans tracking-tight">
            {subData.planName}
          </h3>
          <p className="text-sm text-slate-200 mt-1 max-w-xl">
            Complete platform capabilities: Candidate Phone & AI Assessment Approvals, Bench Sales Hotlist Network, ATS Resume Studio, and Account Admin Client Portals.
          </p>
          <div className="flex items-baseline gap-2 mt-3">
            <span className="text-3xl font-extrabold font-mono">{subData.price}</span>
            <span className="text-xs text-slate-300 font-sans">({subData.billingCycle})</span>
          </div>
        </div>

        <div className="relative z-10 flex flex-col sm:flex-row md:flex-col gap-2 shrink-0">
          <button 
            onClick={() => setIsAddingSeats(true)}
            className="px-5 py-2.5 bg-white text-[#2445A6] hover:bg-slate-100 font-bold text-xs rounded-xl shadow-xs transition cursor-pointer flex items-center justify-center gap-1.5"
          >
            <Plus className="h-4 w-4" />
            Add More Seats
          </button>
          <button 
            onClick={() => {
              setPricingModalInitialRole('Employer Admin');
              setIsPricingModalOpen(true);
              setShowStripeStub(true);
              void resources.subscriptionCheckout('Growth').then((res) => {
                showToast(res.message || 'Stripe checkout stub ready');
              }).catch(() => showToast('Billing API unreachable'));
            }}
            className="px-5 py-2.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs rounded-xl transition cursor-pointer flex items-center justify-center gap-1.5"
          >
            <Sliders className="h-4 w-4" />
            Upgrade Plan Tier
          </button>
        </div>
        {showStripeStub && (
          <div className="relative z-10 mt-3 w-full">
            <IntegrationPlaceholder
              name="Stripe billing"
              description="Checkout hits the FastAPI payments stub. Set STRIPE_ENABLED when live keys are available."
              onDismiss={() => setShowStripeStub(false)}
            />
          </div>
        )}
      </div>

      {/* Seats Utilization Card */}
      <div className="bg-white dark:bg-[#0A1630] border border-slate-200 dark:border-[#1A2C4E] rounded-2xl p-5 shadow-xs flex flex-col gap-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white font-sans flex items-center gap-2">
              <Users className="h-4 w-4 text-[#2445A6] dark:text-[#1DCBF2]" />
              Team Seats Utilization & Capacity
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Seats are shared across Recruiters, Bench Sales Recruiters, Account Admins, and Hiring Managers.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-slate-900 dark:text-white font-mono">
              {subData.allocatedSeats} / {subData.totalSeats} Seats Used
            </span>
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-full font-mono">
              {subData.availableSeats} Available
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-100 dark:bg-[#1A2C4E] h-3.5 rounded-full overflow-hidden flex">
          <div 
            className="bg-emerald-500 h-full rounded-l-full transition-all duration-500"
            style={{ width: `${(subData.allocatedSeats / subData.totalSeats) * 100}%` }}
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          <div className="bg-slate-50 dark:bg-[#070B19] p-3 rounded-xl border border-slate-200 dark:border-[#1A2C4E]">
            <span className="text-[10px] font-mono text-slate-400 block mb-1">Recruiters</span>
            <span className="text-base font-bold text-slate-900 dark:text-white font-mono">5 Seats</span>
          </div>
          <div className="bg-slate-50 dark:bg-[#070B19] p-3 rounded-xl border border-slate-200 dark:border-[#1A2C4E]">
            <span className="text-[10px] font-mono text-slate-400 block mb-1">Bench Sales</span>
            <span className="text-base font-bold text-slate-900 dark:text-white font-mono">4 Seats</span>
          </div>
          <div className="bg-slate-50 dark:bg-[#070B19] p-3 rounded-xl border border-slate-200 dark:border-[#1A2C4E]">
            <span className="text-[10px] font-mono text-slate-400 block mb-1">Account Admins</span>
            <span className="text-base font-bold text-slate-900 dark:text-white font-mono">2 Seats</span>
          </div>
          <div className="bg-slate-50 dark:bg-[#070B19] p-3 rounded-xl border border-slate-200 dark:border-[#1A2C4E]">
            <span className="text-[10px] font-mono text-slate-400 block mb-1">Employer Admins</span>
            <span className="text-base font-bold text-slate-900 dark:text-white font-mono">1 Seat</span>
          </div>
        </div>
      </div>

      {/* Available Plans Catalog for Employer Admin */}
      <div className="bg-white dark:bg-[#0A1630] border border-slate-200 dark:border-[#1A2C4E] rounded-2xl p-6 shadow-xs flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-[#1A2C4E] pb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Layers className="h-4 w-4 text-[#2445A6] dark:text-[#1DCBF2]" />
              <span>Available Staffing Team Bundles (Recruiter + Bench Sales)</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Choose the package tailored for your agency size. Save 20% on annual billing.
            </p>
          </div>

          {/* Currency & Frequency Toggle for Inline View */}
          <div className="flex items-center gap-2 flex-wrap">
            <div className="bg-slate-100 dark:bg-[#1A2C4E] p-0.5 rounded-lg flex items-center text-xs">
              <button
                onClick={() => setInlineCurrency('INR')}
                className={`px-2 py-0.5 rounded font-bold transition ${inlineCurrency === 'INR' ? 'bg-white dark:bg-[#0A1630] text-slate-900 dark:text-white shadow-2xs' : 'text-slate-500'}`}
              >
                ₹ INR
              </button>
              <button
                onClick={() => setInlineCurrency('USD')}
                className={`px-2 py-0.5 rounded font-bold transition ${inlineCurrency === 'USD' ? 'bg-white dark:bg-[#0A1630] text-slate-900 dark:text-white shadow-2xs' : 'text-slate-500'}`}
              >
                $ USD
              </button>
            </div>

            <div className="bg-slate-100 dark:bg-[#1A2C4E] p-0.5 rounded-lg flex items-center text-xs">
              <button
                onClick={() => setInlineBillingCycle('monthly')}
                className={`px-2.5 py-0.5 rounded font-bold transition ${inlineBillingCycle === 'monthly' ? 'bg-white dark:bg-[#0A1630] text-slate-900 dark:text-white shadow-2xs' : 'text-slate-500'}`}
              >
                Monthly
              </button>
              <button
                onClick={() => setInlineBillingCycle('yearly')}
                className={`px-2.5 py-0.5 rounded font-bold transition flex items-center gap-1 ${inlineBillingCycle === 'yearly' ? 'bg-[#2445A6] text-white shadow-2xs' : 'text-slate-700 dark:text-slate-300'}`}
              >
                <span>Yearly</span>
                <span className="text-[8.5px] bg-emerald-500 text-white font-mono px-1 rounded font-black">20% OFF</span>
              </button>
            </div>
          </div>
        </div>

        {/* 3 Bundles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Starter Team (5 Seats) */}
          <div className="p-5 rounded-2xl border border-slate-200 dark:border-[#1A2C4E] bg-slate-50/50 dark:bg-[#070B19] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[10.5px] font-mono font-bold uppercase text-slate-400">Emerging Agency</span>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-slate-200 dark:bg-[#1A2C4E] text-slate-700 dark:text-slate-300">
                  5 Seats
                </span>
              </div>
              <h4 className="text-base font-bold text-slate-900 dark:text-white">Starter Team</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Up to 5 blended recruiter and bench sales members.
              </p>

              <div className="mt-4 pb-3 border-b border-slate-200 dark:border-[#1A2C4E]">
                <div className="text-2xl font-bold font-mono text-slate-900 dark:text-white">
                  {inlineBillingCycle === 'yearly' ? formatPrice(52000) : formatPrice(5499)}
                  <span className="text-xs text-slate-400 font-normal">
                    {inlineBillingCycle === 'yearly' ? ' / yr' : ' / mo'}
                  </span>
                </div>
              </div>

              <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-2 my-4">
                <li className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                  <span>5 Blended Seats (Recruiters + Bench)</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                  <span>10,000 candidate adds / month</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                  <span>Admin Candidate Phone & AI Assessment Gate</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                  <span>REST API & Webhooks</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => handlePlanSelectedFromModal('Starter Team (5 Seats)', inlineBillingCycle, inlineBillingCycle === 'yearly' ? formatPrice(52000) : formatPrice(5499))}
              className="w-full py-2 rounded-xl bg-slate-200 dark:bg-[#1A2C4E] hover:bg-slate-300 dark:hover:bg-[#1A2C4E]/80 text-slate-800 dark:text-slate-200 text-xs font-bold transition cursor-pointer"
            >
              Switch to 5-Seat Bundle
            </button>
          </div>

          {/* Growth Team (10 Seats - Current) */}
          <div className="p-5 rounded-2xl border-2 border-blue-500 bg-white dark:bg-[#070B19] shadow-md flex flex-col justify-between relative">
            <div className="absolute -top-2.5 right-4 bg-blue-600 text-white font-mono text-[9px] font-black px-2.5 py-0.5 rounded-full uppercase">
              Current Active Plan
            </div>
            <div>
              <div className="flex items-center justify-between mb-1.5 pt-1">
                <span className="text-[10.5px] font-mono font-bold uppercase text-blue-600 dark:text-cyan-400">Growing Firm</span>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-cyan-300">
                  10 Seats
                </span>
              </div>
              <h4 className="text-base font-bold text-slate-900 dark:text-white">Growth Team</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                For established agencies expanding recruiter sourcing & bench hotlists.
              </p>

              <div className="mt-4 pb-3 border-b border-slate-200 dark:border-[#1A2C4E]">
                <div className="text-2xl font-bold font-mono text-blue-600 dark:text-cyan-400">
                  {inlineBillingCycle === 'yearly' ? formatPrice(95000) : formatPrice(9999)}
                  <span className="text-xs text-slate-400 font-normal">
                    {inlineBillingCycle === 'yearly' ? ' / yr' : ' / mo'}
                  </span>
                </div>
              </div>

              <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-2 my-4">
                <li className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                  <span>10 Blended Seats (e.g. 6 Recr, 4 Bench)</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                  <span>20,000 candidate adds / month</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                  <span>100 direct client inquiries / month</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                  <span>Dedicated priority submittal matching</span>
                </li>
              </ul>
            </div>

            <div className="w-full py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-xs font-bold text-center border border-emerald-200 dark:border-emerald-800">
              ✓ Active Company Plan
            </div>
          </div>

          {/* Enterprise Team */}
          <div className="p-5 rounded-2xl border border-slate-200 dark:border-[#1A2C4E] bg-slate-50/50 dark:bg-[#070B19] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[10.5px] font-mono font-bold uppercase text-purple-600 dark:text-purple-400">Enterprise High-Scale</span>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-purple-100 dark:bg-purple-900/60 text-purple-700 dark:text-purple-300">
                  Unlimited
                </span>
              </div>
              <h4 className="text-base font-bold text-slate-900 dark:text-white">Enterprise Agency</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Custom seats, Net-30 billing, and dedicated account management.
              </p>

              <div className="mt-4 pb-3 border-b border-slate-200 dark:border-[#1A2C4E]">
                <div className="text-2xl font-bold font-mono text-purple-600 dark:text-purple-400">
                  {inlineBillingCycle === 'yearly' ? formatPrice(240000) : formatPrice(24999)}
                  <span className="text-xs text-slate-400 font-normal">
                    {inlineBillingCycle === 'yearly' ? ' / yr' : ' / mo'}
                  </span>
                </div>
              </div>

              <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-2 my-4">
                <li className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                  <span>Unlimited Seats & Dedicated Account Mgr</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                  <span>Unlimited candidate storage & parsing</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                  <span>Consolidated invoicing & Net-30/45 terms</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                  <span>Priority Right-To-Represent (RTR) SLA</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => {
                setPricingModalInitialRole('Employer Admin');
                setIsPricingModalOpen(true);
              }}
              className="w-full py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold transition cursor-pointer"
            >
              Contact for Enterprise Upgrade
            </button>
          </div>
        </div>

        {/* Explore Solo Recruiter & Bench Sales Specific Plans button */}
        <div className="p-4 bg-blue-50/50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/40 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h5 className="text-xs font-bold text-slate-900 dark:text-white">
              Need individual Recruiter ATS or standalone Bench Sales hotlist plans?
            </h5>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              Explore the Solo Recruiter Free Plan (₹0) and Bench Sales Marketing Suite in our interactive calculator.
            </p>
          </div>
          <button
            onClick={() => {
              setPricingModalInitialRole('Recruiter');
              setIsPricingModalOpen(true);
            }}
            className="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition cursor-pointer whitespace-nowrap shrink-0"
          >
            Launch Interactive Calculator →
          </button>
        </div>
      </div>

      {/* Features & Invoices Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Features list */}
        <div className="bg-white dark:bg-[#0A1630] border border-slate-200 dark:border-[#1A2C4E] rounded-2xl p-5 shadow-xs flex flex-col gap-3">
          <h4 className="text-sm font-bold text-slate-900 dark:text-white font-sans flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[#2445A6] dark:text-[#1DCBF2]" />
            Included in Your Active Plan
          </h4>

          <div className="flex flex-col gap-2.5 mt-1">
            {subData.features.map((feat, i) => (
              <div key={i} className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                <div className="h-4 w-4 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="h-2.5 w-2.5 stroke-[3]" />
                </div>
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Payment & Invoices */}
        <div className="bg-white dark:bg-[#0A1630] border border-slate-200 dark:border-[#1A2C4E] rounded-2xl p-5 shadow-xs flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white font-sans flex items-center gap-2">
              <Receipt className="h-4 w-4 text-[#2445A6] dark:text-[#1DCBF2]" />
              Invoices & Billing Method
            </h4>
            <div className="flex items-center gap-1.5 text-xs font-mono text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-[#1A2C4E] px-2 py-0.5 rounded-lg">
              <CreditCard className="h-3.5 w-3.5 text-[#2445A6]" />
              <span>{subData.paymentMethod.cardBrand} •••• {subData.paymentMethod.last4}</span>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            {subData.invoices.map(inv => (
              <div 
                key={inv.id}
                className="flex items-center justify-between p-2.5 bg-slate-50 dark:bg-[#070B19] border border-slate-200 dark:border-[#1A2C4E] rounded-xl text-xs"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold font-mono text-slate-900 dark:text-white">{inv.id}</span>
                    <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-1.5 py-0.2 rounded font-mono">
                      {inv.status}
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-400 block font-mono">{inv.period}</span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-mono font-bold text-slate-900 dark:text-white">{inv.amount}</span>
                  <button 
                    onClick={() => handleDownloadInvoice(inv.id)}
                    className="p-1.5 text-slate-500 hover:text-slate-900 dark:hover:text-white rounded-lg hover:bg-slate-200 dark:hover:bg-[#1A2C4E] transition cursor-pointer"
                    title="Download Receipt"
                  >
                    <Download className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Add Seats Modal */}
      {isAddingSeats && (
        <div 
          className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/60 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto animate-fade-in"
          onClick={() => setIsAddingSeats(false)}
        >
          <div 
            className="bg-white dark:bg-[#0A1630] border border-slate-200 dark:border-[#1A2C4E] rounded-2xl w-full max-w-md shadow-2xl p-5 flex flex-col gap-4 text-left transition-colors duration-250 my-auto"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-[#1A2C4E] pb-3">
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-[#2445A6] dark:text-[#1DCBF2]" />
                <h3 className="text-base font-bold text-slate-900 dark:text-white font-sans">
                  Add Team Seats
                </h3>
              </div>
              <button onClick={() => setIsAddingSeats(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                &times;
              </button>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400 font-sans">
              Add extra team seats for Recruiters, Bench Sales, or Account Admins. Prorated immediately to your active billing cycle.
            </p>

            <div className="flex items-center justify-center gap-4 py-4 bg-slate-50 dark:bg-[#070B19] rounded-xl border border-slate-200 dark:border-[#1A2C4E]">
              <button 
                onClick={() => setSeatsToAdd(Math.max(1, seatsToAdd - 1))}
                className="h-8 w-8 rounded-lg bg-white dark:bg-[#0A1630] border border-slate-300 dark:border-[#1A2C4E] flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100 cursor-pointer"
              >
                <Minus className="h-4 w-4" />
              </button>

              <div className="text-center">
                <span className="text-2xl font-bold font-mono text-slate-900 dark:text-white block">
                  +{seatsToAdd}
                </span>
                <span className="text-[10px] font-mono text-slate-400 uppercase">Seats to Add</span>
              </div>

              <button 
                onClick={() => setSeatsToAdd(seatsToAdd + 1)}
                className="h-8 w-8 rounded-lg bg-white dark:bg-[#0A1630] border border-slate-300 dark:border-[#1A2C4E] flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100 cursor-pointer"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-center justify-between text-xs font-mono p-3 bg-blue-50/50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/40 rounded-xl">
              <span className="text-slate-600 dark:text-slate-300">Prorated Monthly Cost:</span>
              <span className="font-bold text-[#2445A6] dark:text-[#1DCBF2] text-sm">+${additionalCost}/mo</span>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-200 dark:border-[#1A2C4E]">
              <button 
                onClick={() => setIsAddingSeats(false)}
                className="px-4 py-2 text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-white"
              >
                Cancel
              </button>
              <button 
                onClick={handleConfirmAddSeats}
                className="px-4 py-2 bg-[#2445A6] hover:bg-[#1C388C] text-white text-xs font-bold rounded-xl transition cursor-pointer shadow-xs flex items-center gap-1.5"
              >
                <Check className="h-4 w-4" />
                Confirm & Add {seatsToAdd} Seats
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Global Interactive Pricing Modal */}
      <PricingModal
        isOpen={isPricingModalOpen}
        onClose={() => setIsPricingModalOpen(false)}
        initialRole={pricingModalInitialRole}
        onSelectPlan={handlePlanSelectedFromModal}
      />
    </div>
  );
}

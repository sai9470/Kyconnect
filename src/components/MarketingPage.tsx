import { ArrowRight, CheckCircle2, Sparkles, Users, MessageSquare, ShieldCheck, Zap, Award, Star, TrendingUp, ChevronRight, Briefcase } from 'lucide-react';

interface MarketingPageProps {
  onOpenSignUp: () => void;
  onOpenLogin: () => void;
}

export default function MarketingPage({ onOpenSignUp, onOpenLogin }: MarketingPageProps) {
  return (
    <div className="w-full text-left" id="marketing-container">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-14 sm:py-20 lg:py-24" id="hero-section">
        {/* Ambient Glows */}
        <div className="absolute top-0 right-1/4 h-80 w-80 bg-blue-400/10 dark:bg-blue-600/5 rounded-full blur-3xl pointer-events-none select-none" />
        <div className="absolute bottom-10 left-10 h-72 w-72 bg-indigo-400/10 dark:bg-indigo-600/5 rounded-full blur-3xl pointer-events-none select-none" />

        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Copy */}
          <div className="lg:col-span-7 space-y-6" id="hero-copy-wrapper">
            <span className="inline-flex items-center gap-1.5 bg-blue-50 dark:bg-blue-950/40 border border-blue-100/50 dark:border-blue-900/40 text-blue-800 dark:text-blue-300 text-[11px] font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider select-none animate-pulse">
              <Sparkles className="h-3.5 w-3.5 text-amber-500 fill-amber-500" />
              The Next-Gen B2B Staffing Exchange
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display leading-[1.1] tracking-tight text-gray-900 dark:text-white">
              Match Hotlists & Requirements <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">Instantly.</span>
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-gray-550 dark:text-gray-450 leading-relaxed font-sans max-w-2xl">
              Kyconnect connects prime Bench Sales Specialists with verified recruiters. Broadcast available bench talent, discover active direct requirements, and initiate instant secure chat without intermediaries or endless spreadsheets.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-2" id="hero-cta-buttons">
              <button
                onClick={onOpenSignUp}
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-sm px-6 py-3.5 rounded-xl transition-all duration-150 cursor-pointer shadow-md shadow-blue-500/15 hover:scale-[1.01]"
                id="hero-primary-signup-btn"
              >
                Get Started for Free
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={onOpenLogin}
                className="flex items-center justify-center gap-2 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 text-gray-700 dark:text-gray-300 font-semibold text-sm px-6 py-3.5 rounded-xl hover:bg-gray-55 dark:hover:bg-slate-850/80 transition cursor-pointer"
                id="hero-secondary-login-btn"
              >
                Sign In with LinkedIn
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-4 w-4 fill-[#0A66C2]">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </button>
            </div>

            {/* Quick trust checklist */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-4 text-xs font-medium text-gray-500 dark:text-gray-450 select-none">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-blue-600" />
                Vetted LinkedIn Accounts
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-blue-600" />
                Zero Personal Email Spam
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-blue-600" />
                No Commissions or Fees
              </span>
            </div>
          </div>

          {/* Right Column: Visual Live Interactive Mockup Frame */}
          <div className="lg:col-span-5 relative" id="hero-graphic-wrapper">
            <div className="relative bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-3xl p-5 shadow-2xl dark:shadow-slate-950/50 animate-fade-in select-none">
              {/* Card Header mockup */}
              <div className="flex items-center justify-between border-b border-gray-50 dark:border-slate-800/60 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[10px] uppercase tracking-wider font-mono text-gray-400 dark:text-gray-550 font-bold">Vetted Bench Channel</span>
                </div>
                <span className="bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-400 text-[9px] font-bold px-2 py-0.5 rounded-full">ACTIVE MATCHES</span>
              </div>

              {/* Dynamic Candidate Box Mockup */}
              <div className="bg-gray-50/50 dark:bg-slate-950/45 border border-gray-100 dark:border-slate-850 rounded-2xl p-4 space-y-3 relative hover:scale-[1.01] transition-all">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="bg-blue-100/75 dark:bg-blue-950/50 text-blue-800 dark:text-blue-300 text-[9px] font-extrabold px-2 py-0.5 rounded">H1B / GREEN CARD</span>
                    <h3 className="text-sm font-bold font-display text-gray-900 dark:text-white mt-1.5">AWS Kubernetes Solutions Architect</h3>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-mono font-bold text-gray-900 dark:text-white">12 yrs XP</span>
                    <p className="text-[9px] text-gray-400">Atlanta, GA</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1">
                  {['AWS EKS', 'Docker', 'Terraform', 'Java/Go', 'Istio Mesh'].map(s => (
                    <span key={s} className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 text-[9.5px] text-gray-550 dark:text-gray-400 px-2 py-0.5 rounded-lg font-medium">{s}</span>
                  ))}
                </div>

                <div className="flex items-center justify-between border-t border-gray-100/60 dark:border-slate-800/50 pt-3 mt-2">
                  <div className="flex items-center gap-2">
                    <div className="h-6 w-6 rounded bg-amber-500 text-white font-bold text-[10px] flex items-center justify-center">N</div>
                    <div className="text-left leading-none">
                      <p className="text-[10px] font-bold text-gray-800 dark:text-gray-200">Surendra Kumar</p>
                      <span className="text-[8px] text-gray-400">NexGen TechSol (Bench Sales)</span>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                    <Zap className="h-3 w-3 fill-emerald-500" />
                    98.4% Match
                  </span>
                </div>
              </div>

              {/* Recruiter requirements matching simulation */}
              <div className="mt-4 bg-indigo-50/20 dark:bg-indigo-950/10 border border-indigo-100/35 dark:border-indigo-900/30 rounded-2xl p-3.5 text-left">
                <div className="flex items-center gap-2 mb-2">
                  <ShieldCheck className="h-4 w-4 text-indigo-500" />
                  <span className="text-[10px] font-bold text-indigo-900 dark:text-indigo-400">Direct Recruiter Requirement matched</span>
                </div>
                <p className="text-[11px] text-indigo-950/80 dark:text-indigo-300 leading-relaxed font-sans">
                  "Need AWS Architect with EKS/Terraform ASAP. Remote / Contract-to-hire. Core vendor status required."
                </p>
                <div className="flex items-center justify-between mt-3 text-[10px] select-none text-gray-400">
                  <span>Apex Staffing Corp.</span>
                  <span className="bg-indigo-600 text-white font-semibold px-2 py-0.5 rounded-md text-[8.5px]">Direct Chat Open</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Statistics */}
      <section className="py-10 bg-white dark:bg-slate-900 border-y border-gray-100 dark:border-slate-800/60" id="stats-section">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="space-y-1">
              <p className="text-3xl sm:text-4xl font-extrabold font-display text-blue-600 dark:text-blue-400">14,250+</p>
              <p className="text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Vetted Bench Profiles</p>
            </div>
            <div className="space-y-1">
              <p className="text-3xl sm:text-4xl font-extrabold font-display text-blue-600 dark:text-blue-400">1,200+</p>
              <p className="text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Active US Recruiters</p>
            </div>
            <div className="space-y-1">
              <p className="text-3xl sm:text-4xl font-extrabold font-display text-blue-600 dark:text-blue-400">99.2%</p>
              <p className="text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Vetted Domain Rate</p>
            </div>
            <div className="space-y-1">
              <p className="text-3xl sm:text-4xl font-extrabold font-display text-blue-600 dark:text-blue-400">4 Hours</p>
              <p className="text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Avg Response Time</p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Features Bento Grid */}
      <section className="py-16 sm:py-24" id="features-section">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl font-extrabold font-display tracking-tight text-gray-900 dark:text-white">
              Why Staffing Leaders Choose Kyconnect
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-450 mt-3 font-sans">
              Streamline candidate marketing and requirement matching in one centralized platform built specifically for modern staffing ecosystems.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-3xl p-6 hover:shadow-xl hover:shadow-blue-500/5 transition duration-200">
              <div className="h-10 w-10 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-450 rounded-xl flex items-center justify-center mb-5 select-none">
                <Zap className="h-5 w-5 fill-blue-500/20" />
              </div>
              <h3 className="text-base font-bold text-gray-900 dark:text-white font-display">Instant Bench Marketing</h3>
              <p className="text-xs text-gray-550 dark:text-gray-450 mt-2.5 leading-relaxed">
                Stop emailing CSV files. Upload your active consultants and let Kyconnect automatically index and match them to active recruiter demands.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-3xl p-6 hover:shadow-xl hover:shadow-indigo-500/5 transition duration-200">
              <div className="h-10 w-10 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-450 rounded-xl flex items-center justify-center mb-5 select-none">
                <MessageSquare className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-gray-900 dark:text-white font-display">Direct Secure Communication</h3>
              <p className="text-xs text-gray-550 dark:text-gray-450 mt-2.5 leading-relaxed">
                Connect and chat instantly with the direct authorized bench marketing specialist. Eliminate middlemen, sub-tier markup, and lost contacts.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-3xl p-6 hover:shadow-xl hover:shadow-amber-500/5 transition duration-200">
              <div className="h-10 w-10 bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-450 rounded-xl flex items-center justify-center mb-5 select-none">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-gray-900 dark:text-white font-display">Vetted B2B Registry Only</h3>
              <p className="text-xs text-gray-550 dark:text-gray-450 mt-2.5 leading-relaxed">
                We strictly enforce EIN registry, corporate domain screening, and LinkedIn cross-verification to prevent spam and preserve high-trust interactions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Role-Specific Journeys (For Bench, Recruiters, Seekers) */}
      <section className="py-14 sm:py-20 bg-slate-50 dark:bg-slate-950/40 border-y border-gray-100 dark:border-slate-900/40" id="role-journeys">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-2xl sm:text-3xl font-extrabold font-display tracking-tight text-gray-900 dark:text-white">
              Tailored for Every Staffing Professional
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-450 mt-2 font-sans">
              Choose your profile type during registration to access custom tool suites built for your goals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Column 1: Bench Sales */}
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 bg-amber-50 dark:bg-amber-950/30 text-amber-800 dark:text-amber-400 text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                <Briefcase className="h-3 w-3" />
                Bench Sales Specialist
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white font-display">Maximize Bench Utilization</h3>
              <ul className="space-y-2.5 text-xs text-gray-550 dark:text-gray-455 font-sans">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-amber-550 shrink-0 mt-0.5" />
                  <span>Broadcast hotlists directly to tier-1 vendor lists</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-amber-550 shrink-0 mt-0.5" />
                  <span>Receive smart notifications when requirements match skills</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-amber-550 shrink-0 mt-0.5" />
                  <span>Chat directly with vetted client-facing staffing leads</span>
                </li>
              </ul>
            </div>

            {/* Column 2: Recruiter */}
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 bg-blue-50 dark:bg-blue-950/30 text-blue-800 dark:text-blue-400 text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                <Award className="h-3 w-3" />
                US IT Technical Recruiter
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white font-display">Source Candidates Instantly</h3>
              <ul className="space-y-2.5 text-xs text-gray-550 dark:text-gray-455 font-sans">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>Access vetted bench consultants with full visa and exp stats</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>Post active job orders to prompt immediate bench applications</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>Bypass generic aggregators and chat with verified owners</span>
                </li>
              </ul>
            </div>

            {/* Column 3: Job Seeker */}
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 bg-purple-50 dark:bg-purple-950/30 text-purple-800 dark:text-purple-400 text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                <Users className="h-3 w-3" />
                Job Seeker / Candidate
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white font-display">Accelerate Your Search</h3>
              <ul className="space-y-2.5 text-xs text-gray-550 dark:text-gray-455 font-sans">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-purple-600 shrink-0 mt-0.5" />
                  <span>Complete your visual profile passport with skill certifications</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-purple-600 shrink-0 mt-0.5" />
                  <span>Auto-authorize bench sales agents to market your profile</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-purple-600 shrink-0 mt-0.5" />
                  <span>View live recruiter requirement views and assessment matches</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Vetted Testimonials Section */}
      <section className="py-16 sm:py-24" id="testimonials-section">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-2xl sm:text-3xl font-extrabold font-display tracking-tight text-gray-900 dark:text-white">
              Vetted Testimonials From Vetted Staffing Leaders
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-450 mt-2 font-sans">
              Hear from actual bench owners, recruiters, and managers matching talent everyday on Kyconnect.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Testimonial 1 */}
            <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-3xl p-6 text-left flex flex-col justify-between shadow-xs relative">
              <div className="space-y-4">
                <div className="flex gap-1 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-500 stroke-none" />
                  ))}
                </div>
                <p className="text-xs text-gray-650 dark:text-gray-350 italic leading-relaxed">
                  "Kyconnect revolutionized our bench marketing cycle. We cleared a hotlist of 14 senior developers within a month. Having recruiter-verified direct channels avoids all tier-2 broker noise."
                </p>
              </div>
              <div className="flex items-center gap-3 pt-6 border-t border-gray-50 dark:border-slate-850 mt-5">
                <div className="h-8 w-8 rounded bg-gradient-to-tr from-amber-500 to-orange-500 text-white font-bold text-xs flex items-center justify-center">
                  NK
                </div>
                <div className="leading-none text-left">
                  <p className="text-xs font-bold text-gray-900 dark:text-white">Naman K. Shah</p>
                  <span className="text-[10px] text-gray-400 font-medium">VP Global Sales, NexaCorp Technologies</span>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-3xl p-6 text-left flex flex-col justify-between shadow-xs relative">
              <div className="space-y-4">
                <div className="flex gap-1 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-500 stroke-none" />
                  ))}
                </div>
                <p className="text-xs text-gray-650 dark:text-gray-350 italic leading-relaxed">
                  "Direct-to-bench owner access cuts down our search cycles by 80%. We no longer deal with third-party brokers. Perfect for tier-1 vendor requirements!"
                </p>
              </div>
              <div className="flex items-center gap-3 pt-6 border-t border-gray-50 dark:border-slate-850 mt-5">
                <div className="h-8 w-8 rounded bg-gradient-to-tr from-blue-500 to-indigo-500 text-white font-bold text-xs flex items-center justify-center">
                  SJ
                </div>
                <div className="leading-none text-left">
                  <p className="text-xs font-bold text-gray-900 dark:text-white">Sarah Jenkins</p>
                  <span className="text-[10px] text-gray-400 font-medium">Lead Recruiter, Apex Systems Inc</span>
                </div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-3xl p-6 text-left flex flex-col justify-between shadow-xs relative">
              <div className="space-y-4">
                <div className="flex gap-1 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-500 stroke-none" />
                  ))}
                </div>
                <p className="text-xs text-gray-650 dark:text-gray-350 italic leading-relaxed">
                  "The candidate matching index is incredibly precise. I uploaded our hotlist, and within hours, we had 4 active recruiters initiating chats directly. Simply flawless."
                </p>
              </div>
              <div className="flex items-center gap-3 pt-6 border-t border-gray-50 dark:border-slate-850 mt-5">
                <div className="h-8 w-8 rounded bg-gradient-to-tr from-purple-500 to-indigo-500 text-white font-bold text-xs flex items-center justify-center">
                  RK
                </div>
                <div className="leading-none text-left">
                  <p className="text-xs font-bold text-gray-900 dark:text-white">Rajesh Khanna</p>
                  <span className="text-[10px] text-gray-400 font-medium">Head of Bench Sales, TechSol B2B</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-14" id="marketing-cta-banner">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-indigo-700 text-white rounded-3xl p-8 sm:p-12 text-center shadow-xl shadow-blue-600/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 h-40 w-40 bg-white/5 rounded-full blur-2xl translate-x-12 -translate-y-12 pointer-events-none select-none" />
            <div className="absolute bottom-0 left-0 h-40 w-40 bg-indigo-500/15 rounded-full blur-2xl -translate-x-12 translate-y-12 pointer-events-none select-none" />

            <div className="relative max-w-2xl mx-auto space-y-6">
              <span className="inline-flex items-center gap-1 bg-white/10 text-blue-100 text-[10px] font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider select-none">
                <Sparkles className="h-3 w-3 text-amber-300 fill-amber-300" />
                Join the Network Today
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold font-display leading-tight tracking-tight">
                Unlock Complete Candidate Bench Access Now
              </h2>
              <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed font-sans">
                Sign up with LinkedIn or complete manual verification to start matching with premium talent and posting live hotlists.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                <button
                  onClick={onOpenSignUp}
                  className="flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-blue-900 text-xs font-bold px-6 py-3.5 rounded-xl transition cursor-pointer shadow-md shadow-black/5"
                  id="cta-linkedin-btn"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-4.5 w-4.5 fill-[#0A66C2]">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                  Sign In with LinkedIn
                </button>
                <button
                  onClick={onOpenSignUp}
                  className="flex items-center justify-center bg-transparent border border-white/30 hover:border-white/60 text-white text-xs font-semibold px-6 py-3.5 rounded-xl transition cursor-pointer"
                  id="cta-manual-btn"
                >
                  Register Manually
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

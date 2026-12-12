import { useState } from 'react';
import { Search, Bell, ChevronDown, Award, Briefcase, Settings, LogOut, Check, Menu, X, Sun, Moon, User, Sparkles, ShieldCheck, Users, UserCheck, CreditCard, Building2 } from 'lucide-react';
import { ActiveTab, AuthView, UserRole, SeekerSignupType } from '../types';

interface HeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  connectionsCount: number;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  currentRole: UserRole;
  setCurrentRole: (role: UserRole) => void;
  onOpenSignUp: () => void;
  isLoggedIn: boolean;
  onSignOut: () => void;
  onLoginClick: () => void;
  authView?: AuthView;
  setAuthView?: (view: AuthView) => void;
  seekerSignupType?: SeekerSignupType;
  setSeekerSignupType?: (type: SeekerSignupType) => void;
  onOpenAccountSettings?: () => void;
}

export default function Header({
  activeTab,
  setActiveTab,
  searchTerm,
  setSearchTerm,
  connectionsCount,
  mobileMenuOpen,
  setMobileMenuOpen,
  theme,
  setTheme,
  currentRole,
  setCurrentRole,
  onOpenSignUp,
  isLoggedIn,
  onSignOut,
  onLoginClick,
  authView,
  setAuthView,
  seekerSignupType = 'own',
  setSeekerSignupType,
  onOpenAccountSettings,
}: HeaderProps) {
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 dark:border-[#1A2C4E] bg-white/95 dark:bg-[#070B19]/95 backdrop-blur-md px-4 sm:px-6 py-2.5 shadow-sm transition-colors duration-250" id="header-main">
      <div className="flex w-full items-center justify-between gap-4">
        {/* Logo and Brand with Hamburger Toggle */}
        <div className="flex items-center gap-4 lg:gap-6">
          {isLoggedIn && (
            <button 
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 dark:bg-[#0A1630] border border-slate-200 dark:border-[#1A2C4E] hover:bg-slate-100 dark:hover:bg-[#1A2C4E] transition lg:hidden cursor-pointer"
              id="mobile-burger-menu-btn"
              title="Toggle Menu"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5 text-slate-700 dark:text-slate-300 animate-slide-in" />
              ) : (
                <Menu className="h-5 w-5 text-slate-700 dark:text-slate-300" />
              )}
            </button>
          )}

          <div 
            className="flex items-center gap-2 cursor-pointer group" 
            onClick={() => {
              if (isLoggedIn) {
                setActiveTab('home');
              } else if (setAuthView) {
                setAuthView('landing');
              }
              setMobileMenuOpen(false);
            }}
            id="brand-logo"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2445A6] text-white shadow-md shadow-[#2445A6]/20 transform transition group-hover:scale-105">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 932.18 829.95" className="h-6 w-6" fill="currentColor">
                <g id="Layer_2" data-name="Layer 2">
                  <g id="Layer_1-2" data-name="Layer 1">
                    <path d="M932,8.66a16.85,16.85,0,0,0-5.48,5.58A176.62,176.62,0,0,1,868.31,68C841.84,83.18,813,90,782.69,90.91c-20.88.62-41.83.1-62.64,1.62-40.8,3-70.17,23.6-88,60.34-2.29,4.71-3.6,9.89-5.36,14.85l1.66.87c3.22-2.85,6.41-5.74,9.67-8.54,16.15-13.87,34-24.15,55.62-26.82,18-2.23,28.21,8.12,24.3,25.8a66,66,0,0,1-8.81,21.49c-12.07,18.41-24.2,36.89-37.85,54.12-36.62,46.23-78.14,87.25-130.55,115.76-29.3,15.94-60,28.5-93.79,29.74-55.3,2.05-104.6-16.34-147.79-49.69-35-27-54.85-63.32-54.43-108.62.29-32.69,13.76-60.42,34.57-85,1.33-1.56,2.57-3.19,3.86-4.78-20.09,9.26-36.77,22.42-51.3,38.24-41.4,45.06-51.43,96.71-30.33,153.8,12.69,34.32,37.21,59.68,66.84,80.34,33.95,23.67,71.85,39.66,109.48,56.28,46,20.32,92.11,40.4,137.28,62.42,29.78,14.51,56.86,33.72,79.16,58.86,40.58,45.71,46.69,110.91,15.08,163.17-18.08,29.9-43.54,51.83-74.26,68-2.19,1.15-4.36,2.33-6.55,3.5a3.6,3.6,0,0,0,3.28.78c63-16.77,118.56-46.24,161-96.69,37.13-44.13,53-94.9,42.37-152.54a147.49,147.49,0,0,0-19.83-51.07c-3.16-5.13-6.61-3.23-10.6-2-4.19,1.28-4.2,3.89-3.53,7.51,1.65,8.78,3.36,17.6,4.26,26.48,2,20,.77,39.8-7,60.61-.78-3.32-1.29-4.85-1.48-6.41-2.25-18.32-8.77-35.1-18.19-50.85-17.23-28.83-41.52-50.59-69.35-68.75-32.64-21.29-67.75-37.79-103.5-53-2.18-.93-4.3-2-7.7-3.55,3.28-1.18,5-1.81,6.68-2.4,38.73-13.18,75.21-31,108.29-55.09,82.9-60.47,146.63-137.6,196.39-226.8a18,18,0,0,1,8.36-7.16c9.73-4.07,20.08-6.73,29.65-11.09C894.7,103.12,923.07,66.87,932,15.72,932.39,13.43,932,11,932,8.66Z" />
                    <path d="M299.81,611.56c3.7-6.21,8.29-9.55,15.59-10.79a152,152,0,0,0,53.74-20.58c28.8-17.55,49.13-41.8,58.26-74.68.76-2.76.75-5.74,1.09-8.61l-2.09-.79c-2,1.71-4.13,3.35-6.07,5.15-48.53,45.17-105,64.92-171.37,54.57-20.22-3.16-40.67-3.86-61.08-.64-33.46,5.28-57.35,23.16-71.51,53.93a35.32,35.32,0,0,0-1.44,5.07c1.29-.18,1.82-.1,2.17-.33,1.73-1.11,3.41-2.31,5.12-3.46,21.21-14.3,44.38-21.74,70.16-20.3,24.05,1.34,31.15,14.14,19.22,34.78-.34.59-.68,1.19-1,1.78-17.66,28-41.4,49.38-71.74,62.29-35.24,15-70.51,16-102.44-8.51-11.49-8.81-20.64-20.69-30.84-31.18-1.13-1.16-2.16-2.4-4.18-4.65.16,2.45,0,3.4.31,4.19,2.67,7.33,4.94,14.85,8.23,21.89,20.62,44.09,61.77,70.15,111.89,67.72,37.74-1.83,70.76-16.57,100.56-39.08C254.09,675.33,279.51,645.65,299.81,611.56Z" />
                    <path d="M44.22,658.82c11.32,15.38,26.68,20.92,44.53,22.12,15.57,1,29.94-3.63,43.86-10a15.44,15.44,0,0,0,3-2.12c-11.81-14.87-24.24-28.77-34.7-44C68.78,578,54.91,526,61.52,469.48c8.32-71.13,37.85-132.94,87.17-184.72,11.42-12,19.83-23.75,21-40.53.53-7.59,3.22-15,5-23a10.08,10.08,0,0,0-2.68.63c-2.88,1.89-5.76,3.79-8.53,5.83-41.46,30.48-77,66.74-105.45,109.64C14.17,403.64-8.28,475.62,2.8,555.83,8,593.52,21.5,627.94,44.22,658.82Z" />
                    <path d="M602.18,708.28c8.77-28.39,8-56.47-4.94-82.56-1.18,13-.55,27.3-4,40.47-10.43,39.54-36.69,66.61-72.64,84.47-45.2,22.47-93.45,28.62-143.36,25.32-55.17-3.64-106-20.71-153.61-48.27-4-2.3-6.85-2.29-10.64,0-17.52,10.65-35.53,20.22-56.14,23.59-.5.08-.88.9-1.3,1.35a6.29,6.29,0,0,0,.76,1.3,10.51,10.51,0,0,0,1.6,1.29c80.58,54.76,169,81.32,266.79,73.28,36.15-3,70.38-12.8,101.92-31.06C562.41,776.76,589.73,748.62,602.18,708.28Z" />
                    <path d="M285.58,288c8.34,11.5,18.1,21.59,31.06,28.52-1-1.9-2.07-3.81-3.12-5.71-12.4-22.39-18.27-46-13.07-71.55,7.3-35.79,29.11-60.84,60.3-78,35.36-19.47,73.62-24.89,113.4-20.56,54.8,6,100.81,29.53,138.26,69.87,1.92,2.07,3.71,4.26,5.56,6.4a15,15,0,0,0-.55-8.53C604,167.61,577.59,137.59,540.33,117,497.4,93.27,451.17,86.49,403,92.73c-41.13,5.32-77.06,21.8-106.14,52C258.4,184.68,253.67,244,285.58,288Z" />
                    <path d="M412.28,310.57c.15,25.1,21.66,46.61,46.18,46.19a46.11,46.11,0,0,0-.94-92.21C432.62,264.67,412.14,285.5,412.28,310.57Z" />
                    <path d="M813.24,205.67C798,208,785.46,214,776.18,227.73c-11.27,16.69-24.61,32-37.36,47.67-9.78,12-20,23.61-30.09,35.39l.51.56c.83-.64,1.65-1.29,2.5-1.91,19.13-13.82,37.34-29.2,57.58-41.13,47.33-27.89,96.21-33.23,145.71-4.45a12.36,12.36,0,0,0,3.23.72,16,16,0,0,0-.68-2.64C896.09,221.24,860.09,198.52,813.24,205.67Z" />
                    <path d="M641.43,458c-.18,23,18.39,41.31,41.8,41.3,23.68,0,41.3-17.69,41.29-41.43a41.39,41.39,0,0,0-41-41.43C660.87,416.35,641.61,435.36,641.43,458Z" />
                    <path d="M307.79,653.63c-6.35-1.34-13.12-2.1-18.19,3.21-13.08,13.72-25.91,27.7-39.88,42.69,55-15.25,78.85,10.69,84,61.62,18.73-24,22.79-62.2,2.16-89C328.64,662.68,319.51,656.1,307.79,653.63Z" />
                    <path d="M780.93,72.2c20.21.09,35.69-15.29,35.79-35.54C816.81,16,801.23,0,781.12,0c-19.91,0-35.3,15.73-35.33,36.1C745.76,56.71,760.76,72.12,780.93,72.2Z" />
                    <path d="M279.32,540.58a35.12,35.12,0,0,0,35.33-34.89c.22-19-15.92-35.57-34.77-35.68-19.26-.12-35.83,16.37-35.73,35.54A35.07,35.07,0,0,0,279.32,540.58Z" />
                  </g>
                </g>
              </svg>
            </div>
            <div className="flex flex-col text-left">
              <span className="text-xl font-extrabold tracking-tight text-[#0F172A] dark:text-white font-sans">
                Ky<span className="text-[#2445A6] dark:text-[#1DCBF2]">Connect</span>
              </span>
              <span className="font-mono text-[9px] text-[#475569] dark:text-[#64748B] tracking-wider font-semibold">B2B TALENT CENTER</span>
            </div>
          </div>

          {/* Public Navigation Links (Before Login) */}
          {!isLoggedIn && setAuthView && (
            <div className="hidden md:flex items-center gap-5 border-l border-slate-200 dark:border-[#1A2C4E] pl-5">
              <button
                onClick={() => setAuthView('search-jobs')}
                className={`text-xs font-bold transition duration-150 cursor-pointer ${
                  authView === 'search-jobs' 
                    ? 'text-[#2445A6] dark:text-[#1DCBF2] font-extrabold' 
                    : 'text-slate-600 hover:text-[#2445A6] dark:text-slate-300 dark:hover:text-[#1DCBF2]'
                }`}
                id="nav-public-jobs"
              >
                Search Jobs
              </button>
              <button
                onClick={() => setAuthView('search-talent')}
                className={`text-xs font-bold transition duration-150 cursor-pointer ${
                  authView === 'search-talent' 
                    ? 'text-[#2445A6] dark:text-[#1DCBF2] font-extrabold' 
                    : 'text-slate-600 hover:text-[#2445A6] dark:text-slate-300 dark:hover:text-[#1DCBF2]'
                }`}
                id="nav-public-talent"
              >
                Search Talent
              </button>
            </div>
          )}
        </div>

        {/* Global Search Bar */}
        <div className="hidden md:flex flex-1 max-w-md relative" id="global-search-container">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-slate-400 dark:text-slate-500" />
          </div>
          <input
            type="text"
            placeholder="Search candidates, companies, or keywords..."
            className="w-full px-3 py-1.5 pl-10 rounded-lg text-xs font-sans bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#2445A6] dark:bg-[#0A1630] dark:border-[#1A2C4E] dark:text-white dark:placeholder-slate-500 dark:focus:border-[#1DCBF2] transition"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Top Navbar Menu Actions (Cleaned header) */}
        <div className="flex items-center gap-4">
          
          {/* Dark / Light Mode Switch Button */}
          <button
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-[#1A2C4E] bg-slate-50 dark:bg-[#0A1630] hover:bg-slate-100 dark:hover:bg-[#1A2C4E] transition duration-150 relative cursor-pointer"
            id="theme-toggler"
            title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
          >
            {theme === 'light' ? (
              <Moon className="h-4.5 w-4.5 text-slate-600 animate-fade-in" />
            ) : (
              <Sun className="h-4.5 w-4.5 text-[#F2790F] animate-fade-in" />
            )}
          </button>

          {!isLoggedIn ? (
            <>
              {/* Login Button */}
              <button
                onClick={onLoginClick}
                className="flex items-center gap-1.5 border border-slate-300 dark:border-[#1A2C4E] hover:border-[#2445A6] dark:hover:border-[#1DCBF2] text-slate-700 dark:text-slate-200 hover:text-[#2445A6] dark:hover:text-white text-xs font-bold px-4 py-2 rounded-xl transition cursor-pointer"
                id="header-login-btn"
              >
                <User className="h-3.5 w-3.5 text-slate-400" />
                Login
              </button>

              {/* Sign Up / Sparkles Button */}
              <button
                onClick={onOpenSignUp}
                className="flex items-center gap-1.5 bg-gradient-to-r from-[#1DCBF2] to-[#2445A6] hover:from-[#19b5d8] hover:to-[#1c388c] text-white text-xs font-extrabold px-4 py-2 rounded-xl shadow-[0_0_20px_rgba(29,203,242,0.35)] transition cursor-pointer"
                id="header-signup-btn"
              >
                <Sparkles className="h-3.5 w-3.5 fill-white/20" />
                Sign Up
              </button>
            </>
          ) : (
            <>
              {/* Vertical Divider */}
              <div className="h-6 w-px bg-slate-200 dark:bg-[#1A2C4E] hidden sm:block" />

              {/* Interactive Bell / Alerts */}
              <div className="relative">
                <button 
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 dark:border-[#1A2C4E] bg-slate-50 dark:bg-[#0A1630] hover:bg-slate-100 dark:hover:bg-[#1A2C4E] transition relative cursor-pointer"
                  id="notifications-button"
                >
                  <Bell className="h-4.5 w-4.5 text-slate-600 dark:text-slate-300" />
                  <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[#F25116] animate-ping" />
                </button>

                {/* Notification Dropdown Dashboard */}
                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-80 rounded-xl border border-slate-200 dark:border-[#16274a] bg-white dark:bg-[#081226] shadow-xl ring-1 ring-black/5 animate-fade-in p-2 z-50">
                    <div className="flex items-center justify-between border-b border-slate-100 dark:border-[#1A2C4E]/60 px-3 py-2 pb-2">
                      <span className="text-sm font-semibold text-slate-900 dark:text-white">Notifications</span>
                      <span className="text-[10px] text-[#2445A6] dark:text-[#1DCBF2] cursor-pointer hover:underline font-semibold">Mark as read</span>
                    </div>
                    <div className="max-h-60 overflow-y-auto divide-y divide-slate-100 dark:divide-[#1A2C4E]/40 pt-1">
                      <div className="p-3 hover:bg-slate-50 dark:hover:bg-[#0A1630] cursor-pointer rounded-lg transition">
                        <p className="text-xs text-slate-700 dark:text-slate-300"><strong>Deepa Yadav</strong> posted candidate <strong>HPSLS13VI</strong> (Senior Java Developer, 13 yrs XP)</p>
                        <span className="text-[10px] text-slate-400 dark:text-slate-500 block mt-1 font-mono">13 minutes ago</span>
                      </div>
                      <div className="p-3 hover:bg-slate-50 dark:hover:bg-[#0A1630] cursor-pointer rounded-lg transition">
                        <p className="text-xs text-slate-700 dark:text-slate-300"><strong>AI Partner Match</strong>: Found 3 candidate hotlists suitable for your job "AWS Architect"</p>
                        <span className="text-[10px] text-[#2445A6] dark:text-[#1DCBF2] font-semibold block mt-1 font-mono">2 hours ago</span>
                      </div>
                      <div className="p-3 hover:bg-slate-50 dark:hover:bg-[#0A1630] cursor-pointer rounded-lg transition">
                        <p className="text-xs text-slate-700 dark:text-slate-300"><strong>Sreekanth Koneru</strong> accepted your connection request.</p>
                        <span className="text-[10px] text-slate-400 dark:text-slate-500 block mt-1 font-mono">1 day ago</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('notifications');
                        setShowNotifications(false);
                      }}
                      className="w-full mt-1 rounded-lg px-3 py-2 text-[11px] font-bold text-[#2445A6] dark:text-[#1DCBF2] hover:bg-[#2445A6]/10 dark:hover:bg-cyan-500/10 cursor-pointer transition"
                    >
                      View all notifications
                    </button>
                  </div>
                )}
              </div>

              {/* User Profile Trigger Action */}
              <div className="relative">
                <div 
                  className="flex items-center gap-2 border border-slate-200 dark:border-[#1A2C4E] bg-slate-50 dark:bg-[#0A1630] hover:bg-slate-100 dark:hover:bg-[#1A2C4E] rounded-full pl-2 pr-3 py-1 cursor-pointer transition select-none"
                  onClick={() => setShowRoleMenu(!showRoleMenu)}
                  id="user-profile-badge"
                >
                  <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-[#1DCBF2] to-[#2445A6] flex items-center justify-center text-white font-black text-sm shadow-md shadow-[#2445A6]/20">
                    S
                  </div>
                  <div className="text-left hidden sm:block">
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-100 leading-none flex items-center gap-1 font-sans">
                      Surendra
                      <ChevronDown className="h-3 w-3 text-slate-500 dark:text-slate-400" />
                    </p>
                    <div className="flex items-center gap-1 mt-0.5">
                      <span className={`text-[9px] font-mono font-semibold uppercase px-1.5 py-0.2 rounded-full ${
                        currentRole === 'Job Seeker' 
                          ? 'bg-purple-100 dark:bg-[#8B5CF6]/20 text-[#7C3AED] dark:text-[#8B5CF6]'
                          : currentRole === 'Bench Sales'
                          ? 'bg-amber-100 dark:bg-[#EAB308]/20 text-[#D97706] dark:text-[#EAB308]'
                          : 'bg-blue-100 dark:bg-[#2445A6]/20 text-[#2445A6] dark:text-[#1DCBF2]'
                      }`}>
                        {currentRole === 'Job Seeker' 
                          ? `Seeker (${seekerSignupType === 'bench-sales' ? 'Bench' : 'Own'})` 
                          : currentRole}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Profile Menu with Switch Roles */}
                {showRoleMenu && (
                  <div className="absolute right-0 mt-2 w-64 rounded-xl border border-slate-200 dark:border-[#16274a] bg-white dark:bg-[#081226] shadow-xl ring-1 ring-black/5 animate-fade-in p-2 z-50">
                    <div className="px-3 py-2 border-b border-slate-100 dark:border-[#1A2C4E]/60">
                      <p className="text-[10px] text-slate-400 dark:text-slate-500 font-mono uppercase">Logged in as</p>
                      <p className="text-xs font-semibold text-slate-900 dark:text-slate-100 font-mono">surendra@kyconnect.com</p>
                    </div>
                    <div className="py-1">
                      <p className="px-3 pt-2 pb-1 text-[10px] font-mono font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest leading-none">Switch Account Role</p>
                      
                      <button 
                        onClick={() => { setCurrentRole('Recruiter'); setShowRoleMenu(false); }}
                        className="w-full flex items-center justify-between rounded-lg px-3 py-1.5 text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-[#0A1630] cursor-pointer transition text-left"
                      >
                        <span className="flex items-center gap-1.5 font-medium">
                          <Award className="h-3.5 w-3.5 text-[#2445A6] dark:text-[#1DCBF2]" />
                          Recruiter Account
                        </span>
                        {currentRole === 'Recruiter' && <Check className="h-3.5 w-3.5 text-[#2445A6] dark:text-[#1DCBF2]" />}
                      </button>
                      
                      <button 
                        onClick={() => { setCurrentRole('Bench Sales'); setShowRoleMenu(false); }}
                        className="w-full flex items-center justify-between rounded-lg px-3 py-1.5 text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-[#0A1630] cursor-pointer transition text-left"
                      >
                        <span className="flex items-center gap-1.5 font-medium">
                          <Briefcase className="h-3.5 w-3.5 text-[#F2790F]" />
                          Bench Sales Specialist
                        </span>
                        {currentRole === 'Bench Sales' && <Check className="h-3.5 w-3.5 text-[#2445A6] dark:text-[#1DCBF2]" />}
                      </button>

                      {/* Job Seeker: Own Signup */}
                      <button 
                        onClick={() => { 
                          setCurrentRole('Job Seeker'); 
                          if (setSeekerSignupType) setSeekerSignupType('own');
                          setShowRoleMenu(false); 
                        }}
                        className="w-full flex items-center justify-between rounded-lg px-3 py-1.5 text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-[#0A1630] cursor-pointer transition text-left"
                      >
                        <span className="flex items-center gap-1.5 font-medium">
                          <User className="h-3.5 w-3.5 text-[#8B5CF6]" />
                          Seeker (Own Signup)
                        </span>
                        {currentRole === 'Job Seeker' && seekerSignupType === 'own' && <Check className="h-3.5 w-3.5 text-[#8B5CF6]" />}
                      </button>

                      {/* Job Seeker: Bench Sales Signup */}
                      <button 
                        onClick={() => { 
                          setCurrentRole('Job Seeker'); 
                          if (setSeekerSignupType) setSeekerSignupType('bench-sales');
                          if (activeTab === 'seeker-jobs') setActiveTab('seeker-dashboard');
                          setShowRoleMenu(false); 
                        }}
                        className="w-full flex items-center justify-between rounded-lg px-3 py-1.5 text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-[#0A1630] cursor-pointer transition text-left"
                      >
                        <span className="flex items-center gap-1.5 font-medium">
                          <Users className="h-3.5 w-3.5 text-[#F2790F]" />
                          Seeker (Bench Sales Signup)
                        </span>
                        {currentRole === 'Job Seeker' && seekerSignupType === 'bench-sales' && <Check className="h-3.5 w-3.5 text-[#F2790F]" />}
                      </button>

                      <button 
                        onClick={() => { setCurrentRole('Employer Admin'); setShowRoleMenu(false); }}
                        className="w-full flex items-center justify-between rounded-lg px-3 py-1.5 text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-[#0A1630] cursor-pointer transition text-left"
                      >
                        <span className="flex items-center gap-1.5 font-medium">
                          <Settings className="h-3.5 w-3.5 text-[#10B981]" />
                          Employer Admin
                        </span>
                        {currentRole === 'Employer Admin' && <Check className="h-3.5 w-3.5 text-[#2445A6] dark:text-[#1DCBF2]" />}
                      </button>

                      <button 
                        onClick={() => { setCurrentRole('Hiring Manager'); setShowRoleMenu(false); }}
                        className="w-full flex items-center justify-between rounded-lg px-3 py-1.5 text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-[#0A1630] cursor-pointer transition text-left"
                      >
                        <span className="flex items-center gap-1.5 font-medium">
                          <UserCheck className="h-3.5 w-3.5 text-[#F25116]" />
                          Hiring Manager
                        </span>
                        {currentRole === 'Hiring Manager' && <Check className="h-3.5 w-3.5 text-[#2445A6] dark:text-[#1DCBF2]" />}
                      </button>

                      <button 
                        onClick={() => { setCurrentRole('End Client'); setShowRoleMenu(false); }}
                        className="w-full flex items-center justify-between rounded-lg px-3 py-1.5 text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-[#0A1630] cursor-pointer transition text-left"
                      >
                        <span className="flex items-center gap-1.5 font-medium">
                          <Building2 className="h-3.5 w-3.5 text-[#6366F1]" />
                          End Client / MSP
                        </span>
                        {currentRole === 'End Client' && <Check className="h-3.5 w-3.5 text-[#2445A6] dark:text-[#1DCBF2]" />}
                      </button>

                      <button 
                        onClick={() => { setCurrentRole('Platform Admin'); setShowRoleMenu(false); }}
                        className="w-full flex items-center justify-between rounded-lg px-3 py-1.5 text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-[#0A1630] cursor-pointer transition text-left"
                      >
                        <span className="flex items-center gap-1.5 font-medium">
                          <ShieldCheck className="h-3.5 w-3.5 text-[#1DCBF2]" />
                          Platform Admin
                        </span>
                        {currentRole === 'Platform Admin' && <Check className="h-3.5 w-3.5 text-[#2445A6] dark:text-[#1DCBF2]" />}
                      </button>
                    </div>
                    <div className="border-t border-slate-100 dark:border-[#1A2C4E]/60 mt-1 pt-1">
                      {(currentRole === 'Recruiter' || currentRole === 'Bench Sales') ? (
                        <button 
                          onClick={() => {
                            if (onOpenAccountSettings) {
                              onOpenAccountSettings();
                            }
                            setShowRoleMenu(false);
                          }}
                          className="w-full flex items-center justify-between rounded-lg px-3 py-1.5 text-xs text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-[#0A1630] font-bold cursor-pointer transition text-left"
                          id="profile-dropdown-account-profile-btn"
                        >
                          <span className="flex items-center gap-1.5 font-bold">
                            <User className="h-3.5 w-3.5 text-[#2445A6] dark:text-[#1DCBF2]" />
                            My Profile & Account Settings
                          </span>
                          <span className="text-[9px] font-mono font-semibold text-[#2445A6] dark:text-[#1DCBF2] bg-[#2445A6]/10 dark:bg-cyan-500/10 px-1.5 py-0.5 rounded">
                            Edit
                          </span>
                        </button>
                      ) : (
                        <button 
                          onClick={() => {
                            if (currentRole === 'Job Seeker') {
                              setActiveTab('seeker-profile');
                            } else if (currentRole === 'Employer Admin') {
                              setActiveTab('employer-admin');
                            } else if (currentRole === 'Hiring Manager') {
                              setActiveTab('hiring-manager');
                            } else if (currentRole === 'Platform Admin') {
                              setActiveTab('platform-admin');
                            } else if (currentRole === 'End Client') {
                              setActiveTab('end-client');
                            }
                            setShowRoleMenu(false);
                          }}
                          className="w-full flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-[#0A1630] font-bold cursor-pointer transition text-left"
                        >
                          <User className="h-3.5 w-3.5 text-[#2445A6] dark:text-[#1DCBF2]" />
                          My Profile & Verification
                        </button>
                      )}
                      
                      {currentRole === 'Employer Admin' && (
                        <button 
                          onClick={() => {
                            setActiveTab('employer-subscription');
                            setShowRoleMenu(false);
                          }}
                          className="w-full flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs text-blue-700 dark:text-cyan-300 hover:bg-blue-50 dark:hover:bg-blue-950/40 font-bold cursor-pointer transition text-left"
                          id="profile-dropdown-subscription-btn"
                        >
                          <CreditCard className="h-3.5 w-3.5 text-blue-600 dark:text-cyan-400" />
                          Manage Subscription & Plans
                        </button>
                      )}
                      
                      <button 
                        onClick={() => { onOpenSignUp(); setShowRoleMenu(false); }}
                        className="w-full flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs text-[#2445A6] dark:text-[#1DCBF2] hover:bg-[#2445A6]/10 dark:hover:bg-cyan-500/10 font-bold cursor-pointer transition text-left"
                        id="profile-dropdown-signup-btn"
                      >
                        <Sparkles className="h-3.5 w-3.5 text-[#2445A6] dark:text-[#1DCBF2]" />
                        Complete Signup
                      </button>
                      <button 
                        onClick={() => {
                          setActiveTab('settings');
                          setShowRoleMenu(false);
                        }}
                        className="w-full flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-[#0A1630] cursor-pointer transition text-left font-medium"
                        id="profile-dropdown-settings-btn"
                      >
                        <Settings className="h-3.5 w-3.5 text-slate-400" />
                        Account Settings
                      </button>
                      <button 
                        onClick={() => { onSignOut(); setShowRoleMenu(false); }}
                        className="w-full flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs text-[#F25116] hover:bg-rose-50 dark:hover:bg-rose-950/20 cursor-pointer transition text-left font-semibold"
                      >
                        <LogOut className="h-3.5 w-3.5" />
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

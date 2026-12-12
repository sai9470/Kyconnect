import { Bell, Building2, CreditCard, Lock, Moon, Shield, Sun, User } from 'lucide-react';
import { useTheme } from '../theme';

const SECTIONS = [
  {
    id: 'profile',
    title: 'Profile',
    desc: 'Name, title, company, and public visibility',
    icon: User,
  },
  {
    id: 'security',
    title: 'Security',
    desc: 'Password, sessions, and sign-in alerts',
    icon: Lock,
  },
  {
    id: 'notifications',
    title: 'Notification preferences',
    desc: 'Email and in-app alerts for matches and messages',
    icon: Bell,
  },
  {
    id: 'company',
    title: 'Company workspace',
    desc: 'Firm branding, domains, and seat defaults',
    icon: Building2,
  },
  {
    id: 'billing',
    title: 'Billing alerts',
    desc: 'Invoice email and payment reminders',
    icon: CreditCard,
  },
  {
    id: 'privacy',
    title: 'Privacy & trust',
    desc: 'Data sharing, verification badges, and blocks',
    icon: Shield,
  },
] as const;

export default function SettingsPage() {
  const { theme, setTheme, brand } = useTheme();

  return (
    <div className="flex w-full flex-col gap-5 animate-fade-in text-left" id="settings-page">
      <div>
        <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">Settings</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-[#64748B]">
          Workspace preferences shared across roles. Theme is controlled globally via ThemeContext.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {SECTIONS.map((section) => {
          const Icon = section.icon;
          return (
            <button
              key={section.id}
              type="button"
              className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:border-[#2445A6]/40 hover:shadow-md dark:border-[#1A2C4E] dark:bg-[#0A1630] dark:hover:border-[#1DCBF2]/40"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-[#2445A6] dark:bg-[#070B19] dark:text-[#1DCBF2]">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-white">{section.title}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-500 dark:text-[#64748B]">
                  {section.desc}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-[#1A2C4E] dark:bg-[#0A1630]">
        <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-[#64748B]">
          Appearance
        </p>
        <p className="mt-1 mb-3 text-sm text-slate-700 dark:text-[#CBD5E1]">
          Light / dark mode syncs with the header toggle. Brand tokens live in{' '}
          <code className="rounded bg-slate-100 px-1 font-mono text-[11px] dark:bg-[#070B19]">
            src/theme/themeTokens.ts
          </code>
          .
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setTheme('light')}
            className={`flex flex-1 items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-bold transition cursor-pointer ${
              theme === 'light'
                ? 'border-[#2445A6] bg-[#2445A6]/10 text-[#2445A6]'
                : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-[#1A2C4E] dark:text-slate-300 dark:hover:bg-[#070B19]'
            }`}
          >
            <Sun className="h-4 w-4" />
            Light
          </button>
          <button
            type="button"
            onClick={() => setTheme('dark')}
            className={`flex flex-1 items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-bold transition cursor-pointer ${
              theme === 'dark'
                ? 'border-[#1DCBF2] bg-cyan-500/10 text-[#1DCBF2]'
                : 'border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-[#1A2C4E] dark:text-slate-300 dark:hover:bg-[#070B19]'
            }`}
          >
            <Moon className="h-4 w-4" />
            Dark
          </button>
        </div>
        <div className="mt-3 flex items-center gap-2">
          <span
            className="h-4 w-4 rounded-full"
            style={{ backgroundColor: brand.primary }}
            title="Primary"
          />
          <span
            className="h-4 w-4 rounded-full"
            style={{ backgroundColor: brand.cyan }}
            title="Cyan accent"
          />
          <span
            className="h-4 w-4 rounded-full"
            style={{ backgroundColor: brand.orange }}
            title="Orange accent"
          />
          <span className="text-[10px] font-mono text-slate-400 dark:text-[#64748B]">
            Brand tokens (edit in themeTokens.ts)
          </span>
        </div>
      </div>
    </div>
  );
}

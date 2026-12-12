import { useEffect, useState } from 'react';
import { BookOpen, HelpCircle, LifeBuoy, Mail, MessageCircle } from 'lucide-react';
import { resources } from '../api';
import { useToast } from '../ui';

const TOPICS = [
  {
    title: 'Posting requirements',
    body: 'How to publish a client req, set rates, and invite bench partners.',
  },
  {
    title: 'Hotlist & submittals',
    body: 'Onboard consultants, submit to jobs, and track interview stages.',
  },
  {
    title: 'Verification & trust',
    body: 'Company domain checks, candidate badges, and dispute escalation.',
  },
  {
    title: 'Billing & seats',
    body: 'Plans, seat assignment, and invoice contacts for Employer Admin.',
  },
];

export default function HelpSupport() {
  const toast = useToast();
  const [articles, setArticles] = useState(TOPICS);

  useEffect(() => {
    void resources
      .helpArticles()
      .then((rows) => {
        if (rows?.length) {
          setArticles(rows.map((a: any) => ({ title: a.title, body: a.body })));
        }
      })
      .catch(() => undefined);
  }, []);

  return (
    <div className="flex w-full flex-col gap-5 animate-fade-in text-left" id="help-support">
      <div>
        <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">Help & Support</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-[#64748B]">
          Guides for daily staffing workflows and a path to contact support.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { icon: BookOpen, label: 'Knowledge base', desc: 'Step-by-step playbooks' },
          { icon: MessageCircle, label: 'Live chat', desc: 'Weekday coverage 9–6 ET' },
          { icon: Mail, label: 'Email support', desc: 'support@kyconnect.com' },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              type="button"
              key={item.label}
              onClick={() => toast.push(`${item.label}: ${item.desc}`, 'info')}
              className="rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:border-[#2445A6]/40 dark:border-[#1A2C4E] dark:bg-[#0A1630]"
            >
              <Icon className="h-5 w-5 text-[#2445A6] dark:text-[#1DCBF2]" />
              <p className="mt-3 text-sm font-bold text-slate-900 dark:text-white">{item.label}</p>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-[#64748B]">{item.desc}</p>
            </button>
          );
        })}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-[#1A2C4E] dark:bg-[#0A1630]">
        <div className="mb-3 flex items-center gap-2">
          <HelpCircle className="h-4 w-4 text-[#2445A6] dark:text-[#1DCBF2]" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Popular topics</h3>
        </div>
        <div className="divide-y divide-slate-100 dark:divide-[#1A2C4E]/60">
          {articles.map((topic) => (
            <button
              key={topic.title}
              type="button"
              onClick={() => toast.push(topic.title, 'info')}
              className="flex w-full flex-col gap-0.5 py-3 text-left transition first:pt-0 last:pb-0 hover:opacity-90"
            >
              <span className="text-sm font-semibold text-slate-900 dark:text-white">{topic.title}</span>
              <span className="text-xs text-slate-500 dark:text-[#64748B]">{topic.body}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-start gap-3 rounded-2xl border border-[#2445A6]/20 bg-[#2445A6]/5 p-4 dark:border-[#1DCBF2]/20 dark:bg-[#2445A6]/10">
        <LifeBuoy className="mt-0.5 h-5 w-5 shrink-0 text-[#2445A6] dark:text-[#1DCBF2]" />
        <div>
          <p className="text-sm font-bold text-slate-900 dark:text-white">Need a human?</p>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-[#CBD5E1]">
            Open a ticket with your company domain and role. Priority queues exist for Employer Admin and Platform
            Admin disputes.
          </p>
        </div>
      </div>
    </div>
  );
}

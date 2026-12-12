import { useEffect, useState } from 'react';
import { BarChart3, TrendingUp, Users, Briefcase, FileCheck } from 'lucide-react';
import { resources } from '../api';
import { useToast } from '../ui';

const DEFAULT_KPIS = [
  { label: 'Active reqs', value: '28', delta: '+4 this week', icon: Briefcase },
  { label: 'Submittals', value: '146', delta: '+18 MoM', icon: FileCheck },
  { label: 'Bench consultants', value: '62', delta: '12 available', icon: Users },
  { label: 'Fill rate', value: '34%', delta: '+3 pts', icon: TrendingUp },
];

const ROWS = [
  { req: 'Senior Cloud DevOps', client: 'CloudScale', submittals: 12, interviews: 4, status: 'Active' },
  { req: 'Full Stack React', client: 'FinTech Matrix', submittals: 9, interviews: 3, status: 'Active' },
  { req: 'Snowflake Engineer', client: 'DataNest', submittals: 6, interviews: 2, status: 'On hold' },
  { req: 'Java Lead', client: 'Apex Systems', submittals: 15, interviews: 5, status: 'Filled' },
];

export default function AnalyticsReports() {
  const toast = useToast();
  const [KPIS, setKpis] = useState(DEFAULT_KPIS);

  useEffect(() => {
    void resources
      .analytics()
      .then((a) => {
        setKpis([
          { label: 'Active reqs', value: String(a.jobs_active ?? 0), delta: 'from API', icon: Briefcase },
          { label: 'Submittals', value: String(a.submittals_open ?? 0), delta: 'open', icon: FileCheck },
          { label: 'Hotlisted', value: String(a.candidates_hotlisted ?? 0), delta: 'candidates', icon: Users },
          { label: 'Unread alerts', value: String(a.notifications_unread ?? 0), delta: 'inbox', icon: TrendingUp },
        ]);
      })
      .catch(() => undefined);
  }, []);

  return (
    <div className="flex w-full flex-col gap-5 animate-fade-in text-left" id="analytics-reports">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Analytics & Reports
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-[#64748B]">
            Pipeline health for placements, submittals, and bench utilization.
          </p>
        </div>
        <button
          type="button"
          onClick={() => toast.push('CSV export queued (local placeholder)', 'success')}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#2445A6] px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-white shadow-md shadow-[#2445A6]/20 transition hover:bg-[#1C388C]"
        >
          <BarChart3 className="h-3.5 w-3.5" />
          Export CSV
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {KPIS.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-[#1A2C4E] dark:bg-[#0A1630]"
            >
              <div className="flex items-center justify-between">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-[#64748B]">
                  {kpi.label}
                </p>
                <Icon className="h-4 w-4 text-[#2445A6] dark:text-[#1DCBF2]" />
              </div>
              <p className="mt-2 text-2xl font-black text-slate-900 dark:text-white">{kpi.value}</p>
              <p className="mt-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">{kpi.delta}</p>
            </div>
          );
        })}
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-[#1A2C4E] dark:bg-[#0A1630]">
        <div className="border-b border-slate-100 px-4 py-3 dark:border-[#1A2C4E]">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Requirement funnel</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-xs">
            <thead className="bg-slate-50 font-mono text-[10px] uppercase tracking-wider text-slate-400 dark:bg-[#070B19] dark:text-[#64748B]">
              <tr>
                <th className="px-4 py-2.5 font-bold">Requirement</th>
                <th className="px-4 py-2.5 font-bold">Client</th>
                <th className="px-4 py-2.5 font-bold">Submittals</th>
                <th className="px-4 py-2.5 font-bold">Interviews</th>
                <th className="px-4 py-2.5 font-bold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-[#1A2C4E]/60">
              {ROWS.map((row) => (
                <tr key={row.req} className="text-slate-700 dark:text-[#CBD5E1]">
                  <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">{row.req}</td>
                  <td className="px-4 py-3">{row.client}</td>
                  <td className="px-4 py-3">{row.submittals}</td>
                  <td className="px-4 py-3">{row.interviews}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${
                        row.status === 'Active'
                          ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400'
                          : row.status === 'Filled'
                            ? 'bg-blue-50 text-[#2445A6] dark:bg-[#2445A6]/20 dark:text-[#1DCBF2]'
                            : 'bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400'
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

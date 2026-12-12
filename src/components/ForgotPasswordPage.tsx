import { FormEvent, useState } from 'react';
import { ArrowLeft, CheckCircle2, KeyRound, Mail } from 'lucide-react';
import { forgotPassword } from '../api';
import { IntegrationPlaceholder } from '../ui';

interface ForgotPasswordPageProps {
  onBackToLogin: () => void;
}

export default function ForgotPasswordPage({ onBackToLogin }: ForgotPasswordPageProps) {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [devToken, setDevToken] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setLoading(true);
    try {
      const res = await forgotPassword(email.trim());
      const detail = res.detail as { dev_token?: string } | undefined;
      setDevToken(detail?.dev_token || null);
      setSent(true);
    } catch {
      setSent(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-md py-8 sm:py-12 animate-fade-in text-left" id="forgot-password-page">
      <button
        type="button"
        onClick={onBackToLogin}
        className="mb-6 inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 transition hover:text-[#2445A6] dark:text-[#64748B] dark:hover:text-[#1DCBF2]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to sign in
      </button>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-[#1A2C4E] dark:bg-[#0A1630] sm:p-8">
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-[#2445A6]/20 bg-[#2445A6]/10 text-[#2445A6] dark:text-[#1DCBF2]">
          <KeyRound className="h-6 w-6" />
        </div>
        <h2 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          {sent ? 'Check your email' : 'Forgot password?'}
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-[#64748B]">
          {sent
            ? `If an account exists for ${email}, we sent a reset link. Links expire in 1 hour.`
            : 'Enter the corporate email on your KyConnect account and we will send a secure reset link.'}
        </p>

        {sent ? (
          <div className="mt-6 space-y-4">
            <div className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 dark:border-emerald-500/30 dark:bg-emerald-500/10">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <p className="text-[11px] leading-relaxed text-emerald-800 dark:text-emerald-300">
                Didn&apos;t get it? Check spam, or wait a minute and request again.
              </p>
            </div>
            <IntegrationPlaceholder
              name="Email delivery (SMTP / SendGrid)"
              description="Reset emails are accepted by the API via a stub mailer. Wire EMAIL_PROVIDER when ready. Dev reset token may appear below."
            />
            {devToken && (
              <p className="break-all rounded-xl border border-slate-200 bg-slate-50 p-2 font-mono text-[10px] text-slate-600 dark:border-[#1A2C4E] dark:bg-[#070B19] dark:text-slate-300">
                Dev reset token: {devToken}
              </p>
            )}
            <button
              type="button"
              onClick={onBackToLogin}
              className="w-full rounded-xl bg-[#2445A6] px-4 py-3 text-xs font-black uppercase tracking-widest text-white shadow-md shadow-[#2445A6]/20 transition hover:bg-[#1C388C]"
            >
              Return to sign in
            </button>
          </div>
        ) : (
          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor="forgot-email"
                className="mb-1.5 block font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-[#64748B]"
              >
                Work email
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="forgot-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-3 text-sm text-slate-900 outline-none transition focus:ring-1 focus:ring-[#2445A6] dark:border-[#1A2C4E] dark:bg-[#070B19] dark:text-white"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[#2445A6] px-4 py-3 text-xs font-black uppercase tracking-widest text-white shadow-md shadow-[#2445A6]/20 transition hover:bg-[#1C388C] disabled:opacity-60"
            >
              {loading ? 'Sending…' : 'Send reset link'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

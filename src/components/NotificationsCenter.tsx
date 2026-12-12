import { useEffect, useState } from 'react';
import { Bell, Briefcase, CheckCheck, MessageSquare, Sparkles, UserPlus } from 'lucide-react';
import { resources } from '../api';
import { Button, EmptyState, Spinner } from '../ui';

type NotifKind = 'match' | 'connection' | 'message' | 'job' | 'welcome' | 'candidate' | string;

interface NotificationItem {
  id: string;
  kind: NotifKind;
  title: string;
  body: string;
  time: string;
  unread: boolean;
}

const iconFor = (kind: NotifKind) => {
  switch (kind) {
    case 'match':
      return Sparkles;
    case 'connection':
      return UserPlus;
    case 'message':
      return MessageSquare;
    default:
      return Briefcase;
  }
};

export default function NotificationsCenter() {
  const [items, setItems] = useState<NotificationItem[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const rows = await resources.notifications();
      setItems(
        rows.map((n: any) => ({
          id: n.id,
          kind: n.kind,
          title: n.title,
          body: n.body || '',
          time: n.created_at ? new Date(n.created_at).toLocaleString() : 'recent',
          unread: !!n.unread,
        })),
      );
    } catch {
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const markAll = async () => {
    try {
      await resources.readAllNotifications();
      setItems((prev) => prev.map((i) => ({ ...i, unread: false })));
    } catch {
      setItems((prev) => prev.map((i) => ({ ...i, unread: false })));
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-4 p-4 sm:p-6" id="notifications-center">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Bell className="h-5 w-5 text-[#2445A6]" />
          <h1 className="text-xl font-black text-slate-900 dark:text-white">Notifications</h1>
        </div>
        <Button size="sm" variant="outline" onClick={() => void markAll()}>
          <CheckCheck className="h-3.5 w-3.5" /> Mark all read
        </Button>
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <Spinner />
        </div>
      ) : items.length === 0 ? (
        <EmptyState
          title="No notifications yet"
          description="Activity from jobs, chats, and approvals will show up here."
          actionLabel="Refresh"
          onAction={() => void load()}
        />
      ) : (
        <ul className="space-y-2">
          {items.map((n) => {
            const Icon = iconFor(n.kind);
            return (
              <li
                key={n.id}
                className={`flex gap-3 rounded-2xl border p-3 ${
                  n.unread
                    ? 'border-[#2445A6]/30 bg-[#2445A6]/5 dark:bg-cyan-500/5'
                    : 'border-slate-200 bg-white dark:border-[#1A2C4E] dark:bg-[#0A1630]'
                }`}
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 dark:bg-[#070B19]">
                  <Icon className="h-4 w-4 text-[#2445A6]" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-slate-900 dark:text-white">{n.title}</p>
                  <p className="mt-0.5 text-[11px] text-slate-500">{n.body}</p>
                  <p className="mt-1 font-mono text-[9px] text-slate-400">{n.time}</p>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

import { useCallback, useEffect, useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  Check,
  Crown,
  Loader2,
  RefreshCw,
  Search,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  adminGrantSubscriptionPlan,
  fetchAllSubscriptions,
  formatMytExpiryDate,
  getPlanDisplayLabel,
  isOwnerEmail,
  type AdminGrantAction,
  type ResolvedSubscription,
} from '../services/subscriptionService';

type StatusFilter = 'all' | 'active' | 'trial' | 'expired';

export interface AdminPageProps {
  authUser: User | null;
  onRedirectHome: () => void;
}

const FILTER_OPTIONS: readonly { id: StatusFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'active', label: 'Active' },
  { id: 'trial', label: 'Trial' },
  { id: 'expired', label: 'Expired' },
] as const;

function getBadgeClass(sub: ResolvedSubscription): string {
  if (sub.isFounder) return 'mc-pill-peach';
  if (!sub.isActive) return 'mc-pill-blush';
  if (sub.isTrial) return 'mc-pill-sky';
  return 'mc-pill-sage';
}

export default function AdminPage({ authUser, onRedirectHome }: AdminPageProps) {
  const isOwner = isOwnerEmail(authUser?.email);

  const [rows, setRows] = useState<ResolvedSubscription[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [feedbackByUid, setFeedbackByUid] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!isOwner) {
      onRedirectHome();
    }
  }, [isOwner, onRedirectHome]);

  const loadRows = useCallback(async () => {
    if (!isOwner) return;
    setLoading(true);
    setError(null);
    try {
      const data = await fetchAllSubscriptions();
      setRows(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not load subscriptions. Please check your permissions and try again.'
      );
    } finally {
      setLoading(false);
    }
  }, [isOwner]);

  useEffect(() => {
    if (isOwner) {
      void loadRows();
    }
  }, [isOwner, loadRows]);

  const counts = useMemo(() => {
    let active = 0;
    let trial = 0;
    let expired = 0;
    for (const r of rows) {
      if (r.isActive) {
        active++;
        if (r.isTrial) trial++;
      } else {
        expired++;
      }
    }
    return { total: rows.length, active, trial, expired };
  }, [rows]);

  const filteredRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return rows.filter((row) => {
      if (statusFilter === 'active' && !row.isActive) return false;
      if (statusFilter === 'trial' && !(row.isActive && row.isTrial)) return false;
      if (statusFilter === 'expired' && row.isActive) return false;

      if (!q) return true;
      return (
        row.email.toLowerCase().includes(q) ||
        (row.username || '').toLowerCase().includes(q) ||
        row.uid.toLowerCase().includes(q)
      );
    });
  }, [rows, searchQuery, statusFilter]);

  const handleGrant = async (row: ResolvedSubscription, action: AdminGrantAction) => {
    const key = `${row.uid}:${action}`;
    setBusyKey(key);
    setError(null);
    try {
      const updated = await adminGrantSubscriptionPlan(
        {
          uid: row.uid,
          email: row.email,
          username: row.username,
          startedAt: row.startedAt,
          expiresAt: row.expiresAt,
        },
        action
      );
      setRows((prev) => prev.map((r) => (r.uid === updated.uid ? updated : r)));
      const label =
        action === 'founder'
          ? 'Founder granted'
          : action === 'monthly'
            ? '+1 Mo applied'
            : action === 'semester'
              ? '+6 Mo applied'
              : '+1 Yr applied';
      setFeedbackByUid((prev) => ({ ...prev, [row.uid]: label }));
      window.setTimeout(() => {
        setFeedbackByUid((prev) => {
          if (prev[row.uid] !== label) return prev;
          const next = { ...prev };
          delete next[row.uid];
          return next;
        });
      }, 3000);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to update subscription. Please try again.'
      );
    } finally {
      setBusyKey(null);
    }
  };

  if (!isOwner) return null;

  return (
    <div className="max-w-6xl mx-auto space-y-5 sm:space-y-6 pb-8">
      {/* Header */}
      <section className="mc-card rounded-[19px] p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="w-10 h-10 rounded-xl mc-pill-peach inline-flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </span>
            <div className="space-y-1 min-w-0">
              <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                Subscription Admin Activator
              </h1>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                Owner-only panel for <strong className="text-[var(--text-primary)]">{authUser?.email}</strong>. One click extends from max(now, current expiry).
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={loading}
            onClick={() => void loadRows()}
            className="min-h-[40px] px-3.5 py-2 rounded-xl mc-btn-secondary text-xs font-semibold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer disabled:opacity-60"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
            <span>Refresh</span>
          </button>
        </div>

        {/* Summary KPIs */}
        <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-2xl bg-[var(--bg-well)] border border-[var(--border-subtle)] p-3.5">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
              Total
            </span>
            <span className="mt-0.5 block text-2xl font-bold text-[var(--text-primary)] tabular-nums">
              {counts.total}
            </span>
          </div>
          <div className="rounded-2xl bg-[var(--bg-well)] border border-[var(--border-subtle)] p-3.5">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
              Active
            </span>
            <span className="mt-0.5 block text-2xl font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
              {counts.active}
            </span>
          </div>
          <div className="rounded-2xl bg-[var(--bg-well)] border border-[var(--border-subtle)] p-3.5">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
              Trial
            </span>
            <span className="mt-0.5 block text-2xl font-bold text-[var(--accent-strong)] tabular-nums">
              {counts.trial}
            </span>
          </div>
          <div className="rounded-2xl bg-[var(--bg-well)] border border-[var(--border-subtle)] p-3.5">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
              Expired
            </span>
            <span className="mt-0.5 block text-2xl font-bold text-rose-600 dark:text-rose-400 tabular-nums">
              {counts.expired}
            </span>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="mc-card rounded-[19px] p-4 sm:p-5 flex flex-col md:flex-row md:items-center gap-3">
        <div className="relative flex-1 min-w-0">
          <Search
            className="w-4 h-4 text-[var(--text-secondary)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by email, username, or UID…"
            aria-label="Search subscriptions by email or username"
            className="w-full min-h-[42px] pl-10 pr-3.5 py-2 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-strong)] focus:border-[var(--accent)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/75"
          />
        </div>

        <div
          role="group"
          aria-label="Filter by subscription status"
          className="flex items-center gap-2 flex-wrap"
        >
          {FILTER_OPTIONS.map((opt) => {
            const active = statusFilter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                onClick={() => setStatusFilter(opt.id)}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  active ? 'mc-btn-primary' : 'mc-btn-secondary'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </section>

      {error && (
        <div
          role="alert"
          className="rounded-2xl mc-pill-blush px-4 py-3 text-xs sm:text-sm font-semibold"
        >
          {error}
        </div>
      )}

      {/* Subscriptions List */}
      <section className="mc-card rounded-[19px] overflow-hidden">
        {loading ? (
          <div className="p-10 flex items-center justify-center gap-2.5 text-sm text-[var(--text-secondary)]">
            <Loader2 className="w-4 h-4 animate-spin text-[var(--accent)]" aria-hidden="true" />
            <span>Loading subscriptions…</span>
          </div>
        ) : filteredRows.length === 0 ? (
          <div className="p-10 text-center space-y-2">
            <Users className="w-8 h-8 mx-auto text-[var(--text-secondary)] opacity-60" aria-hidden="true" />
            <p className="text-sm font-bold text-[var(--text-primary)]">
              No matching subscription records
            </p>
            <p className="text-xs text-[var(--text-secondary)]">
              {rows.length === 0
                ? 'Student subscription docs will appear here automatically after they sign in.'
                : 'Try clearing your search or switching status filters.'}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[var(--border-subtle)]">
            {filteredRows.map((row) => {
              const rowBusy = Boolean(busyKey && busyKey.startsWith(`${row.uid}:`));
              const rowFeedback = feedbackByUid[row.uid];
              const buttons: { action: AdminGrantAction; label: string; isFounderBtn?: boolean }[] = [
                { action: 'monthly', label: '+1 Mo (RM3)' },
                { action: 'semester', label: '+6 Mo (RM15)' },
                { action: 'yearly', label: '+1 Yr (RM25)' },
                { action: 'founder', label: 'Founder', isFounderBtn: true },
              ];

              return (
                <div
                  key={row.uid}
                  className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 hover:bg-[var(--bg-well)]/45 transition-colors"
                >
                  {/* User & Plan Metadata */}
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-bold text-[var(--text-primary)] truncate">
                        {row.email || 'No email'}
                      </span>
                      {row.username && (
                        <span className="text-xs font-medium text-[var(--text-secondary)]">
                          @{row.username}
                        </span>
                      )}
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${getBadgeClass(
                          row
                        )}`}
                      >
                        {getPlanDisplayLabel(row.plan)}
                      </span>
                      {rowFeedback && (
                        <span
                          role="status"
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full mc-pill-sage text-[11px] font-bold"
                        >
                          <Check className="w-3 h-3" aria-hidden="true" />
                          {rowFeedback}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-3 flex-wrap text-xs text-[var(--text-secondary)] tabular-nums">
                      <span>
                        Status:{' '}
                        <strong
                          className={
                            row.isActive
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : 'text-rose-600 dark:text-rose-400'
                          }
                        >
                          {row.isActive ? 'Active' : 'Expired'}
                        </strong>
                      </span>
                      <span>
                        Expires:{' '}
                        <strong className="text-[var(--text-primary)]">
                          {row.isFounder ? 'Lifetime' : formatMytExpiryDate(row.expiresAt)}
                        </strong>
                      </span>
                      {!row.isFounder && (
                        <span>
                          {row.isActive
                            ? `${row.daysRemaining}d left`
                            : '0d left'}
                        </span>
                      )}
                      <span className="font-mono text-[11px] opacity-75 truncate max-w-[180px]">
                        {row.uid}
                      </span>
                    </div>
                  </div>

                  {/* 1-Click Activation Actions */}
                  <div className="flex items-center gap-2 flex-wrap shrink-0">
                    {buttons.map((btn) => {
                      const isThisBusy = busyKey === `${row.uid}:${btn.action}`;
                      return (
                        <button
                          key={btn.action}
                          type="button"
                          disabled={rowBusy}
                          onClick={() => void handleGrant(row, btn.action)}
                          className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-55 ${
                            btn.isFounderBtn
                              ? 'mc-pill-peach hover:brightness-95'
                              : btn.action === 'semester'
                                ? 'mc-btn-primary'
                                : 'mc-btn-secondary'
                          }`}
                        >
                          {isThisBusy ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                          ) : btn.isFounderBtn ? (
                            <Crown className="w-3.5 h-3.5" aria-hidden="true" />
                          ) : null}
                          <span>{btn.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

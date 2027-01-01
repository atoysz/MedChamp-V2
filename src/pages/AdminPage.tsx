import { useCallback, useEffect, useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  Check,
  Clock,
  Crown,
  Inbox,
  Loader2,
  RefreshCw,
  Search,
  ShieldCheck,
  Users,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  approvePaymentRequest,
  formatMytDateTime,
  getAllPaymentRequests,
  rejectPaymentRequest,
  type PaymentRequestRecord,
} from '../services/paymentRequestService';
import {
  adminGrantSubscriptionPlan,
  fetchAllSubscriptions,
  formatMytExpiryDate,
  getPlanDisplayLabel,
  isOwnerEmail,
  type AdminGrantAction,
  type ResolvedSubscription,
} from '../services/subscriptionService';

type AdminTab = 'inbox' | 'users';
type InboxFilter = 'pending' | 'approved' | 'rejected' | 'all';
type StatusFilter = 'all' | 'active' | 'trial' | 'expired';

export interface AdminPageProps {
  authUser: User | null;
  onRedirectHome: () => void;
}

const INBOX_FILTER_OPTIONS: readonly { id: InboxFilter; label: string }[] = [
  { id: 'pending', label: 'Pending' },
  { id: 'approved', label: 'Approved' },
  { id: 'rejected', label: 'Rejected' },
  { id: 'all', label: 'All' },
] as const;

const USER_FILTER_OPTIONS: readonly { id: StatusFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'active', label: 'Active' },
  { id: 'trial', label: 'Trial' },
  { id: 'expired', label: 'Expired' },
] as const;

const REJECT_REASON_PRESETS = [
  'Amount mismatch',
  'Unclear receipt',
  'Duplicate receipt',
  'Transfer not received yet',
] as const;

function getSubBadgeClass(sub: ResolvedSubscription): string {
  if (sub.isFounder) return 'mc-pill-peach';
  if (!sub.isActive) return 'mc-pill-blush';
  if (sub.isTrial) return 'mc-pill-sky';
  return 'mc-pill-sage';
}

function getRequestStatusClass(status: PaymentRequestRecord['status']): string {
  if (status === 'approved') return 'mc-pill-sage';
  if (status === 'rejected') return 'mc-pill-blush';
  return 'bg-amber-500/20 text-amber-800 dark:text-amber-200 border border-amber-500/35';
}

export default function AdminPage({ authUser, onRedirectHome }: AdminPageProps) {
  const isOwner = isOwnerEmail(authUser?.email);

  const [activeTab, setActiveTab] = useState<AdminTab>('inbox');

  const [requests, setRequests] = useState<PaymentRequestRecord[]>([]);
  const [rows, setRows] = useState<ResolvedSubscription[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Payment Inbox state
  const [inboxFilter, setInboxFilter] = useState<InboxFilter>('pending');
  const [inboxBusyId, setInboxBusyId] = useState<string | null>(null);
  const [inboxFeedback, setInboxFeedback] = useState<string | null>(null);
  const [lightboxRequest, setLightboxRequest] = useState<PaymentRequestRecord | null>(null);
  const [rejectTarget, setRejectTarget] = useState<PaymentRequestRecord | null>(null);
  const [rejectReason, setRejectReason] = useState('');

  // All Users state
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [feedbackByUid, setFeedbackByUid] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!isOwner) {
      onRedirectHome();
    }
  }, [isOwner, onRedirectHome]);

  useEffect(() => {
    if (!lightboxRequest && !rejectTarget) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxRequest) setLightboxRequest(null);
        else if (rejectTarget && !inboxBusyId) setRejectTarget(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxRequest, rejectTarget, inboxBusyId]);

  const loadAll = useCallback(async () => {
    if (!isOwner) return;
    setLoading(true);
    setError(null);
    try {
      const [reqs, subs] = await Promise.all([
        getAllPaymentRequests(),
        fetchAllSubscriptions(),
      ]);
      setRequests(reqs);
      setRows(subs);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not load admin data. Please check your permissions and try again.'
      );
    } finally {
      setLoading(false);
    }
  }, [isOwner]);

  useEffect(() => {
    if (isOwner) {
      void loadAll();
    }
  }, [isOwner, loadAll]);

  const inboxCounts = useMemo(() => {
    let pending = 0;
    let approved = 0;
    let rejected = 0;
    for (const r of requests) {
      if (r.status === 'pending') pending++;
      else if (r.status === 'approved') approved++;
      else rejected++;
    }
    return { pending, approved, rejected, all: requests.length };
  }, [requests]);

  const filteredRequests = useMemo(() => {
    if (inboxFilter === 'all') return requests;
    return requests.filter((r) => r.status === inboxFilter);
  }, [requests, inboxFilter]);

  const userCounts = useMemo(() => {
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

  const showInboxToast = (message: string) => {
    setInboxFeedback(message);
    window.setTimeout(() => {
      setInboxFeedback((prev) => (prev === message ? null : prev));
    }, 4000);
  };

  const handleApprove = async (req: PaymentRequestRecord) => {
    setInboxBusyId(req.id);
    setError(null);
    try {
      const { updatedRequest, updatedSubscription } =
        await approvePaymentRequest(req);
      setRequests((prev) =>
        prev.map((r) => (r.id === updatedRequest.id ? updatedRequest : r))
      );
      setRows((prev) => {
        const exists = prev.some((s) => s.uid === updatedSubscription.uid);
        return exists
          ? prev.map((s) =>
              s.uid === updatedSubscription.uid ? updatedSubscription : s
            )
          : [updatedSubscription, ...prev];
      });
      showInboxToast(
        `Approved & activated ${getPlanDisplayLabel(req.plan)} for ${req.email}.`
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to approve payment request. Please try again.'
      );
    } finally {
      setInboxBusyId(null);
    }
  };

  const handleConfirmReject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rejectTarget) return;
    setInboxBusyId(rejectTarget.id);
    setError(null);
    try {
      const res = await rejectPaymentRequest(rejectTarget.id, rejectReason);
      setRequests((prev) =>
        prev.map((r) =>
          r.id === res.requestId
            ? {
                ...r,
                status: 'rejected',
                rejectionReason: res.rejectionReason || undefined,
                reviewedAtIso: res.reviewedAtIso,
              }
            : r
        )
      );
      showInboxToast(`Rejected receipt from ${rejectTarget.email}.`);
      setRejectTarget(null);
      setRejectReason('');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to reject payment request. Please try again.'
      );
    } finally {
      setInboxBusyId(null);
    }
  };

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
      {/* Header + 2-Tab Navigation */}
      <section className="mc-card rounded-[19px] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="w-10 h-10 rounded-xl mc-pill-peach inline-flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </span>
            <div className="space-y-1 min-w-0">
              <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                Admin Dashboard
              </h1>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                Owner-only console for <strong className="text-[var(--text-primary)]">{authUser?.email}</strong>.
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={loading}
            onClick={() => void loadAll()}
            className="min-h-[40px] px-3.5 py-2 rounded-xl mc-btn-secondary text-xs font-semibold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer disabled:opacity-60"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
            <span>Refresh</span>
          </button>
        </div>

        {/* 2-Tab Header */}
        <div
          role="tablist"
          aria-label="Admin sections"
          className="inline-flex p-1 rounded-2xl bg-[var(--bg-well)] border border-[var(--border-subtle)] gap-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'inbox'}
            onClick={() => setActiveTab('inbox')}
            className={`min-h-[40px] px-4 py-2 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'inbox'
                ? 'bg-[var(--bg-surface)] text-[var(--accent-strong)] shadow-xs'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Inbox className="w-4 h-4" aria-hidden="true" />
            <span>Payment Inbox</span>
            {inboxCounts.pending > 0 && (
              <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-rose-600 text-white text-[11px] font-bold inline-flex items-center justify-center tabular-nums">
                {inboxCounts.pending}
              </span>
            )}
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'users'}
            onClick={() => setActiveTab('users')}
            className={`min-h-[40px] px-4 py-2 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'users'
                ? 'bg-[var(--bg-surface)] text-[var(--accent-strong)] shadow-xs'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Users className="w-4 h-4" aria-hidden="true" />
            <span>All Users</span>
            <span className="text-[11px] font-mono opacity-75 tabular-nums">
              {userCounts.total}
            </span>
          </button>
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

      {inboxFeedback && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-2xl mc-pill-sage px-4 py-3 text-xs sm:text-sm font-semibold flex items-center gap-2"
        >
          <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{inboxFeedback}</span>
        </div>
      )}

      {/* TAB 1: PAYMENT INBOX */}
      {activeTab === 'inbox' ? (
        <div role="tabpanel" className="space-y-4">
          {/* Inbox Filter Pills */}
          <section className="mc-card rounded-[19px] p-4 flex items-center gap-2 flex-wrap">
            {INBOX_FILTER_OPTIONS.map((opt) => {
              const active = inboxFilter === opt.id;
              const count = inboxCounts[opt.id];
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setInboxFilter(opt.id)}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                    active ? 'mc-btn-primary' : 'mc-btn-secondary'
                  }`}
                >
                  <span>{opt.label}</span>
                  <span className="font-mono text-[11px] opacity-85 tabular-nums">
                    ({count})
                  </span>
                </button>
              );
            })}
          </section>

          {/* Inbox Request List */}
          <section className="space-y-3">
            {loading ? (
              <div className="mc-card rounded-[19px] p-10 flex items-center justify-center gap-2.5 text-sm text-[var(--text-secondary)]">
                <Loader2 className="w-4 h-4 animate-spin text-[var(--accent)]" aria-hidden="true" />
                <span>Loading payment requests…</span>
              </div>
            ) : filteredRequests.length === 0 ? (
              <div className="mc-card rounded-[19px] p-10 text-center space-y-2">
                <Inbox className="w-8 h-8 mx-auto text-[var(--text-secondary)] opacity-60" aria-hidden="true" />
                <p className="text-sm font-bold text-[var(--text-primary)]">
                  No {inboxFilter === 'all' ? '' : inboxFilter} payment requests
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  Receipts submitted by students through the DuitNow QR modal appear here automatically.
                </p>
              </div>
            ) : (
              filteredRequests.map((req) => {
                const isBusy = inboxBusyId === req.id;
                return (
                  <article
                    key={req.id}
                    className="mc-card rounded-[19px] p-4 sm:p-5 flex flex-col md:flex-row gap-4 items-start"
                  >
                    {/* Clickable Receipt Thumbnail */}
                    <button
                      type="button"
                      onClick={() => setLightboxRequest(req)}
                      aria-label={`Inspect receipt from ${req.email}`}
                      className="group relative w-24 h-28 sm:w-28 sm:h-32 rounded-2xl overflow-hidden border border-[var(--border-strong)] bg-white shrink-0 cursor-pointer"
                    >
                      <img
                        src={req.receiptDataUrl}
                        alt={`Receipt from ${req.email}`}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute inset-0 bg-[#091323]/0 group-hover:bg-[#091323]/45 transition-colors flex items-center justify-center">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity w-8 h-8 rounded-full bg-white/95 text-slate-900 inline-flex items-center justify-center shadow-xs">
                          <ZoomIn className="w-4 h-4" aria-hidden="true" />
                        </span>
                      </span>
                    </button>

                    {/* Details */}
                    <div className="flex-1 min-w-0 space-y-2 w-full">
                      <div className="flex items-start justify-between gap-3 flex-wrap">
                        <div className="min-w-0 space-y-0.5">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-sm sm:text-base font-bold text-[var(--text-primary)] truncate">
                              {req.email || 'No email'}
                            </span>
                            {req.username && (
                              <span className="text-xs font-medium text-[var(--text-secondary)]">
                                @{req.username}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-[var(--text-secondary)] flex items-center gap-1.5 tabular-nums">
                            <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>Submitted {formatMytDateTime(req.createdAtIso)} (MYT)</span>
                          </p>
                        </div>

                        <div className="flex items-center gap-2 flex-wrap shrink-0">
                          <span className="px-2.5 py-0.5 rounded-full mc-pill-sky text-xs font-bold tabular-nums">
                            {getPlanDisplayLabel(req.plan)} · RM {req.amountMYR}
                          </span>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold capitalize ${getRequestStatusClass(
                              req.status
                            )}`}
                          >
                            {req.status}
                          </span>
                        </div>
                      </div>

                      {req.referenceNote && (
                        <div className="rounded-xl bg-[var(--bg-well)] border border-[var(--border-subtle)] px-3 py-1.5 text-xs text-[var(--text-primary)] inline-block">
                          <span className="font-semibold text-[var(--text-secondary)]">Ref / Bank:</span>{' '}
                          <span className="font-mono">{req.referenceNote}</span>
                        </div>
                      )}

                      {req.status === 'rejected' && req.rejectionReason && (
                        <p className="text-xs font-semibold text-rose-600 dark:text-rose-400">
                          Reason: {req.rejectionReason}
                        </p>
                      )}

                      <div className="flex items-center gap-2 flex-wrap pt-1">
                        <button
                          type="button"
                          onClick={() => setLightboxRequest(req)}
                          className="min-h-[36px] px-3 py-1.5 rounded-xl mc-btn-secondary text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <ZoomIn className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                          <span>Zoom Receipt</span>
                        </button>

                        {req.status === 'pending' && (
                          <>
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => void handleApprove(req)}
                              className="min-h-[36px] px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-55 transition-colors"
                            >
                              {isBusy ? (
                                <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                              ) : (
                                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                              )}
                              <span>Approve &amp; Activate</span>
                            </button>

                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => {
                                setRejectTarget(req);
                                setRejectReason('');
                              }}
                              className="min-h-[36px] px-3.5 py-1.5 rounded-xl border border-rose-500/40 bg-rose-500/10 hover:bg-rose-500/20 text-rose-700 dark:text-rose-300 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-55 transition-colors"
                            >
                              <X className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Reject</span>
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </section>
        </div>
      ) : (
        /* TAB 2: ALL USERS (Original Manual Activator Preserved) */
        <div role="tabpanel" className="space-y-4">
          {/* Summary KPIs */}
          <section className="mc-card rounded-[19px] p-4 sm:p-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-2xl bg-[var(--bg-well)] border border-[var(--border-subtle)] p-3.5">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                Total
              </span>
              <span className="mt-0.5 block text-2xl font-bold text-[var(--text-primary)] tabular-nums">
                {userCounts.total}
              </span>
            </div>
            <div className="rounded-2xl bg-[var(--bg-well)] border border-[var(--border-subtle)] p-3.5">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                Active
              </span>
              <span className="mt-0.5 block text-2xl font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
                {userCounts.active}
              </span>
            </div>
            <div className="rounded-2xl bg-[var(--bg-well)] border border-[var(--border-subtle)] p-3.5">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                Trial
              </span>
              <span className="mt-0.5 block text-2xl font-bold text-[var(--accent-strong)] tabular-nums">
                {userCounts.trial}
              </span>
            </div>
            <div className="rounded-2xl bg-[var(--bg-well)] border border-[var(--border-subtle)] p-3.5">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                Expired
              </span>
              <span className="mt-0.5 block text-2xl font-bold text-rose-600 dark:text-rose-400 tabular-nums">
                {userCounts.expired}
              </span>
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
              {USER_FILTER_OPTIONS.map((opt) => {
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
                  const buttons: {
                    action: AdminGrantAction;
                    label: string;
                    isFounderBtn?: boolean;
                  }[] = [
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
                            className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${getSubBadgeClass(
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
                              {row.isActive ? `${row.daysRemaining}d left` : '0d left'}
                            </span>
                          )}
                          <span className="font-mono text-[11px] opacity-75 truncate max-w-[180px]">
                            {row.uid}
                          </span>
                        </div>
                      </div>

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
      )}

      {/* Receipt Lightbox Zoom Modal */}
      {lightboxRequest && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Full-size receipt preview"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#091323]/80 backdrop-blur-xs p-3 sm:p-6"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setLightboxRequest(null);
          }}
        >
          <div className="w-full max-w-2xl max-h-[92vh] overflow-y-auto mc-card-elevated rounded-[19px]">
            <div className="px-4 py-3 border-b border-[var(--border-subtle)] flex items-center justify-between gap-3 sticky top-0 bg-[var(--bg-elevated)] z-10">
              <div className="min-w-0">
                <p className="text-sm font-bold text-[var(--text-primary)] truncate">
                  {lightboxRequest.email} · {getPlanDisplayLabel(lightboxRequest.plan)} (RM {lightboxRequest.amountMYR})
                </p>
                {lightboxRequest.referenceNote && (
                  <p className="text-xs font-mono text-[var(--text-secondary)] truncate">
                    Ref: {lightboxRequest.referenceNote}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setLightboxRequest(null)}
                aria-label="Close receipt preview"
                className="min-h-[36px] min-w-[36px] rounded-xl flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--soft-tint)] cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 bg-white flex justify-center">
              <img
                src={lightboxRequest.receiptDataUrl}
                alt={`Full-size receipt from ${lightboxRequest.email}`}
                className="max-w-full max-h-[75vh] object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}

      {/* Reject Reason Modal */}
      {rejectTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reject-modal-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#091323]/65 backdrop-blur-[3px] p-0 sm:p-4"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget && !inboxBusyId) setRejectTarget(null);
          }}
        >
          <form
            onSubmit={(e) => void handleConfirmReject(e)}
            className="w-full sm:max-w-md mc-card-elevated rounded-t-[19px] sm:rounded-[19px] overflow-hidden"
          >
            <div className="px-5 pt-5 pb-3 border-b border-[var(--border-subtle)] flex items-start justify-between gap-3">
              <div>
                <h2
                  id="reject-modal-title"
                  className="text-base font-bold text-[var(--text-primary)]"
                >
                  Reject Payment Receipt
                </h2>
                <p className="text-xs text-[var(--text-secondary)] mt-0.5 truncate">
                  {rejectTarget.email} · RM {rejectTarget.amountMYR}
                </p>
              </div>
              <button
                type="button"
                disabled={Boolean(inboxBusyId)}
                onClick={() => setRejectTarget(null)}
                aria-label="Close reject dialog"
                className="min-h-[34px] min-w-[34px] rounded-xl flex items-center justify-center text-[var(--text-secondary)] hover:bg-[var(--soft-tint)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-3.5">
              <div className="flex flex-wrap gap-1.5">
                {REJECT_REASON_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setRejectReason(preset)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-semibold cursor-pointer ${
                      rejectReason === preset ? 'mc-btn-primary' : 'mc-btn-secondary'
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="reject-reason-input"
                  className="block text-xs font-semibold text-[var(--text-primary)]"
                >
                  Reason <span className="font-normal text-[var(--text-secondary)]">(optional)</span>
                </label>
                <input
                  id="reject-reason-input"
                  type="text"
                  maxLength={240}
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                  placeholder="e.g., Amount mismatch or unclear receipt"
                  className="w-full min-h-[40px] px-3 py-2 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-strong)] focus:border-rose-500 text-sm text-[var(--text-primary)]"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  disabled={Boolean(inboxBusyId)}
                  onClick={() => setRejectTarget(null)}
                  className="min-h-[38px] px-4 py-1.5 rounded-xl mc-btn-secondary text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={Boolean(inboxBusyId)}
                  className="min-h-[38px] px-4 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-55"
                >
                  {inboxBusyId && <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />}
                  <span>Confirm Reject</span>
                </button>
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

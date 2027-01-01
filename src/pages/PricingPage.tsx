import { useState } from 'react';
import type { User } from 'firebase/auth';
import {
  AlertCircle,
  CalendarClock,
  Check,
  Clock,
  Crown,
  LogIn,
  Minus,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import ActivationModal from '../components/ActivationModal';
import { ProBadge } from '../components/ProFeatureGate';
import { useProAccess } from '../contexts/ProAccessContext';
import {
  PRICING_PLANS,
  deriveProAccessState,
  formatMytExpiryDate,
  getPlanDisplayLabel,
  isOwnerEmail,
  type PricingPlanOption,
  type ResolvedSubscription,
} from '../services/subscriptionService';

export interface PricingPageProps {
  authUser: User | null;
  authBusy: boolean;
  subscription: ResolvedSubscription | null;
  subscriptionLoading?: boolean;
  onSignIn: () => void;
  onRefreshSubscription?: () => Promise<void> | void;
}

interface ComparisonRow {
  feature: string;
  note?: string;
  free: boolean | string;
  pro: boolean | string;
}

const COMPARISON_ROWS: readonly ComparisonRow[] = [
  {
    feature: 'Home Dashboard, Study Compass & Block Switcher',
    free: true,
    pro: true,
  },
  {
    feature: 'FSRS Adaptive Spaced Repetition Queue',
    free: true,
    pro: true,
  },
  {
    feature: 'Personal Analytics, Streaks & Leaderboard',
    free: true,
    pro: true,
  },
  {
    feature: 'MTF (A–E), SBAQ (A–D) & SEQ/PBQ Practice',
    note: 'Includes local keyword-stemming SEQ grading',
    free: true,
    pro: true,
  },
  {
    feature: 'Manual Card Creation (MTF, SBAQ, SEQ) & Offline PYQ Parser',
    free: true,
    pro: true,
  },
  {
    feature: 'Themes: Signature Batik & Midnight Dark',
    free: true,
    pro: true,
  },
  {
    feature: 'OSPE Circuits, Pin Builder & Slide-to-OSPE',
    free: false,
    pro: true,
  },
  {
    feature: 'Flashcards (Flip & Cloze) & Clash Decks',
    free: false,
    pro: true,
  },
  {
    feature: 'Curated UiTM Module Packs & Batch Library Hub',
    note: 'Free can browse titles & previews',
    free: 'Browse only',
    pro: 'Full access',
  },
  {
    feature: 'Live AI Tools (Question Generator, SEQ Grader, Vision OCR)',
    free: false,
    pro: true,
  },
  {
    feature: 'RxVault Pharmacology & Pharmacy Counter Cases',
    free: false,
    pro: true,
  },
  {
    feature: 'AnatoLab 3D Companion Launch',
    free: false,
    pro: true,
  },
  {
    feature: 'Extra Themes: Pink Matcha & Liquid Chrome',
    free: false,
    pro: true,
  },
] as const;

export default function PricingPage({
  authUser,
  authBusy,
  subscription,
  subscriptionLoading = false,
  onSignIn,
  onRefreshSubscription,
}: PricingPageProps) {
  const { latestPaymentRequest } = useProAccess();
  const [selectedPlan, setSelectedPlan] = useState<PricingPlanOption | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const isOwner = isOwnerEmail(authUser?.email);
  const proState = deriveProAccessState(subscription, isOwner);

  const handleRefresh = async () => {
    if (!onRefreshSubscription || refreshing) return;
    setRefreshing(true);
    try {
      await onRefreshSubscription();
    } finally {
      setRefreshing(false);
    }
  };

  const renderCellValue = (val: boolean | string, isProCol: boolean) => {
    if (typeof val === 'string') {
      return (
        <span
          className={`text-xs font-semibold ${
            isProCol
              ? 'text-emerald-700 dark:text-emerald-300'
              : 'text-[var(--text-secondary)]'
          }`}
        >
          {val}
        </span>
      );
    }
    if (val) {
      return (
        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full mc-pill-sage">
          <Check className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
          <span className="sr-only">Included</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[var(--bg-well)] text-[var(--text-secondary)]/70">
        <Minus className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="sr-only">Not included</span>
      </span>
    );
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-8">
      {/* Page Header */}
      <section className="mc-page-hero p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="w-10 h-10 rounded-xl mc-pill-sky inline-flex items-center justify-center shrink-0">
              <Crown className="w-5 h-5" aria-hidden="true" />
            </span>
            <div className="space-y-1 min-w-0">
              <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                Plans &amp; Pricing
              </h1>
              <p className="text-sm text-[var(--text-secondary)]">
                Core MTF, SBAQ, SEQ &amp; FSRS revision stays free forever. Upgrade to Pro for OSPE, Flashcards, Clash Decks, RxVault, AnatoLab 3D &amp; Live AI.
              </p>
            </div>
          </div>

          {authUser && onRefreshSubscription && (
            <button
              type="button"
              disabled={refreshing || subscriptionLoading}
              onClick={() => void handleRefresh()}
              className="min-h-[40px] px-3.5 py-2 rounded-xl mc-btn-secondary text-xs font-semibold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer disabled:opacity-60"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              <span>Refresh Status</span>
            </button>
          )}
        </div>
      </section>

      {/* Trial / Active Plan / Free Status Card */}
      <section
        aria-labelledby="current-plan-heading"
        className="mc-card rounded-[19px] p-5 sm:p-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          {!authUser ? (
            <>
              <div className="space-y-1.5 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2.5 py-0.5 rounded-full mc-pill-sky text-xs font-bold inline-flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    January 2027 Launch Free Pro Trial
                  </span>
                </div>
                <h2
                  id="current-plan-heading"
                  className="text-lg font-bold text-[var(--text-primary)]"
                >
                  Currently browsing on Free Plan
                </h2>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                  New students who sign in during January 2027 (MYT) automatically unlock 30 days of MedChamp Pro free.
                </p>
              </div>
              <button
                type="button"
                disabled={authBusy}
                onClick={onSignIn}
                className="min-h-[42px] px-4 py-2 rounded-xl mc-btn-primary text-sm font-semibold inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer disabled:opacity-60"
              >
                <LogIn className="w-4 h-4" aria-hidden="true" />
                <span>{authBusy ? 'Signing in…' : 'Sign in with Google'}</span>
              </button>
            </>
          ) : subscriptionLoading && !subscription ? (
            <div className="space-y-1">
              <h2
                id="current-plan-heading"
                className="text-base font-bold text-[var(--text-primary)]"
              >
                Checking your plan status…
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">
                Signed in as {authUser.email}
              </p>
            </div>
          ) : proState.isFounder ? (
            <>
              <div className="space-y-1.5 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2.5 py-0.5 rounded-full mc-pill-peach text-xs font-bold inline-flex items-center gap-1">
                    <Crown className="w-3.5 h-3.5" aria-hidden="true" />
                    Founder
                  </span>
                  <span className="px-2 py-0.5 rounded-full mc-pill-sage text-[11px] font-bold">
                    Pro Active
                  </span>
                </div>
                <h2
                  id="current-plan-heading"
                  className="text-lg font-bold text-[var(--text-primary)]"
                >
                  Permanent Unlimited Pro Access
                </h2>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                  Signed in as <strong className="text-[var(--text-primary)]">{authUser.email}</strong>
                </p>
              </div>
              <div className="rounded-2xl bg-[var(--bg-well)] border border-[var(--border-subtle)] px-4 py-3 text-left sm:text-right shrink-0">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                  Validity
                </span>
                <span className="block text-sm font-bold text-[var(--text-primary)]">
                  Lifetime
                </span>
              </div>
            </>
          ) : proState.isPro && subscription ? (
            <>
              <div className="space-y-1.5 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-bold inline-flex items-center gap-1 ${
                      proState.isTrial ? 'mc-pill-sky' : 'mc-pill-sage'
                    }`}
                  >
                    <CalendarClock className="w-3.5 h-3.5" aria-hidden="true" />
                    {proState.isTrial
                      ? `January Free Pro Trial · ${proState.daysRemaining} ${
                          proState.daysRemaining === 1 ? 'day' : 'days'
                        } left`
                      : getPlanDisplayLabel(proState.plan)}
                  </span>
                  <span className="px-2 py-0.5 rounded-full mc-pill-sage text-[11px] font-bold">
                    Pro Unlocked
                  </span>
                </div>
                <h2
                  id="current-plan-heading"
                  className="text-lg font-bold text-[var(--text-primary)]"
                >
                  {proState.daysRemaining}{' '}
                  {proState.daysRemaining === 1 ? 'day' : 'days'} of Pro access remaining
                </h2>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                  Signed in as <strong className="text-[var(--text-primary)]">{authUser.email}</strong>. Renew anytime to stack extra days on top.
                </p>
              </div>
              <div className="rounded-2xl bg-[var(--bg-well)] border border-[var(--border-subtle)] px-4 py-3 text-left sm:text-right shrink-0">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                  Expires On (MYT)
                </span>
                <span className="block text-sm font-bold text-[var(--text-primary)] tabular-nums">
                  {formatMytExpiryDate(subscription.expiresAt)}
                </span>
                <span className="block text-[11px] text-[var(--text-secondary)] tabular-nums">
                  {proState.daysRemaining} {proState.daysRemaining === 1 ? 'day' : 'days'} left
                </span>
              </div>
            </>
          ) : (
            <>
              <div className="space-y-1.5 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2.5 py-0.5 rounded-full mc-pill-sky text-xs font-bold">
                    Free Plan
                  </span>
                </div>
                <h2
                  id="current-plan-heading"
                  className="text-lg font-bold text-[var(--text-primary)]"
                >
                  Core MBBS Revision — Free Forever
                </h2>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                  Signed in as <strong className="text-[var(--text-primary)]">{authUser.email}</strong>. Your MTF, SBAQ, SEQ, FSRS queue, Analytics, and Leaderboard are active. Upgrade below anytime to unlock Pro tools.
                </p>
              </div>
              {subscription && subscription.plan !== 'free' && (
                <div className="rounded-2xl bg-[var(--bg-well)] border border-[var(--border-subtle)] px-4 py-3 text-left sm:text-right shrink-0">
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                    Last Pro Period
                  </span>
                  <span className="block text-sm font-bold text-[var(--text-primary)] tabular-nums">
                    {formatMytExpiryDate(subscription.expiresAt)}
                  </span>
                  <span className="block text-[11px] text-[var(--text-secondary)]">
                    Moved cleanly to Free
                  </span>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Live Payment Request Status Banner */}
      {authUser && latestPaymentRequest?.status === 'pending' && (
        <section
          role="status"
          aria-live="polite"
          className="rounded-[19px] border border-amber-500/35 bg-amber-500/10 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
        >
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-800 dark:text-amber-200 text-xs font-bold">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Payment Under Review</span>
              </span>
              <span className="text-xs font-bold text-[var(--text-primary)]">
                {getPlanDisplayLabel(latestPaymentRequest.plan)} · RM {latestPaymentRequest.amountMYR}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
              Your receipt has been submitted. Admin will verify and activate Pro shortly.
            </p>
          </div>
          {latestPaymentRequest.referenceNote && (
            <span className="px-3 py-1.5 rounded-xl bg-[var(--bg-surface)]/80 border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-primary)] shrink-0">
              Ref: {latestPaymentRequest.referenceNote}
            </span>
          )}
        </section>
      )}

      {authUser && latestPaymentRequest?.status === 'rejected' && !proState.isPro && (
        <section
          role="alert"
          className="rounded-[19px] mc-pill-blush p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
        >
          <div className="space-y-1 min-w-0">
            <p className="text-xs sm:text-sm font-bold flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Previous payment receipt was not approved</span>
            </p>
            <p className="text-xs opacity-90">
              {latestPaymentRequest.rejectionReason ||
                'Please upload a clearer receipt showing the exact transfer amount and reference number.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              const target =
                PRICING_PLANS.find((p) => p.id === latestPaymentRequest.plan) ??
                PRICING_PLANS[1];
              setSelectedPlan(target);
            }}
            className="min-h-[38px] px-4 py-1.5 rounded-xl mc-btn-primary text-xs font-bold shrink-0 cursor-pointer"
          >
            Resubmit Receipt
          </button>
        </section>
      )}

      {/* 3 Pricing Cards with DocGnosis-Style Artwork Portrait Headers */}
      <section aria-label="MedChamp Pro pricing plans" className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 items-stretch">
        {PRICING_PLANS.map((plan, idx) => {
          const isFeatured = Boolean(plan.featured);
          const isCurrentPlan = Boolean(proState.isPro && proState.plan === plan.id);
          const portraitVariant =
            idx === 1 ? 'mc-portrait-2' : idx === 2 ? 'mc-portrait-3' : 'mc-portrait-1';
          return (
            <div
              key={plan.id}
              className={`mc-card mc-card-hover rounded-[19px] overflow-hidden flex flex-col relative ${
                isFeatured
                  ? 'border-2 border-[var(--accent)] shadow-[var(--card-shadow-elevated)]'
                  : ''
              }`}
            >
              <div className={`w-full mc-card-portrait ${portraitVariant}`}>
                <span className="w-9 h-9 rounded-xl mc-pill-sky inline-flex items-center justify-center shadow-2xs">
                  <Crown className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="flex items-center gap-1.5 flex-wrap justify-end">
                  {plan.highlightBadge && (
                    <span className="px-2.5 py-1 rounded-full mc-pill-sky text-[11px] font-bold inline-flex items-center gap-1 shadow-2xs">
                      <Sparkles className="w-3 h-3" aria-hidden="true" />
                      {plan.highlightBadge}
                    </span>
                  )}
                  {plan.badge && !plan.highlightBadge && (
                    <span className="px-2.5 py-1 rounded-full mc-pill-sage text-[11px] font-bold shadow-2xs">
                      {plan.badge}
                    </span>
                  )}
                  {isCurrentPlan && (
                    <span className="px-2.5 py-1 rounded-full mc-pill-lavender text-[11px] font-bold shadow-2xs">
                      Current Plan
                    </span>
                  )}
                </div>
              </div>

              <div className="p-5 sm:p-6 pt-4 flex-1 flex flex-col">
              <h3 className="text-lg font-bold text-[var(--text-primary)]">
                {plan.name}
              </h3>

              <div className="mt-2 flex items-baseline gap-1.5">
                <span className="text-3xl font-bold tracking-tight text-[var(--text-primary)] tabular-nums">
                  {plan.priceLabel}
                </span>
                <span className="text-sm font-medium text-[var(--text-secondary)]">
                  {plan.periodLabel}
                </span>
              </div>

              <p className="mt-1.5 text-xs sm:text-sm font-medium text-[var(--text-secondary)]">
                {plan.description}
              </p>

              <ul className="mt-5 space-y-2.5 flex-1">
                {plan.perks.map((perk) => (
                  <li
                    key={perk}
                    className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-primary)]"
                  >
                    <Check
                      className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => setSelectedPlan(plan)}
                className={`mt-6 w-full min-h-[44px] px-4 py-2.5 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                  isFeatured ? 'mc-btn-primary' : 'mc-btn-secondary'
                }`}
              >
                {proState.isPro && !proState.isFounder
                  ? `Extend with ${plan.name}`
                  : `Unlock with ${plan.name}`}
              </button>
              </div>
            </div>
          );
        })}
      </section>

      {/* Free vs. Pro Comparison Table */}
      <section aria-labelledby="comparison-heading" className="mc-card rounded-[19px] overflow-hidden">
        <div className="px-5 py-4 sm:px-6 border-b border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h2
              id="comparison-heading"
              className="text-lg font-bold tracking-tight text-[var(--text-primary)]"
            >
              Free vs. Pro Comparison
            </h2>
            <p className="text-xs text-[var(--text-secondary)] mt-0.5">
              Everything you need for daily recall stays free. Pro unlocks stations, AI, curated packs &amp; companion labs.
            </p>
          </div>
          <ProBadge size="sm" />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[var(--bg-well)]/75 border-b border-[var(--border-subtle)]">
                <th className="px-4 sm:px-6 py-3 text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                  Feature
                </th>
                <th className="px-3 sm:px-5 py-3 text-center text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)] w-28 sm:w-32">
                  Free
                </th>
                <th className="px-3 sm:px-5 py-3 text-center text-xs font-bold uppercase tracking-wider text-[var(--accent-strong)] w-28 sm:w-32">
                  Pro
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.feature} className="hover:bg-[var(--bg-well)]/40 transition-colors">
                  <td className="px-4 sm:px-6 py-3 text-xs sm:text-sm">
                    <span className="font-semibold text-[var(--text-primary)] block">
                      {row.feature}
                    </span>
                    {row.note && (
                      <span className="text-[11px] text-[var(--text-secondary)] block mt-0.5">
                        {row.note}
                      </span>
                    )}
                  </td>
                  <td className="px-3 sm:px-5 py-3 text-center whitespace-nowrap">
                    {renderCellValue(row.free, false)}
                  </td>
                  <td className="px-3 sm:px-5 py-3 text-center whitespace-nowrap">
                    {renderCellValue(row.pro, true)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Reassurance Note */}
      <section className="mc-card rounded-[19px] p-4 sm:p-5 flex items-start gap-3 text-xs sm:text-sm text-[var(--text-secondary)]">
        <ShieldCheck
          className="w-5 h-5 shrink-0 mt-0.5 text-[var(--accent)]"
          aria-hidden="true"
        />
        <p>
          Renewals stack automatically on top of any remaining Pro days. If a trial or pass ends, your account drops smoothly to the Free Plan with all progress, streaks, and custom cards preserved.
        </p>
      </section>

      <ActivationModal
        plan={selectedPlan}
        authUser={authUser}
        authBusy={authBusy}
        onSignIn={onSignIn}
        onClose={() => setSelectedPlan(null)}
      />
    </div>
  );
}

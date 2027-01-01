import { useState } from 'react';
import type { User } from 'firebase/auth';
import {
  CalendarClock,
  Check,
  Crown,
  LogIn,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import ActivationModal from '../components/ActivationModal';
import {
  PRICING_PLANS,
  formatMytExpiryDate,
  getPlanDisplayLabel,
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

function getPlanBadgeClass(sub: ResolvedSubscription): string {
  if (sub.isFounder) return 'mc-pill-peach';
  if (!sub.isActive) return 'mc-pill-blush';
  if (sub.isTrial) return 'mc-pill-sky';
  return 'mc-pill-sage';
}

export default function PricingPage({
  authUser,
  authBusy,
  subscription,
  subscriptionLoading = false,
  onSignIn,
  onRefreshSubscription,
}: PricingPageProps) {
  const [selectedPlan, setSelectedPlan] = useState<PricingPlanOption | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = async () => {
    if (!onRefreshSubscription || refreshing) return;
    setRefreshing(true);
    try {
      await onRefreshSubscription();
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-8">
      {/* Page Header */}
      <section className="mc-card rounded-[19px] p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="w-10 h-10 rounded-xl mc-pill-sky inline-flex items-center justify-center shrink-0">
              <Crown className="w-5 h-5" aria-hidden="true" />
            </span>
            <div className="space-y-1 min-w-0">
              <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                Subscription &amp; Pricing
              </h1>
              <p className="text-sm text-[var(--text-secondary)]">
                Simple, student-friendly plans with one-time WhatsApp &amp; DuitNow activation. No hidden fees or auto-renewals.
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

      {/* Trial / Active Plan Status Card */}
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
                    January 2027 Launch Free Trial
                  </span>
                </div>
                <h2
                  id="current-plan-heading"
                  className="text-lg font-bold text-[var(--text-primary)]"
                >
                  Sign in to check your plan or activate your trial
                </h2>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                  New students who sign in during January 2027 (MYT) automatically unlock 30 days of full MedChamp access free.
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
                Checking your subscription status…
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">
                Signed in as {authUser.email}
              </p>
            </div>
          ) : subscription ? (
            <>
              <div className="space-y-1.5 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-bold inline-flex items-center gap-1 ${getPlanBadgeClass(
                      subscription
                    )}`}
                  >
                    {subscription.isFounder ? (
                      <Crown className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <CalendarClock className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    {getPlanDisplayLabel(subscription.plan)}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                      subscription.isActive ? 'mc-pill-sage' : 'mc-pill-blush'
                    }`}
                  >
                    {subscription.isActive ? 'Active' : 'Expired'}
                  </span>
                </div>
                <h2
                  id="current-plan-heading"
                  className="text-lg font-bold text-[var(--text-primary)]"
                >
                  {subscription.isFounder
                    ? 'Permanent Founder Access'
                    : subscription.isActive
                      ? `${subscription.daysRemaining} ${
                          subscription.daysRemaining === 1 ? 'day' : 'days'
                        } remaining`
                      : 'Your access period has ended'}
                </h2>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                  Signed in as{' '}
                  <strong className="text-[var(--text-primary)]">
                    {authUser.email}
                  </strong>
                  {!subscription.isActive &&
                    ' — your study progress & FSRS streak are safely saved.'}
                </p>
              </div>

              <div className="rounded-2xl bg-[var(--bg-well)] border border-[var(--border-subtle)] px-4 py-3 text-left sm:text-right shrink-0">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                  {subscription.isFounder ? 'Validity' : subscription.isActive ? 'Expires On (MYT)' : 'Expired On (MYT)'}
                </span>
                <span className="block text-sm font-bold text-[var(--text-primary)] tabular-nums">
                  {subscription.isFounder
                    ? 'Lifetime'
                    : formatMytExpiryDate(subscription.expiresAt)}
                </span>
                {!subscription.isFounder && (
                  <span className="block text-[11px] text-[var(--text-secondary)] tabular-nums">
                    {subscription.isActive
                      ? `${subscription.daysRemaining} ${
                          subscription.daysRemaining === 1 ? 'day' : 'days'
                        } left`
                      : 'Renew anytime below'}
                  </span>
                )}
              </div>
            </>
          ) : null}
        </div>
      </section>

      {/* 3 Pricing Cards */}
      <section aria-label="MedChamp pricing plans" className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 items-stretch">
        {PRICING_PLANS.map((plan) => {
          const isFeatured = Boolean(plan.featured);
          const isCurrentPlan =
            Boolean(authUser && subscription?.isActive && subscription.plan === plan.id);
          return (
            <div
              key={plan.id}
              className={`mc-card rounded-[19px] p-5 sm:p-6 flex flex-col relative transition-transform ${
                isFeatured
                  ? 'border-2 border-[var(--accent)] shadow-[var(--card-shadow-elevated)]'
                  : ''
              }`}
            >
              {/* Top Badges */}
              <div className="min-h-[26px] mb-3 flex items-center gap-2 flex-wrap">
                {plan.highlightBadge && (
                  <span className="px-2.5 py-1 rounded-full mc-pill-sky text-[11px] font-bold inline-flex items-center gap-1">
                    <Sparkles className="w-3 h-3" aria-hidden="true" />
                    {plan.highlightBadge}
                  </span>
                )}
                {plan.badge && !plan.highlightBadge && (
                  <span className="px-2.5 py-1 rounded-full mc-pill-sage text-[11px] font-bold">
                    {plan.badge}
                  </span>
                )}
                {isCurrentPlan && (
                  <span className="px-2.5 py-1 rounded-full mc-pill-lavender text-[11px] font-bold">
                    Current Plan
                  </span>
                )}
              </div>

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
                {subscription?.isActive && !subscription.isFounder
                  ? `Extend with ${plan.name}`
                  : `Choose ${plan.name}`}
              </button>
            </div>
          );
        })}
      </section>

      {/* Reassurance Note */}
      <section className="mc-card rounded-[19px] p-4 sm:p-5 flex items-start gap-3 text-xs sm:text-sm text-[var(--text-secondary)]">
        <ShieldCheck
          className="w-5 h-5 shrink-0 mt-0.5 text-[var(--accent)]"
          aria-hidden="true"
        />
        <p>
          Renewals always stack on top of any remaining days on your account. Your custom decks, FSRS intervals, and leaderboard XP are never lost even if a plan pauses.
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

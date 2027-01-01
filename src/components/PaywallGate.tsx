import { useState } from 'react';
import type { User } from 'firebase/auth';
import {
  Check,
  Clock,
  Crown,
  Flame,
  Lock,
  Settings,
  Sparkles,
  X,
} from 'lucide-react';
import ActivationModal from './ActivationModal';
import {
  PRICING_PLANS,
  formatMytExpiryDate,
  getPlanDisplayLabel,
  type PricingPlanOption,
  type ResolvedSubscription,
} from '../services/subscriptionService';

export interface TrialExpiryNoticeBannerProps {
  subscription: ResolvedSubscription;
  onViewPlans: () => void;
  onDismiss: () => void;
}

export function TrialExpiryNoticeBanner({
  subscription,
  onViewPlans,
  onDismiss,
}: TrialExpiryNoticeBannerProps) {
  const days = subscription.daysRemaining;
  const expiryLabel = formatMytExpiryDate(subscription.expiresAt);
  const planText = subscription.isTrial ? 'free trial' : getPlanDisplayLabel(subscription.plan);

  return (
    <div
      role="status"
      aria-live="polite"
      className="px-4 sm:px-6 lg:px-8 py-2 bg-[var(--soft-tint)] border-b border-[var(--soft-tint-border)] flex items-center justify-between gap-3 text-xs text-[var(--text-primary)]"
    >
      <div className="flex items-center gap-2 min-w-0">
        <Clock className="w-3.5 h-3.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
        <span className="truncate">
          Your <strong>{planText}</strong> ends in{' '}
          <strong className="tabular-nums">
            {days} {days === 1 ? 'day' : 'days'}
          </strong>{' '}
          ({expiryLabel}).
        </span>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onViewPlans}
          className="px-2.5 py-1 rounded-lg mc-btn-primary text-[11px] font-bold whitespace-nowrap cursor-pointer"
        >
          View Plans
        </button>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss expiry notice"
          className="p-1 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)]/70 cursor-pointer"
        >
          <X className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export interface PaywallGateProps {
  authUser: User;
  subscription: ResolvedSubscription;
  streakDays: number;
  totalAttempts: number;
  onOpenPricing: () => void;
  onOpenSettings: () => void;
}

export default function PaywallGate({
  authUser,
  subscription,
  streakDays,
  totalAttempts,
  onOpenPricing,
  onOpenSettings,
}: PaywallGateProps) {
  const [selectedPlan, setSelectedPlan] = useState<PricingPlanOption | null>(null);

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-8">
      {/* Reassurance Hero Card */}
      <section className="mc-card rounded-[19px] p-6 sm:p-8 text-center space-y-4">
        <div className="mx-auto w-12 h-12 rounded-2xl mc-pill-peach inline-flex items-center justify-center">
          <Lock className="w-6 h-6" aria-hidden="true" />
        </div>

        <div className="space-y-2 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full mc-pill-blush text-xs font-bold">
            <span>{getPlanDisplayLabel(subscription.plan)}</span>
            {subscription.expiresAt && (
              <span className="opacity-80">
                · Ended {formatMytExpiryDate(subscription.expiresAt)}
              </span>
            )}
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Continue Your MedChamp Revision
          </h1>
          <p className="text-sm sm:text-base font-medium text-[var(--text-secondary)]">
            Your study progress &amp; FSRS streak are safely saved—renew anytime to continue.
          </p>
        </div>

        {(streakDays > 0 || totalAttempts > 0) && (
          <div className="flex items-center justify-center gap-2.5 flex-wrap pt-1">
            {streakDays > 0 && (
              <span className="px-3 py-1 rounded-full mc-pill-peach text-xs font-bold inline-flex items-center gap-1.5 tabular-nums">
                <Flame className="w-3.5 h-3.5" aria-hidden="true" />
                {streakDays}-day streak preserved
              </span>
            )}
            {totalAttempts > 0 && (
              <span className="px-3 py-1 rounded-full mc-pill-sage text-xs font-bold inline-flex items-center gap-1.5 tabular-nums">
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                {totalAttempts} {totalAttempts === 1 ? 'review' : 'reviews'} saved
              </span>
            )}
          </div>
        )}

        <div className="flex items-center justify-center gap-2.5 flex-wrap pt-1">
          <button
            type="button"
            onClick={onOpenPricing}
            className="min-h-[40px] px-4 py-2 rounded-xl mc-btn-secondary text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Crown className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
            <span>Open Full Pricing Page</span>
          </button>
          <button
            type="button"
            onClick={onOpenSettings}
            className="min-h-[40px] px-4 py-2 rounded-xl mc-btn-secondary text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Settings className="w-4 h-4 text-[var(--text-secondary)]" aria-hidden="true" />
            <span>Account &amp; Settings</span>
          </button>
        </div>
      </section>

      {/* 3 Pricing Cards */}
      <section aria-label="Choose a plan to continue" className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 items-stretch">
        {PRICING_PLANS.map((plan) => {
          const isFeatured = Boolean(plan.featured);
          return (
            <div
              key={plan.id}
              className={`mc-card rounded-[19px] p-5 sm:p-6 flex flex-col ${
                isFeatured
                  ? 'border-2 border-[var(--accent)] shadow-[var(--card-shadow-elevated)]'
                  : ''
              }`}
            >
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
              </div>

              <h2 className="text-lg font-bold text-[var(--text-primary)]">
                {plan.name}
              </h2>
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

              <ul className="mt-4 space-y-2 flex-1">
                {plan.perks.slice(0, 3).map((perk) => (
                  <li
                    key={perk}
                    className="flex items-start gap-2 text-xs text-[var(--text-primary)]"
                  >
                    <Check
                      className="w-3.5 h-3.5 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => setSelectedPlan(plan)}
                className={`mt-5 w-full min-h-[42px] px-4 py-2 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                  isFeatured ? 'mc-btn-primary' : 'mc-btn-secondary'
                }`}
              >
                Activate {plan.name}
              </button>
            </div>
          );
        })}
      </section>

      <ActivationModal
        plan={selectedPlan}
        authUser={authUser}
        onClose={() => setSelectedPlan(null)}
      />
    </div>
  );
}

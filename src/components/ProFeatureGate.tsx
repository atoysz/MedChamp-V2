import { useEffect, useState, type ReactNode } from 'react';
import type { User } from 'firebase/auth';
import {
  Check,
  Clock,
  Copy,
  Crown,
  ExternalLink,
  Lock,
  LogIn,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { useProAccess } from '../contexts/ProAccessContext';
import {
  PRICING_PLANS,
  buildWhatsAppActivationUrl,
  formatMytExpiryDate,
  getPlanDisplayLabel,
  isWithinJanuary2027MYT,
  type PricingPlanOption,
  type ResolvedSubscription,
} from '../services/subscriptionService';
import { copyTextToClipboard } from '../utils/pwaShare';
import DuitNowPaymentCard from './DuitNowPaymentCard';

export interface ProBadgeProps {
  size?: 'xs' | 'sm';
  className?: string;
}

export function ProBadge({ size = 'xs', className = '' }: ProBadgeProps) {
  const sizeClass =
    size === 'sm'
      ? 'px-2 py-0.5 text-[11px] gap-1'
      : 'px-1.5 py-0.5 text-[9.5px] gap-0.5 leading-none';
  const iconClass = size === 'sm' ? 'w-3 h-3' : 'w-2.5 h-2.5';

  return (
    <span
      className={`inline-flex items-center rounded-full mc-pill-peach font-bold uppercase tracking-wider shrink-0 select-none ${sizeClass} ${className}`}
    >
      <Lock className={iconClass} aria-hidden="true" />
      <span>PRO</span>
    </span>
  );
}

const PRO_UNLOCK_SUMMARY: readonly string[] = [
  'OSPE Circuits, Pin Builder & Slide-to-OSPE',
  'Flashcards (Flip & Cloze) & Clash Decks',
  'Curated UiTM Module Packs & Batch Hub',
  'Live AI Generator, SEQ Grader & Explanations',
  'RxVault Pharmacology & AnatoLab 3D',
  'Matcha Calm & Deep Focus themes',
] as const;

export interface ProUpgradeModalProps {
  open: boolean;
  featureName?: string | null;
  authUser: User | null;
  authBusy?: boolean;
  onSignIn?: () => void;
  onOpenPricing: () => void;
  onClose: () => void;
}

export function ProUpgradeModal({
  open,
  featureName,
  authUser,
  authBusy = false,
  onSignIn,
  onOpenPricing,
  onClose,
}: ProUpgradeModalProps) {
  const [selectedPlanId, setSelectedPlanId] = useState<PricingPlanOption['id']>('semester');
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!open) return;
    setCopiedEmail(false);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const selectedPlan =
    PRICING_PLANS.find((p) => p.id === selectedPlanId) ?? PRICING_PLANS[1];
  const email = authUser?.email?.trim() || '';
  const whatsappUrl = buildWhatsAppActivationUrl(
    selectedPlan.name,
    selectedPlan.priceLabel,
    email
  );
  const titleFeature = featureName?.trim() || 'MedChamp Pro';
  const janTrialOpen = !authUser && isWithinJanuary2027MYT();

  const handleCopyEmail = async () => {
    if (!email) return;
    const ok = await copyTextToClipboard(email);
    if (ok) {
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pro-upgrade-modal-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#091323]/65 backdrop-blur-[3px] p-0 sm:p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full sm:max-w-lg max-h-[92vh] overflow-y-auto mc-card-elevated rounded-t-[19px] sm:rounded-[19px]">
        {/* Header */}
        <div className="px-5 pt-5 pb-4 border-b border-[var(--border-subtle)] flex items-start justify-between gap-3 sticky top-0 bg-[var(--bg-elevated)] z-10">
          <div className="flex items-start gap-2.5 min-w-0">
            <span className="w-9 h-9 rounded-xl mc-pill-peach inline-flex items-center justify-center shrink-0">
              <Crown className="w-5 h-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h2
                id="pro-upgrade-modal-title"
                className="text-base sm:text-lg font-bold text-[var(--text-primary)] leading-tight"
              >
                Unlock {titleFeature}
              </h2>
              <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                Upgrade to MedChamp Pro — core MTF, SBAQ, SEQ &amp; FSRS stay free forever.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close upgrade dialog"
            className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-xl text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--soft-tint)] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4">
          {/* Jan 2027 Free Trial Callout for Guests */}
          {janTrialOpen && onSignIn && (
            <div className="rounded-2xl mc-pill-sky p-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="space-y-0.5 min-w-0">
                <p className="text-xs font-bold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>January 2027 Launch: 30-Day Free Pro Trial</span>
                </p>
                <p className="text-[11px] opacity-90">
                  Sign in with Google to unlock every Pro feature free for 30 days.
                </p>
              </div>
              <button
                type="button"
                disabled={authBusy}
                onClick={() => {
                  onClose();
                  onSignIn();
                }}
                className="min-h-[36px] px-3.5 py-1.5 rounded-xl mc-btn-primary text-xs font-bold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer disabled:opacity-60"
              >
                <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{authBusy ? 'Signing in…' : 'Start Free Trial'}</span>
              </button>
            </div>
          )}

          {/* Included Pro Features */}
          <div className="rounded-2xl bg-[var(--bg-well)] border border-[var(--border-subtle)] p-3.5 space-y-2">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
              Included in MedChamp Pro
            </span>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[var(--text-primary)]">
              {PRO_UNLOCK_SUMMARY.map((item) => (
                <li key={item} className="flex items-start gap-1.5">
                  <Check
                    className="w-3.5 h-3.5 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 3 Student Plans Selector */}
          <div className="space-y-2">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
              Choose a Student Plan
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5" role="radiogroup" aria-label="Select a Pro plan">
              {PRICING_PLANS.map((plan) => {
                const selected = plan.id === selectedPlan.id;
                return (
                  <button
                    key={plan.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setSelectedPlanId(plan.id)}
                    className={`text-left rounded-2xl p-3 border transition-all cursor-pointer flex flex-col justify-between gap-1 ${
                      selected
                        ? 'bg-[var(--soft-tint)] border-2 border-[var(--accent)] shadow-xs'
                        : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-bold text-[var(--text-primary)]">
                        {plan.name}
                      </span>
                      {plan.featured && (
                        <span className="w-2 h-2 rounded-full bg-[var(--accent)] shrink-0" aria-hidden="true" />
                      )}
                    </div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-lg font-bold text-[var(--text-primary)] tabular-nums">
                        {plan.priceLabel}
                      </span>
                      <span className="text-[10.5px] text-[var(--text-secondary)]">
                        {plan.periodLabel}
                      </span>
                    </div>
                    <span className="text-[10.5px] text-[var(--text-secondary)] leading-tight">
                      {plan.featured ? 'Most Popular' : plan.badge || plan.description}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* DuitNow QR Payment Card & 3-Step Flow */}
          <DuitNowPaymentCard
            planName={selectedPlan.name}
            planPriceLabel={selectedPlan.priceLabel}
          />

          {/* Account Email */}
          {authUser && email ? (
            <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-strong)] px-3.5 py-2 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                  Account to Activate
                </span>
                <span className="block text-xs sm:text-sm font-semibold text-[var(--text-primary)] truncate">
                  {email}
                </span>
              </div>
              <button
                type="button"
                onClick={() => void handleCopyEmail()}
                aria-label="Copy signed-in email"
                className="min-h-[34px] min-w-[34px] rounded-lg mc-btn-secondary inline-flex items-center justify-center shrink-0 cursor-pointer"
              >
                {copiedEmail ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-[var(--text-secondary)]" aria-hidden="true" />
                )}
              </button>
            </div>
          ) : (
            onSignIn &&
            !janTrialOpen && (
              <div className="rounded-xl bg-[var(--bg-well)] border border-[var(--border-subtle)] p-3 flex items-center justify-between gap-3">
                <span className="text-xs text-[var(--text-secondary)]">
                  Sign in with Google so we know which account to activate.
                </span>
                <button
                  type="button"
                  disabled={authBusy}
                  onClick={() => {
                    onClose();
                    onSignIn();
                  }}
                  className="min-h-[34px] px-3 py-1 rounded-lg mc-btn-secondary text-xs font-semibold shrink-0 cursor-pointer"
                >
                  Sign in
                </button>
              </div>
            )
          )}

          {/* Actions */}
          <div className="space-y-2 pt-1">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors shadow-xs"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Send Receipt via WhatsApp ({selectedPlan.priceLabel})</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-85" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenPricing();
              }}
              className="w-full min-h-[40px] px-4 py-2 rounded-xl mc-btn-secondary text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Crown className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
              <span>View Full Pricing &amp; Free vs. Pro Comparison</span>
            </button>
          </div>

          <div className="flex items-start gap-2 rounded-xl bg-[var(--soft-tint)]/75 border border-[var(--soft-tint-border)] px-3 py-2 text-[11px] text-[var(--text-secondary)]">
            <ShieldCheck
              className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[var(--accent)]"
              aria-hidden="true"
            />
            <p>Your account is activated shortly after receipt verification.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export interface ProFeatureGateProps {
  featureName: string;
  description: string;
  highlights?: string[];
  onOpenPricing: () => void;
  children: ReactNode;
}

export function ProFeatureGate({
  featureName,
  description,
  highlights = [],
  onOpenPricing,
  children,
}: ProFeatureGateProps) {
  const { isPro, openUpgradeModal } = useProAccess();

  if (isPro) {
    return <>{children}</>;
  }

  return (
    <section className="max-w-3xl mx-auto mc-card rounded-[19px] p-6 sm:p-8 text-center space-y-5">
      <div className="flex flex-col items-center gap-3">
        <div className="w-12 h-12 rounded-2xl mc-pill-peach inline-flex items-center justify-center">
          <Lock className="w-6 h-6" aria-hidden="true" />
        </div>
        <ProBadge size="sm" />
      </div>

      <div className="space-y-2 max-w-xl mx-auto">
        <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
          {featureName}
        </h1>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
          {description}
        </p>
      </div>

      {highlights.length > 0 && (
        <ul className="max-w-lg mx-auto grid grid-cols-1 sm:grid-cols-2 gap-2 text-left text-xs sm:text-sm text-[var(--text-primary)] pt-1">
          {highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 rounded-xl bg-[var(--bg-well)] border border-[var(--border-subtle)] px-3 py-2"
            >
              <Check
                className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-2">
        <button
          type="button"
          onClick={() => openUpgradeModal(featureName)}
          className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-xl mc-btn-primary text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
        >
          <Crown className="w-4 h-4" aria-hidden="true" />
          <span>Upgrade to Pro — from RM 3/mo</span>
        </button>
        <button
          type="button"
          onClick={onOpenPricing}
          className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-xl mc-btn-secondary text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>Compare Free vs. Pro</span>
        </button>
      </div>

      <p className="text-xs text-[var(--text-secondary)]">
        Your core MTF, SBAQ, SEQ/PBQ practice, FSRS queue, Analytics, and Leaderboard remain free forever.
      </p>
    </section>
  );
}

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

  return (
    <div
      role="status"
      aria-live="polite"
      className="px-4 sm:px-6 lg:px-8 py-2 bg-[var(--soft-tint)] border-b border-[var(--soft-tint-border)] flex items-center justify-between gap-3 text-xs text-[var(--text-primary)]"
    >
      <div className="flex items-center gap-2 min-w-0">
        <Clock className="w-3.5 h-3.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
        <span className="truncate">
          {subscription.isTrial ? (
            <>
              <strong>January Free Pro Trial</strong> ·{' '}
              <strong className="tabular-nums">
                {days} {days === 1 ? 'day' : 'days'} left
              </strong>{' '}
              ({expiryLabel})
            </>
          ) : (
            <>
              Your <strong>{getPlanDisplayLabel(subscription.plan)}</strong> ends in{' '}
              <strong className="tabular-nums">
                {days} {days === 1 ? 'day' : 'days'}
              </strong>{' '}
              ({expiryLabel}).
            </>
          )}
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

export default ProFeatureGate;

import { useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  Check,
  Copy,
  ExternalLink,
  LogIn,
  MessageCircle,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  buildWhatsAppActivationUrl,
  type PricingPlanOption,
} from '../services/subscriptionService';
import { copyTextToClipboard } from '../utils/pwaShare';
import DuitNowPaymentCard from './DuitNowPaymentCard';

export interface ActivationModalProps {
  plan: PricingPlanOption | null;
  authUser: User | null;
  authBusy?: boolean;
  onSignIn?: () => void;
  onClose: () => void;
}

export default function ActivationModal({
  plan,
  authUser,
  authBusy = false,
  onSignIn,
  onClose,
}: ActivationModalProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!plan) return;
    setCopiedEmail(false);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [plan, onClose]);

  if (!plan) return null;

  const email = authUser?.email?.trim() || '';
  const whatsappUrl = buildWhatsAppActivationUrl(
    plan.name,
    plan.priceLabel,
    email
  );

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
      aria-labelledby="activation-modal-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#091323]/65 backdrop-blur-[3px] p-0 sm:p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full sm:max-w-lg max-h-[92vh] overflow-y-auto mc-card-elevated rounded-t-[19px] sm:rounded-[19px]">
        {/* Header */}
        <div className="px-5 pt-5 pb-4 border-b border-[var(--border-subtle)] flex items-start justify-between gap-3 sticky top-0 bg-[var(--bg-elevated)] z-10">
          <div className="flex items-start gap-2.5 min-w-0">
            <span className="w-9 h-9 rounded-xl mc-pill-sage inline-flex items-center justify-center shrink-0">
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h2
                id="activation-modal-title"
                className="text-base font-bold text-[var(--text-primary)] leading-tight"
              >
                Activate via WhatsApp / DuitNow
              </h2>
              <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                Quick manual verification — no auto-renewal traps.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close activation dialog"
            className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-xl text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--soft-tint)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4">
          {/* Selected Plan Summary */}
          <div className="rounded-2xl bg-[var(--bg-well)] border border-[var(--border-subtle)] p-4 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                Selected Plan
              </span>
              <span className="block text-base font-bold text-[var(--text-primary)] truncate">
                {plan.name}
              </span>
              <span className="block text-xs text-[var(--text-secondary)]">
                {plan.description}
              </span>
            </div>
            <div className="text-right shrink-0">
              <span className="block text-xl font-bold tracking-tight text-[var(--accent-strong)] tabular-nums">
                {plan.priceLabel}
              </span>
              <span className="block text-[11px] text-[var(--text-secondary)]">
                {plan.periodLabel}
              </span>
            </div>
          </div>

          {/* DuitNow QR Payment Card & 3-Step Flow */}
          <DuitNowPaymentCard
            planName={plan.name}
            planPriceLabel={plan.priceLabel}
          />

          {/* Student Email */}
          <div className="space-y-1.5">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
              Account to Activate
            </span>
            {authUser && email ? (
              <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-strong)] px-3.5 py-2.5 flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-[var(--text-primary)] truncate">
                  {email}
                </span>
                <button
                  type="button"
                  onClick={() => void handleCopyEmail()}
                  aria-label="Copy signed-in email"
                  title={copiedEmail ? 'Copied!' : 'Copy email'}
                  className="min-h-[34px] min-w-[34px] rounded-lg mc-btn-secondary inline-flex items-center justify-center shrink-0 cursor-pointer"
                >
                  {copiedEmail ? (
                    <Check
                      className="w-4 h-4 text-emerald-600 dark:text-emerald-400"
                      aria-hidden="true"
                    />
                  ) : (
                    <Copy
                      className="w-4 h-4 text-[var(--text-secondary)]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              </div>
            ) : (
              <div className="rounded-xl bg-[var(--bg-well)] border border-[var(--border-subtle)] p-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <p className="text-xs text-[var(--text-secondary)]">
                  Sign in with Google so we know which account to activate.
                </p>
                {onSignIn && (
                  <button
                    type="button"
                    disabled={authBusy}
                    onClick={onSignIn}
                    className="min-h-[38px] px-3.5 py-1.5 rounded-xl mc-btn-primary text-xs font-semibold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer disabled:opacity-60"
                  >
                    <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{authBusy ? 'Signing in…' : 'Sign in'}</span>
                  </button>
                )}
              </div>
            )}
          </div>

          {/* WhatsApp CTA */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors shadow-xs"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Send Receipt via WhatsApp</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-85" aria-hidden="true" />
          </a>

          {/* Verification Note */}
          <div className="flex items-start gap-2 rounded-xl bg-[var(--soft-tint)]/75 border border-[var(--soft-tint-border)] px-3.5 py-2.5 text-xs text-[var(--text-secondary)]">
            <ShieldCheck
              className="w-4 h-4 shrink-0 mt-0.5 text-[var(--accent)]"
              aria-hidden="true"
            />
            <p>
              Your account is activated shortly after receipt verification.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

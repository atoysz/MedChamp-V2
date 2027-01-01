import { useEffect } from 'react';
import type { User } from 'firebase/auth';
import { QrCode, X } from 'lucide-react';
import { useProAccess } from '../contexts/ProAccessContext';
import type { PricingPlanOption } from '../services/subscriptionService';
import DuitNowPaymentCard from './DuitNowPaymentCard';
import ReceiptSubmissionForm from './ReceiptSubmissionForm';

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
  const {
    latestPaymentRequest,
    userUsername,
    notifyPaymentRequestSubmitted,
  } = useProAccess();

  useEffect(() => {
    if (!plan) return;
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
              <QrCode className="w-5 h-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h2
                id="activation-modal-title"
                className="text-base font-bold text-[var(--text-primary)] leading-tight"
              >
                Activate with DuitNow QR
              </h2>
              <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                Transfer and upload your receipt right here — no auto-renewal traps.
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

          {/* In-App Receipt Submission Form */}
          <ReceiptSubmissionForm
            plan={plan}
            authUser={authUser}
            authBusy={authBusy}
            username={userUsername}
            latestRequest={latestPaymentRequest}
            onSignIn={onSignIn}
            onSubmitted={(record) => notifyPaymentRequestSubmitted(record)}
          />
        </div>
      </div>
    </div>
  );
}

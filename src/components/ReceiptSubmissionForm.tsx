import { useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  AlertCircle,
  Check,
  Clock,
  Loader2,
  LogIn,
  ShieldCheck,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  compressReceiptImage,
  getPlanAmountMYR,
  submitPaymentRequest,
  type CompressedReceiptResult,
  type PaymentRequestRecord,
} from '../services/paymentRequestService';
import {
  getPlanDisplayLabel,
  type PricingPlanOption,
} from '../services/subscriptionService';
import { copyTextToClipboard } from '../utils/pwaShare';

export interface ReceiptSubmissionFormProps {
  plan: PricingPlanOption;
  authUser: User | null;
  authBusy?: boolean;
  username?: string;
  latestRequest?: PaymentRequestRecord | null;
  onSignIn?: () => void;
  onSubmitted?: (record: PaymentRequestRecord) => void;
}

export default function ReceiptSubmissionForm({
  plan,
  authUser,
  authBusy = false,
  username,
  latestRequest = null,
  onSignIn,
  onSubmitted,
}: ReceiptSubmissionFormProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [receipt, setReceipt] = useState<CompressedReceiptResult | null>(null);
  const [compressing, setCompressing] = useState(false);
  const [referenceNote, setReferenceNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const email = authUser?.email?.trim() || '';

  const handleCopyEmail = async () => {
    if (!email) return;
    const ok = await copyTextToClipboard(email);
    if (ok) {
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setCompressing(true);
    setError(null);
    try {
      const compressed = await compressReceiptImage(file);
      setReceipt(compressed);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not process this receipt image. Please try a JPG or PNG screenshot.'
      );
    } finally {
      setCompressing(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authUser) return;
    if (!receipt) {
      setError('Please upload your DuitNow transfer receipt screenshot first.');
      return;
    }

    setSubmitting(true);
    setError(null);
    try {
      const created = await submitPaymentRequest({
        uid: authUser.uid,
        email,
        username,
        plan: plan.id,
        amountMYR: getPlanAmountMYR(plan.id),
        receiptDataUrl: receipt.dataUrl,
        referenceNote,
      });
      setReceipt(null);
      setReferenceNote('');
      onSubmitted?.(created);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not submit your payment request. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (!authUser) {
    return (
      <div className="rounded-2xl bg-[var(--bg-well)] border border-[var(--border-subtle)] p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="space-y-0.5 min-w-0">
          <p className="text-xs font-bold text-[var(--text-primary)]">
            Sign in to submit your receipt
          </p>
          <p className="text-[11px] text-[var(--text-secondary)]">
            We link your payment verification directly to your Google account.
          </p>
        </div>
        {onSignIn && (
          <button
            type="button"
            disabled={authBusy}
            onClick={onSignIn}
            className="min-h-[38px] px-4 py-1.5 rounded-xl mc-btn-primary text-xs font-bold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer disabled:opacity-60"
          >
            <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{authBusy ? 'Signing in…' : 'Sign in with Google'}</span>
          </button>
        )}
      </div>
    );
  }

  if (latestRequest?.status === 'pending') {
    return (
      <div className="rounded-2xl border border-amber-500/35 bg-amber-500/10 p-4 space-y-2.5">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-800 dark:text-amber-200 text-xs font-bold">
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Payment Under Review</span>
          </span>
          <span className="text-xs font-semibold text-[var(--text-primary)]">
            {getPlanDisplayLabel(latestRequest.plan)} · RM {latestRequest.amountMYR}
          </span>
        </div>
        <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
          Your receipt has been submitted. Admin will verify and activate Pro shortly.
        </p>
        {latestRequest.referenceNote && (
          <p className="text-[11px] font-mono text-[var(--text-primary)] bg-[var(--bg-surface)]/80 border border-[var(--border-subtle)] rounded-lg px-2.5 py-1.5 inline-block">
            Ref: {latestRequest.referenceNote}
          </p>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={(e) => void handleSubmit(e)} className="space-y-3.5">
      {/* Signed-in Account Email */}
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
          className="min-h-[32px] px-2.5 rounded-lg mc-btn-secondary text-[11px] font-semibold inline-flex items-center gap-1 shrink-0 cursor-pointer"
        >
          {copiedEmail ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              <span>Copied</span>
            </>
          ) : (
            <span>Copy</span>
          )}
        </button>
      </div>

      {/* Previous Rejection Notice */}
      {latestRequest?.status === 'rejected' && (
        <div
          role="alert"
          className="rounded-xl mc-pill-blush px-3.5 py-2.5 text-xs space-y-0.5"
        >
          <p className="font-bold flex items-center gap-1.5">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Previous receipt was not approved</span>
          </p>
          <p className="opacity-90">
            {latestRequest.rejectionReason ||
              'Please upload a clearer receipt showing the exact transfer amount and reference number.'}
          </p>
        </div>
      )}

      {/* Upload Receipt Screenshot */}
      <div className="space-y-1.5">
        <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
          Upload Receipt Screenshot
        </span>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={(e) => void handleFileChange(e)}
          className="hidden"
          aria-label="Upload DuitNow receipt screenshot"
        />

        {receipt ? (
          <div className="rounded-2xl bg-[var(--bg-well)] border border-[var(--border-subtle)] p-3 flex items-center gap-3">
            <img
              src={receipt.dataUrl}
              alt="Uploaded receipt preview"
              className="w-16 h-20 rounded-xl object-cover border border-[var(--border-strong)] bg-white shrink-0"
            />
            <div className="min-w-0 flex-1 space-y-1">
              <p className="text-xs font-bold text-[var(--text-primary)]">
                Receipt ready to submit
              </p>
              <p className="text-[11px] text-[var(--text-secondary)] tabular-nums">
                Compressed JPEG · {Math.max(1, Math.round(receipt.sizeBytes / 1024))} KB ({receipt.width}×{receipt.height})
              </p>
              <div className="flex items-center gap-2 pt-0.5">
                <button
                  type="button"
                  disabled={compressing || submitting}
                  onClick={() => fileInputRef.current?.click()}
                  className="text-[11px] font-semibold text-[var(--accent-strong)] hover:underline cursor-pointer disabled:opacity-50"
                >
                  Change image
                </button>
                <button
                  type="button"
                  disabled={compressing || submitting}
                  onClick={() => setReceipt(null)}
                  className="text-[11px] font-semibold text-rose-600 dark:text-rose-400 hover:underline inline-flex items-center gap-1 cursor-pointer disabled:opacity-50"
                >
                  <Trash2 className="w-3 h-3" aria-hidden="true" />
                  <span>Remove</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <button
            type="button"
            disabled={compressing || submitting}
            onClick={() => fileInputRef.current?.click()}
            className="w-full min-h-[82px] px-4 py-3 rounded-2xl border-2 border-dashed border-[var(--border-strong)] hover:border-[var(--accent)] bg-[var(--bg-well)]/60 hover:bg-[var(--soft-tint)]/70 flex flex-col items-center justify-center gap-1.5 text-center transition-colors cursor-pointer disabled:opacity-60"
          >
            {compressing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin text-[var(--accent)]" aria-hidden="true" />
                <span className="text-xs font-semibold text-[var(--text-primary)]">
                  Compressing receipt screenshot…
                </span>
              </>
            ) : (
              <>
                <Upload className="w-5 h-5 text-[var(--accent)]" aria-hidden="true" />
                <span className="text-xs font-bold text-[var(--text-primary)]">
                  Tap to upload receipt screenshot
                </span>
                <span className="text-[11px] text-[var(--text-secondary)]">
                  JPG, PNG, or WebP · auto-compressed for fast verification
                </span>
              </>
            )}
          </button>
        )}
      </div>

      {/* Optional Reference / Bank Note */}
      <div className="space-y-1">
        <label
          htmlFor={`receipt-ref-${plan.id}`}
          className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]"
        >
          Reference / Bank Note <span className="font-normal normal-case">(optional)</span>
        </label>
        <input
          id={`receipt-ref-${plan.id}`}
          type="text"
          maxLength={140}
          value={referenceNote}
          onChange={(e) => setReferenceNote(e.target.value)}
          placeholder="e.g., MAE · Ref 12345 or TNG eWallet"
          className="w-full min-h-[40px] px-3 py-2 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-strong)] focus:border-[var(--accent)] text-xs sm:text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/70"
        />
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-xl mc-pill-blush px-3.5 py-2 text-xs font-semibold"
        >
          {error}
        </div>
      )}

      {/* Primary Submit Button */}
      <button
        type="submit"
        disabled={!receipt || compressing || submitting}
        className="w-full min-h-[44px] px-4 py-2.5 rounded-xl mc-btn-primary text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {submitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            <span>Submitting Receipt…</span>
          </>
        ) : (
          <span>Submit Payment for Verification</span>
        )}
      </button>

      <div className="flex items-start gap-2 rounded-xl bg-[var(--soft-tint)]/75 border border-[var(--soft-tint-border)] px-3 py-2 text-[11px] text-[var(--text-secondary)]">
        <ShieldCheck
          className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[var(--accent)]"
          aria-hidden="true"
        />
        <p>Your receipt goes strictly to the MedChamp admin inbox for verification.</p>
      </div>
    </form>
  );
}

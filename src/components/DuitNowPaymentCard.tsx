import { useState } from 'react';
import { Download, QrCode } from 'lucide-react';

export interface DuitNowPaymentCardProps {
  planName: string;
  planPriceLabel: string;
}

interface QrOption {
  id: 'bank' | 'tng';
  badge: string;
  subLabel: string;
  src: string;
  alt: string;
  downloadName: string;
  downloadLabel: string;
}

const QR_OPTIONS: readonly QrOption[] = [
  {
    id: 'bank',
    badge: 'Bank QR',
    subLabel: 'CIMB · DuitNow',
    src: '/duitnow-bank-qr.png',
    alt: 'MedChamp Bank DuitNow QR Code (CIMB)',
    downloadName: 'MedChamp-Bank-DuitNow-QR.png',
    downloadLabel: 'Download Bank QR',
  },
  {
    id: 'tng',
    badge: 'TNG QR',
    subLabel: "Touch 'n Go eWallet",
    src: '/duitnow-tng-qr.jpeg',
    alt: "MedChamp TNG eWallet DuitNow QR Code (Touch 'n Go)",
    downloadName: 'MedChamp-TNG-DuitNow-QR.jpeg',
    downloadLabel: 'Download TNG QR',
  },
] as const;

export default function DuitNowPaymentCard({
  planName,
  planPriceLabel,
}: DuitNowPaymentCardProps) {
  const [failedMap, setFailedMap] = useState<Partial<Record<'bank' | 'tng', boolean>>>({});

  return (
    <div className="rounded-2xl bg-[var(--bg-well)] border border-[var(--border-subtle)] p-4 space-y-4">
      {/* Fee Badge */}
      <div className="flex justify-center">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full mc-pill-sage text-[11px] font-bold">
          <QrCode className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>RM 0 Transaction Fee · DuitNow QR</span>
        </span>
      </div>

      {/* Both QR Codes: Bank QR (CIMB) & TNG QR (Touch 'n Go eWallet) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {QR_OPTIONS.map((opt) => {
          const imgError = Boolean(failedMap[opt.id]);
          return (
            <div key={opt.id} className="flex flex-col items-center gap-2">
              <div className="text-center">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full mc-pill-sky text-[11px] font-bold">
                  {opt.badge}
                </span>
                <span className="block text-[10.5px] font-medium text-[var(--text-secondary)] mt-0.5">
                  {opt.subLabel}
                </span>
              </div>

              {/* Pure White QR Container (ALWAYS white even in Dark Mode for scanner reliability) */}
              <div className="bg-white p-3 rounded-2xl border border-slate-200 max-w-[220px] w-full mx-auto shadow-xs">
                {imgError ? (
                  <div
                    role="img"
                    aria-label={`${opt.badge} placeholder`}
                    className="aspect-square rounded-xl bg-slate-50 border border-dashed border-slate-300 p-3 flex flex-col items-center justify-center text-center gap-1.5"
                  >
                    <QrCode className="w-7 h-7 text-slate-400" aria-hidden="true" />
                    <p className="text-[10.5px] font-medium text-slate-600 leading-snug">
                      {opt.badge} image unavailable. Please try refreshing or contact support in Settings.
                    </p>
                  </div>
                ) : (
                  <img
                    src={opt.src}
                    alt={opt.alt}
                    onError={() =>
                      setFailedMap((prev) => ({ ...prev, [opt.id]: true }))
                    }
                    className="w-full h-auto rounded-xl block"
                  />
                )}
              </div>

              {!imgError && (
                <a
                  href={opt.src}
                  download={opt.downloadName}
                  className="min-h-[34px] px-3 py-1 rounded-xl mc-btn-secondary text-[11px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                  <span>{opt.downloadLabel}</span>
                </a>
              )}
            </div>
          );
        })}
      </div>

      {/* Clear 3-Step Payment Flow */}
      <ol className="space-y-2 text-xs text-[var(--text-secondary)]">
        <li className="flex items-start gap-2.5">
          <span className="w-5 h-5 rounded-full mc-pill-sky text-[10.5px] font-bold inline-flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
            1
          </span>
          <span className="leading-snug">
            Scan or download either the <strong className="text-[var(--text-primary)]">Bank QR</strong> or{' '}
            <strong className="text-[var(--text-primary)]">TNG QR</strong> and transfer the exact plan amount (
            <strong className="text-[var(--text-primary)]">{planPriceLabel}</strong>{' '}
            for {planName}).
          </span>
        </li>
        <li className="flex items-start gap-2.5">
          <span className="w-5 h-5 rounded-full mc-pill-sky text-[10.5px] font-bold inline-flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
            2
          </span>
          <span className="leading-snug">
            Upload your receipt screenshot below and tap{' '}
            <strong className="text-[var(--text-primary)]">&ldquo;Submit Payment for Verification&rdquo;</strong>.
          </span>
        </li>
        <li className="flex items-start gap-2.5">
          <span className="w-5 h-5 rounded-full mc-pill-sky text-[10.5px] font-bold inline-flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
            3
          </span>
          <span className="leading-snug">
            Your Pro access activates shortly after verification (all study progress stays safely synced).
          </span>
        </li>
      </ol>
    </div>
  );
}

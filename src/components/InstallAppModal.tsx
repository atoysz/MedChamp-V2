import { useEffect } from 'react';
import { PlusSquare, Share, Smartphone, X } from 'lucide-react';

interface InstallAppModalProps {
  isIos: boolean;
  onClose: () => void;
}

export default function InstallAppModal({
  isIos,
  onClose,
}: InstallAppModalProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#091323]/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="install-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-3xl mc-card-elevated p-6 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-2xl mc-pill-sky inline-flex items-center justify-center shrink-0">
              <Smartphone className="w-5 h-5" />
            </span>
            <div>
              <h2
                id="install-modal-title"
                className="text-base font-bold text-[#13294B] dark:text-[#EDF4FF]"
              >
                Add MedChamp to Home Screen
              </h2>
              <p className="text-xs text-[#4C688C] dark:text-[#96B2D6]">
                {isIos
                  ? '2 quick steps on iPhone & iPad Safari'
                  : 'Install as a full-screen offline study app'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close install instructions"
            className="min-h-[36px] min-w-[36px] rounded-xl flex items-center justify-center text-[#4C688C] hover:text-[#13294B] hover:bg-[#EAF3FE] dark:text-[#96B2D6] dark:hover:text-[#EDF4FF] dark:hover:bg-[#1E3557] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {isIos ? (
          <ol className="space-y-3 text-sm text-[#13294B] dark:text-[#EDF4FF]">
            <li className="rounded-2xl bg-[#F5FAFF] dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A] p-3.5 flex items-start gap-3">
              <span className="w-6 h-6 rounded-full mc-btn-primary text-xs font-bold inline-flex items-center justify-center shrink-0 mt-0.5">
                1
              </span>
              <div className="space-y-1">
                <p className="font-semibold flex items-center gap-1.5 flex-wrap">
                  <span>Tap the</span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg mc-pill-sky text-xs font-bold">
                    <Share className="w-3.5 h-3.5" />
                    Share
                  </span>
                  <span>button in Safari</span>
                </p>
                <p className="text-xs text-[#4C688C] dark:text-[#96B2D6]">
                  Look at the bottom toolbar on iPhone or the top-right address bar on iPad.
                </p>
              </div>
            </li>

            <li className="rounded-2xl bg-[#F5FAFF] dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A] p-3.5 flex items-start gap-3">
              <span className="w-6 h-6 rounded-full mc-btn-primary text-xs font-bold inline-flex items-center justify-center shrink-0 mt-0.5">
                2
              </span>
              <div className="space-y-1">
                <p className="font-semibold flex items-center gap-1.5 flex-wrap">
                  <span>Scroll and tap</span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg mc-pill-sage text-xs font-bold">
                    <PlusSquare className="w-3.5 h-3.5" />
                    Add to Home Screen
                  </span>
                </p>
                <p className="text-xs text-[#4C688C] dark:text-[#96B2D6]">
                  Then tap <strong>Add</strong> in the top-right corner to launch MedChamp like a native app.
                </p>
              </div>
            </li>
          </ol>
        ) : (
          <ol className="space-y-3 text-sm text-[#13294B] dark:text-[#EDF4FF]">
            <li className="rounded-2xl bg-[#F5FAFF] dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A] p-3.5 flex items-start gap-3">
              <span className="w-6 h-6 rounded-full mc-btn-primary text-xs font-bold inline-flex items-center justify-center shrink-0 mt-0.5">
                1
              </span>
              <div className="space-y-1">
                <p className="font-semibold">
                  Open your browser menu or address bar install icon
                </p>
                <p className="text-xs text-[#4C688C] dark:text-[#96B2D6]">
                  On Chrome/Edge, click the install icon in the address bar or open the <strong>⋮</strong> menu. On iOS Safari, tap <strong>Share</strong>.
                </p>
              </div>
            </li>

            <li className="rounded-2xl bg-[#F5FAFF] dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A] p-3.5 flex items-start gap-3">
              <span className="w-6 h-6 rounded-full mc-btn-primary text-xs font-bold inline-flex items-center justify-center shrink-0 mt-0.5">
                2
              </span>
              <div className="space-y-1">
                <p className="font-semibold">
                  Select “Install MedChamp” or “Add to Home Screen”
                </p>
                <p className="text-xs text-[#4C688C] dark:text-[#96B2D6]">
                  Works offline for active-recall drills, OSPE timers, and Pre-Exam Cheat Sheets.
                </p>
              </div>
            </li>
          </ol>
        )}

        <button
          type="button"
          onClick={onClose}
          className="w-full min-h-[42px] rounded-2xl mc-btn-primary text-sm font-semibold cursor-pointer"
        >
          Got it
        </button>
      </div>
    </div>
  );
}

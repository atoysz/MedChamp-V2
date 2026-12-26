import { useEffect } from 'react';
import {
  Download,
  ExternalLink,
  MoreVertical,
  PlusSquare,
  Share,
  X,
} from 'lucide-react';
import type { InstallPlatform } from '../utils/pwaShare';

interface InstallAppModalProps {
  platform: InstallPlatform;
  inAppWebView?: boolean;
  canNativeInstall?: boolean;
  onTriggerNativeInstall?: () => void;
  onClose: () => void;
}

export default function InstallAppModal({
  platform,
  inAppWebView = false,
  canNativeInstall = false,
  onTriggerNativeInstall,
  onClose,
}: InstallAppModalProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const isIos = platform === 'ios-safari' || platform === 'ios-other';
  const subtitle =
    platform === 'ios-safari'
      ? '2 quick steps on iPhone & iPad Safari'
      : platform === 'ios-other'
        ? '2 quick steps on iPhone & iPad'
        : platform === 'android'
          ? 'Install on your Android Home Screen for full-screen offline study'
          : 'Install as a full-screen offline study app';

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
            <img
              src="/apple-touch-icon.png"
              alt="MedChamp app icon"
              className="w-11 h-11 rounded-2xl object-cover border border-[#C7DDF6] dark:border-[#32548A] shrink-0 shadow-xs"
            />
            <div>
              <h2
                id="install-modal-title"
                className="text-base font-bold text-[#13294B] dark:text-[#EDF4FF]"
              >
                Add MedChamp to Home Screen
              </h2>
              <p className="text-xs text-[#4C688C] dark:text-[#96B2D6]">
                {subtitle}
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

        {inAppWebView && (
          <div className="rounded-2xl mc-pill-peach p-3.5 flex items-start gap-2.5 text-xs leading-relaxed">
            <ExternalLink className="w-4 h-4 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Opened inside a chat or social app?</p>
              <p className="mt-0.5">
                Tap the browser icon or <strong>⋯</strong> menu first and choose{' '}
                <strong>{isIos ? 'Open in Safari' : 'Open in Chrome'}</strong> so
                your phone allows Home Screen installation.
              </p>
            </div>
          </div>
        )}

        {canNativeInstall && onTriggerNativeInstall && (
          <button
            type="button"
            onClick={onTriggerNativeInstall}
            className="w-full min-h-[44px] px-4 py-2.5 rounded-2xl mc-btn-primary text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer shadow-xs"
          >
            <Download className="w-4 h-4 shrink-0" />
            <span>Install MedChamp Now</span>
          </button>
        )}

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
                  <span>
                    button in {platform === 'ios-other' ? 'your browser' : 'Safari'}
                  </span>
                </p>
                <p className="text-xs text-[#4C688C] dark:text-[#96B2D6]">
                  {platform === 'ios-other'
                    ? 'In Chrome on iOS, tap Share at the right side of the top address bar (or open medchamp-study.com in Safari).'
                    : 'Look at the bottom toolbar on iPhone or the top-right address bar on iPad.'}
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
                  Then tap <strong>Add</strong> in the top-right corner to launch MedChamp full-screen like a native app.
                </p>
              </div>
            </li>
          </ol>
        ) : platform === 'android' ? (
          <ol className="space-y-3 text-sm text-[#13294B] dark:text-[#EDF4FF]">
            <li className="rounded-2xl bg-[#F5FAFF] dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A] p-3.5 flex items-start gap-3">
              <span className="w-6 h-6 rounded-full mc-btn-primary text-xs font-bold inline-flex items-center justify-center shrink-0 mt-0.5">
                1
              </span>
              <div className="space-y-1">
                <p className="font-semibold flex items-center gap-1.5 flex-wrap">
                  <span>Tap the</span>
                  <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-lg mc-pill-sky text-xs font-bold">
                    <MoreVertical className="w-3.5 h-3.5" />
                    Menu
                  </span>
                  <span>in Chrome or Samsung Internet</span>
                </p>
                <p className="text-xs text-[#4C688C] dark:text-[#96B2D6]">
                  Look at the top-right corner of your Android browser toolbar.
                </p>
              </div>
            </li>

            <li className="rounded-2xl bg-[#F5FAFF] dark:bg-[#122138] border border-[#C7DDF6] dark:border-[#32548A] p-3.5 flex items-start gap-3">
              <span className="w-6 h-6 rounded-full mc-btn-primary text-xs font-bold inline-flex items-center justify-center shrink-0 mt-0.5">
                2
              </span>
              <div className="space-y-1">
                <p className="font-semibold flex items-center gap-1.5 flex-wrap">
                  <span>Tap</span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg mc-pill-sage text-xs font-bold">
                    <Download className="w-3.5 h-3.5" />
                    Install app / Add to Home screen
                  </span>
                </p>
                <p className="text-xs text-[#4C688C] dark:text-[#96B2D6]">
                  Confirm <strong>Install</strong> to pin MedChamp to your Home Screen with offline drill &amp; Pre-Exam Cheat Sheet access.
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
                  On Chrome/Edge, click the install icon in the address bar or open the{' '}
                  <span className="inline-flex items-center px-1 py-0.5 rounded bg-[#EAF3FE] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] align-middle">
                    <MoreVertical className="w-3 h-3" aria-hidden="true" />
                    <span className="sr-only">three-dots</span>
                  </span>{' '}
                  menu. On iOS Safari, tap <strong>Share</strong>.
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
          className="w-full min-h-[42px] rounded-2xl bg-[#EEF6FF] hover:bg-[#DCEBFF] dark:bg-[#1E3557] dark:hover:bg-[#27436D] border border-[#BED9F7] dark:border-[#32548A] text-[#13294B] dark:text-[#EDF4FF] text-sm font-semibold transition-colors cursor-pointer"
        >
          Got it
        </button>
      </div>
    </div>
  );
}

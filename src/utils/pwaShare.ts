export interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{
    outcome: 'accepted' | 'dismissed';
    platform: string;
  }>;
  prompt(): Promise<void>;
}

export function isStandalonePwa(): boolean {
  if (typeof window === 'undefined') return false;
  const matchStandalone =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(display-mode: standalone)').matches;
  const iosStandalone = Boolean(
    (window.navigator as Navigator & { standalone?: boolean }).standalone
  );
  return matchStandalone || iosStandalone;
}

export function isIosDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  const platform = navigator.platform || '';
  const isTouchMac =
    platform === 'MacIntel' &&
    typeof navigator.maxTouchPoints === 'number' &&
    navigator.maxTouchPoints > 1;
  return /iPad|iPhone|iPod/i.test(ua) || isTouchMac;
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy textarea copy fallback
    }
  }
  if (typeof document === 'undefined') return false;
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    ta.style.pointerEvents = 'none';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export function getMedChampShareUrl(
  origin = typeof window !== 'undefined' ? window.location.origin : ''
): string {
  return origin.replace(/\/+$/, '');
}

export async function shareMedChampApp(): Promise<
  'shared' | 'copied' | 'cancelled' | 'failed'
> {
  const url = getMedChampShareUrl();
  if (!url) return 'failed';

  const sharePayload = {
    title: 'MedChamp — Active-Recall MBBS Exam Revision',
    text: 'Drill smarter and score higher with MedChamp (MTF, SBAQ, SEQ, OSPE, Clash Decks & FSRS spaced repetition).',
    url,
  };

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share(sharePayload);
      return 'shared';
    } catch (err: unknown) {
      const name = (err as { name?: string })?.name || '';
      if (name === 'AbortError') {
        return 'cancelled';
      }
      // Fall through to clipboard copy if Web Share is blocked/unsupported on desktop
    }
  }

  const copied = await copyTextToClipboard(url);
  return copied ? 'copied' : 'failed';
}

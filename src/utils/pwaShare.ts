import type { TabId } from '../types/medchamp';

export const CANONICAL_MEDCHAMP_URL = 'https://medchamp-study.com';

export interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{
    outcome: 'accepted' | 'dismissed';
    platform: string;
  }>;
  prompt(): Promise<void>;
}

export type InstallPlatform = 'ios-safari' | 'ios-other' | 'android' | 'desktop';

export function isStandalonePwa(): boolean {
  if (typeof window === 'undefined') return false;
  const matchStandalone =
    typeof window.matchMedia === 'function' &&
    (window.matchMedia('(display-mode: standalone)').matches ||
      window.matchMedia('(display-mode: fullscreen)').matches);
  const iosStandalone = Boolean(
    (window.navigator as Navigator & { standalone?: boolean }).standalone
  );
  return matchStandalone || iosStandalone;
}

export function isIosDevice(
  ua = typeof navigator !== 'undefined' ? navigator.userAgent || '' : '',
  platform = typeof navigator !== 'undefined' ? navigator.platform || '' : '',
  maxTouchPoints = typeof navigator !== 'undefined' ? navigator.maxTouchPoints || 0 : 0
): boolean {
  const isTouchMac = platform === 'MacIntel' && maxTouchPoints > 1;
  return /iPad|iPhone|iPod/i.test(ua) || isTouchMac;
}

export function isAndroidDevice(
  ua = typeof navigator !== 'undefined' ? navigator.userAgent || '' : ''
): boolean {
  return /Android/i.test(ua);
}

export function isInAppWebView(
  ua = typeof navigator !== 'undefined' ? navigator.userAgent || '' : ''
): boolean {
  return /WhatsApp|Telegram|Instagram|FBAN|FBAV|FB_IAB|Line\/|MicroMessenger/i.test(
    ua
  );
}

export function detectInstallPlatform(
  ua = typeof navigator !== 'undefined' ? navigator.userAgent || '' : '',
  platform = typeof navigator !== 'undefined' ? navigator.platform || '' : '',
  maxTouchPoints = typeof navigator !== 'undefined' ? navigator.maxTouchPoints || 0 : 0
): InstallPlatform {
  if (isIosDevice(ua, platform, maxTouchPoints)) {
    const isNonSafariIos =
      /CriOS|FxiOS|EdgiOS|OPiOS/i.test(ua) || isInAppWebView(ua);
    return isNonSafariIos ? 'ios-other' : 'ios-safari';
  }
  if (isAndroidDevice(ua)) {
    return 'android';
  }
  return 'desktop';
}

export function resolveInitialShortcutRoute(
  search: string,
  pathname = ''
): {
  tab: TabId | null;
  studio: 'pdf' | 'pyq' | 'manual' | null;
} {
  const normalizedPath = pathname.trim().replace(/\/+$/, '').toLowerCase();
  const pathTab: TabId | null =
    normalizedPath === '/rxvault'
      ? 'rxvault'
      : normalizedPath === '/anatolab'
        ? 'anatolab'
        : normalizedPath === '/leaderboard'
          ? 'leaderboard'
          : normalizedPath === '/settings'
            ? 'settings'
            : normalizedPath === '/pricing'
              ? 'pricing'
              : normalizedPath === '/admin'
                ? 'admin'
                : null;

  if (!search) return { tab: pathTab, studio: null };
  const params = new URLSearchParams(search);
  const rawTab = (params.get('tab') || '').trim().toLowerCase();
  const validTabs: TabId[] = [
    'home',
    'practice',
    'library',
    'create',
    'analytics',
    'leaderboard',
    'rxvault',
    'anatolab',
    'settings',
    'pricing',
    'admin',
  ];
  const tab = validTabs.includes(rawTab as TabId) ? (rawTab as TabId) : pathTab;

  const rawStudio = (params.get('studio') || '').trim().toLowerCase();
  const validStudios = ['pdf', 'pyq', 'manual'] as const;
  const studio = validStudios.includes(rawStudio as (typeof validStudios)[number])
    ? (rawStudio as 'pdf' | 'pyq' | 'manual')
    : null;

  return { tab, studio };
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
  origin = typeof window !== 'undefined' && window.location.origin
    ? window.location.origin
    : CANONICAL_MEDCHAMP_URL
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

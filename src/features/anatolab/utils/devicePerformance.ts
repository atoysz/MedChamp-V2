export const LITE_MODE_STORAGE_KEY = 'anatolab_lite_mode';

type NavigatorWithMemory = Navigator & {
  deviceMemory?: number;
};

/**
 * Detects low-end / budget tablets, phones, and small touch screens so AnatoLab
 * defaults them to Lite Mode for smooth GPU frame times and lower battery draw.
 */
export function detectLowSpecDevice(): boolean {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return false;
  }

  const nav = navigator as NavigatorWithMemory;
  const lowCores =
    typeof nav.hardwareConcurrency === 'number' &&
    nav.hardwareConcurrency > 0 &&
    nav.hardwareConcurrency <= 4;

  const lowMemory =
    typeof nav.deviceMemory === 'number' &&
    nav.deviceMemory > 0 &&
    nav.deviceMemory <= 4;

  const isTouch =
    (nav.maxTouchPoints ?? 0) > 0 ||
    (typeof window.matchMedia === 'function' &&
      window.matchMedia('(pointer: coarse)').matches);
  const isSmallTouch =
    isTouch && Math.min(window.innerWidth, window.innerHeight) <= 900;

  return lowCores || lowMemory || isSmallTouch;
}

/**
 * Reads persisted Lite Mode preference from `localStorage`, falling back to
 * automatic hardware detection when unset.
 */
export function getInitialLiteMode(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const stored = localStorage.getItem(LITE_MODE_STORAGE_KEY);
    if (stored === 'true' || stored === '1') return true;
    if (stored === 'false' || stored === '0') return false;
  } catch {
    // Ignore storage access errors in restricted webviews
  }
  return detectLowSpecDevice();
}

export function persistLiteMode(enabled: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(LITE_MODE_STORAGE_KEY, String(enabled));
  } catch {
    // Ignore storage quota / privacy errors
  }
}

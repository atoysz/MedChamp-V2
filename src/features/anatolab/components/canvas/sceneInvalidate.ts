type InvalidatorFn = () => void;

let activeInvalidator: InvalidatorFn | null = null;
let rafId: number | null = null;

/**
 * Registers the active R3F `<Canvas>` `invalidate` callback so DOM overlays,
 * async texture loaders, and Zustand updates can request a single rendered frame
 * under `frameloop="demand"`, even across `<Canvas>` remounts (e.g., Lite Mode toggle).
 */
export function registerSceneInvalidator(fn: InvalidatorFn | null): void {
  activeInvalidator = fn;
  if (!fn && rafId !== null && typeof cancelAnimationFrame === 'function') {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
}

export function invalidateSceneNow(): void {
  activeInvalidator?.();
}

/**
 * Coalesces bursts of state/DOM updates into one `requestAnimationFrame` invalidation
 * so React effects have committed material/visibility mutations before rendering.
 */
export function scheduleSceneInvalidate(): void {
  if (!activeInvalidator) return;
  if (typeof requestAnimationFrame !== 'function') {
    activeInvalidator();
    return;
  }
  if (rafId !== null) return;
  rafId = requestAnimationFrame(() => {
    rafId = null;
    activeInvalidator?.();
  });
}

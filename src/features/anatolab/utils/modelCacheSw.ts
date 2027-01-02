import { useAnatoLabStore } from '../store/useAnatoLabStore';

/**
 * Listens for `ANATOLAB_CACHE_HIT` messages emitted by MedChamp V2's unified
 * Service Worker (`/sw.js`) during on-demand runtime Cache-First fetches of
 * `*.glb`, `/models/manifest.json`, and `/draco/*`.
 *
 * Intentionally does NOT register a separate SW or proactively warm `.glb`
 * files — 3D assets are cached strictly on-demand when `/anatolab` is opened.
 */
export function attachAnatoLabCacheListener(): () => void {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
    return () => {};
  }

  const handleMessage = (event: MessageEvent) => {
    const data = event.data as { type?: string } | null;
    if (data && data.type === 'ANATOLAB_CACHE_HIT') {
      useAnatoLabStore.getState().markOfflineCacheHit();
    }
  };

  navigator.serviceWorker.addEventListener('message', handleMessage);
  return () => {
    navigator.serviceWorker.removeEventListener('message', handleMessage);
  };
}

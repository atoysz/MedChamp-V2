import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'motion/react';
import { ensureFirebaseInitialized } from './lib/firebase.ts';
import './index.css';

const rootEl = document.getElementById('root')!;

if (
  typeof window !== 'undefined' &&
  'serviceWorker' in navigator &&
  (window.location.protocol === 'https:' ||
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1')
) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      // Non-fatal: app remains functional without SW cache
    });
  });
}

async function bootstrap() {
  await ensureFirebaseInitialized();
  const { default: App } = await import('./App.tsx');
  createRoot(rootEl).render(
    <MotionConfig reducedMotion="user">
      <App />
    </MotionConfig>
  );
}

void bootstrap();

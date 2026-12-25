import { createRoot } from 'react-dom/client';
import { ensureFirebaseInitialized } from './lib/firebase.ts';
import './index.css';

const rootEl = document.getElementById('root')!;

async function bootstrap() {
  await ensureFirebaseInitialized();
  const { default: App } = await import('./App.tsx');
  createRoot(rootEl).render(<App />);
}

void bootstrap();

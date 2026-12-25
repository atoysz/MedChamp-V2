import { initializeApp, type FirebaseApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut as fbSignOut,
  type Auth,
  type User,
} from 'firebase/auth';
import {
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
  type Firestore,
} from 'firebase/firestore';
import { getStorage, type FirebaseStorage } from 'firebase/storage';

interface FirebaseAppletConfig {
  apiKey?: string;
  authDomain?: string;
  projectId?: string;
  storageBucket?: string;
  messagingSenderId?: string;
  appId?: string;
  firestoreDatabaseId?: string;
}

function loadFirebaseConfig(): FirebaseAppletConfig | null {
  try {
    // Optional root config file (e.g. AI Studio / Firebase applet deployments)
    const modules = import.meta.glob('/firebase-applet-config.json', {
      eager: true,
      import: 'default',
    }) as Record<string, FirebaseAppletConfig>;
    const fileCfg = Object.values(modules)[0];
    if (fileCfg && fileCfg.apiKey && fileCfg.projectId) {
      return fileCfg;
    }
  } catch {
    // Ignore glob errors outside Vite
  }

  try {
    const env = import.meta.env as Record<string, string | undefined>;
    if (env?.VITE_FIREBASE_API_KEY && env?.VITE_FIREBASE_PROJECT_ID) {
      return {
        apiKey: env.VITE_FIREBASE_API_KEY,
        authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
        projectId: env.VITE_FIREBASE_PROJECT_ID,
        storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET,
        messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID,
        appId: env.VITE_FIREBASE_APP_ID,
        firestoreDatabaseId: env.VITE_FIREBASE_DATABASE_ID,
      };
    }
  } catch {
    // Ignore env errors in Node test runner
  }

  return null;
}

let firebaseConfig: FirebaseAppletConfig | null = loadFirebaseConfig();
export let isFirebaseConfigured = false;

let app: FirebaseApp | null = null;
let db: Firestore | null = null;
let auth: Auth | null = null;
let storage: FirebaseStorage | null = null;

function initFirebaseFromConfig(cfg: FirebaseAppletConfig | null): boolean {
  if (!cfg?.apiKey || !cfg?.projectId) return false;
  if (app && db && auth) return true;
  try {
    app = initializeApp(cfg);
    db = initializeFirestore(
      app,
      {
        localCache: persistentLocalCache({
          tabManager: persistentMultipleTabManager(),
        }),
      },
      cfg.firestoreDatabaseId
    );
    auth = getAuth(app);
    storage = cfg.storageBucket ? getStorage(app) : null;
    firebaseConfig = cfg;
    isFirebaseConfigured = true;
    return true;
  } catch (err) {
    console.warn('Firebase initialization skipped (Offline Guest mode):', err);
    app = null;
    db = null;
    auth = null;
    storage = null;
    isFirebaseConfigured = false;
    return false;
  }
}

initFirebaseFromConfig(firebaseConfig);

let initPromise: Promise<boolean> | null = null;

/**
 * Ensures Firebase is initialized before the UI renders.
 * If no build-time config (firebase-applet-config.json / VITE_FIREBASE_*) was bundled,
 * fetches public runtime Firebase web config from GET /api/config on Cloud Run.
 */
export function ensureFirebaseInitialized(): Promise<boolean> {
  if (isFirebaseConfigured) return Promise.resolve(true);
  if (typeof window === 'undefined' || typeof fetch !== 'function') {
    return Promise.resolve(false);
  }
  if (!initPromise) {
    initPromise = (async () => {
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), 3500);
      try {
        const resp = await fetch('/api/config', {
          cache: 'no-store',
          signal: controller.signal,
        });
        if (!resp.ok) return false;
        const data = (await resp.json()) as { firebase?: FirebaseAppletConfig | null };
        if (data?.firebase?.apiKey && data?.firebase?.projectId) {
          return initFirebaseFromConfig(data.firebase);
        }
        return false;
      } catch {
        return false;
      } finally {
        window.clearTimeout(timer);
      }
    })();
  }
  return initPromise;
}

export { app, db, auth, storage };

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: { providerId?: string | null; email?: string | null }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const u = auth?.currentUser;
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    operationType,
    path,
    authInfo: {
      userId: u?.uid ?? null,
      email: u?.email ?? null,
      emailVerified: u?.emailVerified ?? null,
      isAnonymous: u?.isAnonymous ?? null,
      tenantId: u?.tenantId ?? null,
      providerInfo:
        u?.providerData?.map((p) => ({
          providerId: p.providerId,
          email: p.email,
        })) || [],
    },
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  const rawMsg = errInfo.error.toLowerCase();
  const code = String((error as { code?: string })?.code || '').toLowerCase();
  if (
    code.includes('permission-denied') ||
    rawMsg.includes('insufficient permissions') ||
    code.includes('unauthenticated')
  ) {
    if (!u) {
      throw new Error('Sign in with Google to save changes to your synced library.');
    }
    throw new Error(
      'Unable to save that change right now. Please check your sign-in and try again.'
    );
  }
  if (
    code.includes('unavailable') ||
    rawMsg.includes('network') ||
    rawMsg.includes('offline')
  ) {
    throw new Error(
      'Unable to reach cloud sync right now. Your progress is still saved on this device.'
    );
  }
  throw new Error('Unable to sync right now. Please try again in a moment.');
}

export function isEmbeddedIframe(): boolean {
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

export interface AuthResult {
  user: User | null;
  needsExternalBrowser?: boolean;
  errorMessage?: string;
}

export async function signInWithGoogle(): Promise<AuthResult> {
  if (!auth || !isFirebaseConfigured) {
    return {
      user: null,
      errorMessage:
        'Cloud sync is not configured in this environment. Your progress saves locally in Offline Guest mode.',
    };
  }

  const standaloneUrl = new URL(window.location.href);
  if (standaloneUrl.hostname === '127.0.0.1') {
    standaloneUrl.hostname = 'localhost';
    window.location.replace(standaloneUrl.toString());
    return { user: null };
  }

  try {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    const cred = await signInWithPopup(auth, provider);
    return { user: cred.user };
  } catch (err: unknown) {
    const code = (err as { code?: string })?.code || '';
    if (
      code === 'auth/popup-blocked' ||
      code === 'auth/popup-closed-by-user' ||
      code === 'auth/cancelled-popup-request' ||
      code === 'auth/unauthorized-domain'
    ) {
      return {
        user: null,
        needsExternalBrowser: true,
        errorMessage:
          code === 'auth/unauthorized-domain'
            ? 'This domain is not yet authorized for Google Sign-In. Please reload in ~60 seconds or open in a standalone browser tab.'
            : 'Sign-in popup was blocked or closed. Open MedChamp in a browser tab to sign in.',
      };
    }
    if (code === 'auth/network-request-failed') {
      return {
        user: null,
        errorMessage:
          'Unable to reach Google Sign-In right now. Check your connection — your study progress still saves on this device.',
      };
    }
    return {
      user: null,
      errorMessage:
        'Unable to complete Google Sign-In right now. Your study progress still saves on this device — try signing in again later.',
    };
  }
}

export async function signOutUser(): Promise<void> {
  if (!auth) return;
  await fbSignOut(auth);
}

export function subscribeAuthState(
  onUser: (user: User | null) => void
): () => void {
  if (!auth) {
    onUser(null);
    return () => {};
  }
  return onAuthStateChanged(auth, onUser);
}

export async function getFirebaseIdToken(): Promise<string | null> {
  if (!auth?.currentUser) return null;
  try {
    return await auth.currentUser.getIdToken();
  } catch {
    return null;
  }
}

export function getStandaloneUrl(): string {
  try {
    const url = new URL(window.location.href);
    if (url.hostname === '127.0.0.1') url.hostname = 'localhost';
    return url.toString();
  } catch {
    return '/';
  }
}

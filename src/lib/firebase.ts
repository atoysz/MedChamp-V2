import { getApp, getApps, initializeApp, type FirebaseApp } from 'firebase/app';
import {
  deleteUser,
  getAuth,
  getRedirectResult,
  GoogleAuthProvider,
  onAuthStateChanged,
  reauthenticateWithPopup,
  signInWithPopup,
  signInWithRedirect,
  signOut as fbSignOut,
  type Auth,
  type User,
} from 'firebase/auth';
import {
  getFirestore,
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
  type Firestore,
} from 'firebase/firestore';
import { getStorage, type FirebaseStorage } from 'firebase/storage';

export interface FirebaseAppletConfig {
  apiKey?: string;
  authDomain?: string;
  projectId?: string;
  storageBucket?: string;
  messagingSenderId?: string;
  appId?: string;
  measurementId?: string;
  firestoreDatabaseId?: string;
}

// Public Firebase Web App config used as the default fallback when neither
// build-time config nor runtime /api/config env vars override it.
export const DEFAULT_FIREBASE_CONFIG: FirebaseAppletConfig = {
  apiKey: 'AIzaSyBexg9LCi40VbFqif6oW08ydxl2k0vxRak',
  authDomain: 'planar-river-jv85f.firebaseapp.com',
  projectId: 'planar-river-jv85f',
  storageBucket: 'planar-river-jv85f.firebasestorage.app',
  messagingSenderId: '897367739006',
  appId: '1:897367739006:web:8ada330cf2e47e3a77a62f',
  measurementId: 'G-ENE07HQSE8',
  firestoreDatabaseId: 'medsprint-db',
};

function loadBuildTimeFirebaseConfig(): FirebaseAppletConfig | null {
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
        measurementId: env.VITE_FIREBASE_MEASUREMENT_ID,
        firestoreDatabaseId: env.VITE_FIREBASE_DATABASE_ID,
      };
    }
  } catch {
    // Ignore env errors in Node test runner
  }

  return null;
}

/**
 * Picks the runtime /api/config override when valid, falling back to the
 * built-in public Firebase Web App config for planar-river-jv85f.
 */
export function resolveFirebaseRuntimeConfig(
  runtimeOverride: FirebaseAppletConfig | null | undefined
): FirebaseAppletConfig {
  if (runtimeOverride?.apiKey && runtimeOverride?.projectId) {
    return {
      apiKey: runtimeOverride.apiKey,
      authDomain:
        runtimeOverride.authDomain || `${runtimeOverride.projectId}.firebaseapp.com`,
      projectId: runtimeOverride.projectId,
      storageBucket:
        runtimeOverride.storageBucket ||
        `${runtimeOverride.projectId}.firebasestorage.app`,
      messagingSenderId: runtimeOverride.messagingSenderId,
      appId: runtimeOverride.appId,
      measurementId: runtimeOverride.measurementId,
      firestoreDatabaseId: runtimeOverride.firestoreDatabaseId,
    };
  }
  return DEFAULT_FIREBASE_CONFIG;
}

let firebaseConfig: FirebaseAppletConfig | null = loadBuildTimeFirebaseConfig();
export let isFirebaseConfigured = false;
export let isServerAiConfigured = false;

let app: FirebaseApp | null = null;
let db: Firestore | null = null;
let auth: Auth | null = null;
let storage: FirebaseStorage | null = null;

function initFirebaseFromConfig(cfg: FirebaseAppletConfig | null): boolean {
  if (!cfg?.apiKey || !cfg?.projectId) return false;
  if (app && db && auth) return true;
  try {
    app = getApps().length > 0 ? getApp() : initializeApp(cfg);
    try {
      db = initializeFirestore(
        app,
        {
          localCache: persistentLocalCache({
            tabManager: persistentMultipleTabManager(),
          }),
        },
        cfg.firestoreDatabaseId
      );
    } catch {
      // Fallback for private browsing, restricted IndexedDB, or already-initialized Firestore
      db = cfg.firestoreDatabaseId
        ? getFirestore(app, cfg.firestoreDatabaseId)
        : getFirestore(app);
    }
    auth = getAuth(app);
    try {
      storage = cfg.storageBucket ? getStorage(app) : null;
    } catch {
      storage = null;
    }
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
 * Precedence:
 * 1) Build-time config (firebase-applet-config.json or VITE_FIREBASE_*)
 * 2) Runtime Cloud Run env override from GET /api/config
 * 3) Default public Firebase Web App config (DEFAULT_FIREBASE_CONFIG)
 */
export function ensureFirebaseInitialized(): Promise<boolean> {
  if (isFirebaseConfigured) return Promise.resolve(true);
  if (typeof window === 'undefined') {
    return Promise.resolve(false);
  }
  if (!initPromise) {
    initPromise = (async () => {
      let runtimeConfig: FirebaseAppletConfig | null = null;
      if (typeof fetch === 'function') {
        const controller = new AbortController();
        const timer = window.setTimeout(() => controller.abort(), 2500);
        try {
          const resp = await fetch('/api/config', {
            cache: 'no-store',
            signal: controller.signal,
          });
          if (resp.ok) {
            const data = (await resp.json()) as {
              firebase?: FirebaseAppletConfig | null;
              aiConfigured?: boolean;
            };
            isServerAiConfigured = Boolean(data?.aiConfigured);
            if (data?.firebase?.apiKey && data?.firebase?.projectId) {
              runtimeConfig = data.firebase;
            }
          }
        } catch {
          // Fall back to DEFAULT_FIREBASE_CONFIG when offline or /api/config unavailable
        } finally {
          window.clearTimeout(timer);
        }
      }

      const resolved = resolveFirebaseRuntimeConfig(runtimeConfig);
      return initFirebaseFromConfig(resolved);
    })();
  }
  return initPromise;
}

export function getActiveFirebaseConfig(): FirebaseAppletConfig | null {
  return firebaseConfig;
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

export function logFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): string {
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
      return 'Sign in with Google to save changes to your synced library.';
    }
    return 'Unable to save that change right now. Please check your sign-in and try again.';
  }
  if (
    code.includes('unavailable') ||
    rawMsg.includes('network') ||
    rawMsg.includes('offline')
  ) {
    return 'Unable to reach cloud sync right now. Your progress is still saved on this device.';
  }
  return 'Unable to sync right now. Please try again in a moment.';
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  throw new Error(logFirestoreError(error, operationType, path));
}

export function isEmbeddedIframe(): boolean {
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

export function isMobileBrowser(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  return /Android|iPhone|iPad|iPod|Mobile|webOS|BlackBerry|IEMobile|Opera Mini/i.test(
    ua
  );
}

export interface AuthResult {
  user: User | null;
  redirecting?: boolean;
  needsExternalBrowser?: boolean;
  errorMessage?: string;
}

function formatGoogleAuthError(code: string): AuthResult {
  if (code === 'auth/unauthorized-domain') {
    const host =
      typeof window !== 'undefined' ? window.location.hostname : 'this domain';
    return {
      user: null,
      needsExternalBrowser: true,
      errorMessage: `This domain (${host}) is not authorized for Google Sign-In yet. Add it under Firebase Console → Authentication → Settings → Authorized domains.`,
    };
  }
  if (code === 'auth/popup-blocked') {
    return {
      user: null,
      needsExternalBrowser: true,
      errorMessage:
        'Sign-in popup was blocked. Open MedChamp in a standalone browser tab to sign in.',
    };
  }
  if (
    code === 'auth/popup-closed-by-user' ||
    code === 'auth/cancelled-popup-request'
  ) {
    return {
      user: null,
      errorMessage:
        'Sign-in was closed before completing. Tap "Sign in with Google" to try again.',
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
    errorMessage: code
      ? `Unable to complete Google Sign-In (${code}). Your progress still saves on this device.`
      : 'Unable to complete Google Sign-In right now. Your study progress still saves on this device.',
  };
}

export async function completeRedirectSignIn(): Promise<AuthResult> {
  if (!auth || !isFirebaseConfigured) {
    await ensureFirebaseInitialized();
  }
  if (!auth) return { user: null };
  try {
    const cred = await getRedirectResult(auth);
    return { user: cred?.user ?? null };
  } catch (err: unknown) {
    const code = (err as { code?: string })?.code || '';
    return formatGoogleAuthError(code);
  }
}

export async function signInWithGoogle(): Promise<AuthResult> {
  if (!auth || !isFirebaseConfigured) {
    await ensureFirebaseInitialized();
  }
  if (!auth || !isFirebaseConfigured) {
    return {
      user: null,
      errorMessage:
        'Unable to initialize Google Sign-In in this browser. Your progress saves locally on this device.',
    };
  }

  const standaloneUrl = new URL(window.location.href);
  if (standaloneUrl.hostname === '127.0.0.1') {
    standaloneUrl.hostname = 'localhost';
    window.location.replace(standaloneUrl.toString());
    return { user: null, redirecting: true };
  }

  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });

  const startedAt = Date.now();
  try {
    const cred = await signInWithPopup(auth, provider);
    return { user: cred.user };
  } catch (err: unknown) {
    const code = (err as { code?: string })?.code || '';
    const elapsedMs = Date.now() - startedAt;
    const mobile = isMobileBrowser();
    const shouldFallbackToRedirect =
      !isEmbeddedIframe() &&
      (code === 'auth/popup-blocked' ||
        code === 'auth/operation-not-supported-in-this-environment' ||
        code === 'auth/web-storage-unsupported' ||
        (mobile &&
          (code === 'auth/cancelled-popup-request' ||
            code === 'auth/internal-error' ||
            (code === 'auth/popup-closed-by-user' && elapsedMs < 1200))));

    if (shouldFallbackToRedirect) {
      try {
        await signInWithRedirect(auth, provider);
        return { user: null, redirecting: true };
      } catch (redirectErr: unknown) {
        const redirectCode = (redirectErr as { code?: string })?.code || '';
        return formatGoogleAuthError(redirectCode);
      }
    }

    return formatGoogleAuthError(code);
  }
}

export async function signOutUser(): Promise<void> {
  if (!auth) return;
  await fbSignOut(auth);
}

/**
 * Permanently deletes the signed-in Firebase Auth account.
 * If Firebase requires recent login, automatically re-authenticates Google accounts
 * via popup and retries deletion.
 */
export async function deleteCurrentUserAccount(): Promise<{
  ok: boolean;
  errorMessage?: string;
}> {
  if (!auth?.currentUser) {
    return {
      ok: false,
      errorMessage: 'No signed-in account found to delete.',
    };
  }

  const user = auth.currentUser;
  try {
    await deleteUser(user);
    return { ok: true };
  } catch (err: unknown) {
    const code = String((err as { code?: string })?.code || '');
    if (code === 'auth/requires-recent-login') {
      const hasGoogleProvider = user.providerData.some(
        (p) => p.providerId === 'google.com'
      );
      if (!hasGoogleProvider) {
        return {
          ok: false,
          errorMessage:
            'For security, please sign out and sign back in recently before deleting your account.',
        };
      }
      try {
        const provider = new GoogleAuthProvider();
        provider.setCustomParameters({ prompt: 'select_account' });
        await reauthenticateWithPopup(user, provider);
        await deleteUser(auth.currentUser ?? user);
        return { ok: true };
      } catch (reauthErr: unknown) {
        const reauthCode = String((reauthErr as { code?: string })?.code || '');
        if (
          reauthCode === 'auth/popup-closed-by-user' ||
          reauthCode === 'auth/cancelled-popup-request' ||
          reauthCode === 'auth/popup-blocked'
        ) {
          return {
            ok: false,
            errorMessage:
              'Re-authentication popup was closed or blocked. Please sign out, sign back in, and try deleting your account again.',
          };
        }
        return {
          ok: false,
          errorMessage:
            reauthCode
              ? `Could not re-authenticate to delete account (${reauthCode}). Please sign out, sign back in, and try again.`
              : 'Could not re-authenticate to delete account. Please sign out, sign back in, and try again.',
        };
      }
    }

    return {
      ok: false,
      errorMessage: code
        ? `Unable to delete account (${code}). Please try again.`
        : 'Unable to delete account right now. Please try again.',
    };
  }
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

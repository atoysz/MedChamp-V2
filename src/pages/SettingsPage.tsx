import { useEffect, useMemo, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  AlertCircle,
  AlertTriangle,
  Camera,
  Check,
  Clock,
  Copy,
  Crown,
  EyeOff,
  LogIn,
  Mail,
  MessageCircle,
  RotateCcw,
  Save,
  Settings,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import { useProAccess } from '../contexts/ProAccessContext';
import {
  deriveProAccessState,
  formatMytExpiryDate,
  getPlanDisplayLabel,
  type ResolvedSubscription,
} from '../services/subscriptionService';
import {
  AVATAR_COLOR_SWATCHES,
  DEFAULT_AVATAR_COLOR,
  SELECTABLE_YEAR_TAGS,
  deriveAnonCode,
  getAvatarInitials,
  getPublicDisplayName,
  getVisibleAvatarPhoto,
  saveUserLeaderboardProfile,
  suggestUsernameFromDisplayName,
  validateUsername,
  type LeaderboardProfile,
  type YearTag,
} from '../services/leaderboardService';
import { compressProfilePhoto } from '../utils/imageCompress';
import { copyTextToClipboard } from '../utils/pwaShare';

const WHATSAPP_DISPLAY = '014-362 8397';
const WHATSAPP_URL =
  'https://wa.me/60143628397?text=Hi%2C%20I%20have%20feedback%20about%20MedChamp';
const EMAIL_DISPLAY = 'adamummi12@gmail.com';
const EMAIL_URL =
  'mailto:adamummi12@gmail.com?subject=MedChamp%20Support%20%26%20Feedback';

export interface SettingsPageProps {
  authUser: User | null;
  authBusy: boolean;
  userProfile: LeaderboardProfile | null;
  streakDays: number;
  subscription: ResolvedSubscription | null;
  isOwnerAdmin: boolean;
  onSignIn: () => void;
  onProfileSaved: (profile: LeaderboardProfile) => void;
  onOpenPricing: () => void;
  onOpenAdmin: () => void;
  onResetStudyProgress: () => Promise<void>;
  onDeleteAccount: () => Promise<void>;
}

type ConfirmModalKind = 'reset' | 'delete' | null;

export default function SettingsPage({
  authUser,
  authBusy,
  userProfile,
  streakDays,
  subscription,
  isOwnerAdmin,
  onSignIn,
  onProfileSaved,
  onOpenPricing,
  onOpenAdmin,
  onResetStudyProgress,
  onDeleteAccount,
}: SettingsPageProps) {
  const { latestPaymentRequest, openUpgradeModal } = useProAccess();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const confirmInputRef = useRef<HTMLInputElement | null>(null);

  const initialName = useMemo(() => {
    if (userProfile?.username) return userProfile.username;
    return suggestUsernameFromDisplayName(authUser?.displayName);
  }, [userProfile?.username, authUser?.displayName]);

  const initialYearTag = useMemo<YearTag>(() => {
    if (
      userProfile?.yearTag &&
      SELECTABLE_YEAR_TAGS.includes(
        userProfile.yearTag as (typeof SELECTABLE_YEAR_TAGS)[number]
      )
    ) {
      return userProfile.yearTag;
    }
    return 'Year 2';
  }, [userProfile?.yearTag]);

  const [username, setUsername] = useState(initialName);
  const [yearTag, setYearTag] = useState<YearTag>(initialYearTag);
  const [avatarColor, setAvatarColor] = useState(
    userProfile?.avatarColor || DEFAULT_AVATAR_COLOR
  );
  const [photoDataUrl, setPhotoDataUrl] = useState<string | null>(
    userProfile?.photoDataUrl ?? null
  );
  const [isAnonymous, setIsAnonymous] = useState(
    Boolean(userProfile?.isAnonymous)
  );

  const [compressingPhoto, setCompressingPhoto] = useState(false);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  const [copiedField, setCopiedField] = useState<'whatsapp' | 'email' | null>(null);

  const [confirmModal, setConfirmModal] = useState<ConfirmModalKind>(null);
  const [confirmText, setConfirmText] = useState('');
  const [dangerBusy, setDangerBusy] = useState(false);
  const [dangerError, setDangerError] = useState<string | null>(null);
  const [resetDoneNotice, setResetDoneNotice] = useState(false);

  // Sync form state when signed-in user or loaded profile changes
  useEffect(() => {
    setUsername(initialName);
    setYearTag(initialYearTag);
    setAvatarColor(userProfile?.avatarColor || DEFAULT_AVATAR_COLOR);
    setPhotoDataUrl(userProfile?.photoDataUrl ?? null);
    setIsAnonymous(Boolean(userProfile?.isAnonymous));
    setPhotoError(null);
    setSaveError(null);
  }, [authUser?.uid, userProfile, initialName, initialYearTag]);

  // Focus confirmation input & handle Escape inside Danger Zone modals
  useEffect(() => {
    if (!confirmModal) return;
    const raf = window.requestAnimationFrame(() => {
      confirmInputRef.current?.focus();
    });
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !dangerBusy) {
        e.preventDefault();
        setConfirmModal(null);
        setConfirmText('');
        setDangerError(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [confirmModal, dangerBusy]);

  const anonCode = useMemo(
    () => userProfile?.anonCode || (authUser ? deriveAnonCode(authUser.uid) : '0000'),
    [userProfile?.anonCode, authUser]
  );

  const validation = validateUsername(username);
  const previewName = getPublicDisplayName({
    username: validation.normalized || 'Your Nickname',
    isAnonymous,
    anonCode,
  });
  const previewInitials = getAvatarInitials({
    username: validation.normalized || 'MC',
    isAnonymous,
    anonCode,
  });
  const visiblePreviewPhoto = getVisibleAvatarPhoto({
    photoDataUrl: photoDataUrl ?? undefined,
    isAnonymous,
  });

  const handlePhotoFileChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    // Reset input so selecting the same file twice still triggers onChange
    e.target.value = '';
    if (!file) return;

    setCompressingPhoto(true);
    setPhotoError(null);
    setSavedNotice(false);
    try {
      const compressed = await compressProfilePhoto(file);
      setPhotoDataUrl(compressed);
    } catch (err) {
      setPhotoError(
        err instanceof Error
          ? err.message
          : 'Could not process this image. Please try another photo.'
      );
    } finally {
      setCompressingPhoto(false);
    }
  };

  const handleRemovePhoto = () => {
    setPhotoDataUrl(null);
    setPhotoError(null);
    setSavedNotice(false);
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authUser) return;
    if (!validation.valid) {
      setSaveError(validation.error || 'Please enter a valid nickname.');
      return;
    }

    setSaving(true);
    setSaveError(null);
    setSavedNotice(false);
    try {
      const saved = await saveUserLeaderboardProfile(authUser.uid, {
        username: validation.normalized,
        yearTag,
        avatarColor,
        photoDataUrl: photoDataUrl ?? null,
        isAnonymous,
        streakDays,
      });
      onProfileSaved(saved);
      setSavedNotice(true);
      window.setTimeout(() => setSavedNotice(false), 3000);
    } catch (err) {
      setSaveError(
        err instanceof Error
          ? err.message
          : 'Unable to save profile changes right now. Please try again.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleCopy = async (field: 'whatsapp' | 'email', text: string) => {
    const ok = await copyTextToClipboard(text);
    if (ok) {
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2000);
    }
  };

  const openConfirmModal = (kind: Exclude<ConfirmModalKind, null>) => {
    setConfirmModal(kind);
    setConfirmText('');
    setDangerError(null);
  };

  const closeConfirmModal = () => {
    if (dangerBusy) return;
    setConfirmModal(null);
    setConfirmText('');
    setDangerError(null);
  };

  const requiredKeyword = confirmModal === 'delete' ? 'DELETE' : 'RESET';
  const confirmReady = confirmText === requiredKeyword;

  const handleConfirmDangerAction = async () => {
    if (!confirmModal || !confirmReady) return;
    setDangerBusy(true);
    setDangerError(null);
    try {
      if (confirmModal === 'reset') {
        await onResetStudyProgress();
        setConfirmModal(null);
        setConfirmText('');
        setResetDoneNotice(true);
        window.setTimeout(() => setResetDoneNotice(false), 4000);
      } else {
        await onDeleteAccount();
        setConfirmModal(null);
        setConfirmText('');
      }
    } catch (err) {
      setDangerError(
        err instanceof Error
          ? err.message
          : 'Could not complete this action. Please try again.'
      );
    } finally {
      setDangerBusy(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-5 sm:space-y-6 pb-6">
      {/* Page Header */}
      <section className="mc-card rounded-[19px] p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <span className="w-10 h-10 rounded-xl mc-pill-sky inline-flex items-center justify-center shrink-0">
            <Settings className="w-5 h-5" aria-hidden="true" />
          </span>
          <div className="min-w-0 space-y-1">
            <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
              Settings
            </h1>
            <p className="text-sm text-[var(--text-secondary)]">
              Manage your MedChamp profile, leaderboard privacy, developer support, and study data.
            </p>
          </div>
        </div>
      </section>

      {/* Section 1: Profile & Customisable Profile Picture */}
      <section
        aria-labelledby="settings-profile-heading"
        className="mc-card rounded-[19px] p-5 sm:p-6 space-y-5"
      >
        <div className="space-y-1">
          <h2
            id="settings-profile-heading"
            className="text-lg font-bold tracking-tight text-[var(--text-primary)]"
          >
            Profile &amp; Avatar
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
            Updates sync to your Leaderboard profile and top header avatar across devices.
          </p>
        </div>

        {!authUser ? (
          <div className="rounded-2xl bg-[var(--bg-well)] border border-[var(--border-subtle)] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1 min-w-0">
              <p className="text-sm font-bold text-[var(--text-primary)]">
                Sign in to customise your profile &amp; sync across devices
              </p>
              <p className="text-xs text-[var(--text-secondary)]">
                Upload a custom photo, pick your nickname and year tag, and protect your study progress in the cloud.
              </p>
            </div>
            <button
              type="button"
              disabled={authBusy}
              onClick={onSignIn}
              className="min-h-[42px] px-4 py-2 rounded-xl mc-btn-primary text-sm font-semibold inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer disabled:opacity-60"
            >
              <LogIn className="w-4 h-4" aria-hidden="true" />
              <span>{authBusy ? 'Signing in…' : 'Sign in with Google'}</span>
            </button>
          </div>
        ) : (
          <form onSubmit={(e) => void handleSaveProfile(e)} className="space-y-5">
            {/* Avatar Upload & Live Preview */}
            <div className="rounded-2xl bg-[var(--bg-well)] border border-[var(--border-subtle)] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex items-center gap-4 min-w-0">
                <div className="relative shrink-0">
                  {visiblePreviewPhoto ? (
                    <img
                      src={visiblePreviewPhoto}
                      alt="Profile avatar preview"
                      className="w-20 h-20 rounded-full object-cover border-2 border-[var(--border-strong)] shadow-xs"
                    />
                  ) : (
                    <div
                      className="w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold text-white shadow-xs border-2 border-black/10 dark:border-white/20 transition-colors"
                      style={{ backgroundColor: avatarColor }}
                      aria-hidden="true"
                    >
                      {previewInitials}
                    </div>
                  )}
                </div>

                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-sm font-bold text-[var(--text-primary)] truncate">
                      {previewName}
                    </span>
                    <span className="px-2 py-0.5 rounded-full mc-pill-sky text-[11px] font-semibold">
                      {yearTag}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Square 160×160 compressed preview · stored securely without email exposure
                  </p>
                  {isAnonymous && photoDataUrl && (
                    <p className="text-[11px] font-medium text-amber-700 dark:text-amber-300">
                      Anonymous Mode is on — your uploaded photo is hidden publicly until turned off.
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2 sm:ml-auto shrink-0 flex-wrap">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={(e) => void handlePhotoFileChange(e)}
                  className="hidden"
                  aria-label="Choose profile photo"
                />
                <button
                  type="button"
                  disabled={compressingPhoto || saving}
                  onClick={() => fileInputRef.current?.click()}
                  className="min-h-[40px] px-3.5 py-2 rounded-xl mc-btn-secondary text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-55"
                >
                  <Camera className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                  <span>{compressingPhoto ? 'Compressing…' : 'Upload Photo'}</span>
                </button>
                {photoDataUrl && (
                  <button
                    type="button"
                    disabled={compressingPhoto || saving}
                    onClick={handleRemovePhoto}
                    className="min-h-[40px] px-3.5 py-2 rounded-xl mc-btn-secondary text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-55"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Remove Photo</span>
                  </button>
                )}
              </div>
            </div>

            {photoError && (
              <div
                role="alert"
                className="rounded-xl mc-pill-blush px-3.5 py-2.5 text-xs font-semibold"
              >
                {photoError}
              </div>
            )}

            {/* Nickname */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="settings-nickname-input"
                  className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]"
                >
                  MedChamp Nickname
                </label>
                <span className="text-[11px] font-mono tabular-nums text-[var(--text-secondary)]">
                  {username.trim().length}/20
                </span>
              </div>
              <input
                id="settings-nickname-input"
                type="text"
                maxLength={20}
                autoComplete="nickname"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  if (saveError) setSaveError(null);
                  if (savedNotice) setSavedNotice(false);
                }}
                placeholder="e.g. Aiman_MD or NeuroNinja"
                aria-invalid={Boolean(username.length > 0 && !validation.valid)}
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-strong)] focus:border-[var(--accent)] text-sm font-medium text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/75 transition-colors"
              />
              <p
                className={`text-xs ${
                  username.length > 0 && !validation.valid
                    ? 'text-rose-600 dark:text-rose-400 font-medium'
                    : 'text-[var(--text-secondary)]'
                }`}
              >
                {username.length > 0 && !validation.valid
                  ? validation.error
                  : '3–20 characters · letters, numbers, underscores, or spaces.'}
              </p>
            </div>

            {/* Stage / Year Selector */}
            <div className="space-y-2">
              <span className="block text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                Stage / Year
              </span>
              <div
                role="radiogroup"
                aria-label="Select medical stage or year"
                className="flex flex-wrap gap-2"
              >
                {SELECTABLE_YEAR_TAGS.map((tag) => {
                  const selected = yearTag === tag;
                  return (
                    <button
                      key={tag}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => {
                        setYearTag(tag);
                        setSavedNotice(false);
                      }}
                      className={`min-h-[38px] px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                        selected
                          ? 'mc-btn-primary border-transparent shadow-xs'
                          : 'mc-btn-secondary'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Avatar Accent Swatches */}
            <div className="space-y-2">
              <span className="block text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                Avatar Accent Color
              </span>
              <div
                role="radiogroup"
                aria-label="Choose avatar accent color"
                className="flex items-center gap-2.5 flex-wrap"
              >
                {AVATAR_COLOR_SWATCHES.map((swatch) => {
                  const selected = avatarColor.toLowerCase() === swatch.hex.toLowerCase();
                  return (
                    <button
                      key={swatch.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      aria-label={swatch.label}
                      title={swatch.label}
                      onClick={() => {
                        setAvatarColor(swatch.hex);
                        setSavedNotice(false);
                      }}
                      className={`w-9 h-9 rounded-full flex items-center justify-center transition-transform cursor-pointer ${
                        selected
                          ? 'ring-2 ring-offset-2 ring-[var(--accent)] ring-offset-[var(--bg-surface)] scale-105'
                          : 'hover:scale-105 opacity-90 hover:opacity-100'
                      }`}
                      style={{ backgroundColor: swatch.hex }}
                    >
                      {selected && (
                        <Check className="w-4 h-4 text-white stroke-[3]" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Anonymous on Leaderboard Toggle */}
            <div className="rounded-2xl bg-[var(--bg-well)] border border-[var(--border-subtle)] p-4 flex items-center justify-between gap-3">
              <div className="flex items-start gap-2.5 min-w-0">
                <EyeOff
                  className="w-4 h-4 mt-0.5 shrink-0 text-[var(--accent)]"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <span className="block text-sm font-semibold text-[var(--text-primary)]">
                    Anonymous on Leaderboard
                  </span>
                  <span className="block text-xs text-[var(--text-secondary)]">
                    Hides your custom photo and nickname publicly as{' '}
                    <strong className="text-[var(--text-primary)]">
                      MedChamp #{anonCode}
                    </strong>
                    .
                  </span>
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={isAnonymous}
                aria-label="Toggle Anonymous on Leaderboard"
                onClick={() => {
                  setIsAnonymous((v) => !v);
                  setSavedNotice(false);
                }}
                className={`relative w-12 h-7 rounded-full shrink-0 transition-colors cursor-pointer border ${
                  isAnonymous
                    ? 'bg-[var(--accent)] border-transparent'
                    : 'bg-[var(--bg-surface)] border-[var(--border-strong)]'
                }`}
              >
                <span
                  className={`block w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                    isAnonymous ? 'translate-x-6' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center gap-2 text-[11px] text-[var(--text-secondary)]">
              <ShieldCheck
                className="w-3.5 h-3.5 shrink-0 text-emerald-600 dark:text-emerald-400"
                aria-hidden="true"
              />
              <span>
                Your email address is never stored or displayed on the public leaderboard.
              </span>
            </div>

            {saveError && (
              <div
                role="alert"
                className="rounded-xl mc-pill-blush px-3.5 py-2.5 text-xs font-semibold"
              >
                {saveError}
              </div>
            )}

            <div className="flex items-center justify-end gap-3 pt-1 flex-wrap">
              {savedNotice && (
                <span
                  role="status"
                  aria-live="polite"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full mc-pill-sage text-xs font-bold"
                >
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  Saved!
                </span>
              )}
              <button
                type="submit"
                disabled={saving || compressingPhoto || !validation.valid}
                className="min-h-[42px] px-5 py-2 rounded-xl mc-btn-primary text-sm font-semibold inline-flex items-center gap-2 cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed"
              >
                <Save className="w-4 h-4" aria-hidden="true" />
                <span>{saving ? 'Saving…' : 'Save Changes'}</span>
              </button>
            </div>
          </form>
        )}
      </section>

      {/* Section 2: Subscription & Plan */}
      <section
        aria-labelledby="settings-subscription-heading"
        className="mc-card rounded-[19px] p-5 sm:p-6 space-y-4"
      >
        {(() => {
          const proState = deriveProAccessState(subscription, isOwnerAdmin);
          return (
            <div className="space-y-3.5">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="space-y-1.5 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h2
                    id="settings-subscription-heading"
                    className="text-lg font-bold tracking-tight text-[var(--text-primary)]"
                  >
                    Subscription &amp; Plan
                  </h2>
                  {proState.isFounder ? (
                    <span className="px-2.5 py-0.5 rounded-full mc-pill-peach text-[11px] font-bold">
                      Founder
                    </span>
                  ) : proState.isTrial ? (
                    <span className="px-2.5 py-0.5 rounded-full mc-pill-sky text-[11px] font-bold tabular-nums">
                      January Free Pro Trial · {proState.daysRemaining}{' '}
                      {proState.daysRemaining === 1 ? 'day' : 'days'} left
                    </span>
                  ) : proState.isPro ? (
                    <span className="px-2.5 py-0.5 rounded-full mc-pill-sage text-[11px] font-bold">
                      {getPlanDisplayLabel(proState.plan)}
                    </span>
                  ) : (
                    <span className="px-2.5 py-0.5 rounded-full mc-pill-sky text-[11px] font-bold">
                      Free Plan
                    </span>
                  )}
                  {authUser && latestPaymentRequest?.status === 'pending' && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-800 dark:text-amber-200 text-[11px] font-bold">
                      <Clock className="w-3 h-3" aria-hidden="true" />
                      <span>Payment Under Review</span>
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                  {!authUser
                    ? 'Core MTF, SBAQ, SEQ & FSRS are free forever. Sign in during January 2027 for a 30-day Pro trial.'
                    : proState.isFounder
                      ? 'Permanent unlimited Founder Pro access is active on your account.'
                      : proState.isPro && subscription
                        ? `Pro expires ${formatMytExpiryDate(subscription.expiresAt)} (MYT) · ${proState.daysRemaining} ${proState.daysRemaining === 1 ? 'day' : 'days'} remaining.`
                        : 'You are on the Free Plan — core MTF, SBAQ, SEQ & FSRS stay unlocked forever. Upgrade anytime for OSPE, Flashcards, Clash Decks, RxVault, AnatoLab 3D & Live AI.'}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0 flex-wrap">
                <button
                  type="button"
                  onClick={onOpenPricing}
                  className="min-h-[40px] px-4 py-2 rounded-xl mc-btn-primary text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Crown className="w-4 h-4" aria-hidden="true" />
                  <span>Manage Plan &amp; Pricing</span>
                </button>
                {isOwnerAdmin && (
                  <button
                    type="button"
                    onClick={onOpenAdmin}
                    className="min-h-[40px] px-3.5 py-2 rounded-xl mc-btn-secondary text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                    <span>Admin</span>
                  </button>
                )}
              </div>
            </div>

            {authUser && latestPaymentRequest?.status === 'pending' && (
              <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 px-3.5 py-2.5 text-xs text-[var(--text-secondary)]">
                Your receipt for <strong className="text-[var(--text-primary)]">{getPlanDisplayLabel(latestPaymentRequest.plan)} (RM {latestPaymentRequest.amountMYR})</strong> has been submitted. Admin will verify and activate Pro shortly.
              </div>
            )}

            {authUser && latestPaymentRequest?.status === 'rejected' && !proState.isPro && (
              <div className="rounded-xl mc-pill-blush px-3.5 py-2.5 text-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
                <div className="space-y-0.5 min-w-0">
                  <p className="font-bold flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Previous receipt not approved</span>
                  </p>
                  <p className="opacity-90">
                    {latestPaymentRequest.rejectionReason ||
                      'Please upload a clearer receipt showing the exact transfer amount.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openUpgradeModal('MedChamp Pro')}
                  className="min-h-[34px] px-3 py-1 rounded-lg mc-btn-primary text-[11px] font-bold shrink-0 cursor-pointer"
                >
                  Resubmit Receipt
                </button>
              </div>
            )}
            </div>
          );
        })()}
      </section>

      {/* Section 3: Support & Contact Developer */}
      <section
        aria-labelledby="settings-contact-heading"
        className="mc-card rounded-[19px] p-5 sm:p-6 space-y-4"
      >
        <div className="space-y-1">
          <h2
            id="settings-contact-heading"
            className="text-lg font-bold tracking-tight text-[var(--text-primary)]"
          >
            Contact &amp; Feedback
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
            Found a bug, wrong question stem, or have a feature idea for MedChamp? Reach out directly.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* WhatsApp */}
          <div className="rounded-2xl bg-[var(--bg-well)] border border-[var(--border-subtle)] p-4 flex items-center justify-between gap-2">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 min-w-0 flex-1 group"
            >
              <span className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 inline-flex items-center justify-center shrink-0">
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                  WhatsApp
                </span>
                <span className="block text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-strong)] transition-colors truncate tabular-nums">
                  {WHATSAPP_DISPLAY}
                </span>
              </div>
            </a>
            <button
              type="button"
              onClick={() => void handleCopy('whatsapp', WHATSAPP_DISPLAY)}
              aria-label="Copy WhatsApp number"
              title={copiedField === 'whatsapp' ? 'Copied!' : 'Copy WhatsApp number'}
              className="min-h-[38px] min-w-[38px] rounded-xl mc-btn-secondary inline-flex items-center justify-center shrink-0 cursor-pointer"
            >
              {copiedField === 'whatsapp' ? (
                <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              ) : (
                <Copy className="w-4 h-4 text-[var(--text-secondary)]" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* Email */}
          <div className="rounded-2xl bg-[var(--bg-well)] border border-[var(--border-subtle)] p-4 flex items-center justify-between gap-2">
            <a
              href={EMAIL_URL}
              className="flex items-center gap-3 min-w-0 flex-1 group"
            >
              <span className="w-10 h-10 rounded-xl mc-pill-sky inline-flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                  Email
                </span>
                <span className="block text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-strong)] transition-colors truncate">
                  {EMAIL_DISPLAY}
                </span>
              </div>
            </a>
            <button
              type="button"
              onClick={() => void handleCopy('email', EMAIL_DISPLAY)}
              aria-label="Copy email address"
              title={copiedField === 'email' ? 'Copied!' : 'Copy email address'}
              className="min-h-[38px] min-w-[38px] rounded-xl mc-btn-secondary inline-flex items-center justify-center shrink-0 cursor-pointer"
            >
              {copiedField === 'email' ? (
                <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              ) : (
                <Copy className="w-4 h-4 text-[var(--text-secondary)]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Section 3: Danger Zone */}
      <section
        aria-labelledby="settings-danger-heading"
        className="mc-card rounded-[19px] border border-rose-500/30 p-5 sm:p-6 space-y-4"
      >
        <div className="flex items-start gap-2.5">
          <ShieldAlert
            className="w-5 h-5 mt-0.5 shrink-0 text-rose-600 dark:text-rose-400"
            aria-hidden="true"
          />
          <div className="space-y-0.5">
            <h2
              id="settings-danger-heading"
              className="text-lg font-bold tracking-tight text-rose-700 dark:text-rose-300"
            >
              Danger Zone
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
              Irreversible actions affecting your study progress or MedChamp account.
            </p>
          </div>
        </div>

        {resetDoneNotice && (
          <div
            role="status"
            aria-live="polite"
            className="rounded-xl mc-pill-sage px-3.5 py-2.5 text-xs font-semibold flex items-center gap-2"
          >
            <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Study progress has been reset. Your theme, sidebar preferences, and account remain intact.</span>
          </div>
        )}

        <div className="divide-y divide-[var(--border-subtle)] rounded-2xl border border-rose-500/20 bg-[var(--bg-well)]/60 overflow-hidden">
          {/* Reset Study Progress */}
          <div className="p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="space-y-0.5 min-w-0">
              <p className="text-sm font-bold text-[var(--text-primary)]">
                Reset Study Progress
              </p>
              <p className="text-xs text-[var(--text-secondary)]">
                Clears FSRS review history, streaks, weak-drug/weak-pathogen trackers, and Leaderboard XP. Keeps your account, profile, theme, and sidebar layout.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openConfirmModal('reset')}
              className="min-h-[40px] px-4 py-2 rounded-xl border border-rose-500/40 bg-rose-500/10 hover:bg-rose-500/20 text-rose-700 dark:text-rose-300 text-xs font-bold inline-flex items-center justify-center gap-1.5 shrink-0 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset Progress</span>
            </button>
          </div>

          {/* Delete Account Permanently (Signed-in only) */}
          {authUser && (
            <div className="p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="space-y-0.5 min-w-0">
                <p className="text-sm font-bold text-[var(--text-primary)]">
                  Delete Account Permanently
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  Permanently deletes your Google-linked MedChamp account, cloud study progress, custom cards, and Leaderboard profile.
                </p>
              </div>
              <button
                type="button"
                onClick={() => openConfirmModal('delete')}
                className="min-h-[40px] px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 shrink-0 transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Delete Account</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Two-Step Confirmation Modal for RESET / DELETE */}
      {confirmModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="danger-modal-title"
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#091323]/65 backdrop-blur-[3px] p-0 sm:p-4"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeConfirmModal();
          }}
        >
          <div className="w-full sm:max-w-md mc-card-elevated rounded-t-[19px] sm:rounded-[19px] border border-rose-500/35 overflow-hidden">
            <div className="px-5 pt-5 pb-4 border-b border-[var(--border-subtle)] bg-rose-500/8 flex items-start justify-between gap-3">
              <div className="flex items-start gap-2.5 min-w-0">
                <span className="w-9 h-9 rounded-xl bg-rose-500/15 text-rose-600 dark:text-rose-400 inline-flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3
                    id="danger-modal-title"
                    className="text-base font-bold text-[var(--text-primary)] leading-tight"
                  >
                    {confirmModal === 'reset'
                      ? 'Reset Study Progress?'
                      : 'Delete Account Permanently?'}
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                    This action cannot be undone.
                  </p>
                </div>
              </div>
              <button
                type="button"
                disabled={dangerBusy}
                onClick={closeConfirmModal}
                aria-label="Close confirmation dialog"
                className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-xl text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--soft-tint)] cursor-pointer disabled:opacity-50"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              {confirmModal === 'reset' ? (
                <div className="space-y-2 text-xs sm:text-sm text-[var(--text-secondary)]">
                  <p>This will permanently wipe:</p>
                  <ul className="list-disc pl-5 space-y-1 text-[var(--text-primary)]">
                    <li>FSRS card review history &amp; daily activity</li>
                    <li>Current study streak &amp; flagged cards/mnemonics</li>
                    <li>Weak-drug &amp; weak-pathogen trackers (RxVault)</li>
                    <li>Leaderboard XP, card counts &amp; streak counters (set to 0)</li>
                  </ul>
                  <p className="pt-1 text-xs">
                    Your account, profile photo/nickname, theme, and sidebar preferences will stay intact.
                  </p>
                </div>
              ) : (
                <div className="space-y-2 text-xs sm:text-sm text-[var(--text-secondary)]">
                  <p>This will permanently delete:</p>
                  <ul className="list-disc pl-5 space-y-1 text-[var(--text-primary)]">
                    <li>Your MedChamp authentication account</li>
                    <li>All cloud study progress, custom cards &amp; shared cohort packs</li>
                    <li>Your Leaderboard profile, photo &amp; XP history</li>
                    <li>All local MedChamp study data on this device</li>
                  </ul>
                  <p className="pt-1 text-xs">
                    If your session is old, Google may ask you to confirm your sign-in before deletion completes.
                  </p>
                </div>
              )}

              <div className="space-y-1.5">
                <label
                  htmlFor="danger-confirm-input"
                  className="block text-xs font-semibold text-[var(--text-primary)]"
                >
                  Type <strong className="font-mono text-rose-600 dark:text-rose-400">{requiredKeyword}</strong> to confirm:
                </label>
                <input
                  ref={confirmInputRef}
                  id="danger-confirm-input"
                  type="text"
                  autoComplete="off"
                  value={confirmText}
                  onChange={(e) => setConfirmText(e.target.value)}
                  placeholder={requiredKeyword}
                  className="w-full min-h-[42px] px-3.5 py-2 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-strong)] focus:border-rose-500 text-sm font-mono text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60"
                />
              </div>

              {dangerError && (
                <div
                  role="alert"
                  className="rounded-xl mc-pill-blush px-3.5 py-2.5 text-xs font-semibold"
                >
                  {dangerError}
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  disabled={dangerBusy}
                  onClick={closeConfirmModal}
                  className="min-h-[40px] px-4 py-2 rounded-xl mc-btn-secondary text-xs sm:text-sm font-semibold cursor-pointer disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={!confirmReady || dangerBusy}
                  onClick={() => void handleConfirmDangerAction()}
                  className="min-h-[40px] px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed transition-colors"
                >
                  <span>
                    {dangerBusy
                      ? confirmModal === 'reset'
                        ? 'Resetting…'
                        : 'Deleting…'
                      : confirmModal === 'reset'
                        ? 'Confirm Reset'
                        : 'Delete Permanently'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

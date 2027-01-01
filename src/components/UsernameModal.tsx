import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, EyeOff, ShieldCheck, Trophy, X } from 'lucide-react';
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

const SESSION_DISMISS_PREFIX = 'medchamp_username_modal_dismissed_';

export function isUsernameModalDismissedForSession(uid: string): boolean {
  if (typeof window === 'undefined' || !uid) return false;
  try {
    return window.sessionStorage.getItem(`${SESSION_DISMISS_PREFIX}${uid}`) === '1';
  } catch {
    return false;
  }
}

export function markUsernameModalDismissedForSession(uid: string): void {
  if (typeof window === 'undefined' || !uid) return;
  try {
    window.sessionStorage.setItem(`${SESSION_DISMISS_PREFIX}${uid}`, '1');
  } catch {
    // Ignore restricted storage environments
  }
}

export interface UsernameModalProps {
  open: boolean;
  mode: 'onboarding' | 'edit';
  userUid: string;
  userDisplayName?: string | null;
  existingProfile?: LeaderboardProfile | null;
  streakDays?: number;
  onSaved: (profile: LeaderboardProfile) => void;
  onClose: () => void;
  onMaybeLater?: () => void;
}

export default function UsernameModal({
  open,
  mode,
  userUid,
  userDisplayName,
  existingProfile,
  streakDays = 0,
  onSaved,
  onClose,
  onMaybeLater,
}: UsernameModalProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  const initialName = useMemo(() => {
    if (existingProfile?.username) return existingProfile.username;
    return suggestUsernameFromDisplayName(userDisplayName);
  }, [existingProfile?.username, userDisplayName]);

  const initialYearTag = useMemo<YearTag>(() => {
    if (
      existingProfile?.yearTag &&
      SELECTABLE_YEAR_TAGS.includes(
        existingProfile.yearTag as (typeof SELECTABLE_YEAR_TAGS)[number]
      )
    ) {
      return existingProfile.yearTag;
    }
    return 'Year 2';
  }, [existingProfile?.yearTag]);

  const [username, setUsername] = useState(initialName);
  const [yearTag, setYearTag] = useState<YearTag>(initialYearTag);
  const [avatarColor, setAvatarColor] = useState(
    existingProfile?.avatarColor || DEFAULT_AVATAR_COLOR
  );
  const [isAnonymous, setIsAnonymous] = useState(
    Boolean(existingProfile?.isAnonymous)
  );
  const [saving, setSaving] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const anonCode = useMemo(
    () => existingProfile?.anonCode || deriveAnonCode(userUid),
    [existingProfile?.anonCode, userUid]
  );

  // Sync form state whenever modal opens
  useEffect(() => {
    if (!open) return;
    setUsername(initialName);
    setYearTag(initialYearTag);
    setAvatarColor(existingProfile?.avatarColor || DEFAULT_AVATAR_COLOR);
    setIsAnonymous(Boolean(existingProfile?.isAnonymous));
    setSubmitError(null);
    setSaving(false);

    const raf = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
    return () => window.cancelAnimationFrame(raf);
  }, [open, initialName, initialYearTag, existingProfile]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !saving) {
        e.preventDefault();
        if (mode === 'onboarding' && onMaybeLater) {
          onMaybeLater();
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, saving, mode, onClose, onMaybeLater]);

  if (!open) return null;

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
  const previewPhoto = getVisibleAvatarPhoto({
    photoDataUrl: existingProfile?.photoDataUrl,
    isAnonymous,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validation.valid) {
      setSubmitError(validation.error || 'Please enter a valid nickname.');
      return;
    }
    setSaving(true);
    setSubmitError(null);
    try {
      const saved = await saveUserLeaderboardProfile(userUid, {
        username: validation.normalized,
        yearTag,
        avatarColor,
        isAnonymous,
        streakDays,
      });
      onSaved(saved);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Unable to save profile right now. Please try again.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDismiss = () => {
    if (saving) return;
    if (mode === 'onboarding' && onMaybeLater) {
      onMaybeLater();
    } else {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#091323]/60 backdrop-blur-[3px] p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="username-modal-heading"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) handleDismiss();
      }}
    >
      <div className="w-full sm:max-w-lg mc-card-elevated rounded-t-[19px] sm:rounded-[19px] overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="px-5 sm:px-6 pt-5 pb-4 border-b border-[var(--border-subtle)] bg-[var(--bg-well)]/75 flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-10 h-10 rounded-xl mc-pill-sky inline-flex items-center justify-center shrink-0">
              <Trophy className="w-5 h-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h2
                id="username-modal-heading"
                className="text-lg font-bold tracking-tight text-[var(--text-primary)] leading-tight"
              >
                {mode === 'onboarding'
                  ? 'Set your MedChamp Profile'
                  : 'Edit Leaderboard Profile'}
              </h2>
              <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                {mode === 'onboarding'
                  ? 'Pick a nickname to track your Daily, Monthly & All-Time XP.'
                  : 'Update how you appear on the MedChamp Leaderboard.'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleDismiss}
            disabled={saving}
            aria-label="Close profile dialog"
            className="min-h-[38px] min-w-[38px] -mr-1.5 -mt-1 flex items-center justify-center rounded-xl text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--soft-tint)] transition-colors cursor-pointer disabled:opacity-50"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={(e) => void handleSubmit(e)} className="overflow-y-auto p-5 sm:p-6 space-y-5">
          {/* Live Public Card Preview */}
          <div className="rounded-2xl bg-[var(--bg-well)] border border-[var(--border-subtle)] p-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              {previewPhoto ? (
                <img
                  src={previewPhoto}
                  alt=""
                  className="w-11 h-11 rounded-full object-cover shadow-xs shrink-0 border border-black/10 dark:border-white/15"
                  aria-hidden="true"
                />
              ) : (
                <span
                  className="w-11 h-11 rounded-full flex items-center justify-center text-sm font-bold text-white shadow-xs shrink-0 transition-colors"
                  style={{ backgroundColor: avatarColor }}
                  aria-hidden="true"
                >
                  {previewInitials}
                </span>
              )}
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-sm font-bold text-[var(--text-primary)] truncate">
                    {previewName}
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold mc-pill-sky">
                    {yearTag}
                  </span>
                </div>
                <p className="text-[11px] text-[var(--text-secondary)] mt-0.5">
                  {isAnonymous
                    ? 'Anonymous preview — your real nickname stays hidden'
                    : 'Public leaderboard preview · email is never shown'}
                </p>
              </div>
            </div>
          </div>

          {/* Nickname Field */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="mc-nickname-input"
                className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]"
              >
                MedChamp Nickname
              </label>
              <span className="text-[11px] font-mono tabular-nums text-[var(--text-secondary)]">
                {username.trim().length}/20
              </span>
            </div>
            <input
              ref={inputRef}
              id="mc-nickname-input"
              type="text"
              maxLength={20}
              autoComplete="nickname"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                if (submitError) setSubmitError(null);
              }}
              placeholder="e.g. Aiman_MD or NeuroNinja"
              aria-invalid={Boolean(username.length > 0 && !validation.valid)}
              aria-describedby="mc-nickname-hint"
              className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-strong)] focus:border-[var(--accent)] text-sm font-medium text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/75 transition-colors"
            />
            <p
              id="mc-nickname-hint"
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

          {/* Stage / Year Pill Selector */}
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
                    onClick={() => setYearTag(tag)}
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

          {/* Avatar Accent Swatch */}
          <div className="space-y-2">
            <span className="block text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
              Avatar Accent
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
                    onClick={() => setAvatarColor(swatch.hex)}
                    className={`w-9 h-9 rounded-full flex items-center justify-center transition-transform cursor-pointer ${
                      selected
                        ? 'ring-2 ring-offset-2 ring-[var(--accent)] ring-offset-[var(--bg-elevated)] scale-105'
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

          {/* Anonymous Mode Toggle */}
          <div className="rounded-2xl bg-[var(--bg-well)] border border-[var(--border-subtle)] p-3.5 flex items-center justify-between gap-3">
            <div className="flex items-start gap-2.5 min-w-0">
              <EyeOff
                className="w-4 h-4 mt-0.5 shrink-0 text-[var(--accent)]"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <span className="block text-sm font-semibold text-[var(--text-primary)]">
                  Anonymous Mode
                </span>
                <span className="block text-xs text-[var(--text-secondary)]">
                  Display as <strong className="text-[var(--text-primary)]">MedChamp #{anonCode}</strong> publicly while still tracking your own rank.
                </span>
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={isAnonymous}
              aria-label="Toggle Anonymous Mode"
              onClick={() => setIsAnonymous((v) => !v)}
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

          {/* Privacy Guarantee */}
          <div className="flex items-center gap-2 text-[11px] text-[var(--text-secondary)]">
            <ShieldCheck className="w-3.5 h-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            <span>Your email address is never stored or displayed on the public leaderboard.</span>
          </div>

          {submitError && (
            <div
              role="alert"
              className="rounded-xl mc-pill-blush px-3.5 py-2.5 text-xs font-semibold"
            >
              {submitError}
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-end gap-2.5 pt-1">
            {mode === 'onboarding' && onMaybeLater ? (
              <button
                type="button"
                disabled={saving}
                onClick={onMaybeLater}
                className="min-h-[42px] px-4 py-2 rounded-xl mc-btn-secondary text-xs sm:text-sm font-semibold transition-colors cursor-pointer disabled:opacity-50"
              >
                Maybe later
              </button>
            ) : (
              <button
                type="button"
                disabled={saving}
                onClick={onClose}
                className="min-h-[42px] px-4 py-2 rounded-xl mc-btn-secondary text-xs sm:text-sm font-semibold transition-colors cursor-pointer disabled:opacity-50"
              >
                Cancel
              </button>
            )}
            <button
              type="submit"
              disabled={saving || !validation.valid}
              className="min-h-[42px] px-5 py-2 rounded-xl mc-btn-primary text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed"
            >
              <span>{saving ? 'Saving…' : 'Save Profile'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

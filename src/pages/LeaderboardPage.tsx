import { useCallback, useEffect, useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  Award,
  Clock,
  Crown,
  Flame,
  LogIn,
  Medal,
  Pencil,
  RefreshCw,
  Sparkles,
  Trophy,
  UserPlus,
} from 'lucide-react';
import {
  fetchLeaderboard,
  getAvatarInitials,
  getMYTDayKey,
  getMYTMonthKey,
  getMYTTimeUntilMidnight,
  getPeriodCards,
  getPeriodXp,
  getPublicDisplayName,
  type LeaderboardPeriod,
  type LeaderboardProfile,
} from '../services/leaderboardService';

export interface LeaderboardPageProps {
  authUser: User | null;
  authBusy: boolean;
  userProfile: LeaderboardProfile | null;
  refreshToken?: number;
  onOpenEditProfile: () => void;
  onSignIn: () => void;
}

const PERIOD_TABS: readonly {
  id: LeaderboardPeriod;
  label: string;
}[] = [
  { id: 'daily', label: 'Today' },
  { id: 'monthly', label: 'This Month' },
  { id: 'allTime', label: 'All-Time' },
] as const;

function formatMytMonthLabel(monthKey: string): string {
  const [y, m] = monthKey.split('-').map(Number);
  if (!y || !m) return monthKey;
  try {
    return new Intl.DateTimeFormat('en-MY', {
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(new Date(Date.UTC(y, m - 1, 15)));
  } catch {
    return monthKey;
  }
}

export default function LeaderboardPage({
  authUser,
  authBusy,
  userProfile,
  refreshToken = 0,
  onOpenEditProfile,
  onSignIn,
}: LeaderboardPageProps) {
  const [period, setPeriod] = useState<LeaderboardPeriod>('daily');
  const [entries, setEntries] = useState<LeaderboardProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [now, setNow] = useState(() => new Date());

  // Keep MYT midnight reset countdown fresh every minute
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(id);
  }, []);

  const loadEntries = useCallback(
    async (targetPeriod: LeaderboardPeriod, isManualRefresh = false) => {
      if (isManualRefresh) setRefreshing(true);
      else setLoading(true);
      try {
        const list = await fetchLeaderboard(targetPeriod, 50);
        setEntries(list);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    []
  );

  useEffect(() => {
    void loadEntries(period, false);
  }, [period, refreshToken, loadEntries]);

  const mytCountdown = useMemo(() => getMYTTimeUntilMidnight(now), [now]);
  const mytDayKey = useMemo(() => getMYTDayKey(now), [now]);
  const mytMonthLabel = useMemo(
    () => formatMytMonthLabel(getMYTMonthKey(now)),
    [now]
  );

  const podium = entries.slice(0, 3);
  const restRows = entries.slice(3, 50);

  const currentUserRankIndex = useMemo(() => {
    if (!authUser) return -1;
    return entries.findIndex((e) => e.uid === authUser.uid);
  }, [entries, authUser]);

  const effectiveUserEntry = useMemo(() => {
    if (!authUser) return null;
    if (currentUserRankIndex >= 0) return entries[currentUserRankIndex];
    return userProfile;
  }, [authUser, currentUserRankIndex, entries, userProfile]);

  const userPeriodXp = effectiveUserEntry
    ? getPeriodXp(effectiveUserEntry, period, now)
    : 0;
  const userPeriodCards = effectiveUserEntry
    ? getPeriodCards(effectiveUserEntry, period, now)
    : 0;

  return (
    <div className="space-y-5 sm:space-y-6 pb-4">
      {/* Header + Segmented Period Tabs */}
      <section className="mc-card rounded-[19px] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="w-9 h-9 rounded-xl mc-pill-peach inline-flex items-center justify-center shrink-0">
                <Trophy className="w-5 h-5" aria-hidden="true" />
              </span>
              <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                Leaderboard
              </h1>
              <span className="px-2.5 py-0.5 rounded-full mc-pill-sky text-[11px] font-semibold">
                MYT (UTC+8)
              </span>
            </div>
            <p className="text-sm text-[var(--text-secondary)]">
              Earn <strong className="text-[var(--text-primary)]">+15 XP</strong> per Good/Easy card,{' '}
              <strong className="text-[var(--text-primary)]">+5 XP</strong> for honest Again/Hard review, and{' '}
              <strong className="text-[var(--text-primary)]">+25 XP</strong> per RxVault Pharmacy Counter case.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => void loadEntries(period, true)}
              disabled={refreshing || loading}
              aria-label="Refresh leaderboard"
              title="Refresh rankings"
              className="min-h-[40px] min-w-[40px] rounded-xl mc-btn-secondary inline-flex items-center justify-center transition-colors cursor-pointer disabled:opacity-55"
            >
              <RefreshCw
                className={`w-4 h-4 text-[var(--text-secondary)] ${
                  refreshing ? 'animate-spin' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {authUser ? (
              <button
                type="button"
                onClick={onOpenEditProfile}
                className="min-h-[40px] px-3.5 py-2 rounded-xl mc-btn-secondary text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>{userProfile ? 'Edit Profile' : 'Set Nickname'}</span>
              </button>
            ) : (
              <button
                type="button"
                disabled={authBusy}
                onClick={onSignIn}
                className="min-h-[40px] px-4 py-2 rounded-xl mc-btn-primary text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
              >
                <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{authBusy ? 'Signing in…' : 'Sign in'}</span>
              </button>
            )}
          </div>
        </div>

        {/* Segmented Control + Live MYT Reset Note */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
          <div
            role="tablist"
            aria-label="Leaderboard timeframe"
            className="grid grid-cols-3 sm:inline-flex rounded-2xl bg-[var(--bg-well)] border border-[var(--border-subtle)] p-1 gap-1"
          >
            {PERIOD_TABS.map((tab) => {
              const isActive = period === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setPeriod(tab.id)}
                  className={`min-h-[38px] px-3.5 sm:px-4 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[var(--bg-surface)] text-[var(--accent-strong)] shadow-xs border border-[var(--soft-tint-border)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-transparent'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="inline-flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
            <Clock className="w-3.5 h-3.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
            {period === 'daily' && (
              <span>
                Resets at <strong className="text-[var(--text-primary)]">00:00 MYT</strong> ·{' '}
                <span className="tabular-nums font-semibold text-[var(--text-primary)]">
                  {mytCountdown.formatted}
                </span>{' '}
                left ({mytDayKey})
              </span>
            )}
            {period === 'monthly' && (
              <span>
                Showing <strong className="text-[var(--text-primary)]">{mytMonthLabel}</strong> · resets on the 1st at 00:00 MYT
              </span>
            )}
            {period === 'allTime' && (
              <span>Cumulative XP &amp; cards reviewed across all sessions</span>
            )}
          </div>
        </div>
      </section>

      {/* Main Leaderboard Content */}
      {loading ? (
        <div className="space-y-4" aria-busy="true" aria-label="Loading leaderboard">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="mc-card rounded-[19px] p-5 h-44 animate-pulse flex flex-col justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-[var(--bg-well)]" />
                  <div className="space-y-2 flex-1">
                    <div className="h-3.5 w-24 rounded bg-[var(--bg-well)]" />
                    <div className="h-3 w-16 rounded bg-[var(--bg-well)]" />
                  </div>
                </div>
                <div className="h-7 w-28 rounded-lg bg-[var(--bg-well)]" />
              </div>
            ))}
          </div>
          <div className="mc-card rounded-[19px] p-4 space-y-2.5">
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className="h-12 rounded-xl bg-[var(--bg-well)] animate-pulse" />
            ))}
          </div>
        </div>
      ) : entries.length === 0 ? (
        <section className="mc-card rounded-[19px] p-8 sm:p-10 text-center space-y-3">
          <span className="w-12 h-12 rounded-2xl mc-pill-peach inline-flex items-center justify-center mx-auto">
            <Sparkles className="w-6 h-6" aria-hidden="true" />
          </span>
          <div className="space-y-1 max-w-md mx-auto">
            <h2 className="text-lg font-bold text-[var(--text-primary)]">
              {period === 'daily'
                ? "Be the first on today's board"
                : period === 'monthly'
                  ? `No entries yet for ${mytMonthLabel}`
                  : 'Leaderboard is ready for its first champions'}
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              {authUser
                ? userProfile
                  ? 'Review a flashcard or dispense an RxVault case to claim #1.'
                  : 'Set your MedChamp nickname to join the leaderboard right away.'
                : 'Sign in with Google to save your nickname and earn XP as you revise.'}
            </p>
          </div>
          <div className="pt-1 flex items-center justify-center gap-2.5">
            {authUser ? (
              <button
                type="button"
                onClick={onOpenEditProfile}
                className="min-h-[42px] px-5 py-2 rounded-xl mc-btn-primary text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <UserPlus className="w-4 h-4" aria-hidden="true" />
                <span>{userProfile ? 'Edit Profile' : 'Set Nickname'}</span>
              </button>
            ) : (
              <button
                type="button"
                disabled={authBusy}
                onClick={onSignIn}
                className="min-h-[42px] px-5 py-2 rounded-xl mc-btn-primary text-sm font-semibold inline-flex items-center gap-2 cursor-pointer disabled:opacity-60"
              >
                <LogIn className="w-4 h-4" aria-hidden="true" />
                <span>Sign in to join</span>
              </button>
            )}
          </div>
        </section>
      ) : (
        <>
          {/* Top 3 Podium Cards */}
          <section aria-label="Top 3 leaders" className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4 items-end">
            {podium.map((entry, idx) => {
              const rank = idx + 1;
              const isSelf = Boolean(authUser && entry.uid === authUser.uid);
              const xp = getPeriodXp(entry, period, now);
              const cardsCount = getPeriodCards(entry, period, now);
              const displayName = getPublicDisplayName(entry);
              const initials = getAvatarInitials(entry);

              // Desktop podium ordering: #2 Left, #1 Center (elevated), #3 Right
              const orderClass =
                rank === 1
                  ? 'order-1 sm:order-2 sm:-translate-y-1.5'
                  : rank === 2
                    ? 'order-2 sm:order-1'
                    : 'order-3 sm:order-3';

              const medalTheme =
                rank === 1
                  ? {
                      ring: 'border-amber-400/75 dark:border-amber-400/55',
                      glow: 'bg-gradient-to-b from-amber-500/12 via-transparent to-transparent dark:from-amber-400/14',
                      badge: 'bg-amber-500 text-slate-950',
                      label: '1st Place',
                      Icon: Crown,
                    }
                  : rank === 2
                    ? {
                        ring: 'border-slate-400/65 dark:border-slate-400/45',
                        glow: 'bg-gradient-to-b from-slate-400/12 via-transparent to-transparent dark:from-slate-300/10',
                        badge: 'bg-slate-200 text-slate-900 dark:bg-slate-300 dark:text-slate-950',
                        label: '2nd Place',
                        Icon: Medal,
                      }
                    : {
                        ring: 'border-orange-400/65 dark:border-orange-400/45',
                        glow: 'bg-gradient-to-b from-orange-500/10 via-transparent to-transparent dark:from-orange-400/12',
                        badge: 'bg-orange-600 text-white dark:bg-orange-400 dark:text-slate-950',
                        label: '3rd Place',
                        Icon: Award,
                      };

              const MedalIcon = medalTheme.Icon;

              return (
                <article
                  key={entry.uid}
                  className={`relative mc-card rounded-[19px] overflow-hidden border-2 ${
                    isSelf ? 'border-[var(--accent)]' : medalTheme.ring
                  } ${orderClass} transition-transform`}
                >
                  <div className={`p-5 ${medalTheme.glow} space-y-4`}>
                    {/* Top Rank Pill + Streak */}
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${medalTheme.badge}`}
                      >
                        <MedalIcon className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>#{rank}</span>
                      </span>

                      <div className="flex items-center gap-1.5">
                        {isSelf && (
                          <span className="px-2 py-0.5 rounded-full mc-pill-sky text-[10px] font-bold uppercase tracking-wide">
                            You
                          </span>
                        )}
                        {entry.streakDays > 0 && (
                          <span
                            title={`${entry.streakDays}-day study streak`}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[var(--bg-well)] border border-[var(--border-subtle)] text-[11px] font-semibold text-[var(--text-secondary)] tabular-nums"
                          >
                            <Flame className="w-3 h-3 text-amber-500" aria-hidden="true" />
                            {entry.streakDays}d
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Avatar + Identity */}
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`${
                          rank === 1 ? 'w-13 h-13 text-base' : 'w-11 h-11 text-sm'
                        } rounded-full flex items-center justify-center font-bold text-white shadow-xs shrink-0`}
                        style={{ backgroundColor: entry.avatarColor }}
                        aria-hidden="true"
                      >
                        {initials}
                      </span>
                      <div className="min-w-0">
                        <h2 className="text-base font-bold text-[var(--text-primary)] truncate">
                          {displayName}
                        </h2>
                        <span className="inline-flex mt-0.5 px-2 py-0.5 rounded-full bg-[var(--bg-well)] border border-[var(--border-subtle)] text-[11px] font-semibold text-[var(--text-secondary)]">
                          {entry.yearTag}
                        </span>
                      </div>
                    </div>

                    {/* Stats Footer */}
                    <div className="pt-3 border-t border-[var(--border-subtle)] flex items-baseline justify-between gap-2">
                      <div>
                        <span className="text-xl font-extrabold tracking-tight text-[var(--text-primary)] tabular-nums">
                          {xp.toLocaleString()}
                        </span>
                        <span className="ml-1 text-xs font-bold text-[var(--accent)]">
                          XP
                        </span>
                      </div>
                      <span className="text-xs font-medium text-[var(--text-secondary)] tabular-nums">
                        {cardsCount.toLocaleString()} {cardsCount === 1 ? 'card' : 'cards'}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </section>

          {/* Ranked List (#4–#50) */}
          {restRows.length > 0 && (
            <section
              aria-label="Ranked students #4 to #50"
              className="mc-card rounded-[19px] overflow-hidden"
            >
              <div className="px-4 sm:px-5 py-3 border-b border-[var(--border-subtle)] bg-[var(--bg-well)]/60 grid grid-cols-[52px_1fr_auto] sm:grid-cols-[64px_1fr_110px_110px] items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                <span>Rank</span>
                <span>Student</span>
                <span className="hidden sm:block text-right">Cards</span>
                <span className="text-right">XP</span>
              </div>

              <ul className="divide-y divide-[var(--border-subtle)]">
                {restRows.map((entry, i) => {
                  const rank = i + 4;
                  const isSelf = Boolean(authUser && entry.uid === authUser.uid);
                  const xp = getPeriodXp(entry, period, now);
                  const cardsCount = getPeriodCards(entry, period, now);
                  const displayName = getPublicDisplayName(entry);
                  const initials = getAvatarInitials(entry);

                  return (
                    <li
                      key={entry.uid}
                      className={`px-4 sm:px-5 py-3 grid grid-cols-[52px_1fr_auto] sm:grid-cols-[64px_1fr_110px_110px] items-center gap-2 transition-colors ${
                        isSelf
                          ? 'bg-[var(--soft-tint)]/80 ring-2 ring-inset ring-[var(--accent)]'
                          : 'hover:bg-[var(--bg-well)]/50'
                      }`}
                    >
                      {/* Rank */}
                      <span className="font-mono text-sm font-bold text-[var(--text-secondary)] tabular-nums">
                        #{rank}
                      </span>

                      {/* Student Avatar + Name + Year */}
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                          style={{ backgroundColor: entry.avatarColor }}
                          aria-hidden="true"
                        >
                          {initials}
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-sm font-semibold text-[var(--text-primary)] truncate">
                              {displayName}
                            </span>
                            {isSelf && (
                              <span className="px-2 py-0.5 rounded-full mc-pill-sky text-[10px] font-bold uppercase tracking-wide shrink-0">
                                You
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className="text-[11px] font-medium text-[var(--text-secondary)]">
                              {entry.yearTag}
                            </span>
                            {entry.streakDays > 0 && (
                              <span className="inline-flex items-center gap-0.5 text-[11px] text-[var(--text-secondary)] tabular-nums">
                                <Flame className="w-3 h-3 text-amber-500" aria-hidden="true" />
                                {entry.streakDays}d
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Cards (desktop column) */}
                      <span className="hidden sm:block text-right text-xs font-medium text-[var(--text-secondary)] tabular-nums">
                        {cardsCount.toLocaleString()}
                      </span>

                      {/* XP (+ mobile card subtext) */}
                      <div className="text-right">
                        <div className="text-sm font-bold text-[var(--text-primary)] tabular-nums">
                          {xp.toLocaleString()}{' '}
                          <span className="text-[11px] font-semibold text-[var(--accent)]">
                            XP
                          </span>
                        </div>
                        <div className="sm:hidden text-[11px] text-[var(--text-secondary)] tabular-nums">
                          {cardsCount.toLocaleString()} {cardsCount === 1 ? 'card' : 'cards'}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}
        </>
      )}

      {/* Sticky "Your Rank" Summary Bar */}
      <aside
        aria-label="Your leaderboard rank summary"
        className="sticky bottom-20 md:bottom-4 z-20"
      >
        <div className="mc-card-elevated rounded-[19px] px-4 sm:px-5 py-3.5 border-[var(--soft-tint-border)]">
          {!authUser ? (
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-10 h-10 rounded-xl mc-pill-sky inline-flex items-center justify-center shrink-0">
                  <Trophy className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[var(--text-primary)]">
                    Sign in to join the MedChamp Leaderboard
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Track your Daily, Monthly, and All-Time XP across devices.
                  </p>
                </div>
              </div>
              <button
                type="button"
                disabled={authBusy}
                onClick={onSignIn}
                className="min-h-[40px] px-4 py-2 rounded-xl mc-btn-primary text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer disabled:opacity-60"
              >
                <LogIn className="w-4 h-4" aria-hidden="true" />
                <span>{authBusy ? 'Signing in…' : 'Sign in with Google'}</span>
              </button>
            </div>
          ) : !effectiveUserEntry ? (
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-10 h-10 rounded-xl mc-pill-sage inline-flex items-center justify-center shrink-0">
                  <UserPlus className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[var(--text-primary)]">
                    Claim your spot on the Leaderboard
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Pick a MedChamp nickname (or go anonymous) to appear on the board.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onOpenEditProfile}
                className="min-h-[40px] px-4 py-2 rounded-xl mc-btn-primary text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer"
              >
                <UserPlus className="w-4 h-4" aria-hidden="true" />
                <span>Set Nickname</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className="px-2.5 py-1 rounded-xl bg-[var(--soft-tint)] border border-[var(--soft-tint-border)] font-mono text-xs sm:text-sm font-bold text-[var(--accent-strong)] tabular-nums shrink-0"
                  title="Your current rank for this period"
                >
                  {currentUserRankIndex >= 0
                    ? `#${currentUserRankIndex + 1}`
                    : userPeriodXp > 0
                      ? '50+'
                      : '—'}
                </span>

                <span
                  className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                  style={{ backgroundColor: effectiveUserEntry.avatarColor }}
                  aria-hidden="true"
                >
                  {getAvatarInitials(effectiveUserEntry)}
                </span>

                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-sm font-bold text-[var(--text-primary)] truncate">
                      {getPublicDisplayName(effectiveUserEntry)}
                    </span>
                    <span className="px-2 py-0.5 rounded-full mc-pill-sky text-[10px] font-bold uppercase tracking-wide">
                      You
                    </span>
                    {effectiveUserEntry.isAnonymous && (
                      <span className="hidden sm:inline-flex px-2 py-0.5 rounded-full bg-[var(--bg-well)] border border-[var(--border-subtle)] text-[10px] font-semibold text-[var(--text-secondary)]">
                        Anonymous
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] tabular-nums">
                    {userPeriodCards.toLocaleString()}{' '}
                    {userPeriodCards === 1 ? 'card' : 'cards'} · {effectiveUserEntry.yearTag}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 ml-auto">
                <div className="text-right">
                  <div className="text-base font-extrabold text-[var(--text-primary)] tabular-nums leading-tight">
                    {userPeriodXp.toLocaleString()}{' '}
                    <span className="text-xs font-bold text-[var(--accent)]">XP</span>
                  </div>
                  <div className="text-[11px] text-[var(--text-secondary)]">
                    {period === 'daily'
                      ? 'Today'
                      : period === 'monthly'
                        ? 'This Month'
                        : 'All-Time'}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onOpenEditProfile}
                  className="min-h-[38px] px-3 py-1.5 rounded-xl mc-btn-secondary text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                  <span className="hidden sm:inline">Edit</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}

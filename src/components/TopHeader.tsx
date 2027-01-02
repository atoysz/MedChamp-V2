import { useEffect, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  Check,
  ChevronDown,
  Cloud,
  CloudOff,
  Crown,
  Download,
  Lock,
  LogIn,
  LogOut,
  Maximize2,
  Moon,
  Palette,
  RotateCcw,
  Search,
  Settings,
  Share2,
  Sun,
  Trophy,
} from 'lucide-react';
import {
  MEDCHAMP_THEMES,
  THEME_MAP,
  type MedChampThemeId,
} from '../hooks/useTheme';
import { useProAccess } from '../contexts/ProAccessContext';
import { isProTheme } from '../services/subscriptionService';
import {
  getAvatarInitials,
  getPublicDisplayName,
  getVisibleAvatarPhoto,
  type LeaderboardProfile,
} from '../services/leaderboardService';
import type { ModuleId, TabId } from '../types/medchamp';

export interface TopHeaderProps {
  theme: MedChampThemeId;
  onSelectTheme: (next: MedChampThemeId) => void;
  onOpenCommandPalette: () => void;
  onEnterFocusMode: () => void;
  activeTab?: TabId;
  activeModule: ModuleId;
  scopeAllModules: boolean;
  onClickBrandOrScope: () => void;
  onOpenLeaderboard?: () => void;
  onOpenLeaderboardProfile?: () => void;
  onOpenSettings: () => void;
  onOpenPricing?: () => void;
  leaderboardProfile?: LeaderboardProfile | null;
  authUser: User | null;
  authBusy: boolean;
  isFirebaseConfigured: boolean;
  isDeckAdmin: boolean;
  isInstalledPwa: boolean;
  shareFeedback: 'copied' | 'shared' | null;
  onSignIn: () => void;
  onSignOut: () => void;
  onInstallApp: () => void;
  onShareMedChamp: () => void;
  onReplayOnboarding: () => void;
}

export default function TopHeader({
  theme,
  onSelectTheme,
  onOpenCommandPalette,
  onEnterFocusMode,
  activeTab,
  activeModule,
  scopeAllModules,
  onClickBrandOrScope,
  onOpenLeaderboard,
  onOpenLeaderboardProfile,
  onOpenSettings,
  onOpenPricing,
  leaderboardProfile,
  authUser,
  authBusy,
  isFirebaseConfigured,
  isDeckAdmin,
  isInstalledPwa,
  shareFeedback,
  onSignIn,
  onSignOut,
  onInstallApp,
  onShareMedChamp,
  onReplayOnboarding,
}: TopHeaderProps) {
  const { isPro, openUpgradeModal } = useProAccess();
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const themeMenuRef = useRef<HTMLDivElement | null>(null);
  const accountMenuRef = useRef<HTMLDivElement | null>(null);

  const currentTheme = THEME_MAP[theme];

  useEffect(() => {
    if (!themeMenuOpen && !accountMenuOpen) return;
    const handlePointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (themeMenuRef.current && !themeMenuRef.current.contains(target)) {
        setThemeMenuOpen(false);
      }
      if (accountMenuRef.current && !accountMenuRef.current.contains(target)) {
        setAccountMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setThemeMenuOpen(false);
        setAccountMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [themeMenuOpen, accountMenuOpen]);

  const visibleAvatarPhoto = getVisibleAvatarPhoto(leaderboardProfile);
  const userInitials = leaderboardProfile
    ? getAvatarInitials(leaderboardProfile)
    : authUser?.displayName
      ? authUser.displayName
          .split(/\s+/)
          .slice(0, 2)
          .map((p) => p[0]?.toUpperCase() ?? '')
          .join('')
      : authUser?.email?.[0]?.toUpperCase() || 'M';
  const profileChipLabel = isDeckAdmin
    ? 'Admin'
    : leaderboardProfile
      ? getPublicDisplayName(leaderboardProfile)
      : authUser?.displayName?.split(' ')[0] || 'Synced';

  return (
    <header className="sticky top-0 z-40 mc-safe-top mc-header-surface border-b border-[var(--border-subtle)]">
      <div className="h-16 px-2.5 sm:px-6 lg:px-8 flex items-center justify-between gap-1.5 sm:gap-4">
        {/* Left: Mobile Brand + Global Command Search Pill */}
        <div className="flex items-center gap-1.5 sm:gap-3 flex-1 min-w-0">
          {/* Mobile Brand Mark (Sidebar handles desktop brand) */}
          <button
            type="button"
            onClick={onClickBrandOrScope}
            className="md:hidden flex items-center gap-2 shrink-0 cursor-pointer"
            aria-label="MedChamp Home"
          >
            <img
              src="/apple-touch-icon.png"
              alt="MedChamp logo"
              referrerPolicy="no-referrer"
              className="w-8 h-8 rounded-lg object-cover border border-[var(--border-subtle)] shrink-0"
            />
            <span className="text-sm font-bold tracking-[-0.03em] text-[var(--text-primary)] whitespace-nowrap hidden min-[520px]:inline">
              MedChamp
            </span>
          </button>

          {/* Global Command Search Trigger (Cmd/Ctrl+K) */}
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open global command search (Command K)"
            className="group shrink-0 min-[420px]:shrink min-w-[34px] w-[34px] min-[420px]:w-auto min-[420px]:flex-1 max-w-md min-h-[36px] sm:min-h-[40px] px-0 min-[420px]:px-3 sm:px-3.5 rounded-xl bg-[var(--bg-surface)] hover:bg-[var(--soft-tint)]/75 border border-[var(--border-subtle)] hover:border-[var(--border-strong)] flex items-center justify-center min-[420px]:justify-between gap-2 text-left transition-colors cursor-pointer shadow-2xs overflow-hidden"
          >
            <span className="flex items-center justify-center min-[420px]:justify-start gap-2 min-w-0 min-[420px]:flex-1 overflow-hidden">
              <Search
                className="w-4 h-4 shrink-0 text-[var(--text-secondary)] group-hover:text-[var(--accent)] transition-colors"
                aria-hidden="true"
              />
              <span className="hidden min-[420px]:inline text-xs sm:text-sm text-[var(--text-secondary)] truncate">
                <span className="sm:hidden">Search…</span>
                <span className="hidden sm:inline">Search decks, drugs, tools…</span>
              </span>
            </span>
            <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-mono font-semibold bg-[var(--bg-well)] border border-[var(--border-subtle)] text-[var(--text-secondary)] shrink-0">
              ⌘K
            </kbd>
          </button>
        </div>

        {/* Right: Focus Mode + Appearance Theme Dropdown + Auth / Sync Indicator */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          {/* Active Block Indicator Pill (Tablet compact) */}
          <button
            type="button"
            onClick={onClickBrandOrScope}
            title="Active study scope"
            className="hidden min-[620px]:inline-flex md:hidden min-h-[36px] px-2.5 rounded-full mc-pill-sky text-xs font-bold whitespace-nowrap items-center cursor-pointer"
          >
            {scopeAllModules ? 'All' : activeModule}
          </button>

          {/* Mobile Leaderboard Quick Button (Desktop uses Sidebar) */}
          {onOpenLeaderboard && (
            <button
              type="button"
              onClick={onOpenLeaderboard}
              aria-label="Open Leaderboard"
              aria-current={activeTab === 'leaderboard' ? 'page' : undefined}
              title="Leaderboard"
              className={`md:hidden min-h-[36px] sm:min-h-[38px] min-w-[34px] sm:min-w-[36px] rounded-xl inline-flex items-center justify-center transition-colors cursor-pointer ${
                activeTab === 'leaderboard'
                  ? 'mc-pill-peach'
                  : 'mc-btn-secondary text-[var(--text-secondary)]'
              }`}
            >
              <Trophy className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          )}

          {/* Mobile Settings Quick Button (Desktop uses Sidebar & profile chip) */}
          <button
            type="button"
            onClick={onOpenSettings}
            aria-label="Open Settings"
            aria-current={activeTab === 'settings' ? 'page' : undefined}
            title="Settings"
            className={`md:hidden min-h-[36px] sm:min-h-[38px] min-w-[34px] sm:min-w-[36px] rounded-xl inline-flex items-center justify-center transition-colors cursor-pointer ${
              activeTab === 'settings'
                ? 'mc-pill-sky'
                : 'mc-btn-secondary text-[var(--text-secondary)]'
            }`}
          >
            <Settings className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>

          {/* Focus Mode Toggle */}
          <button
            type="button"
            onClick={onEnterFocusMode}
            aria-label="Enter Focus Mode"
            title="Focus Mode (hide sidebar & top bar)"
            className="min-h-[36px] sm:min-h-[38px] min-w-[34px] sm:min-w-[38px] sm:px-2.5 rounded-xl mc-btn-secondary inline-flex items-center justify-center gap-1.5 text-xs font-semibold transition-colors cursor-pointer"
          >
            <Maximize2 className="w-4 h-4 shrink-0 text-[var(--text-secondary)]" aria-hidden="true" />
            <span className="hidden lg:inline">Focus</span>
          </button>

          {/* Appearance Theme Dropdown */}
          <div ref={themeMenuRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setThemeMenuOpen((v) => !v);
                setAccountMenuOpen(false);
              }}
              aria-haspopup="menu"
              aria-expanded={themeMenuOpen}
              aria-label={`Appearance theme: ${currentTheme.label}`}
              title={`Theme: ${currentTheme.label}`}
              className="min-h-[36px] sm:min-h-[38px] min-w-[34px] px-1.5 sm:px-2.5 rounded-xl mc-btn-secondary inline-flex items-center justify-center gap-1 sm:gap-1.5 text-xs font-semibold transition-colors cursor-pointer"
            >
              {currentTheme.isDark ? (
                <Moon className="w-3.5 h-3.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              ) : (
                <Sun className="w-3.5 h-3.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              )}
              <span
                className="hidden sm:inline-block w-2.5 h-2.5 rounded-full border border-black/15 dark:border-white/25 shrink-0"
                style={{ backgroundColor: currentTheme.swatchAccent }}
                aria-hidden="true"
              />
              <span className="hidden sm:inline max-w-[116px] truncate">
                {currentTheme.label}
              </span>
              <ChevronDown
                className={`hidden sm:inline-block w-3.5 h-3.5 shrink-0 text-[var(--text-secondary)] transition-transform ${
                  themeMenuOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {themeMenuOpen && (
              <div
                role="menu"
                aria-label="Choose appearance theme"
                className="absolute right-0 mt-2 w-60 mc-card-elevated rounded-[19px] p-1.5 z-50"
              >
                <div className="px-2.5 py-1.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                  <Palette className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                  Appearance
                </div>
                <div className="space-y-0.5">
                  {MEDCHAMP_THEMES.map((item) => {
                    const selected = item.id === theme;
                    const locked = !isPro && isProTheme(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="menuitemradio"
                        aria-checked={selected}
                        onClick={() => {
                          setThemeMenuOpen(false);
                          if (locked) {
                            openUpgradeModal(`${item.label} Theme`);
                            return;
                          }
                          onSelectTheme(item.id);
                        }}
                        className={`w-full px-2.5 py-2 rounded-xl flex items-center justify-between gap-2.5 text-left transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[var(--soft-tint)] text-[var(--text-primary)]'
                            : 'text-[var(--text-primary)] hover:bg-[var(--soft-tint)]/65'
                        }`}
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <span
                            className="w-5 h-5 rounded-full border border-black/15 dark:border-white/20 flex items-center justify-center shrink-0 overflow-hidden"
                            style={{ backgroundColor: item.swatchBg }}
                            aria-hidden="true"
                          >
                            <span
                              className="w-2.5 h-2.5 rounded-full"
                              style={{ backgroundColor: item.swatchAccent }}
                            />
                          </span>
                          <span className="min-w-0">
                            <span className="block text-xs font-semibold text-[var(--text-primary)] leading-tight">
                              {item.label}
                            </span>
                            <span className="block text-[11px] text-[var(--text-secondary)] truncate">
                              {item.description}
                            </span>
                          </span>
                        </span>
                        {locked ? (
                          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full mc-pill-peach text-[9.5px] font-bold uppercase tracking-wider shrink-0">
                            <Lock className="w-2.5 h-2.5" aria-hidden="true" />
                            PRO
                          </span>
                        ) : selected ? (
                          <Check
                            className="w-4 h-4 shrink-0 text-[var(--accent)]"
                            aria-hidden="true"
                          />
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Auth / Profile / Sync Indicator */}
          <div ref={accountMenuRef} className="relative">
            {authUser ? (
              <div className="inline-flex items-center rounded-xl mc-btn-secondary overflow-hidden">
                <button
                  type="button"
                  onClick={() => {
                    setAccountMenuOpen(false);
                    setThemeMenuOpen(false);
                    onOpenSettings();
                  }}
                  aria-label="Open Settings"
                  aria-current={activeTab === 'settings' ? 'page' : undefined}
                  title="Profile & Settings"
                  className="min-h-[38px] pl-1.5 pr-2 inline-flex items-center gap-2 text-xs font-semibold transition-colors hover:bg-[var(--soft-tint)]/70 cursor-pointer"
                >
                  {visibleAvatarPhoto ? (
                    <img
                      src={visibleAvatarPhoto}
                      alt=""
                      className="w-6 h-6 rounded-full object-cover shrink-0 border border-black/10 dark:border-white/15"
                    />
                  ) : leaderboardProfile ? (
                    <span
                      className="w-6 h-6 rounded-full inline-flex items-center justify-center text-[10px] font-bold text-white shrink-0"
                      style={{ backgroundColor: leaderboardProfile.avatarColor }}
                      aria-hidden="true"
                    >
                      {userInitials}
                    </span>
                  ) : (
                    <span className="w-6 h-6 rounded-full mc-pill-sage inline-flex items-center justify-center text-[11px] font-bold shrink-0">
                      {userInitials}
                    </span>
                  )}
                  <span className="hidden sm:inline-flex items-center gap-1.5">
                    <Cloud className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                    <span className="max-w-[116px] truncate text-[var(--text-primary)]">
                      {profileChipLabel}
                    </span>
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAccountMenuOpen((v) => !v);
                    setThemeMenuOpen(false);
                  }}
                  aria-haspopup="menu"
                  aria-expanded={accountMenuOpen}
                  aria-label={`Account menu for ${authUser.displayName || authUser.email || 'Cloud Synced user'}`}
                  title="Account menu"
                  className="min-h-[38px] px-1.5 border-l border-[var(--border-subtle)] hover:bg-[var(--soft-tint)]/70 inline-flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronDown
                    className={`w-3.5 h-3.5 shrink-0 text-[var(--text-secondary)] transition-transform ${
                      accountMenuOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-1.5">
                <span
                  title={isFirebaseConfigured ? 'Local mode — sign in to sync' : 'Offline Guest mode'}
                  className="hidden xl:inline-flex items-center gap-1.5 px-2.5 min-h-[38px] rounded-xl bg-[var(--bg-well)] border border-[var(--border-subtle)] text-[11px] font-semibold text-[var(--text-secondary)]"
                >
                  {isFirebaseConfigured ? (
                    <Cloud className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                  ) : (
                    <CloudOff className="w-3.5 h-3.5 text-[var(--text-secondary)]" aria-hidden="true" />
                  )}
                  <span>{isFirebaseConfigured ? 'Local' : 'Offline'}</span>
                </span>
                <button
                  type="button"
                  disabled={authBusy}
                  onClick={onSignIn}
                  aria-label="Sign in with Google"
                  className="min-h-[36px] sm:min-h-[38px] px-2.5 sm:px-3 rounded-xl mc-pill-sky hover:brightness-[0.97] dark:hover:brightness-110 inline-flex items-center gap-1.5 text-xs font-semibold whitespace-nowrap transition-all cursor-pointer disabled:opacity-60"
                >
                  <LogIn className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{authBusy ? '…' : 'Sign in'}</span>
                </button>
              </div>
            )}

            {accountMenuOpen && authUser && (
              <div
                role="menu"
                aria-label="Account and sync options"
                className="absolute right-0 mt-2 w-64 mc-card-elevated rounded-[19px] p-2 z-50 space-y-1.5"
              >
                <div className="px-2.5 py-2 rounded-xl bg-[var(--bg-well)] border border-[var(--border-subtle)] space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[var(--text-primary)] truncate">
                      {authUser.displayName || 'MedChamp Student'}
                    </span>
                    {isDeckAdmin && (
                      <span className="px-1.5 py-0.5 rounded mc-pill-peach text-[10px] font-bold shrink-0">
                        Admin
                      </span>
                    )}
                  </div>
                  {authUser.email && (
                    <p className="text-[11px] text-[var(--text-secondary)] truncate">
                      {authUser.email}
                    </p>
                  )}
                  <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                    <Cloud className="w-3 h-3" aria-hidden="true" />
                    Cloud Sync active
                  </div>
                </div>

                {/* Mobile quick actions inside account menu too */}
                <div className="space-y-0.5 md:hidden">
                  <button
                    type="button"
                    disabled={isInstalledPwa}
                    onClick={() => {
                      setAccountMenuOpen(false);
                      onInstallApp();
                    }}
                    className="w-full px-2.5 py-2 rounded-xl text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--soft-tint)] flex items-center gap-2 cursor-pointer disabled:opacity-60"
                  >
                    <Download className="w-3.5 h-3.5 text-[var(--accent)]" />
                    <span>{isInstalledPwa ? 'App Installed' : 'Install App'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAccountMenuOpen(false);
                      onShareMedChamp();
                    }}
                    className="w-full px-2.5 py-2 rounded-xl text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--soft-tint)] flex items-center gap-2 cursor-pointer"
                  >
                    <Share2 className="w-3.5 h-3.5 text-[var(--accent)]" />
                    <span>
                      {shareFeedback === 'copied'
                        ? 'Link copied!'
                        : shareFeedback === 'shared'
                          ? 'Shared!'
                          : 'Share MedChamp'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAccountMenuOpen(false);
                      onReplayOnboarding();
                    }}
                    className="w-full px-2.5 py-2 rounded-xl text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--soft-tint)] flex items-center gap-2 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5 text-[var(--text-secondary)]" />
                    <span>Replay Onboarding</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setAccountMenuOpen(false);
                    onOpenSettings();
                  }}
                  className="w-full px-2.5 py-2 rounded-xl text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--soft-tint)] flex items-center gap-2 cursor-pointer"
                >
                  <Settings className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                  <span>Settings</span>
                </button>

                {onOpenPricing && (
                  <button
                    type="button"
                    onClick={() => {
                      setAccountMenuOpen(false);
                      onOpenPricing();
                    }}
                    className="w-full px-2.5 py-2 rounded-xl text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--soft-tint)] flex items-center gap-2 cursor-pointer"
                  >
                    <Crown className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                    <span>Subscription &amp; Plan</span>
                  </button>
                )}

                {onOpenLeaderboardProfile && (
                  <button
                    type="button"
                    onClick={() => {
                      setAccountMenuOpen(false);
                      onOpenLeaderboardProfile();
                    }}
                    className="w-full px-2.5 py-2 rounded-xl text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--soft-tint)] flex items-center gap-2 cursor-pointer"
                  >
                    <Trophy className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                    <span>Leaderboard Profile</span>
                  </button>
                )}

                <button
                  type="button"
                  disabled={authBusy}
                  onClick={() => {
                    setAccountMenuOpen(false);
                    onSignOut();
                  }}
                  className="w-full min-h-[36px] px-2.5 py-2 rounded-xl mc-btn-secondary text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60"
                >
                  <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{authBusy ? 'Signing out…' : 'Sign out'}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

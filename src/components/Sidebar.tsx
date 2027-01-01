import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  BarChart3,
  BookOpen,
  Box,
  Check,
  ChevronDown,
  ChevronRight,
  Compass,
  Download,
  ExternalLink,
  Home,
  PanelLeftClose,
  PanelLeftOpen,
  Pill,
  PlusCircle,
  RotateCcw,
  Settings,
  Share2,
  Star,
  Trophy,
} from 'lucide-react';
import { ANATOLAB_URL } from '../config/constants';
import { useProAccess } from '../contexts/ProAccessContext';
import { ProBadge } from './ProFeatureGate';
import type { TabId } from '../types/medchamp';

export type SidebarNavId = TabId | 'anatolab';

export interface SidebarNavEntry {
  id: SidebarNavId;
  label: string;
  icon: typeof Home;
  group: 'core' | 'labs' | 'footer';
  externalUrl?: string;
}

export const SIDEBAR_NAV_ENTRIES: readonly SidebarNavEntry[] = [
  { id: 'home', label: 'Home', icon: Home, group: 'core' },
  { id: 'practice', label: 'Practice', icon: Compass, group: 'core' },
  { id: 'library', label: 'Library', icon: BookOpen, group: 'core' },
  { id: 'create', label: 'Create', icon: PlusCircle, group: 'core' },
  { id: 'analytics', label: 'Analytics', icon: BarChart3, group: 'core' },
  { id: 'leaderboard', label: 'Leaderboard', icon: Trophy, group: 'core' },
  { id: 'rxvault', label: 'RxVault', icon: Pill, group: 'labs' },
  {
    id: 'anatolab',
    label: 'AnatoLab 3D',
    icon: Box,
    group: 'labs',
    externalUrl: ANATOLAB_URL,
  },
  { id: 'settings', label: 'Settings', icon: Settings, group: 'footer' },
] as const;

const SIDEBAR_COLLAPSED_KEY = 'medchamp_sidebar_collapsed';
const NAV_FAVORITES_KEY = 'medchamp_nav_favorites';
const VALID_NAV_IDS = new Set<string>(SIDEBAR_NAV_ENTRIES.map((e) => e.id));

function readCollapsedState(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(SIDEBAR_COLLAPSED_KEY) === 'true';
  } catch {
    return false;
  }
}

function readFavoriteNavIds(): SidebarNavId[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(NAV_FAVORITES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (id): id is SidebarNavId => typeof id === 'string' && VALID_NAV_IDS.has(id)
    );
  } catch {
    return [];
  }
}

export interface SidebarProps {
  activeTab: TabId;
  onNavigateTab: (tab: TabId) => void;
  onPreloadTab: (tab: TabId) => void;
  isInstalledPwa: boolean;
  shareFeedback: 'copied' | 'shared' | null;
  onInstallApp: () => void;
  onShareMedChamp: () => void;
  onReplayOnboarding: () => void;
}

/**
 * Subtle botanical / Nusantara batik-inspired line watermark anchored to the sidebar bottom.
 */
function SidebarBatikWatermark() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-x-0 bottom-0 h-56 overflow-hidden text-[var(--text-primary)] opacity-[0.04] dark:opacity-[0.05]"
    >
      <svg
        viewBox="0 0 248 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full object-cover"
        preserveAspectRatio="xMidYMax slice"
      >
        <g stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round">
          {/* Kawung / botanical motif arcs */}
          <path d="M18 220 C18 164, 62 126, 118 126 C88 158, 72 186, 72 220" />
          <path d="M118 126 C158 126, 198 156, 214 220" />
          <path d="M124 220 C124 178, 152 142, 196 130 C176 160, 168 188, 170 220" />
          <path d="M-8 168 C26 140, 62 136, 94 156 C60 176, 30 194, 4 220" />
          <path d="M148 92 C178 72, 216 74, 248 96 C214 114, 184 126, 156 150" />
          {/* Delicate botanical petal loops */}
          <ellipse cx="78" cy="176" rx="22" ry="9" transform="rotate(-32 78 176)" />
          <ellipse cx="146" cy="186" rx="24" ry="9.5" transform="rotate(24 146 186)" />
          <ellipse cx="196" cy="112" rx="20" ry="8" transform="rotate(-18 196 112)" />
          <ellipse cx="44" cy="134" rx="18" ry="7.5" transform="rotate(26 44 134)" />
          {/* Fine batik dot accents */}
          <circle cx="118" cy="126" r="2.2" fill="currentColor" stroke="none" />
          <circle cx="78" cy="176" r="1.8" fill="currentColor" stroke="none" />
          <circle cx="146" cy="186" r="1.8" fill="currentColor" stroke="none" />
          <circle cx="196" cy="112" r="1.8" fill="currentColor" stroke="none" />
          <circle cx="44" cy="134" r="1.6" fill="currentColor" stroke="none" />
          <circle cx="112" cy="198" r="1.6" fill="currentColor" stroke="none" />
          <circle cx="222" cy="166" r="1.8" fill="currentColor" stroke="none" />
          {/* Secondary flowing vine */}
          <path d="M6 208 Q 58 172, 114 196 T 236 164" strokeDasharray="3 5" />
          <path d="M36 220 Q 112 152, 232 136" strokeDasharray="2 6" />
        </g>
      </svg>
    </div>
  );
}

export default function Sidebar({
  activeTab,
  onNavigateTab,
  onPreloadTab,
  isInstalledPwa,
  shareFeedback,
  onInstallApp,
  onShareMedChamp,
  onReplayOnboarding,
}: SidebarProps) {
  const { isPro, openUpgradeModal } = useProAccess();
  const [collapsed, setCollapsed] = useState<boolean>(readCollapsedState);
  const [favoriteIds, setFavoriteIds] = useState<SidebarNavId[]>(readFavoriteNavIds);
  const [openGroups, setOpenGroups] = useState<{
    pinned: boolean;
    core: boolean;
    labs: boolean;
  }>({
    pinned: true,
    core: true,
    labs: true,
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(SIDEBAR_COLLAPSED_KEY, String(collapsed));
    } catch {
      // Ignore storage errors
    }
  }, [collapsed]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(NAV_FAVORITES_KEY, JSON.stringify(favoriteIds));
    } catch {
      // Ignore storage errors
    }
  }, [favoriteIds]);

  const toggleFavorite = (id: SidebarNavId) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleGroup = (group: 'pinned' | 'core' | 'labs') => {
    setOpenGroups((prev) => ({ ...prev, [group]: !prev[group] }));
  };

  const pinnedEntries = useMemo(
    () =>
      favoriteIds
        .map((id) => SIDEBAR_NAV_ENTRIES.find((e) => e.id === id))
        .filter((e): e is SidebarNavEntry => Boolean(e)),
    [favoriteIds]
  );

  const coreEntries = useMemo(
    () => SIDEBAR_NAV_ENTRIES.filter((e) => e.group === 'core'),
    []
  );

  const labsEntries = useMemo(
    () => SIDEBAR_NAV_ENTRIES.filter((e) => e.group === 'labs'),
    []
  );

  const footerEntries = useMemo(
    () => SIDEBAR_NAV_ENTRIES.filter((e) => e.group === 'footer'),
    []
  );

  const renderNavItem = (entry: SidebarNavEntry, sectionPrefix: string) => {
    const Icon = entry.icon;
    const isExternal = Boolean(entry.externalUrl);
    const isRxVault = entry.id === 'rxvault';
    const isAnatoLab = entry.id === 'anatolab';
    const isLockedExternal = isExternal && isAnatoLab && !isPro;
    const showProPill = !isPro && (isRxVault || isAnatoLab);
    const isActive = !isExternal && activeTab === entry.id;
    const isStarred = favoriteIds.includes(entry.id);
    const showActiveMotion = isActive && sectionPrefix !== 'pinned';

    const baseRowClass = `group relative flex items-center rounded-xl transition-colors ${
      collapsed ? 'justify-center' : ''
    }`;

    const linkContentClass = `relative flex-1 min-w-0 min-h-[40px] ${
      collapsed ? 'justify-center px-0' : 'px-3 pr-8'
    } py-2 rounded-xl text-sm font-semibold flex items-center gap-2.5 transition-colors cursor-pointer whitespace-nowrap border ${
      isActive
        ? 'text-[var(--accent-strong)] border-transparent'
        : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--soft-tint)]/80'
    }`;

    return (
      <div key={`${sectionPrefix}-${entry.id}`} className={baseRowClass}>
        {isLockedExternal ? (
          <button
            type="button"
            title={collapsed ? `${entry.label} (PRO)` : undefined}
            aria-label={`${entry.label} (Pro feature)`}
            onClick={() => openUpgradeModal('AnatoLab 3D')}
            className={linkContentClass}
          >
            <Icon className="relative z-10 w-[18px] h-[18px] shrink-0" aria-hidden="true" />
            {!collapsed && (
              <>
                <span className="relative z-10 truncate">{entry.label}</span>
                <ProBadge size="xs" className="relative z-10 ml-auto" />
              </>
            )}
          </button>
        ) : isExternal ? (
          <a
            href={entry.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            title={collapsed ? `${entry.label} (opens in new tab)` : undefined}
            aria-label={`${entry.label} (opens in a new tab)`}
            className={linkContentClass}
          >
            <Icon className="relative z-10 w-[18px] h-[18px] shrink-0" aria-hidden="true" />
            {!collapsed && (
              <>
                <span className="relative z-10 truncate">{entry.label}</span>
                <ExternalLink
                  className="relative z-10 w-3.5 h-3.5 shrink-0 opacity-60 group-hover:opacity-100 text-[var(--text-secondary)] group-hover:text-[var(--accent)] transition-opacity"
                  aria-hidden="true"
                />
              </>
            )}
          </a>
        ) : (
          <button
            type="button"
            title={collapsed ? entry.label : undefined}
            aria-label={collapsed ? entry.label : undefined}
            aria-current={isActive ? 'page' : undefined}
            onMouseEnter={() => onPreloadTab(entry.id as TabId)}
            onFocus={() => onPreloadTab(entry.id as TabId)}
            onClick={() => onNavigateTab(entry.id as TabId)}
            className={linkContentClass}
          >
            {showActiveMotion && (
              <motion.span
                layoutId="desktop-nav-active-pill"
                transition={{ type: 'spring', stiffness: 460, damping: 36, mass: 0.8 }}
                className="absolute inset-0 rounded-xl bg-[var(--soft-tint)] border border-[var(--soft-tint-border)]"
                aria-hidden="true"
              />
            )}
            {isActive && sectionPrefix === 'pinned' && (
              <span
                className="absolute inset-0 rounded-xl bg-[var(--soft-tint)] border border-[var(--soft-tint-border)]"
                aria-hidden="true"
              />
            )}
            <Icon className="relative z-10 w-[18px] h-[18px] shrink-0" aria-hidden="true" />
            {!collapsed && (
              <>
                <span className="relative z-10 truncate">{entry.label}</span>
                {showProPill && <ProBadge size="xs" className="relative z-10 ml-auto" />}
              </>
            )}
          </button>
        )}

        {!collapsed && (
          <button
            type="button"
            onClick={() => toggleFavorite(entry.id)}
            aria-label={
              isStarred
                ? `Unpin ${entry.label} from Favourites`
                : `Pin ${entry.label} to Favourites`
            }
            aria-pressed={isStarred}
            title={isStarred ? 'Unpin from Favourites' : 'Pin to Favourites'}
            className={`absolute right-1.5 z-20 p-1.5 rounded-lg transition-all cursor-pointer ${
              isStarred
                ? 'opacity-100 text-amber-500 dark:text-amber-400 hover:bg-[var(--bg-surface)]/80'
                : 'opacity-0 group-hover:opacity-100 focus-visible:opacity-100 text-[var(--text-secondary)] hover:text-amber-500 dark:hover:text-amber-400 hover:bg-[var(--bg-surface)]/80'
            }`}
          >
            <Star
              className="w-3.5 h-3.5"
              fill={isStarred ? 'currentColor' : 'none'}
              aria-hidden="true"
            />
          </button>
        )}
      </div>
    );
  };

  return (
    <aside
      aria-label="Primary navigation"
      className={`hidden md:flex md:flex-col shrink-0 mc-nav-surface border-r border-[var(--border-subtle)] sticky top-0 h-screen overflow-hidden relative transition-[width] duration-200 ease-out ${
        collapsed ? 'w-[72px]' : 'w-[248px]'
      }`}
    >
      {/* Subtle Batik / Botanical Watermark at Bottom */}
      <SidebarBatikWatermark />

      {/* Brand Header + Collapse Rail Toggle */}
      <div
        className={`relative z-10 h-16 shrink-0 border-b border-[var(--border-subtle)] flex items-center ${
          collapsed ? 'justify-center px-2' : 'justify-between px-3.5'
        } gap-2`}
      >
        {!collapsed && (
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src="/icon-192.png"
              alt="MedChamp logo"
              referrerPolicy="no-referrer"
              className="w-8 h-8 rounded-xl object-cover shadow-xs border border-[var(--border-subtle)] dark:brightness-95 shrink-0"
            />
            <div className="min-w-0 leading-tight">
              <div className="text-[15px] font-bold tracking-[-0.03em] text-[var(--text-primary)] whitespace-nowrap">
                MedChamp
              </div>
              <p className="text-[11px] font-medium text-[var(--text-secondary)] truncate">
                Drill Smarter. Score Higher
              </p>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setCollapsed((c) => !c)}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-expanded={!collapsed}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--soft-tint)] transition-colors cursor-pointer"
        >
          {collapsed ? (
            <PanelLeftOpen className="w-[18px] h-[18px]" aria-hidden="true" />
          ) : (
            <PanelLeftClose className="w-[18px] h-[18px]" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Scrollable Accordion Navigation Groups */}
      <nav
        aria-label="Workspace sections"
        className={`relative z-10 flex-1 overflow-y-auto py-3 ${
          collapsed ? 'px-2 space-y-2' : 'px-3 space-y-4'
        }`}
      >
        {/* Dynamic Pinned / Favourites Group */}
        {pinnedEntries.length > 0 && (
          <div className="space-y-1">
            {!collapsed ? (
              <button
                type="button"
                onClick={() => toggleGroup('pinned')}
                aria-expanded={openGroups.pinned}
                className="w-full px-2 py-1 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Star className="w-3 h-3 text-amber-500 dark:text-amber-400" fill="currentColor" aria-hidden="true" />
                  Pinned
                </span>
                {openGroups.pinned ? (
                  <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>
            ) : (
              <div
                className="mx-auto w-7 h-px bg-[var(--border-subtle)] my-1"
                aria-hidden="true"
              />
            )}
            {(collapsed || openGroups.pinned) && (
              <div className="space-y-0.5">
                {pinnedEntries.map((entry) => renderNavItem(entry, 'pinned'))}
              </div>
            )}
          </div>
        )}

        {/* Core Study Accordion Group */}
        <div className="space-y-1">
          {!collapsed ? (
            <button
              type="button"
              onClick={() => toggleGroup('core')}
              aria-expanded={openGroups.core}
              className="w-full px-2 py-1 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              <span>Core Study</span>
              {openGroups.core ? (
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>
          ) : pinnedEntries.length > 0 ? (
            <div
              className="mx-auto w-7 h-px bg-[var(--border-subtle)] my-1.5"
              aria-hidden="true"
            />
          ) : null}
          {(collapsed || openGroups.core) && (
            <div className="space-y-0.5">
              {coreEntries.map((entry) => renderNavItem(entry, 'core'))}
            </div>
          )}
        </div>

        {/* Labs & Vaults Accordion Group */}
        <div className="space-y-1">
          {!collapsed ? (
            <button
              type="button"
              onClick={() => toggleGroup('labs')}
              aria-expanded={openGroups.labs}
              className="w-full px-2 py-1 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              <span>Labs &amp; Vaults</span>
              {openGroups.labs ? (
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>
          ) : (
            <div
              className="mx-auto w-7 h-px bg-[var(--border-subtle)] my-1.5"
              aria-hidden="true"
            />
          )}
          {(collapsed || openGroups.labs) && (
            <div className="space-y-0.5">
              {labsEntries.map((entry) => renderNavItem(entry, 'labs'))}
            </div>
          )}
        </div>

        {/* Account / Settings Footer Nav Group (supports star-to-favourite pinning) */}
        {footerEntries.length > 0 && (
          <div className="space-y-1 pt-2 border-t border-[var(--border-subtle)]/70">
            {!collapsed && (
              <div className="px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                Account
              </div>
            )}
            <div className="space-y-0.5">
              {footerEntries.map((entry) => renderNavItem(entry, 'footer'))}
            </div>
          </div>
        )}
      </nav>

      {/* Bottom Compact Utilities */}
      <div
        className={`relative z-10 shrink-0 border-t border-[var(--border-subtle)] py-2.5 ${
          collapsed ? 'px-2 space-y-1' : 'px-3 space-y-0.5'
        }`}
      >
        <button
          type="button"
          disabled={isInstalledPwa}
          onClick={onInstallApp}
          title={isInstalledPwa ? 'App Installed' : 'Install App'}
          aria-label={isInstalledPwa ? 'App Installed' : 'Install App'}
          className={`w-full min-h-[36px] ${
            collapsed ? 'justify-center px-0' : 'px-2.5'
          } py-1.5 rounded-xl text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--soft-tint)]/80 flex items-center gap-2.5 transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-default`}
        >
          {isInstalledPwa ? (
            <Check className="w-4 h-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
          ) : (
            <Download className="w-4 h-4 shrink-0 text-[var(--accent)]" />
          )}
          {!collapsed && (
            <span className="truncate">
              {isInstalledPwa ? 'App Installed' : 'Install App'}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={onShareMedChamp}
          title={
            shareFeedback === 'copied'
              ? 'Link copied!'
              : shareFeedback === 'shared'
                ? 'Shared!'
                : 'Share MedChamp'
          }
          aria-label="Share MedChamp"
          className={`w-full min-h-[36px] ${
            collapsed ? 'justify-center px-0' : 'px-2.5'
          } py-1.5 rounded-xl text-xs font-semibold flex items-center gap-2.5 transition-colors cursor-pointer ${
            shareFeedback
              ? 'mc-pill-sage'
              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--soft-tint)]/80'
          }`}
        >
          {shareFeedback ? (
            <Check className="w-4 h-4 shrink-0" />
          ) : (
            <Share2 className="w-4 h-4 shrink-0 text-[var(--accent)]" />
          )}
          {!collapsed && (
            <span className="truncate">
              {shareFeedback === 'copied'
                ? 'Link copied!'
                : shareFeedback === 'shared'
                  ? 'Shared!'
                  : 'Share MedChamp'}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={onReplayOnboarding}
          title="Replay Onboarding"
          aria-label="Replay Onboarding"
          className={`w-full min-h-[36px] ${
            collapsed ? 'justify-center px-0' : 'px-2.5'
          } py-1.5 rounded-xl text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--soft-tint)]/80 flex items-center gap-2.5 transition-colors cursor-pointer`}
        >
          <RotateCcw className="w-4 h-4 shrink-0" />
          {!collapsed && <span className="truncate">Replay Onboarding</span>}
        </button>
      </div>
    </aside>
  );
}

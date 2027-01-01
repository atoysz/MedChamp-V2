import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Box,
  Compass,
  CornerDownLeft,
  Crown,
  ExternalLink,
  Home,
  Layers,
  Pill,
  PlusCircle,
  Search,
  Settings,
  ShieldCheck,
  Trophy,
  X,
} from 'lucide-react';
import { ANATOLAB_URL } from '../config/constants';
import { useProAccess } from '../contexts/ProAccessContext';
import { MODULES } from '../data/taxonomy';
import type { ModuleId, TabId } from '../types/medchamp';

interface IndexedDrug {
  id: string;
  genericName: string;
  drugClass: string;
  systems: string[];
  brandExamples: string[];
  summary: string;
}

type PaletteCategory = 'navigation' | 'modules' | 'drugs' | 'tools';

interface PaletteItem {
  id: string;
  category: PaletteCategory;
  title: string;
  subtitle: string;
  badge?: string;
  keywords: string;
  icon: typeof Home;
  external?: boolean;
  onSelect: () => void;
}

const CATEGORY_LABELS: Record<PaletteCategory, string> = {
  navigation: 'Navigation & Views',
  modules: 'MedChamp Decks & Modules',
  drugs: 'RxVault Drugs',
  tools: 'Companion Labs',
};

const CATEGORY_ORDER: PaletteCategory[] = [
  'navigation',
  'modules',
  'drugs',
  'tools',
];

let cachedDrugsPromise: Promise<IndexedDrug[]> | null = null;

function loadRxVaultDrugsSafely(): Promise<IndexedDrug[]> {
  if (cachedDrugsPromise) return cachedDrugsPromise;
  cachedDrugsPromise = import('../features/rxvault/data/drugs')
    .then((mod) => {
      const raw: unknown[] = Array.isArray(mod?.DRUGS) ? mod.DRUGS : [];
      const indexed: IndexedDrug[] = [];
      for (const entry of raw) {
        if (!entry || typeof entry !== 'object') continue;
        const d = entry as Record<string, unknown>;
        if (typeof d.id !== 'string') continue;
        indexed.push({
          id: d.id,
          genericName: typeof d.genericName === 'string' ? d.genericName : d.id,
          drugClass: typeof d.class === 'string' ? d.class : '',
          systems: Array.isArray(d.systems)
            ? d.systems.filter((s): s is string => typeof s === 'string')
            : [],
          brandExamples: Array.isArray(d.brandExamples)
            ? d.brandExamples.filter((b): b is string => typeof b === 'string')
            : [],
          summary: typeof d.summary === 'string' ? d.summary : '',
        });
      }
      return indexed;
    })
    .catch(() => []);
  return cachedDrugsPromise;
}

export interface CommandPaletteProps {
  open: boolean;
  activeTab: TabId;
  isOwnerAdmin?: boolean;
  moduleCardCounts: Partial<Record<ModuleId, number>>;
  onClose: () => void;
  onNavigateTab: (tab: TabId) => void;
  onSelectModule: (mod: ModuleId) => void;
  onSelectDrug: (drugName: string, drugId: string) => void;
}

export default function CommandPalette({
  open,
  activeTab,
  isOwnerAdmin = false,
  moduleCardCounts,
  onClose,
  onNavigateTab,
  onSelectModule,
  onSelectDrug,
}: CommandPaletteProps) {
  const { isPro, openUpgradeModal } = useProAccess();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [drugs, setDrugs] = useState<IndexedDrug[]>([]);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    let active = true;
    void loadRxVaultDrugsSafely().then((loaded) => {
      if (active) setDrugs(loaded);
    });
    return () => {
      active = false;
    };
  }, [open]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      setSelectedIndex(0);
      return;
    }
    const raf = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
    return () => window.cancelAnimationFrame(raf);
  }, [open]);

  const allItems = useMemo<PaletteItem[]>(() => {
    const navItems: PaletteItem[] = [
      {
        id: 'nav-home',
        category: 'navigation',
        title: 'Home',
        subtitle: 'Daily focus, active block countdown, and weak lecture queue',
        badge: activeTab === 'home' ? 'Current' : 'View',
        keywords: 'home dashboard overview streak due countdown',
        icon: Home,
        onSelect: () => {
          onNavigateTab('home');
          onClose();
        },
      },
      {
        id: 'nav-practice',
        category: 'navigation',
        title: 'Practice & Exam Sim',
        subtitle: 'MTF, SBAQ, SEQ, OSPE bell circuit, Clash decks, and Mock Papers',
        badge: activeTab === 'practice' ? 'Current' : 'View',
        keywords: 'practice drill study mtf sbaq seq ospe clash flashcard mock exam',
        icon: Compass,
        onSelect: () => {
          onNavigateTab('practice');
          onClose();
        },
      },
      {
        id: 'nav-library',
        category: 'navigation',
        title: 'Library & Decks',
        subtitle: 'Browse lecture folders, Pre-Exam Cheat Sheets, and Batch Deck Hub',
        badge: activeTab === 'library' ? 'Current' : 'View',
        keywords: 'library decks cards folders cheat sheet cohort pack hub',
        icon: BookOpen,
        onSelect: () => {
          onNavigateTab('library');
          onClose();
        },
      },
      {
        id: 'nav-create',
        category: 'navigation',
        title: 'Create Studio',
        subtitle: 'Upload lecture PDFs, parse past-year banks, or craft cards manually',
        badge: activeTab === 'create' ? 'Current' : 'View',
        keywords: 'create upload pdf ocr past year pyq manual topic generator',
        icon: PlusCircle,
        onSelect: () => {
          onNavigateTab('create');
          onClose();
        },
      },
      {
        id: 'nav-analytics',
        category: 'navigation',
        title: 'Analytics & Mastery',
        subtitle: 'FSRS retention stats, module × discipline heatmap, and error tags',
        badge: activeTab === 'analytics' ? 'Current' : 'View',
        keywords: 'analytics mastery heatmap fsrs retention streak error tags',
        icon: BarChart3,
        onSelect: () => {
          onNavigateTab('analytics');
          onClose();
        },
      },
      {
        id: 'nav-leaderboard',
        category: 'navigation',
        title: 'Leaderboard',
        subtitle: 'Daily (MYT), Monthly, and All-Time MedChamp XP rankings',
        badge: activeTab === 'leaderboard' ? 'Current' : '/leaderboard',
        keywords: 'leaderboard rank ranking trophy xp podium daily monthly all-time myt nickname profile',
        icon: Trophy,
        onSelect: () => {
          onNavigateTab('leaderboard');
          onClose();
        },
      },
      {
        id: 'nav-rxvault',
        category: 'navigation',
        title: 'RxVault',
        subtitle: 'Pharmacology archive, Pharmacy Counter prescribing cases, and weak drugs',
        badge: !isPro ? 'PRO' : activeTab === 'rxvault' ? 'Current' : '/rxvault',
        keywords: 'rxvault pharmacology drugs pharmacy counter prescribing monographs',
        icon: Pill,
        onSelect: () => {
          onNavigateTab('rxvault');
          onClose();
        },
      },
      {
        id: 'nav-settings',
        category: 'navigation',
        title: 'Settings',
        subtitle: 'Profile photo, nickname, leaderboard privacy, contact developer & reset',
        badge: activeTab === 'settings' ? 'Current' : '/settings',
        keywords: 'settings profile photo avatar nickname anonymous privacy contact support whatsapp email reset delete account',
        icon: Settings,
        onSelect: () => {
          onNavigateTab('settings');
          onClose();
        },
      },
      {
        id: 'nav-pricing',
        category: 'navigation',
        title: 'Pricing & Plans',
        subtitle: 'January 2027 free trial status, Monthly, Semester & Yearly passes',
        badge: activeTab === 'pricing' ? 'Current' : '/pricing',
        keywords: 'pricing plan subscription trial upgrade duitnow whatsapp monthly semester yearly rm3 rm15 rm25',
        icon: Crown,
        onSelect: () => {
          onNavigateTab('pricing');
          onClose();
        },
      },
      ...(isOwnerAdmin
        ? [
            {
              id: 'nav-admin',
              category: 'navigation' as const,
              title: 'Admin Activator',
              subtitle: 'Owner-only subscription activator and plan extension panel',
              badge: activeTab === 'admin' ? 'Current' : '/admin',
              keywords: 'admin owner activator subscriptions founder extend',
              icon: ShieldCheck,
              onSelect: () => {
                onNavigateTab('admin');
                onClose();
              },
            },
          ]
        : []),
    ];

    const moduleItems: PaletteItem[] = MODULES.map((mod) => {
      const count = moduleCardCounts[mod.id] ?? 0;
      return {
        id: `mod-${mod.id}`,
        category: 'modules',
        title: `${mod.id} — ${mod.name}`,
        subtitle: `Semester ${mod.semester} block · ${count} ${count === 1 ? 'card' : 'cards'} available`,
        badge: `Sem ${mod.semester}`,
        keywords: `${mod.id} ${mod.shortName} ${mod.name} semester ${mod.semester} deck module block`,
        icon: Layers,
        onSelect: () => {
          onSelectModule(mod.id);
          onClose();
        },
      };
    });

    const toolItems: PaletteItem[] = [
      {
        id: 'tool-anatolab',
        category: 'tools',
        title: 'AnatoLab 3D',
        subtitle: 'Launch interactive 3D anatomy companion lab in a new tab',
        badge: !isPro ? 'PRO' : 'External',
        keywords: 'anatolab 3d anatomy lab models dissection external',
        icon: Box,
        external: isPro,
        onSelect: () => {
          onClose();
          if (!isPro) {
            openUpgradeModal('AnatoLab 3D');
            return;
          }
          window.open(ANATOLAB_URL, '_blank', 'noopener,noreferrer');
        },
      },
    ];

    const drugItems: PaletteItem[] = drugs.map((drug) => ({
      id: `drug-${drug.id}`,
      category: 'drugs',
      title: drug.genericName,
      subtitle: [drug.drugClass, drug.systems.join(' · ')].filter(Boolean).join(' — '),
      badge: !isPro ? 'PRO' : drug.systems[0] || 'RxVault',
      keywords: [
        drug.genericName,
        drug.drugClass,
        ...drug.brandExamples,
        ...drug.systems,
        drug.summary,
      ]
        .join(' ')
        .toLowerCase(),
      icon: Pill,
      onSelect: () => {
        onSelectDrug(drug.genericName, drug.id);
        onClose();
      },
    }));

    return [...navItems, ...moduleItems, ...toolItems, ...drugItems];
  }, [activeTab, isOwnerAdmin, isPro, openUpgradeModal, moduleCardCounts, drugs, onClose, onNavigateTab, onSelectModule, onSelectDrug]);

  const filteredItems = useMemo<PaletteItem[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      // Curated calm defaults before typing: all nav, top 4 modules, AnatoLab 3D, and 4 high-yield drugs
      const nav = allItems.filter((i) => i.category === 'navigation');
      const mods = allItems.filter((i) => i.category === 'modules').slice(0, 4);
      const tools = allItems.filter((i) => i.category === 'tools');
      const sampleDrugs = allItems.filter((i) => i.category === 'drugs').slice(0, 4);
      return [...nav, ...mods, ...sampleDrugs, ...tools];
    }

    const terms = q.split(/\s+/).filter(Boolean);
    const scored: { item: PaletteItem; score: number }[] = [];

    for (const item of allItems) {
      const titleLower = item.title.toLowerCase();
      const haystack = `${titleLower} ${item.subtitle.toLowerCase()} ${item.keywords.toLowerCase()}`;
      if (!terms.every((t) => haystack.includes(t))) continue;

      let score = 1;
      if (titleLower === q) score += 100;
      else if (titleLower.startsWith(q)) score += 50;
      else if (titleLower.includes(q)) score += 25;
      if (item.category === 'navigation') score += 8;
      if (item.category === 'modules') score += 6;
      if (item.category === 'tools') score += 5;

      scored.push({ item, score });
    }

    scored.sort((a, b) => b.score - a.score);
    // Keep categories grouped in deterministic order, capped for instant responsiveness
    const perCategoryCap: Record<PaletteCategory, number> = {
      navigation: 10,
      modules: 10,
      drugs: 12,
      tools: 3,
    };
    const buckets: Record<PaletteCategory, PaletteItem[]> = {
      navigation: [],
      modules: [],
      drugs: [],
      tools: [],
    };
    for (const { item } of scored) {
      if (buckets[item.category].length < perCategoryCap[item.category]) {
        buckets[item.category].push(item);
      }
    }
    return CATEGORY_ORDER.flatMap((cat) => buckets[cat]);
  }, [allItems, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onClose();
        return;
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filteredItems.length === 0 ? 0 : (prev + 1) % filteredItems.length
        );
        return;
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filteredItems.length === 0
            ? 0
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
        return;
      }
      if (e.key === 'Enter' && filteredItems.length > 0) {
        e.preventDefault();
        const target = filteredItems[selectedIndex] ?? filteredItems[0];
        target?.onSelect();
      }
    };
    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [open, filteredItems, selectedIndex, onClose]);

  useEffect(() => {
    if (!open || !listRef.current) return;
    const activeEl = listRef.current.querySelector<HTMLElement>(
      `[data-palette-idx="${selectedIndex}"]`
    );
    activeEl?.scrollIntoView({ block: 'nearest' });
  }, [open, selectedIndex]);

  if (!open) return null;

  // Build grouped slices with flat index preserved for keyboard nav
  const groupedSections: {
    category: PaletteCategory;
    label: string;
    entries: { item: PaletteItem; flatIndex: number }[];
  }[] = [];

  let cursor = 0;
  for (const cat of CATEGORY_ORDER) {
    const items = filteredItems.filter((i) => i.category === cat);
    if (items.length === 0) continue;
    groupedSections.push({
      category: cat,
      label: CATEGORY_LABELS[cat],
      entries: items.map((item) => ({ item, flatIndex: cursor++ })),
    });
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Global Command Search"
      className="fixed inset-0 z-50 flex items-start justify-center px-3 sm:px-4 pt-[10vh] sm:pt-[12vh] bg-[#091323]/55 backdrop-blur-[3px]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-xl mc-card-elevated rounded-[19px] overflow-hidden flex flex-col max-h-[74vh]">
        {/* Search Input Header */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border-subtle)]">
          <Search
            className="w-4 h-4 shrink-0 text-[var(--accent)]"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search decks, modules, RxVault drugs, or tools…"
            aria-label="Search decks, modules, RxVault drugs, or tools"
            className="flex-1 min-w-0 bg-transparent text-sm sm:text-base text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="p-1 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--soft-tint)] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-mono font-semibold bg-[var(--soft-tint)] border border-[var(--border-subtle)] text-[var(--text-secondary)]">
            ESC
          </kbd>
        </div>

        {/* Results Body */}
        <div
          ref={listRef}
          className="overflow-y-auto p-2 space-y-3 flex-1"
          role="listbox"
          aria-label="Search results"
        >
          {groupedSections.length === 0 ? (
            <div className="py-10 px-4 text-center space-y-1.5">
              <p className="text-sm font-semibold text-[var(--text-primary)]">
                No matches for “{query}”
              </p>
              <p className="text-xs text-[var(--text-secondary)]">
                Try a module code (GIT, MSK, URS), view name (Analytics, RxVault), or drug (Amoxicillin, Warfarin).
              </p>
            </div>
          ) : (
            groupedSections.map((section) => (
              <div key={section.category} className="space-y-1">
                <div className="px-2.5 pt-1 text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                  {section.label}
                </div>
                {section.entries.map(({ item, flatIndex }) => {
                  const Icon = item.icon;
                  const isActive = flatIndex === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      data-palette-idx={flatIndex}
                      onMouseEnter={() => setSelectedIndex(flatIndex)}
                      onClick={() => item.onSelect()}
                      className={`w-full text-left px-3 py-2.5 rounded-xl flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[var(--soft-tint)] text-[var(--text-primary)]'
                          : 'text-[var(--text-primary)] hover:bg-[var(--soft-tint)]/70'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border ${
                            isActive
                              ? 'bg-[var(--bg-surface)] border-[var(--soft-tint-border)] text-[var(--accent)]'
                              : 'bg-[var(--bg-well)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
                          }`}
                        >
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-[var(--text-primary)] truncate">
                            {item.title}
                          </div>
                          <div className="text-xs text-[var(--text-secondary)] truncate">
                            {item.subtitle}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {item.badge && (
                          <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--bg-well)] border border-[var(--border-subtle)] text-[var(--text-secondary)]">
                            {item.badge}
                          </span>
                        )}
                        {item.external ? (
                          <ExternalLink
                            className="w-3.5 h-3.5 text-[var(--text-secondary)]"
                            aria-hidden="true"
                          />
                        ) : (
                          <ArrowRight
                            className={`w-3.5 h-3.5 transition-opacity ${
                              isActive
                                ? 'opacity-100 text-[var(--accent)]'
                                : 'opacity-35 text-[var(--text-secondary)]'
                            }`}
                            aria-hidden="true"
                          />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>

        {/* Footer Hints */}
        <div className="px-4 py-2.5 border-t border-[var(--border-subtle)] bg-[var(--bg-well)]/60 flex items-center justify-between gap-3 text-[11px] text-[var(--text-secondary)]">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="inline-flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-surface)] border border-[var(--border-subtle)] font-mono text-[10px] text-[var(--text-primary)]">
                ↑↓
              </kbd>
              Navigate
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-surface)] border border-[var(--border-subtle)] font-mono text-[10px] text-[var(--text-primary)] inline-flex items-center">
                <CornerDownLeft className="w-2.5 h-2.5" />
              </kbd>
              Open
            </span>
            <span className="inline-flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-surface)] border border-[var(--border-subtle)] font-mono text-[10px] text-[var(--text-primary)]">
                ESC
              </kbd>
              Close
            </span>
          </div>
          <span className="tabular-nums shrink-0">
            {drugs.length > 0 ? `${drugs.length} RxVault drugs indexed` : 'Quick Jump'}
          </span>
        </div>
      </div>
    </div>
  );
}

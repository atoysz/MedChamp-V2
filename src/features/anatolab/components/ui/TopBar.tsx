import { type ChangeEvent, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Brain,
  ClipboardCheck,
  Compass,
  Search,
  Upload,
  X,
  Zap,
} from 'lucide-react';
import { ANATOMY_CATALOG } from '../../data/anatomyCatalog';
import { formatSideLabel, NEURO_SUBLAYERS, RAW_CAT_TO_SUBLAYER } from '../../data/brainManifest';
import { matchMeshToCatalog } from '../../data/meshMatcher';
import { BODY_SYSTEM_MAP } from '../../data/systemsRegistry';
import { useAnatoLabStore, type DiscoveredSystemMesh } from '../../store/useAnatoLabStore';

type SearchResultItem =
  | {
      kind: 'brain';
      key: string;
      nodeId: number;
      title: string;
      subtitle: string;
      badge: string;
      color: string;
      matchedCatalogId: string | null;
    }
  | {
      kind: 'system-mesh';
      key: string;
      mesh: DiscoveredSystemMesh;
      title: string;
      subtitle: string;
      badge: string;
      color: string;
    }
  | {
      kind: 'catalog';
      key: string;
      structureId: string;
      title: string;
      subtitle: string;
      badge: string;
      color: string;
    };

export function TopBar({ focusMode = false }: { focusMode?: boolean } = {}) {
  const mode = useAnatoLabStore((s) => s.mode);
  const setMode = useAnatoLabStore((s) => s.setMode);
  const liteMode = useAnatoLabStore((s) => s.liteMode);
  const toggleLiteMode = useAnatoLabStore((s) => s.toggleLiteMode);
  const selectStructure = useAnatoLabStore((s) => s.selectStructure);
  const selectBrainNode = useAnatoLabStore((s) => s.selectBrainNode);
  const selectSystemMesh = useAnatoLabStore((s) => s.selectSystemMesh);
  const brainManifest = useAnatoLabStore((s) => s.brainManifest);
  const discoveredSystemMeshes = useAnatoLabStore((s) => s.discoveredSystemMeshes);
  const localModel = useAnatoLabStore((s) => s.localModel);
  const loadLocalModel = useAnatoLabStore((s) => s.loadLocalModel);
  const exitLocalModel = useAnatoLabStore((s) => s.exitLocalModel);

  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const searchWrapRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const subLayerColorMap = useMemo(() => {
    const m = new Map<string, string>();
    for (const def of NEURO_SUBLAYERS) {
      m.set(def.id, def.color);
    }
    return m;
  }, []);

  const totalSystemMeshCount = useMemo(
    () =>
      Object.values(discoveredSystemMeshes).reduce(
        (sum, list) => sum + (list?.length ?? 0),
        0
      ),
    [discoveredSystemMeshes]
  );

  const results = useMemo<SearchResultItem[]>(() => {
    const q = query.trim().toLowerCase();

    if (!q) {
      const featuredIds = [
        'thoracic-cage',
        'pectoralis-major',
        'heart',
        'right-lung-superior',
        'liver',
        'right-kidney',
        'frontal-lobe',
      ];
      return featuredIds
        .map((id) => ANATOMY_CATALOG.find((c) => c.id === id))
        .filter((c): c is NonNullable<typeof c> => Boolean(c))
        .map((item) => ({
          kind: 'catalog' as const,
          key: `cat-${item.id}`,
          structureId: item.id,
          title: item.name,
          subtitle: item.latinName,
          badge: BODY_SYSTEM_MAP[item.system].shortName,
          color: BODY_SYSTEM_MAP[item.system].color,
        }));
    }

    // 1. Collect brain manifest candidates
    const brainMatches: SearchResultItem[] = brainManifest
      .filter(
        (n) =>
          n.label.toLowerCase().includes(q) ||
          n.name.toLowerCase().includes(q) ||
          n.region.toLowerCase().includes(q) ||
          n.category.toLowerCase().includes(q) ||
          n.ta2.some((t) => t.toLowerCase().includes(q))
      )
      .map((node) => {
        const subId = RAW_CAT_TO_SUBLAYER[node.category];
        return {
          kind: 'brain' as const,
          key: `brain-${node.id}`,
          nodeId: node.id,
          title: node.label,
          subtitle: `${formatSideLabel(node.side)} · ${node.region}`,
          badge: formatSideLabel(node.side),
          color: subLayerColorMap.get(subId) ?? '#F59E0B',
          matchedCatalogId:
            matchMeshToCatalog(node.label, 'nervous') ??
            matchMeshToCatalog(node.region, 'nervous'),
        };
      });

    // 2. Collect & deduplicate discovered full-body Z-Anatomy GLB bones, muscles, vessels & organs
    const allSystemMeshes = Object.values(discoveredSystemMeshes).flat();
    const seenSysLabels = new Set<string>();
    const systemMeshMatches: SearchResultItem[] = [];
    for (const m of allSystemMeshes) {
      const lowerLabel = m.label.toLowerCase();
      if (
        !lowerLabel.includes(q) &&
        !m.baseName.toLowerCase().includes(q) &&
        !m.rawName.toLowerCase().includes(q)
      ) {
        continue;
      }
      const dedupeKey = `${m.systemId}:${lowerLabel}`;
      if (seenSysLabels.has(dedupeKey)) continue;
      seenSysLabels.add(dedupeKey);
      systemMeshMatches.push({
        kind: 'system-mesh' as const,
        key: `sysmesh-${m.key}`,
        mesh: m,
        title: m.label,
        subtitle: `${BODY_SYSTEM_MAP[m.systemId].name} · Z-Anatomy`,
        badge: BODY_SYSTEM_MAP[m.systemId].shortName,
        color: BODY_SYSTEM_MAP[m.systemId].color,
      });
    }

    // 3. Collect full-body MBBS catalog structures + clinical syndromes
    const catalogMatches: SearchResultItem[] = ANATOMY_CATALOG.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.latinName.toLowerCase().includes(q) ||
        item.region.toLowerCase().includes(q) ||
        BODY_SYSTEM_MAP[item.system].name.toLowerCase().includes(q) ||
        item.clinicalLesions.some((l) => l.title.toLowerCase().includes(q))
    ).map((item) => ({
      kind: 'catalog' as const,
      key: `cat-${item.id}`,
      structureId: item.id,
      title: item.name,
      subtitle: item.latinName,
      badge: BODY_SYSTEM_MAP[item.system].shortName,
      color: BODY_SYSTEM_MAP[item.system].color,
    }));

    // Rank globally so exact title matches (e.g. "Heart") & prefix matches ("Right Radius") beat substrings
    const qWordRegex = new RegExp(`\\b${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
    const scoreItem = (item: SearchResultItem): number => {
      const t = item.title.toLowerCase();
      let score = 0;
      if (t === q) score += 1000;
      else if (t.startsWith(q)) score += 600;
      else if (t.startsWith(`right ${q}`) || t.startsWith(`left ${q}`)) score += 520;
      else if (qWordRegex.test(item.title)) score += 320;
      else if (t.includes(q)) score += 180;
      else score += 40;

      if (item.kind === 'catalog') score += 60;
      else if (item.kind === 'system-mesh') score += 30;
      else score += 20;

      // Prefer shorter, more direct structure names on ties
      score -= Math.min(t.length, 40) * 0.5;
      return score;
    };

    return [...catalogMatches, ...systemMeshMatches, ...brainMatches]
      .sort((a, b) => scoreItem(b) - scoreItem(a))
      .slice(0, 12);
  }, [query, brainManifest, discoveredSystemMeshes, subLayerColorMap]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleSelectResult = (item: SearchResultItem) => {
    if (localModel) {
      exitLocalModel();
    }
    if (mode === 'ospe') {
      setMode('explore');
    }
    if (item.kind === 'brain') {
      selectBrainNode(item.nodeId, {
        matchedCatalogId: item.matchedCatalogId,
        requestMeshFocus: true,
      });
    } else if (item.kind === 'system-mesh') {
      selectSystemMesh(item.mesh, { requestMeshFocus: true });
    } else {
      selectStructure(item.structureId);
    }
    setQuery('');
    setSearchFocused(false);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      loadLocalModel(file);
    }
    e.target.value = '';
  };

  return (
    <div
      role="region"
      aria-label="AnatoLab toolbar"
      className={`pointer-events-none absolute inset-x-0 top-0 z-30 flex select-none justify-center px-2.5 pt-2.5 sm:px-4 sm:pt-4 ${
        focusMode ? 'pr-32 sm:pr-36' : ''
      }`}
    >
      <div className="anatolab-glass pointer-events-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-x-2 gap-y-1.5 rounded-2xl px-2.5 py-2 lg:flex-nowrap lg:gap-3 lg:px-4">
        {/* Left: Brand Badge */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#4F86E8] text-white shadow-sm shadow-[#4F86E8]/30 sm:h-8 sm:w-8">
              <Brain className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </div>
            <div className="leading-tight">
              <span className="font-display text-xs font-bold tracking-tight text-slate-900 sm:text-[15px] dark:text-white">
                AnatoLab
              </span>
              <span className="ml-1.5 hidden rounded-md bg-[#4F86E8]/12 px-1.5 py-0.5 text-[10px] font-semibold text-[#4F86E8] lg:inline-block">
                3D Atlas
              </span>
            </div>
          </div>
        </div>

        {/* Center: Search Input (437 Brain Manifest + Full-Body Catalog) */}
        <div ref={searchWrapRef} className="relative order-3 w-full lg:order-2 lg:max-w-xs xl:max-w-sm">
          <div className="relative flex items-center">
            <Search className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={query}
              onFocus={() => setSearchFocused(true)}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (!searchFocused || results.length === 0) return;
                if (e.key === 'ArrowDown') {
                  e.preventDefault();
                  setActiveIndex((prev) => (prev + 1) % results.length);
                } else if (e.key === 'ArrowUp') {
                  e.preventDefault();
                  setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
                } else if (e.key === 'Enter') {
                  e.preventDefault();
                  handleSelectResult(results[activeIndex]);
                } else if (e.key === 'Escape') {
                  setSearchFocused(false);
                }
              }}
              placeholder="Search structures..."
              aria-label="Search anatomical structures"
              className="w-full rounded-xl border border-slate-200/80 bg-slate-50/80 py-1.5 pr-8 pl-9 text-xs font-medium text-slate-800 placeholder:text-slate-400 focus:border-[#4F86E8] focus:bg-white focus:outline-none sm:text-sm dark:border-blue-300/15 dark:bg-[#0B172B]/80 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-[#4F86E8] dark:focus:bg-[#0E1D36]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-2 rounded-md p-0.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {searchFocused && (
            <div className="anatolab-scroll absolute top-full right-0 left-0 z-50 mt-2 max-h-80 overflow-y-auto rounded-xl border border-slate-200/90 bg-white/96 p-1.5 shadow-2xl backdrop-blur-xl sm:right-auto sm:left-1/2 sm:w-[390px] sm:-translate-x-1/2 dark:border-blue-300/20 dark:bg-[#0B172B]/96">
              {results.length === 0 ? (
                <div className="px-3 py-4 text-center text-xs text-slate-500 dark:text-slate-400">
                  No structures matching &ldquo;{query}&rdquo;
                </div>
              ) : (
                <>
                  <div className="px-2.5 pt-1 pb-1.5 text-[10px] font-semibold tracking-wider text-slate-400 uppercase dark:text-slate-500">
                    {query.trim()
                      ? `Matches (${results.length} of ${brainManifest.length + totalSystemMeshCount + ANATOMY_CATALOG.length})`
                      : 'Quick Jump — Full-Body Atlas'}
                  </div>
                  {results.map((item, idx) => {
                    const active = idx === activeIndex;
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => handleSelectResult(item)}
                        onMouseEnter={() => setActiveIndex(idx)}
                        className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left transition ${
                          active
                            ? 'bg-[#4F86E8]/12 text-[#3B73D9] dark:bg-[#4F86E8]/22 dark:text-blue-200'
                            : 'text-slate-700 hover:bg-slate-100/70 dark:text-slate-200 dark:hover:bg-white/5'
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span
                            className="h-2.5 w-2.5 shrink-0 rounded-full"
                            style={{ backgroundColor: item.color }}
                          />
                          <div className="min-w-0">
                            <div className="truncate text-xs font-semibold">{item.title}</div>
                            <div className="truncate text-[10px] text-slate-400 dark:text-slate-400">
                              {item.subtitle}
                            </div>
                          </div>
                        </div>
                        <span className="shrink-0 rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-500 dark:bg-white/8 dark:text-slate-300">
                          {item.badge}
                        </span>
                      </button>
                    );
                  })}
                </>
              )}
            </div>
          )}
        </div>

        {/* Right: Load .glb + Mode Toggle + Lite Mode */}
        <div className="order-2 flex shrink-0 items-center gap-1 sm:order-3 sm:gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept=".glb,.gltf"
            onChange={handleFileChange}
            className="hidden"
          />

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="relative inline-flex h-8 shrink-0 items-center gap-1.5 before:absolute before:-inset-1.5 before:content-[''] whitespace-nowrap rounded-xl border border-slate-200/80 bg-white/80 px-2 text-xs font-semibold text-slate-700 transition hover:border-[#4F86E8]/45 hover:text-[#4F86E8] sm:h-9 sm:px-2.5 dark:border-blue-300/15 dark:bg-[#0B172B]/80 dark:text-slate-200 dark:hover:border-[#4F86E8]/50 dark:hover:text-blue-300"
            title="Preview any local Z-Anatomy, BodyParts3D, NIH 3D, or Mint .glb/.gltf model (or drag & drop)"
            aria-label="Load local .glb or .gltf model"
          >
            <Upload className="h-3.5 w-3.5 text-[#4F86E8]" />
            <span className="hidden md:inline">Load .glb</span>
          </button>

          {localModel && (
            <button
              type="button"
              onClick={exitLocalModel}
              className="hidden h-9 items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#4F86E8] px-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-[#3B73D9] xl:inline-flex"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Full-Body Atlas</span>
            </button>
          )}

          <div
            role="tablist"
            aria-label="AnatoLab Mode"
            className="flex items-center rounded-xl border border-slate-200/80 bg-slate-100/75 p-0.5 dark:border-blue-300/15 dark:bg-[#0B172B]/80"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'explore'}
              onClick={() => setMode('explore')}
              className={`relative inline-flex items-center gap-1 whitespace-nowrap rounded-[10px] px-2 py-1 text-[11px] font-semibold transition before:absolute before:inset-x-0 before:-inset-y-2 before:content-[''] sm:gap-1.5 sm:px-2.5 sm:py-1.5 sm:text-xs ${
                mode === 'explore'
                  ? 'bg-white text-[#3B73D9] shadow-xs dark:bg-[#3B73D9] dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              <Compass className="h-3.5 w-3.5" />
              <span>Explore</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'ospe'}
              onClick={() => setMode('ospe')}
              className={`relative inline-flex items-center gap-1 whitespace-nowrap rounded-[10px] px-2 py-1 text-[11px] font-semibold transition before:absolute before:inset-x-0 before:-inset-y-2 before:content-[''] sm:gap-1.5 sm:px-2.5 sm:py-1.5 sm:text-xs ${
                mode === 'ospe'
                  ? 'bg-white text-[#3B73D9] shadow-xs dark:bg-[#3B73D9] dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              <ClipboardCheck className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">OSPE Spotter</span>
              <span className="sm:hidden">OSPE</span>
            </button>
          </div>

          <button
            type="button"
            onClick={toggleLiteMode}
            aria-pressed={liteMode}
            aria-label={liteMode ? 'Disable Lite Mode' : 'Enable Lite Mode'}
            title={
              liteMode
                ? 'Lite Mode ON — capped pixel ratio, no shadows/antialias, lightweight materials for smooth tablet performance'
                : 'Enable Lite Mode for low-spec / budget tablets and battery savings'
            }
            className={`relative inline-flex h-8 shrink-0 items-center gap-1 whitespace-nowrap rounded-xl border px-2 text-xs font-semibold transition before:absolute before:-inset-1.5 before:content-[''] sm:h-9 sm:gap-1.5 sm:px-2.5 ${
              liteMode
                ? 'border-amber-400/70 bg-amber-500/15 text-amber-700 shadow-xs hover:bg-amber-500/22 dark:border-amber-400/50 dark:bg-amber-400/18 dark:text-amber-200 dark:hover:bg-amber-400/25'
                : 'border-slate-200/80 bg-white/80 text-slate-600 hover:border-[#4F86E8]/45 hover:text-[#4F86E8] dark:border-blue-300/15 dark:bg-[#0B172B]/80 dark:text-slate-300 dark:hover:border-[#4F86E8]/50 dark:hover:text-blue-300'
            }`}
          >
            <Zap
              className={`h-3.5 w-3.5 ${
                liteMode ? 'fill-amber-500 text-amber-600 dark:fill-amber-300 dark:text-amber-300' : ''
              }`}
            />
            <span className="hidden lg:inline">Lite Mode</span>
            <span className="hidden sm:inline lg:hidden">Lite</span>
          </button>
        </div>
      </div>
    </div>
  );
}

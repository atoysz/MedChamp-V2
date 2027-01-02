import { type ReactNode, useEffect, useRef } from 'react';
import { ANATOMY_CATALOG, ANATOMY_MAP } from '../../data/anatomyCatalog';
import { BODY_SYSTEM_MAP } from '../../data/systemsRegistry';
import { useAnatoLabStore } from '../../store/useAnatoLabStore';
import { isPointClipped } from './clippingPlane';
import { PIN_PROJECTION_REGISTRY } from './pinProjection';
import { scheduleSceneInvalidate } from './sceneInvalidate';

interface ProjectedPinItemProps {
  pinKey: string;
  position: [number, number, number];
  zIndex?: number;
  clampXMargin?: number;
  children: ReactNode;
}

export function ProjectedPinItem({
  pinKey,
  position,
  zIndex = 1,
  clampXMargin = 72,
  children,
}: ProjectedPinItemProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    PIN_PROJECTION_REGISTRY.set(pinKey, {
      el,
      position,
      clampXMargin,
    });
    scheduleSceneInvalidate();
    return () => {
      PIN_PROJECTION_REGISTRY.delete(pinKey);
    };
  }, [pinKey, position, clampXMargin]);

  return (
    <div
      ref={ref}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        zIndex,
        visibility: 'hidden',
        willChange: 'transform',
      }}
      className="pointer-events-none"
    >
      {children}
    </div>
  );
}

/**
 * Renders crisp clickable 3D-projected anatomical labels in a z-10 DOM layer strictly
 * beneath UI drawers, TopBar, and OSPE panels (eliminating z-index overlap & React 19
 * removeChild unmount errors from drei <Html>).
 */
export function AnatomyPins() {
  const mode = useAnatoLabStore((s) => s.mode);
  const ospe = useAnatoLabStore((s) => s.ospe);
  const localModel = useAnatoLabStore((s) => s.localModel);
  const activeSystems = useAnatoLabStore((s) => s.activeSystems);
  const showPins = useAnatoLabStore((s) => s.showPins);
  const selectedId = useAnatoLabStore((s) => s.selectedId);
  const hoveredId = useAnatoLabStore((s) => s.hoveredId);
  const isolatedId = useAnatoLabStore((s) => s.isolatedId);
  const hiddenMeshKeys = useAnatoLabStore((s) => s.hiddenMeshKeys);
  const xrayMode = useAnatoLabStore((s) => s.xrayMode);
  const viewPreset = useAnatoLabStore((s) => s.viewPreset);
  const slicerMode = useAnatoLabStore((s) => s.slicerMode);
  const slicerPosition = useAnatoLabStore((s) => s.slicerPosition);
  const slicerFlipped = useAnatoLabStore((s) => s.slicerFlipped);
  const selectStructure = useAnatoLabStore((s) => s.selectStructure);
  const setHoveredId = useAnatoLabStore((s) => s.setHoveredId);

  void slicerPosition;
  void slicerFlipped;

  if (localModel) return null;

  const isOspeActive = mode === 'ospe' && ospe.phase === 'active';

  // Active OSPE Exam Mode: hide all normal labels/tooltips; render anonymous PIN #N for Pinned Spotter
  if (isOspeActive) {
    const currentQ = ospe.questions[ospe.currentIndex];
    const target = currentQ ? ANATOMY_MAP[currentQ.structureId] : null;
    const showAnonymousPin =
      target && (ospe.drillMode === 'pinned-sbaq' || Boolean(ospe.currentFeedback));

    if (!showAnonymousPin || !target) return null;

    const feedback = ospe.currentFeedback;
    const pinStyle = feedback
      ? 'border-emerald-200 bg-emerald-600 text-white shadow-emerald-600/40'
      : 'border-white/90 bg-[#4F86E8] text-white shadow-[#4F86E8]/45';

    return (
      <ProjectedPinItem
        pinKey={`ospe-pin-${currentQ.id}`}
        position={target.pinPosition}
        zIndex={15}
        clampXMargin={56}
      >
        <div
          className={`pointer-events-none flex items-center gap-1.5 rounded-full border-2 px-3 py-1 text-[11px] font-bold tracking-wide shadow-xl ${pinStyle}`}
        >
          <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
          <span className="whitespace-nowrap">
            {feedback ? target.name : `PIN #${ospe.currentIndex + 1}`}
          </span>
        </div>
      </ProjectedPinItem>
    );
  }

  // Also hide cluttering default pins while configuring OSPE Setup so the setup card stays clean
  if (mode === 'ospe') return null;

  const selectedItem = selectedId ? ANATOMY_MAP[selectedId] : null;
  const showBrainDetailPins =
    viewPreset === 'head-brain' ||
    xrayMode ||
    (activeSystems.nervous?.opacity ?? 1) < 0.85 ||
    selectedItem?.region === 'Head & Neck';
  const showThoraxDetailPins =
    viewPreset === 'thorax' || xrayMode || selectedItem?.region === 'Thorax';
  const showAbdomenDetailPins =
    viewPreset === 'abdomen' ||
    xrayMode ||
    selectedItem?.region === 'Abdomen' ||
    selectedItem?.region === 'Pelvis';

  const visiblePins = showPins
    ? ANATOMY_CATALOG.filter((item) => {
        const layer = activeSystems[item.system];
        if (!layer?.visible || layer.opacity <= 0.01) return false;
        if (hiddenMeshKeys.includes(`catalog:${item.id}`)) return false;
        if (isolatedId && isolatedId !== item.id) return false;
        if (isPointClipped(item.pinPosition, slicerMode)) return false;
        if (
          item.pinTier === 'detail' &&
          selectedId !== item.id &&
          hoveredId !== item.id
        ) {
          if (item.region === 'Head & Neck' && !showBrainDetailPins) return false;
          if (item.region === 'Thorax' && !showThoraxDetailPins) return false;
          if (
            (item.region === 'Abdomen' || item.region === 'Pelvis') &&
            !showAbdomenDetailPins
          ) {
            return false;
          }
          if (
            item.region !== 'Head & Neck' &&
            item.region !== 'Thorax' &&
            item.region !== 'Abdomen' &&
            item.region !== 'Pelvis' &&
            !xrayMode
          ) {
            return false;
          }
        }
        return true;
      })
    : [];

  const hoveredItem = hoveredId ? ANATOMY_MAP[hoveredId] : null;
  const showStandaloneTooltip =
    hoveredItem &&
    !isPointClipped(hoveredItem.pinPosition, slicerMode) &&
    (!showPins || !visiblePins.some((p) => p.id === hoveredItem.id));

  return (
    <>
      {visiblePins.map((item) => {
        const isSelected = selectedId === item.id;
        const isHovered = hoveredId === item.id;
        const sys = BODY_SYSTEM_MAP[item.system];

        return (
          <ProjectedPinItem
            key={item.id}
            pinKey={`anat-pin-${item.id}`}
            position={item.pinPosition}
            zIndex={isSelected ? 12 : isHovered ? 11 : 4}
            clampXMargin={78}
          >
            <div className="pointer-events-auto relative flex items-center justify-center">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  selectStructure(item.id);
                }}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => {
                  if (useAnatoLabStore.getState().hoveredId === item.id) {
                    setHoveredId(null);
                  }
                }}
                aria-label={`Inspect ${item.name}`}
                className={`group flex items-center gap-1.5 rounded-full border backdrop-blur-md transition-all duration-150 ${
                  isSelected
                    ? 'scale-105 border-white/80 bg-[#3B73D9] px-2.5 py-1 text-white shadow-lg shadow-[#4F86E8]/35 dark:border-blue-200/70'
                    : isHovered
                      ? 'scale-105 border-[#4F86E8] bg-white/95 px-2.5 py-1 text-slate-900 shadow-lg dark:bg-[#10203A]/95 dark:text-white'
                      : 'border-slate-200/80 bg-white/85 px-2 py-0.5 text-slate-800 shadow-sm hover:scale-105 hover:border-[#4F86E8]/60 hover:bg-white dark:border-blue-300/20 dark:bg-[#10203A]/85 dark:text-slate-100 dark:hover:bg-[#15294A]'
                }`}
              >
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: isSelected ? '#FFFFFF' : sys.color }}
                />
                <span className="max-w-[126px] truncate whitespace-nowrap text-[10px] font-semibold tracking-tight sm:max-w-[144px]">
                  {item.name}
                </span>
              </button>
            </div>
          </ProjectedPinItem>
        );
      })}

      {/* Crisp hover tooltip when 3D pins are hidden or filtered */}
      {showStandaloneTooltip && hoveredItem && (
        <ProjectedPinItem
          pinKey={`anat-hover-${hoveredItem.id}`}
          position={hoveredItem.pinPosition}
          zIndex={14}
          clampXMargin={96}
        >
          <div className="pointer-events-none flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/95 px-3 py-1.5 shadow-xl backdrop-blur-md dark:border-blue-300/20 dark:bg-[#10203A]/95">
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-full"
              style={{ backgroundColor: BODY_SYSTEM_MAP[hoveredItem.system].color }}
            />
            <div className="whitespace-nowrap">
              <div className="text-xs font-semibold text-slate-900 dark:text-slate-50">
                {hoveredItem.name}
              </div>
              <div className="text-[10px] font-medium text-slate-500 dark:text-slate-300">
                {BODY_SYSTEM_MAP[hoveredItem.system].name} · Click to inspect
              </div>
            </div>
          </div>
        </ProjectedPinItem>
      )}
    </>
  );
}

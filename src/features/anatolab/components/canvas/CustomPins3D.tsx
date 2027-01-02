import { useState } from 'react';
import { Trash2, X } from 'lucide-react';
import { useAnatoLabStore } from '../../store/useAnatoLabStore';
import { isPointClipped } from './clippingPlane';
import { ProjectedPinItem } from './AnatomyPins';

/**
 * Renders user-dropped custom 3D surface landmark pins (saved in localStorage
 * under `anatolab_custom_pins`) at their exact raycast hit coordinates inside
 * the z-10 projected pin layer.
 */
export function CustomPins3D() {
  const mode = useAnatoLabStore((s) => s.mode);
  const ospePhase = useAnatoLabStore((s) => s.ospe.phase);
  const customPins = useAnatoLabStore((s) => s.customPins);
  const showPins = useAnatoLabStore((s) => s.showPins);
  const dropPinMode = useAnatoLabStore((s) => s.dropPinMode);
  const slicerMode = useAnatoLabStore((s) => s.slicerMode);
  const slicerPosition = useAnatoLabStore((s) => s.slicerPosition);
  const slicerFlipped = useAnatoLabStore((s) => s.slicerFlipped);
  const deleteCustomPin = useAnatoLabStore((s) => s.deleteCustomPin);
  const flyCameraTo = useAnatoLabStore((s) => s.flyCameraTo);

  const [openPinId, setOpenPinId] = useState<string | null>(null);

  void slicerPosition;
  void slicerFlipped;

  // Hide custom pins during active OSPE exam rounds
  if (mode === 'ospe' && ospePhase === 'active') return null;
  if (!showPins && !dropPinMode && customPins.length === 0) return null;
  if (customPins.length === 0) return null;

  return (
    <>
      {customPins.map((pin) => {
        if (isPointClipped(pin.position, slicerMode)) return null;
        const isOpen = openPinId === pin.id;
        return (
          <ProjectedPinItem
            key={pin.id}
            pinKey={`custom-pin-${pin.id}`}
            position={pin.position}
            zIndex={isOpen ? 18 : 13}
            clampXMargin={24}
          >
            <div className="pointer-events-auto relative flex flex-col items-center">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (isOpen) {
                    setOpenPinId(null);
                  } else {
                    setOpenPinId(pin.id);
                    const [x, y, z] = pin.position;
                    flyCameraTo([x + 0.16, y + 0.08, z + 0.24], [x, y, z]);
                  }
                }}
                aria-label={`Custom pin ${pin.number}: ${pin.label}`}
                title={`${pin.label}${pin.note ? ` — ${pin.note}` : ''}`}
                className={`flex h-6 min-w-6 items-center justify-center rounded-full border-2 px-1.5 font-mono text-[10px] font-bold shadow-lg transition ${
                  isOpen
                    ? 'scale-110 border-white bg-emerald-600 text-white'
                    : 'border-white/90 bg-rose-600 text-white hover:scale-110 hover:bg-rose-500 dark:border-slate-900'
                }`}
              >
                {pin.number}
              </button>

              {isOpen && (
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="anatolab-glass absolute bottom-full mb-2 w-56 rounded-xl p-2.5 text-left shadow-xl"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <span className="font-mono text-[9px] font-bold text-rose-600 uppercase dark:text-rose-300">
                        Custom Pin #{pin.number}
                      </span>
                      <div className="truncate text-xs font-bold text-slate-900 dark:text-white">
                        {pin.label}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setOpenPinId(null)}
                      className="rounded-md p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-white/10"
                      aria-label="Close pin note"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>

                  {pin.note && (
                    <p className="mt-1.5 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                      {pin.note}
                    </p>
                  )}

                  <div className="mt-2 flex justify-end border-t border-slate-200/70 pt-1.5 dark:border-blue-300/12">
                    <button
                      type="button"
                      onClick={() => {
                        deleteCustomPin(pin.id);
                        setOpenPinId(null);
                      }}
                      className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-semibold text-red-600 transition hover:bg-red-500/10 dark:text-red-300"
                    >
                      <Trash2 className="h-3 w-3" />
                      Delete
                    </button>
                  </div>
                </div>
              )}
            </div>
          </ProjectedPinItem>
        );
      })}
    </>
  );
}

import type { OspeDiagramId, OspePin } from '../types/medchamp';
import { useResolvedOspeImage } from '../utils/ospeImageStorage';
import { OSPE_DIAGRAM_TITLES, OspeSvgGraphic } from './ospeSvgs';

interface OspeDiagramProps {
  diagramType: OspeDiagramId;
  stationCaption?: string;
  imageUrl?: string;
  pins: OspePin[];
  selectedPinId: string | null;
  revealed: boolean;
  onSelectPin: (id: string) => void;
}

export default function OspeDiagram({
  diagramType,
  stationCaption,
  imageUrl,
  pins,
  selectedPinId,
  revealed,
  onSelectPin,
}: OspeDiagramProps) {
  const selectedPin = pins.find((p) => p.id === selectedPinId) ?? null;
  const headerTitle = stationCaption || OSPE_DIAGRAM_TITLES[diagramType] || 'OSPE Station';
  const resolvedImageUrl = useResolvedOspeImage(imageUrl);

  return (
    <div className="space-y-3">
      <div className="relative rounded-2xl bg-[#F5FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] overflow-hidden">
        <div className="px-4 py-2.5 border-b border-[#D2E4F8] dark:border-[#26416B] flex items-center justify-between gap-2 text-xs text-[#3C587A] dark:text-[#C2D6F2]">
          <span className="font-semibold truncate text-[#13294B] dark:text-[#EDF4FF]">
            {headerTitle}
          </span>
          {pins.length > 0 && (
            <span className="whitespace-nowrap shrink-0 text-[#4C688C] dark:text-[#96B2D6]">
              Tap pins {pins.map((p) => p.id).join(', ')}
            </span>
          )}
        </div>

        {/* Interactive Image / SVG Canvas with Overlaid Accessible Pin Buttons */}
        <div className="relative w-full aspect-[4/3] max-h-[320px] mx-auto flex items-center justify-center p-2">
          {resolvedImageUrl ? (
            <img
              src={resolvedImageUrl}
              alt={headerTitle}
              className="w-full h-full object-contain rounded-xl"
            />
          ) : (
            <OspeSvgGraphic diagramType={diagramType} />
          )}

          {/* Accessible Pin Buttons */}
          {pins.map((pin) => {
            const isSelected = selectedPinId === pin.id;
            const leftPct = pin.x > 100 ? (pin.x / 360) * 100 : pin.x;
            const topPct = pin.y > 100 ? (pin.y / 280) * 100 : pin.y;
            return (
              <button
                key={pin.id}
                type="button"
                aria-label={`Inspect Pin ${pin.id}`}
                aria-pressed={isSelected}
                onClick={() => onSelectPin(pin.id)}
                style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full font-mono text-xs font-bold flex items-center justify-center transition-transform cursor-pointer shadow-md border-2 ${
                  isSelected
                    ? 'bg-[#4F86E8] text-white border-white dark:border-[#122138] scale-115 ring-4 ring-[#4F86E8]/35'
                    : 'bg-white text-[#13294B] border-[#4F86E8] hover:scale-105 dark:bg-[#122138] dark:text-[#EDF4FF] dark:border-[#82B8FF]'
                }`}
              >
                {pin.id}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Pin Readout (shown only when station has pins) */}
      {pins.length > 0 && (
        <div className="rounded-xl bg-[#F6FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] p-3.5 text-sm">
          {selectedPin ? (
            <div className="space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-[#1D4ED8] dark:text-[#82B8FF]">
                  Pin {selectedPin.id} Selected
                </span>
                <span className="text-xs text-[#5C799B] dark:text-[#96B2D6]">
                  {revealed ? 'Key Revealed' : 'Recall structure before revealing'}
                </span>
              </div>
              {revealed ? (
                <>
                  <p className="font-bold text-[#13294B] dark:text-[#EDF4FF]">
                    {selectedPin.structure}
                  </p>
                  {selectedPin.clinicalNote && (
                    <p className="text-xs text-[#3C587A] dark:text-[#C2D6F2] leading-relaxed">
                      {selectedPin.clinicalNote}
                    </p>
                  )}
                </>
              ) : (
                <p className="text-xs text-[#3C587A] dark:text-[#C2D6F2]">
                  Mentally name structure <strong>{selectedPin.id}</strong>
                  {selectedPin.clinicalNote ? ` (Hint: ${selectedPin.clinicalNote})` : ''}, then tap{' '}
                  <strong>Reveal Station Answer</strong> below.
                </p>
              )}
            </div>
          ) : (
            <p className="text-xs text-[#3C587A] dark:text-[#C2D6F2]">
              Select any pin on the diagram above to inspect each pinned anatomical landmark.
            </p>
          )}
        </div>
      )}
    </div>
  );
}

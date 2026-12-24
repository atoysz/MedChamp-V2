import type { OspePin } from '../types/medchamp';

interface OspeDiagramProps {
  diagramType: 'cns-willis' | 'cvs-coronary';
  pins: OspePin[];
  selectedPinId: 'A' | 'B' | 'C' | null;
  revealed: boolean;
  onSelectPin: (id: 'A' | 'B' | 'C') => void;
}

export default function OspeDiagram({
  diagramType,
  pins,
  selectedPinId,
  revealed,
  onSelectPin,
}: OspeDiagramProps) {
  const selectedPin = pins.find((p) => p.id === selectedPinId) ?? null;

  return (
    <div className="space-y-3">
      <div className="relative rounded-2xl bg-[#F5FAFF] dark:bg-[#172A46] border border-[#C7DDF6] dark:border-[#32548A] overflow-hidden">
        <div className="px-4 py-2.5 border-b border-[#D2E4F8] dark:border-[#26416B] flex items-center justify-between gap-2 text-xs text-[#3C587A] dark:text-[#C2D6F2]">
          <span className="font-semibold truncate text-[#13294B] dark:text-[#EDF4FF]">
            {diagramType === 'cns-willis'
              ? 'Circle of Willis (Ventral View)'
              : 'Anterior Coronary Circulation'}
          </span>
          <span className="whitespace-nowrap shrink-0 text-[#4C688C] dark:text-[#96B2D6]">Tap pins A, B, C</span>
        </div>

        {/* Interactive SVG Canvas with Overlaid Accessible Pin Buttons */}
        <div className="relative w-full aspect-[360/280] max-h-[300px] mx-auto">
          {diagramType === 'cns-willis' ? (
            <svg
              viewBox="0 0 360 280"
              className="w-full h-full"
              role="img"
              aria-label="Circle of Willis ventral arterial schematic with pins A, B, and C"
            >
              {/* Soft brain silhouette */}
              <ellipse
                cx="180"
                cy="128"
                rx="132"
                ry="104"
                className="fill-[#EAF3FE] dark:fill-[#122138] stroke-[#BED9F7] dark:stroke-[#2D558A]"
                strokeWidth="1.5"
              />
              {/* Optic chiasm subtle landmark */}
              <path
                d="M150 92 Q180 105 210 92 M150 112 Q180 100 210 112"
                className="stroke-[#93B8E8] dark:stroke-[#32548A]"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
                opacity="0.65"
              />
              {/* Anterior Cerebral Arteries (ACA) */}
              <path
                d="M150 118 L156 62 L152 34 M210 118 L204 62 L208 34"
                className="stroke-[#C83E5A] dark:stroke-[#F472B6]"
                strokeWidth="6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Anterior Communicating Artery (Pin A target) */}
              <line
                x1="156"
                y1="62"
                x2="204"
                y2="62"
                className="stroke-[#E11D48] dark:stroke-[#FB7185]"
                strokeWidth="7"
                strokeLinecap="round"
              />
              {/* Middle Cerebral Arteries (Pin B right target) */}
              <path
                d="M150 118 C122 118 98 112 72 128 M210 118 C238 118 262 112 288 128"
                className="stroke-[#C83E5A] dark:stroke-[#F472B6]"
                strokeWidth="7"
                fill="none"
                strokeLinecap="round"
              />
              {/* Internal Carotid stumps */}
              <circle cx="150" cy="118" r="7" className="fill-[#9F1239] dark:fill-[#FDA4AF]" />
              <circle cx="210" cy="118" r="7" className="fill-[#9F1239] dark:fill-[#FDA4AF]" />
              {/* Posterior Communicating Arteries */}
              <path
                d="M150 124 L158 176 M210 124 L202 176"
                className="stroke-[#C83E5A] dark:stroke-[#F472B6]"
                strokeWidth="4.5"
                fill="none"
                strokeLinecap="round"
              />
              {/* Posterior Cerebral Arteries */}
              <path
                d="M180 184 C156 176 130 184 104 202 M180 184 C204 176 230 184 256 202"
                className="stroke-[#C83E5A] dark:stroke-[#F472B6]"
                strokeWidth="5.5"
                fill="none"
                strokeLinecap="round"
              />
              {/* Basilar Artery (Pin C target) */}
              <line
                x1="180"
                y1="184"
                x2="180"
                y2="244"
                className="stroke-[#BE123C] dark:stroke-[#FB7185]"
                strokeWidth="8"
                strokeLinecap="round"
              />
              {/* Vertebral arteries */}
              <path
                d="M150 268 L180 244 L210 268"
                className="stroke-[#C83E5A] dark:stroke-[#F472B6]"
                strokeWidth="6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Directional labels */}
              <text x="180" y="22" textAnchor="middle" className="fill-[#5C799B] dark:fill-[#96B2D6] text-[10px] font-mono">
                ANTERIOR
              </text>
              <text x="180" y="275" textAnchor="middle" className="fill-[#5C799B] dark:fill-[#96B2D6] text-[10px] font-mono">
                POSTERIOR
              </text>
            </svg>
          ) : (
            <svg
              viewBox="0 0 360 280"
              className="w-full h-full"
              role="img"
              aria-label="Anterior cardiac coronary circulation schematic with pins A, B, and C"
            >
              {/* Aortic arch & pulmonary trunk */}
              <path
                d="M168 92 C164 40 212 36 218 82"
                className="stroke-[#C83E5A] dark:stroke-[#F472B6]"
                strokeWidth="16"
                fill="none"
                strokeLinecap="round"
                opacity="0.35"
              />
              <path
                d="M142 96 L142 52"
                className="stroke-[#3B82F6] dark:stroke-[#60A5FA]"
                strokeWidth="14"
                fill="none"
                strokeLinecap="round"
                opacity="0.28"
              />
              {/* Myocardial silhouette */}
              <path
                d="M135 84 C94 98 86 154 122 204 C156 248 214 256 244 220 C276 182 272 114 226 88 C200 74 162 74 135 84 Z"
                className="fill-[#FFF2F6] dark:fill-[#2D1826] stroke-[#F4C6D7] dark:stroke-[#6F3551]"
                strokeWidth="2"
              />
              {/* Right Coronary Artery (Pin A target) */}
              <path
                d="M160 100 C134 106 116 124 118 152 C120 178 138 198 164 212"
                className="stroke-[#BE123C] dark:stroke-[#FB7185]"
                strokeWidth="6.5"
                fill="none"
                strokeLinecap="round"
              />
              {/* Left Main -> LAD (Pin B target) */}
              <path
                d="M188 96 L204 108 C206 138 202 174 196 226"
                className="stroke-[#E11D48] dark:stroke-[#F472B6]"
                strokeWidth="7"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Diagonal branch */}
              <path
                d="M204 136 C220 150 232 168 238 184"
                className="stroke-[#E11D48] dark:stroke-[#F472B6]"
                strokeWidth="4"
                fill="none"
                strokeLinecap="round"
              />
              {/* Left Circumflex (Pin C target) */}
              <path
                d="M204 108 C228 112 248 118 262 132"
                className="stroke-[#9F1239] dark:stroke-[#FDA4AF]"
                strokeWidth="6"
                fill="none"
                strokeLinecap="round"
              />
              <text x="116" y="256" textAnchor="middle" className="fill-[#5C799B] dark:fill-[#96B2D6] text-[10px] font-mono">
                RIGHT
              </text>
              <text x="248" y="256" textAnchor="middle" className="fill-[#5C799B] dark:fill-[#96B2D6] text-[10px] font-mono">
                LEFT (APEX)
              </text>
            </svg>
          )}

          {/* Accessible Pin Buttons */}
          {pins.map((pin) => {
            const isSelected = selectedPinId === pin.id;
            const leftPct = (pin.x / 360) * 100;
            const topPct = (pin.y / 280) * 100;
            return (
              <button
                key={pin.id}
                type="button"
                aria-label={`Inspect Pin ${pin.id}`}
                aria-pressed={isSelected}
                onClick={() => onSelectPin(pin.id)}
                style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full font-mono text-xs font-bold flex items-center justify-center transition-transform cursor-pointer shadow-md border-2 ${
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

      {/* Selected Pin Readout */}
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
                <p className="text-xs text-[#3C587A] dark:text-[#C2D6F2] leading-relaxed">
                  {selectedPin.clinicalNote}
                </p>
              </>
            ) : (
              <p className="text-xs text-[#3C587A] dark:text-[#C2D6F2]">
                Mentally name structure <strong>{selectedPin.id}</strong> and its main clinical syndrome, then tap <strong>Reveal Station Answer</strong> below.
              </p>
            )}
          </div>
        ) : (
          <p className="text-xs text-[#3C587A] dark:text-[#C2D6F2]">
            Select pin <strong>A</strong>, <strong>B</strong>, or <strong>C</strong> on the diagram above to inspect each pinned anatomical landmark.
          </p>
        )}
      </div>
    </div>
  );
}

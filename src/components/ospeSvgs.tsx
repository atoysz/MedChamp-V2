import type { OspeDiagramId } from '../types/medchamp';

export const OSPE_DIAGRAM_TITLES: Record<OspeDiagramId, string> = {
  kidney_ureter: 'Kidney & Ureter Replica (Coronal)',
  bladder_trigone: 'Male Urinary Bladder & Trigone',
  elastic_artery: 'Elastic Artery Histology (Verhoeff ×100)',
  mmp_uti_plate: 'MacConkey Agar & Gram Stain',
  bmm_dka_panel: 'Acid-Base & Ketogenesis Schematic',
  ctpa_pe: 'Axial CT Pulmonary Angiogram (CTPA)',
  'cns-willis': 'Circle of Willis (Ventral View)',
  'cvs-coronary': 'Anterior Coronary Circulation',
  'custom-image': 'Uploaded Station Image',
};

export function OspeSvgGraphic({ diagramType }: { diagramType: OspeDiagramId }) {
  switch (diagramType) {
    case 'kidney_ureter':
      return (
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full"
          role="img"
          aria-label="Coronal section of right kidney and descending ureter with IVC"
        >
          {/* IVC vertical trunk on right (F=84,50) */}
          <rect
            x="79"
            y="6"
            width="10"
            height="88"
            rx="4"
            className="fill-[#93C5FD]/55 dark:fill-[#1E3A8A]/70 stroke-[#3B82F6] dark:stroke-[#60A5FA]"
            strokeWidth="1.2"
          />
          {/* Renal vein */}
          <path
            d="M52 44 L80 44"
            className="stroke-[#3B82F6] dark:stroke-[#60A5FA]"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          {/* Renal artery (E=70,34) */}
          <path
            d="M50 35 L88 33"
            className="stroke-[#E11D48] dark:stroke-[#FB7185]"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Kidney bean outer cortex (A=35,24) */}
          <path
            d="M44 12 C22 12 14 28 14 44 C14 60 22 76 44 76 C54 76 58 64 56 54 C52 50 52 38 56 34 C58 24 54 12 44 12 Z"
            className="fill-[#FECDD3]/65 dark:fill-[#4C1D2D]/80 stroke-[#BE123C] dark:stroke-[#FB7185]"
            strokeWidth="1.8"
          />
          {/* Inner medulla / pyramids (B=42,40) */}
          <path
            d="M35 22 L46 31 L36 35 Z M31 38 L45 41 L32 46 Z M34 52 L45 49 L38 61 Z"
            className="fill-[#FB7185]/60 dark:fill-[#9F1239]/80 stroke-[#9F1239] dark:stroke-[#FDA4AF]"
            strokeWidth="0.9"
          />
          {/* Renal pelvis (C=52,45) & descending ureter (D=64,74) */}
          <path
            d="M46 36 C54 38 56 44 55 50 C55 56 62 66 65 92"
            className="stroke-[#F59E0B] dark:stroke-[#FBBF24]"
            strokeWidth="4.2"
            fill="none"
            strokeLinecap="round"
          />
          <ellipse
            cx="51"
            cy="45"
            rx="6"
            ry="7"
            className="fill-[#FDE68A]/85 dark:fill-[#92400E]/80 stroke-[#D97706] dark:stroke-[#FBBF24]"
            strokeWidth="1.2"
          />
        </svg>
      );

    case 'bladder_trigone':
      return (
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full"
          role="img"
          aria-label="Coronal cut of male urinary bladder, trigone, and prostate"
        >
          {/* Ureters entering */}
          <path
            d="M28 12 L34 38 M72 12 L66 38"
            className="stroke-[#F59E0B] dark:stroke-[#FBBF24]"
            strokeWidth="2.8"
            fill="none"
            strokeLinecap="round"
          />
          {/* Detrusor bladder wall (A=50,20) */}
          <path
            d="M22 24 C22 12 78 12 78 24 C82 42 72 58 58 62 L42 62 C28 58 18 42 22 24 Z"
            className="fill-[#FDE68A]/45 dark:fill-[#422006]/70 stroke-[#D97706] dark:stroke-[#FBBF24]"
            strokeWidth="3.2"
          />
          {/* Ureteric orifices (B=34,38; C=66,38) & Trigone (X=50,49) */}
          <polygon
            points="34,38 66,38 50,58"
            className="fill-[#FECDD3]/70 dark:fill-[#4C1D2D]/80 stroke-[#E11D48] dark:stroke-[#FB7185]"
            strokeWidth="1.5"
          />
          <circle cx="34" cy="38" r="2.5" className="fill-[#BE123C] dark:fill-[#FDA4AF]" />
          <circle cx="66" cy="38" r="2.5" className="fill-[#BE123C] dark:fill-[#FDA4AF]" />
          {/* Prostate gland (D=50,68) */}
          <path
            d="M36 62 C34 74 42 80 50 80 C58 80 66 74 64 62 Z"
            className="fill-[#DDD6FE]/65 dark:fill-[#3B2667]/80 stroke-[#7C3AED] dark:stroke-[#C4B5FD]"
            strokeWidth="1.8"
          />
          {/* Prostatic urethra (E=50,86) */}
          <line
            x1="50"
            y1="58"
            x2="50"
            y2="94"
            className="stroke-[#E11D48] dark:stroke-[#FB7185]"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'elastic_artery':
      return (
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full"
          role="img"
          aria-label="Histology schematic of elastic artery wall showing lumen, intima, media, adventitia"
        >
          <defs>
            <clipPath id="mc-elastic-artery-slide">
              <rect x="4" y="4" width="92" height="92" rx="8" />
            </clipPath>
          </defs>
          <g clipPath="url(#mc-elastic-artery-slide)">
            {/* Slide background */}
            <rect
              x="4"
              y="4"
              width="92"
              height="92"
              rx="8"
              className="fill-[#FFFBEB] dark:fill-[#1A1A28]"
            />
            {/* Tunica adventitia (D=80,66) */}
            <circle
              cx="26"
              cy="26"
              r="68"
              className="fill-[#FEF3C7]/65 dark:fill-[#3B2912]/80 stroke-[#D97706] dark:stroke-[#FBBF24]"
              strokeWidth="1.5"
            />
            {/* Vasa vasorum dots */}
            <circle cx="76" cy="54" r="3" className="fill-[#E11D48]/60 dark:fill-[#FB7185]/70" />
            <circle cx="82" cy="68" r="2.5" className="fill-[#3B82F6]/60 dark:fill-[#60A5FA]/70" />
            {/* Tunica media with concentric elastic lamellae (C=56,52) */}
            <circle
              cx="26"
              cy="26"
              r="46"
              className="fill-[#FECDD3]/60 dark:fill-[#4C1D2D]/85 stroke-[#BE123C] dark:stroke-[#FB7185]"
              strokeWidth="1.5"
            />
            {[32, 36, 40, 44].map((r) => (
              <circle
                key={r}
                cx="26"
                cy="26"
                r={r}
                fill="none"
                className="stroke-[#7C3AED]/70 dark:stroke-[#C4B5FD]/70"
                strokeWidth="1.1"
                strokeDasharray="3 1.5"
              />
            ))}
            {/* Tunica intima (B=38,40) */}
            <circle
              cx="26"
              cy="26"
              r="22"
              className="fill-[#E0E7FF]/75 dark:fill-[#1E293B] stroke-[#4F46E5] dark:stroke-[#818CF8]"
              strokeWidth="2"
            />
            {/* Lumen (A=26,26) */}
            <circle
              cx="26"
              cy="26"
              r="16"
              className="fill-white dark:fill-[#091323] stroke-[#94A3B8] dark:stroke-[#475569]"
              strokeWidth="1"
            />
          </g>
          {/* Clean slide frame border */}
          <rect
            x="4"
            y="4"
            width="92"
            height="92"
            rx="8"
            fill="none"
            className="stroke-[#CBD5E1] dark:stroke-[#32548A]"
            strokeWidth="1.4"
          />
        </svg>
      );

    case 'mmp_uti_plate':
      return (
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full"
          role="img"
          aria-label="MacConkey agar plate showing pink lactose-fermenting colonies and Gram-negative rods"
        >
          {/* Agar Petri Dish */}
          <circle
            cx="42"
            cy="50"
            r="34"
            className="fill-[#FCE7F3] dark:fill-[#3D162C] stroke-[#EC4899] dark:stroke-[#F472B6]"
            strokeWidth="2"
          />
          {/* Streak lines + pink LF colonies */}
          <path
            d="M20 42 Q38 30 56 40 M24 52 Q42 44 60 54 M28 62 Q44 58 58 66"
            className="stroke-[#DB2777]/65 dark:stroke-[#F9A8D4]/70"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />
          {[
            [26, 39],
            [35, 34],
            [47, 36],
            [30, 50],
            [43, 47],
            [54, 51],
            [36, 61],
            [49, 63],
          ].map(([cx, cy], idx) => (
            <circle
              key={idx}
              cx={cx}
              cy={cy}
              r="2.3"
              className="fill-[#BE185D] dark:fill-[#F472B6]"
            />
          ))}
          {/* Gram-negative rod inset */}
          <rect
            x="66"
            y="18"
            width="28"
            height="28"
            rx="6"
            className="fill-white/90 dark:fill-[#122138] stroke-[#CBD5E1] dark:stroke-[#32548A]"
            strokeWidth="1.2"
          />
          <rect x="72" y="26" width="8" height="3" rx="1.5" transform="rotate(-15 76 27)" className="fill-[#E11D48] dark:fill-[#FB7185]" />
          <rect x="80" y="34" width="8" height="3" rx="1.5" transform="rotate(20 84 35)" className="fill-[#E11D48] dark:fill-[#FB7185]" />
          <text x="80" y="43" textAnchor="middle" className="fill-[#475569] dark:fill-[#96B2D6] text-[4.5px] font-mono">
            G− RODS
          </text>
        </svg>
      );

    case 'bmm_dka_panel':
      return (
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full"
          role="img"
          aria-label="Diabetic ketoacidosis metabolic pathway from adipose FFA to hepatic ketones"
        >
          <rect
            x="8"
            y="18"
            width="26"
            height="24"
            rx="5"
            className="fill-[#FEF3C7] dark:fill-[#332512] stroke-[#D97706] dark:stroke-[#F8C982]"
            strokeWidth="1.3"
          />
          <text x="21" y="28" textAnchor="middle" className="fill-[#92400E] dark:fill-[#F8C982] text-[5px] font-bold">
            Adipose
          </text>
          <text x="21" y="36" textAnchor="middle" className="fill-[#78350F] dark:fill-[#FDE68A] text-[4.5px] font-mono">
            ↑HSL → FFA
          </text>

          <path d="M35 30 L47 30" className="stroke-[#4F86E8] dark:stroke-[#82B8FF]" strokeWidth="1.8" />

          <rect
            x="48"
            y="16"
            width="44"
            height="30"
            rx="5"
            className="fill-[#FCE7F3] dark:fill-[#2D1826] stroke-[#DB2777] dark:stroke-[#F472B6]"
            strokeWidth="1.3"
          />
          <text x="70" y="26" textAnchor="middle" className="fill-[#9D174D] dark:fill-[#F9ADC7] text-[5px] font-bold">
            Liver Mitochondria
          </text>
          <text x="70" y="34" textAnchor="middle" className="fill-[#831843] dark:fill-[#FBCFE8] text-[4.5px] font-mono">
            β-Ox → Acetyl-CoA
          </text>
          <text x="70" y="41" textAnchor="middle" className="fill-[#831843] dark:fill-[#FBCFE8] text-[4.5px] font-mono">
            → Acetoacetate / β-OHB
          </text>

          <rect
            x="16"
            y="58"
            width="68"
            height="26"
            rx="6"
            className="fill-[#EEF6FF] dark:fill-[#172A46] stroke-[#3B82F6] dark:stroke-[#60A5FA]"
            strokeWidth="1.3"
          />
          <text x="50" y="68" textAnchor="middle" className="fill-[#1D4ED8] dark:fill-[#82B8FF] text-[5px] font-bold">
            High Anion Gap Metabolic Acidosis
          </text>
          <text x="50" y="77" textAnchor="middle" className="fill-[#334155] dark:fill-[#C2D6F2] text-[4.5px] font-mono">
            pH 7.18 | HCO3− 11 | AG 24 | Kussmaul ↓PaCO2
          </text>
        </svg>
      );

    case 'ctpa_pe':
      return (
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full"
          role="img"
          aria-label="Axial CT Pulmonary Angiogram showing saddle embolus at pulmonary artery bifurcation"
        >
          {/* Thorax / lung fields */}
          <ellipse
            cx="50"
            cy="50"
            rx="44"
            ry="38"
            className="fill-[#1E293B] dark:fill-[#091323] stroke-[#64748B]"
            strokeWidth="1.5"
          />
          <ellipse cx="26" cy="52" rx="15" ry="24" className="fill-[#0F172A] stroke-[#334155]" strokeWidth="1" />
          <ellipse cx="74" cy="52" rx="15" ry="24" className="fill-[#0F172A] stroke-[#334155]" strokeWidth="1" />
          {/* Contrast-enhanced pulmonary trunk & main pulmonary arteries (B=33,50; C=67,50) */}
          <path
            d="M50 68 L50 44 C50 40 38 44 26 52 M50 44 C50 40 62 44 74 52"
            className="stroke-[#E2E8F0]"
            strokeWidth="9"
            fill="none"
            strokeLinecap="round"
          />
          {/* Low-attenuation saddle thrombus at bifurcation (A=50,42) */}
          <path
            d="M36 47 Q50 38 64 47"
            className="stroke-[#475569]"
            strokeWidth="5.2"
            fill="none"
            strokeLinecap="round"
          />
          {/* Ascending aorta & spine */}
          <circle cx="50" cy="60" r="6" className="fill-[#F8FAFC]" />
          <circle cx="50" cy="80" r="6" className="fill-[#CBD5E1]" />
        </svg>
      );

    case 'cvs-coronary':
      return (
        <svg
          viewBox="0 0 360 280"
          className="w-full h-full"
          role="img"
          aria-label="Anterior cardiac coronary circulation schematic"
        >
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
          <path
            d="M135 84 C94 98 86 154 122 204 C156 248 214 256 244 220 C276 182 272 114 226 88 C200 74 162 74 135 84 Z"
            className="fill-[#FFF2F6] dark:fill-[#2D1826] stroke-[#F4C6D7] dark:stroke-[#6F3551]"
            strokeWidth="2"
          />
          <path
            d="M160 100 C134 106 116 124 118 152 C120 178 138 198 164 212"
            className="stroke-[#BE123C] dark:stroke-[#FB7185]"
            strokeWidth="6.5"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M188 96 L204 108 C206 138 202 174 196 226"
            className="stroke-[#E11D48] dark:stroke-[#F472B6]"
            strokeWidth="7"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M204 136 C220 150 232 168 238 184"
            className="stroke-[#E11D48] dark:stroke-[#F472B6]"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
          />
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
      );

    case 'cns-willis':
    default:
      return (
        <svg
          viewBox="0 0 360 280"
          className="w-full h-full"
          role="img"
          aria-label="Circle of Willis ventral arterial schematic"
        >
          <ellipse
            cx="180"
            cy="128"
            rx="132"
            ry="104"
            className="fill-[#EAF3FE] dark:fill-[#122138] stroke-[#BED9F7] dark:stroke-[#2D558A]"
            strokeWidth="1.5"
          />
          <path
            d="M150 92 Q180 105 210 92 M150 112 Q180 100 210 112"
            className="stroke-[#93B8E8] dark:stroke-[#32548A]"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            opacity="0.65"
          />
          <path
            d="M150 118 L156 62 L152 34 M210 118 L204 62 L208 34"
            className="stroke-[#C83E5A] dark:stroke-[#F472B6]"
            strokeWidth="6"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1="156"
            y1="62"
            x2="204"
            y2="62"
            className="stroke-[#E11D48] dark:stroke-[#FB7185]"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d="M150 118 C122 118 98 112 72 128 M210 118 C238 118 262 112 288 128"
            className="stroke-[#C83E5A] dark:stroke-[#F472B6]"
            strokeWidth="7"
            fill="none"
            strokeLinecap="round"
          />
          <circle cx="150" cy="118" r="7" className="fill-[#9F1239] dark:fill-[#FDA4AF]" />
          <circle cx="210" cy="118" r="7" className="fill-[#9F1239] dark:fill-[#FDA4AF]" />
          <path
            d="M150 124 L158 176 M210 124 L202 176"
            className="stroke-[#C83E5A] dark:stroke-[#F472B6]"
            strokeWidth="4.5"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M180 184 C156 176 130 184 104 202 M180 184 C204 176 230 184 256 202"
            className="stroke-[#C83E5A] dark:stroke-[#F472B6]"
            strokeWidth="5.5"
            fill="none"
            strokeLinecap="round"
          />
          <line
            x1="180"
            y1="184"
            x2="180"
            y2="244"
            className="stroke-[#BE123C] dark:stroke-[#FB7185]"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M150 268 L180 244 L210 268"
            className="stroke-[#C83E5A] dark:stroke-[#F472B6]"
            strokeWidth="6"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text x="180" y="22" textAnchor="middle" className="fill-[#5C799B] dark:fill-[#96B2D6] text-[10px] font-mono">
            ANTERIOR
          </text>
          <text x="180" y="275" textAnchor="middle" className="fill-[#5C799B] dark:fill-[#96B2D6] text-[10px] font-mono">
            POSTERIOR
          </text>
        </svg>
      );
  }
}

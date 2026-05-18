// ─── EcoQuintal — SVG Vector Logo Reconstruction ─────────────────────────────
// Colors extracted from the original PNG brand asset:
//   Water Blue  #5B9AB8 | Leaf Green #7A9A3E | Gold #C4A46B | Burgundy #8B4A4A

const B = '#5B9AB8';   // Water Blue
const G = '#7A9A3E';   // Leaf Green
const Au = '#C4A46B';  // Gold / Beige
const R = '#8B4A4A';   // Tagline burgundy

// ─── Shared icon mark (used by both variants) ─────────────────────────────────
// viewBox "0 0 130 140"  ←  the mark fits exactly inside this box
function LogoMark() {
  return (
    <>
      {/* ── Water drop ── */}
      <ellipse cx="60" cy="83" rx="48" ry="51" fill={`${B}12`} />
      <ellipse cx="60" cy="83" rx="48" ry="51" stroke={B} strokeWidth="5.5" fill="none" />
      {/* Curved tail — the distinctive "6-shape" swoosh from the top */}
      <path
        d="M 60 32 C 46 16, 20 11, 14 29 C 8 47, 24 60, 40 54"
        stroke={B} strokeWidth="5.5" strokeLinecap="round" fill="none"
      />

      {/* ── House ── */}
      {/* Roof chevron */}
      <polyline points="35,80 60,61 85,80" stroke={Au} strokeWidth="4.5" strokeLinejoin="round" fill="none" />
      {/* Left wall */}
      <line x1="37" y1="80" x2="37" y2="107" stroke={Au} strokeWidth="3.5" />
      {/* Right wall */}
      <line x1="83" y1="80" x2="83" y2="107" stroke={Au} strokeWidth="3.5" />
      {/* Window frame (2×2 grid) */}
      <rect x="48" y="81" width="24" height="17" rx="1.5" stroke={Au} strokeWidth="2.5" fill={`${Au}14`} />
      <line x1="60" y1="81" x2="60" y2="98" stroke={Au} strokeWidth="1.5" />
      <line x1="48" y1="89.5" x2="72" y2="89.5" stroke={Au} strokeWidth="1.5" />

      {/* ── Plant ── */}
      {/* Main stem */}
      <path d="M 84 71 C 92 52, 96 34, 99 16" stroke={G} strokeWidth="3.5" strokeLinecap="round" fill="none" />
      {/* Large leaf */}
      <path d="M 96 37 C 112 24, 127 36, 114 53 C 101 62, 93 53, 96 37 Z" fill={G} />
      {/* Smaller upper leaf */}
      <path d="M 98 18 C 110 10, 121 21, 111 34 C 102 39, 97 29, 98 18 Z" fill={G} opacity="0.85" />
      {/* Tiny sprouting bud */}
      <path d="M 87 59 C 96 56, 100 66, 92 72 C 86 72, 83 64, 87 59 Z" fill={G} opacity="0.7" />

      {/* ── Water pool at the bottom of the drop ── */}
      <ellipse cx="62" cy="120" rx="23" ry="9" fill={`${B}38`} />
      {/* Wave reflection */}
      <path d="M 46 120 Q 54 115, 62 120 Q 70 125, 78 120" stroke="rgba(255,255,255,0.38)" strokeWidth="1.5" fill="none" />
      {/* Splash droplet */}
      <path d="M 66 107 C 68.5 101, 73 102, 71 108" stroke={B} strokeWidth="1.5" strokeLinecap="round" fill={`${B}80`} />
      {/* Spray lines */}
      <line x1="62" y1="105" x2="60" y2="100" stroke={B} strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
      <line x1="71" y1="103" x2="74" y2="99"  stroke={B} strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
    </>
  );
}

// ─── Public component ─────────────────────────────────────────────────────────
interface EcoQuintalLogoProps {
  /**
   * 'full'  — icon mark + "ecoquintal" wordmark + tagline
   * 'mark'  — icon mark only (square-ish, ideal for favicons / small nav)
   */
  variant?: 'full' | 'mark';
  /** Height in pixels — width is calculated automatically from the aspect ratio */
  height?: number;
  className?: string;
}

export function EcoQuintalLogo({ variant = 'full', height = 56, className = '' }: EcoQuintalLogoProps) {
  // ── Mark only ──────────────────────────────────────────────────────────────
  if (variant === 'mark') {
    return (
      <svg
        width={Math.round((130 / 140) * height)}
        height={height}
        viewBox="0 0 130 140"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="EcoQuintal logo mark"
      >
        <LogoMark />
      </svg>
    );
  }

  // ── Full logo (mark + wordmark + tagline) ──────────────────────────────────
  // viewBox "0 0 225 252"
  return (
    <svg
      width={Math.round((225 / 252) * height)}
      height={height}
      viewBox="0 0 225 252"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="EcoQuintal — Reúso de Água Doméstica"
    >
      {/* Mark — centered above the wordmark */}
      <g transform="translate(47, 4)">
        <LogoMark />
      </g>

      {/* "eco" — Water Blue */}
      <text
        x="20" y="192"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="34" fontWeight="700"
        fill={B}
      >eco</text>

      {/* "quintal" — Leaf Green */}
      <text
        x="80" y="192"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="34" fontWeight="700"
        fill={G}
      >quintal</text>

      {/* Tagline — "— • REÚSO DE ÁGUA DOMÉSTICA • —" */}
      <line x1="12"  y1="210" x2="30"  y2="210" stroke={R} strokeWidth="1.5" />
      <circle cx="34"  cy="210" r="2.5" fill={R} />
      <text
        x="112" y="215"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="8" fill={R}
        textAnchor="middle" letterSpacing="2.5"
      >REÚSO DE ÁGUA DOMÉSTICA</text>
      <circle cx="190" cy="210" r="2.5" fill={R} />
      <line x1="194" y1="210" x2="213" y2="210" stroke={R} strokeWidth="1.5" />
    </svg>
  );
}

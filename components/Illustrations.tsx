type P = { className?: string };

const INK = "#2a221d";
const SAPIN = "#2b6a54";
const ABRICOT = "#f6dfcb";
const SURLIGNEUR = "#f6dd8a";
const PAPIER = "#fffdf6";

/** Notes griffonnées qui deviennent un document propre. */
export function IllustrationNotes({ className }: P) {
  return (
    <svg
      viewBox="0 0 360 300"
      className={className}
      fill="none"
      stroke={INK}
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <ellipse cx="182" cy="160" rx="165" ry="125" fill={ABRICOT} stroke="none" opacity="0.7" />

      {/* Bloc-notes */}
      <g transform="rotate(-6 95 150)">
        <rect x="32" y="70" width="128" height="170" rx="8" fill={PAPIER} />
        <rect x="46" y="116" width="78" height="14" fill={SURLIGNEUR} stroke="none" />
        <path d="M46 96q8-7 16 0t16 0t16 0t16 0" />
        <path d="M46 123q8-7 16 0t16 0t16 0t16 0" />
        <path d="M46 150q8-7 16 0t16 0t16 0" />
        <path d="M46 177q8-7 16 0t16 0t16 0t16 0t10 0" />
        <path d="M46 204q8-7 16 0t16 0" />
        <path d="M54 70v-8M78 70v-8M102 70v-8M126 70v-8" />
      </g>

      {/* Flèche */}
      <path d="M170 150c10-20 22-22 34-10" />
      <path d="M196 128l10 12-15 4" />

      {/* Document propre */}
      <rect x="214" y="58" width="128" height="178" rx="10" fill="#fff" />
      <rect x="228" y="74" width="62" height="12" rx="3" fill={SAPIN} stroke="none" />
      <path d="M228 106h96M228 124h96M228 142h70" />
      <path d="M228 168h96M228 186h96M228 204h50" />
      <circle cx="332" cy="62" r="20" fill={SAPIN} stroke="#fff" strokeWidth="3" />
      <path d="M323 62l7 7 12-14" stroke="#fff" strokeWidth="3.5" />

      {/* Stylo */}
      <g transform="rotate(32 300 225)">
        <rect x="292" y="196" width="12" height="62" rx="3" fill={PAPIER} />
        <path d="M292 258l6 12 6-12" fill={SURLIGNEUR} />
      </g>
    </svg>
  );
}

/** Enveloppe avec une lettre et une coche. */
export function IllustrationMerci({ className }: P) {
  return (
    <svg
      viewBox="0 0 320 250"
      className={className}
      fill="none"
      stroke={INK}
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="162" cy="128" r="108" fill={ABRICOT} stroke="none" opacity="0.7" />

      {/* Lettre qui dépasse */}
      <rect x="92" y="46" width="136" height="104" rx="6" fill={PAPIER} />
      <rect x="106" y="62" width="48" height="10" rx="3" fill={SURLIGNEUR} stroke="none" />
      <path d="M106 90h108M106 108h80" />

      {/* Enveloppe */}
      <rect x="56" y="90" width="208" height="124" rx="10" fill="#fff" />
      <path d="M58 100l102 70 102-70" />
      <path d="M58 208l74-62M262 208l-74-62" />

      {/* Coche */}
      <circle cx="262" cy="204" r="28" fill={SAPIN} stroke="#fff" strokeWidth="4" />
      <path d="M249 204l9 9 16-18" stroke="#fff" strokeWidth="4" />

      {/* Petits traits de joie */}
      <path d="M40 60l12 10M28 96l14 2M60 34l4 14" stroke={SAPIN} />
      <path d="M284 52l-10 10M296 88l-14 2" stroke={SAPIN} />
    </svg>
  );
}

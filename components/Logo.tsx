import { BRAND } from "@/lib/data";

// Original Pelham crest: an engraved oval seal with a serif P monogram,
// a pair of crossed sporting guns and a small game-bird flourish.
export function Crest({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 120" fill="none" aria-hidden>
      <ellipse cx="50" cy="56" rx="42" ry="50" stroke="currentColor" strokeWidth="1.4" />
      <ellipse cx="50" cy="56" rx="37" ry="45" stroke="currentColor" strokeWidth="0.7" opacity="0.7" />
      {/* crossed guns */}
      <g stroke="currentColor" strokeWidth="1.1" strokeLinecap="round">
        <line x1="26" y1="86" x2="74" y2="40" />
        <line x1="74" y1="86" x2="26" y2="40" />
        <line x1="24" y1="88" x2="29" y2="83" />
        <line x1="76" y1="88" x2="71" y2="83" />
      </g>
      {/* serif P monogram */}
      <text
        x="50"
        y="62"
        textAnchor="middle"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="40"
        fill="currentColor"
        style={{ fontWeight: 500 }}
      >
        P
      </text>
      {/* small flourish */}
      <circle cx="50" cy="20" r="1.6" fill="currentColor" />
      <line x1="42" y1="100" x2="58" y2="100" stroke="currentColor" strokeWidth="0.8" />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return <span className={className}>{BRAND.name.toUpperCase()}</span>;
}

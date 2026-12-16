import React from 'react';

export function HangingBellIcon({ className = 'w-4 h-5' }) {
  return (
    <svg viewBox="0 0 24 28" fill="none" className={className} aria-hidden="true">
      <line x1="12" y1="0" x2="12" y2="6" stroke="#8F6419" strokeWidth="1.4" />
      <path
        d="M12 6 C8 6, 6 10, 6 15 L4 20 L20 20 L18 15 C18 10, 16 6, 12 6 Z"
        fill="#D5A642"
        stroke="#702632"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="22" r="2" fill="#702632" />
    </svg>
  );
}

function ArchBackdrop({ fillColor, children }) {
  return (
    <svg viewBox="0 0 240 155" fill="none" className="w-full h-auto max-w-[235px] mx-auto select-none" aria-hidden="true">
      {/* Mughal Arch Window */}
      <path
        d="M 16 144 L 16 58 Q 16 32, 120 12 Q 224 32, 224 58 L 224 144 Z"
        fill={fillColor}
        stroke="#702632"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {children}
    </svg>
  );
}

export function CeremonyArchIllustration({ type }) {
  switch (type) {
    case 'ganesh':
      return (
        <ArchBackdrop fillColor="#F4E6CB">
          {/* Hanging mango-leaf & marigold toran */}
          <path d="M 24 50 Q 120 72, 216 50" stroke="#3D684A" strokeWidth="1.6" fill="none" />
          {[56, 88, 120, 152, 184].map((cx) => (
            <g key={cx}>
              <circle cx={cx} cy={cx === 120 ? 61 : cx === 88 || cx === 152 ? 59 : 55} r="5" fill="#D5A642" stroke="#702632" strokeWidth="1" />
              <circle cx={cx} cy={(cx === 120 ? 61 : cx === 88 || cx === 152 ? 59 : 55) + 9} r="3.5" fill="#C77752" stroke="#702632" strokeWidth="0.9" />
            </g>
          ))}
          {/* Sacred Kalash & Diya */}
          <circle cx="120" cy="108" r="22" fill="#FFF8E9" stroke="#D5A642" strokeWidth="1.2" strokeDasharray="3 3" />
          <path d="M 104 128 C 104 112, 136 112, 136 128 L 130 140 L 110 140 Z" fill="#C77752" stroke="#702632" strokeWidth="1.3" />
          <ellipse cx="120" cy="113" rx="10" ry="4" fill="#D5A642" stroke="#702632" strokeWidth="1.1" />
          <path d="M 120 96 C 115 103, 117 109, 120 110 C 123 109, 125 103, 120 96 Z" fill="#A83D3D" stroke="#702632" strokeWidth="0.9" />
          {/* Flanking brass diyas */}
          <ellipse cx="64" cy="134" rx="12" ry="6" fill="#D5A642" stroke="#702632" strokeWidth="1.1" />
          <ellipse cx="176" cy="134" rx="12" ry="6" fill="#D5A642" stroke="#702632" strokeWidth="1.1" />
        </ArchBackdrop>
      );

    case 'haldi':
      return (
        <ArchBackdrop fillColor="#F4E6CB">
          {/* Hanging marigold strings */}
          {[48, 84, 120, 156, 192].map((x, idx) => {
            const len = idx % 2 === 0 ? 66 : 56;
            return (
              <g key={x}>
                <line x1={x} y1="26" x2={x} y2={len} stroke="#702632" strokeWidth="1.1" />
                <circle cx={x} cy={len - 12} r="5.5" fill="#D5A642" stroke="#702632" strokeWidth="1.1" />
                <circle cx={x} cy={len} r="6.5" fill="#C77752" stroke="#702632" strokeWidth="1.1" />
                <circle cx={x} cy={len + 12} r="5" fill="#F9EED8" stroke="#702632" strokeWidth="1" />
              </g>
            );
          })}
          {/* Brass Haldi Urli Bowl & Cushions */}
          <ellipse cx="52" cy="126" rx="13" ry="12" fill="#C77752" stroke="#702632" strokeWidth="1.2" />
          <ellipse cx="188" cy="126" rx="13" ry="12" fill="#C77752" stroke="#702632" strokeWidth="1.2" />
          <path d="M 78 122 C 84 142, 156 142, 162 122 Z" fill="#D5A642" stroke="#702632" strokeWidth="1.3" />
          <ellipse cx="120" cy="122" rx="42" ry="7" fill="#F1DFB9" stroke="#702632" strokeWidth="1.2" />
          <circle cx="104" cy="121" r="4" fill="#D5A642" stroke="#702632" strokeWidth="0.9" />
          <circle cx="120" cy="120" r="4.5" fill="#A83D3D" stroke="#702632" strokeWidth="0.9" />
          <circle cx="136" cy="121" r="4" fill="#D5A642" stroke="#702632" strokeWidth="0.9" />
        </ArchBackdrop>
      );

    case 'grahshanti':
      return (
        <ArchBackdrop fillColor="#D7E0D7">
          {/* Botanical inner curves */}
          <path d="M 38 112 Q 36 72, 66 56" stroke="#3D684A" strokeWidth="1.4" fill="none" />
          <path d="M 202 112 Q 204 72, 174 56" stroke="#3D684A" strokeWidth="1.4" fill="none" />
          {/* Lotus Mandala Medallion */}
          <circle cx="120" cy="74" r="28" fill="#F9EED8" stroke="#702632" strokeWidth="1.1" strokeDasharray="3 3" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <ellipse
              key={deg}
              cx="120"
              cy="58"
              rx="4.5"
              ry="11"
              fill={deg % 90 === 0 ? '#3D684A' : '#D5A642'}
              fillOpacity="0.65"
              stroke="#702632"
              strokeWidth="0.9"
              transform={`rotate(${deg} 120 74)`}
            />
          ))}
          <circle cx="120" cy="74" r="6" fill="#C77752" stroke="#702632" strokeWidth="1" />
          {/* Bolster Seat */}
          <rect x="64" y="122" width="112" height="14" rx="5" fill="#C77752" stroke="#702632" strokeWidth="1.2" />
          <circle cx="66" cy="120" r="9" fill="#D5A642" stroke="#702632" strokeWidth="1.2" />
          <circle cx="174" cy="120" r="9" fill="#D5A642" stroke="#702632" strokeWidth="1.2" />
        </ArchBackdrop>
      );

    case 'dinner':
      return (
        <ArchBackdrop fillColor="#EFE0D0">
          {/* Festive Lantern String */}
          <path d="M 26 44 Q 120 66, 214 44" stroke="#D5A642" strokeWidth="1.5" fill="none" />
          {[56, 98, 142, 184].map((x) => (
            <g key={x}>
              <rect x={x - 7} y="52" width="14" height="18" rx="3" fill="#D5A642" stroke="#702632" strokeWidth="1.1" />
              <circle cx={x} cy="61" r="2.5" fill="#FFF8E9" />
            </g>
          ))}
          {/* Royal Thali & Goblets */}
          <ellipse cx="120" cy="126" rx="48" ry="12" fill="#D5A642" stroke="#702632" strokeWidth="1.3" />
          <ellipse cx="120" cy="125" rx="34" ry="8" fill="#FFF8E9" stroke="#702632" strokeWidth="1" />
          {[98, 120, 142].map((bx, i) => (
            <circle key={bx} cx={bx} cy={124} r="6" fill={i === 1 ? '#A83D3D' : '#C77752'} stroke="#702632" strokeWidth="1" />
          ))}
          <path d="M 52 134 L 62 134 L 59 116 L 55 116 Z" fill="#C77752" stroke="#702632" strokeWidth="1.1" />
          <path d="M 178 134 L 188 134 L 185 116 L 181 116 Z" fill="#C77752" stroke="#702632" strokeWidth="1.1" />
        </ArchBackdrop>
      );

    case 'sangeet':
      return (
        <ArchBackdrop fillColor="#E6D5D7">
          {/* Fairylights */}
          <path d="M 24 44 Q 120 62, 216 44" stroke="#D5A642" strokeWidth="1.4" fill="none" />
          {[52, 86, 120, 154, 188].map((x, idx) => (
            <rect
              key={x}
              x={x - 5}
              y={idx === 2 ? 53 : idx === 1 || idx === 3 ? 51 : 47}
              width="10"
              height="14"
              rx="2.5"
              fill="#D5A642"
              stroke="#702632"
              strokeWidth="1.1"
            />
          ))}
          {/* Sitar / Veena */}
          <g transform="rotate(-24 78 108)">
            <rect x="74" y="72" width="7" height="36" rx="2" fill="#D5A642" stroke="#702632" strokeWidth="1.1" />
            <ellipse cx="77.5" cy="118" rx="14" ry="17" fill="#C77752" stroke="#702632" strokeWidth="1.2" />
            <circle cx="77.5" cy="116" r="4.5" fill="#F9EED8" stroke="#702632" strokeWidth="1" />
          </g>
          {/* Music Note */}
          <path d="M 122 86 L 122 104 M 122 86 L 134 83 L 134 101" stroke="#702632" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="118" cy="105" r="4" fill="#702632" />
          <circle cx="130" cy="102" r="4" fill="#702632" />
          {/* Dholak */}
          <g transform="rotate(14 168 118)">
            <ellipse cx="168" cy="118" rx="22" ry="12" fill="#A83D3D" stroke="#702632" strokeWidth="1.2" />
            <line x1="156" y1="108" x2="152" y2="128" stroke="#D5A642" strokeWidth="1.2" />
            <line x1="168" y1="106" x2="164" y2="130" stroke="#D5A642" strokeWidth="1.2" />
            <line x1="180" y1="108" x2="176" y2="128" stroke="#D5A642" strokeWidth="1.2" />
          </g>
        </ArchBackdrop>
      );

    case 'wedding':
    default:
      return (
        <ArchBackdrop fillColor="#EBD6D8">
          {/* Mandap Pillars & Toran */}
          <rect x="44" y="48" width="9" height="96" fill="#C77752" stroke="#702632" strokeWidth="1.2" />
          <rect x="187" y="48" width="9" height="96" fill="#C77752" stroke="#702632" strokeWidth="1.2" />
          <path d="M 53 56 Q 120 78, 187 56" stroke="#A83D3D" strokeWidth="2.2" fill="none" />
          <path d="M 53 62 Q 120 84, 187 62" stroke="#D5A642" strokeWidth="1.6" strokeDasharray="4 3" fill="none" />
          {/* Twin Varmala Garlands */}
          <ellipse cx="104" cy="96" rx="12" ry="17" stroke="#A83D3D" strokeWidth="2.4" fill="none" />
          <ellipse cx="136" cy="96" rx="12" ry="17" stroke="#D5A642" strokeWidth="2.4" fill="none" />
          {/* Sacred Havan Kund */}
          <path d="M 96 140 L 144 140 L 138 128 L 102 128 Z" fill="#C77752" stroke="#702632" strokeWidth="1.2" />
          <path d="M 120 112 C 113 121, 115 127, 120 128 C 125 127, 127 121, 120 112 Z" fill="#D5A642" stroke="#A83D3D" strokeWidth="1" />
        </ArchBackdrop>
      );
  }
}

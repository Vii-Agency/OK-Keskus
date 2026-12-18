import { m, AnimatePresence } from 'framer-motion';

// Hoone lõikevaade (vaateava 640 × 470). Iga tsoon on ala, mida skaneeritakse.
export const VIEW = { w: 640, h: 470 };

export const ZONES = {
  norkvool: { x: 92, y: 392, w: 456, h: 58, hot: [236, 421] },
  tuli: { x: 92, y: 92, w: 80, h: 298, hot: [132, 236] },
  seadmed: { x: 372, y: 34, w: 134, h: 58, hot: [438, 62] },
  too: { x: 174, y: 192, w: 374, h: 98, hot: [372, 252] },
};

const stroke = '#2A4270';
const line = '#4CC48A';

function Desk({ x, y }) {
  return (
    <g>
      <rect x={x} y={y} width="44" height="4" rx="1" fill={stroke} />
      <rect x={x + 4} y={y + 4} width="2.5" height="22" fill={stroke} />
      <rect x={x + 37.5} y={y + 4} width="2.5" height="22" fill={stroke} />
      <rect x={x + 14} y={y - 18} width="18" height="13" rx="1.5" fill="none" stroke={line} strokeOpacity=".55" />
      <rect x={x + 21.5} y={y - 5} width="3" height="5" fill={stroke} />
    </g>
  );
}

function Detector({ x, y }) {
  return (
    <g>
      <rect x={x - 6} y={y} width="12" height="3" rx="1" fill={stroke} />
      <circle cx={x} cy={y + 6} r="3.5" fill="none" stroke={line} strokeOpacity=".6" />
    </g>
  );
}

export default function DemoBuilding({ selected, phase, done, reduced }) {
  return (
    <svg viewBox={`0 0 ${VIEW.w} ${VIEW.h}`} className="h-full w-full" role="img" aria-labelledby="demo-svg-title">
      <title id="demo-svg-title">Hoone lõikevaade nelja kontrollpunktiga: nõrkvoolusüsteemid, tuleohutus, tehnilised seadmed ja töökeskkond.</title>
      <defs>
        <pattern id="demo-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke={stroke} strokeWidth="1" />
        </pattern>
        <linearGradient id="demo-scanbeam" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#2FA86F" stopOpacity="0" />
          <stop offset="100%" stopColor="#2FA86F" stopOpacity="0.45" />
        </linearGradient>
        <filter id="demo-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2.5" />
        </filter>
      </defs>

      {/* Mõõtjooned */}
      <g stroke={line} strokeOpacity=".35" strokeWidth="1" fill="none">
        <path d="M60 92v298M55 92h10M55 390h10" />
        <path d="M92 465h456M92 460v10M548 460v10" />
      </g>
      <g fontFamily="JetBrains Mono, monospace" fontSize="9" fill="#8EDDB5" fillOpacity=".55" letterSpacing="1">
        <text x="44" y="245" transform="rotate(-90 44 245)" textAnchor="middle">
          LÕIGE A–A
        </text>
        <text x="566" y="148">3. KORRUS</text>
        <text x="566" y="248">2. KORRUS</text>
        <text x="566" y="348">1. KORRUS</text>
        <text x="566" y="426">KELDER</text>
      </g>

      {/* Maapind */}
      <line x1="20" y1="390" x2="620" y2="390" stroke={line} strokeOpacity=".5" strokeWidth="1.2" />
      <rect x="20" y="391" width="72" height="70" fill="url(#demo-hatch)" opacity=".6" />
      <rect x="548" y="391" width="72" height="70" fill="url(#demo-hatch)" opacity=".6" />

      {/* Hoone kest */}
      <rect x="90" y="90" width="460" height="362" fill="#0E1C36" stroke={line} strokeOpacity=".7" strokeWidth="2" />
      {/* Vahelaed */}
      {[190, 290, 390].map((y) => (
        <rect key={y} x="90" y={y - 2} width="460" height="4" fill="#1B3156" />
      ))}
      {/* Trepikoja sein */}
      <line x1="172" y1="90" x2="172" y2="390" stroke={stroke} strokeWidth="2" />
      {/* Trepid */}
      <g stroke={stroke} strokeWidth="1.5" fill="none">
        {[110, 210, 310].map((y) => (
          <path key={y} d={`M98 ${y + 76} l12 0 l0 -10 l12 0 l0 -10 l12 0 l0 -10 l12 0 l0 -10 l12 0 l0 -10 l10 0`} />
        ))}
      </g>
      {/* Uksed ja evakuatsioonimärgid */}
      {[190, 290, 390].map((y) => (
        <g key={y}>
          <rect x="174" y={y - 48} width="5" height="44" fill={stroke} />
          <rect x="183" y={y - 66} width="22" height="9" rx="1.5" fill="#22C55E" fillOpacity=".75" />
          <path d={`M188 ${y - 61.5}h8m-3 -2.5l3 2.5-3 2.5`} stroke="#0B1830" strokeWidth="1.3" fill="none" />
        </g>
      ))}
      {/* Tulekustuti */}
      <g>
        <rect x="150" y="352" width="9" height="20" rx="3" fill="#ef4444" fillOpacity=".55" />
        <rect x="152.5" y="348" width="4" height="5" fill={stroke} />
      </g>
      {/* Andurid lagedes */}
      {[260, 380, 500].map((x) => [92, 192, 292].map((y) => <Detector key={`${x}-${y}`} x={x} y={y + 2} />))}

      {/* 3. korrus – laoriiulid */}
      <g stroke={stroke} strokeWidth="2" fill="none">
        {[200, 300, 400].map((x) => (
          <g key={x}>
            <path d={`M${x} 186V120M${x + 70} 186V120`} />
            <path d={`M${x} 140h70M${x} 163h70`} />
          </g>
        ))}
      </g>
      <g fill="#1B3156">
        {[208, 236, 308, 336, 352, 408, 436].map((x, i) => (
          <rect key={x} x={x} y={i % 2 ? 147 : 126} width="18" height={i % 2 ? 14 : 12} rx="1" />
        ))}
      </g>

      {/* 2. korrus – kontor */}
      <Desk x={200} y={262} />
      <Desk x={290} y={262} />
      <Desk x={380} y={262} />
      <Desk x={470} y={262} />
      {/* Valgustid */}
      {[245, 335, 425, 515].map((x) => (
        <rect key={x} x={x - 14} y="196" width="28" height="3" rx="1.5" fill="#8EDDB5" fillOpacity=".45" />
      ))}

      {/* 1. korrus – töökoda / masinad */}
      <g>
        <rect x="210" y="330" width="80" height="56" rx="4" fill="#132546" stroke={stroke} strokeWidth="1.5" />
        <circle cx="250" cy="352" r="12" fill="none" stroke={line} strokeOpacity=".5" />
        <rect x="320" y="342" width="110" height="44" rx="4" fill="#132546" stroke={stroke} strokeWidth="1.5" />
        <path d="M330 342v-30h40" stroke={stroke} strokeWidth="1.5" fill="none" />
        <rect x="460" y="320" width="60" height="66" rx="4" fill="#132546" stroke={stroke} strokeWidth="1.5" />
        <path d="M470 335h40M470 345h40" stroke={line} strokeOpacity=".4" />
      </g>

      {/* Kelder – tehnoruum (valvekeskus) */}
      <g>
        <rect x="214" y="400" width="44" height="44" rx="2" fill="#132546" stroke={line} strokeOpacity=".7" strokeWidth="1.5" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={220 + i * 9.5} y="408" width="6" height="12" rx="1" fill={line} fillOpacity=".45" />
        ))}
        <circle cx="236" cy="431" r="4" fill="#22C55E" fillOpacity=".8" />
        <path d="M258 422h50v-26h60" stroke={line} strokeOpacity=".45" strokeWidth="1.5" fill="none" strokeDasharray="4 3" />
        <rect x="380" y="404" width="70" height="40" rx="3" fill="#132546" stroke={stroke} strokeWidth="1.5" />
        <circle cx="400" cy="424" r="10" fill="none" stroke={stroke} strokeWidth="1.5" />
        <circle cx="430" cy="424" r="10" fill="none" stroke={stroke} strokeWidth="1.5" />
      </g>

      {/* Videovalvekaamerad */}
      {[
        [520, 397],
        [536, 296],
        [186, 196],
      ].map(([x, y]) => (
        <g key={`cam-${x}`} transform={`translate(${x} ${y})`}>
          <rect x="-1" y="0" width="2" height="5" fill={stroke} />
          <rect x="-12" y="4" width="16" height="8" rx="2" fill="#132546" stroke={line} strokeOpacity=".7" />
          <circle cx="-12" cy="8" r="1.8" fill="#22C55E" fillOpacity=".8" />
        </g>
      ))}

      {/* Katus – ventilatsiooniseade */}
      <g>
        <rect x="380" y="50" width="118" height="40" rx="3" fill="#132546" stroke={line} strokeOpacity=".7" strokeWidth="1.5" />
        <circle cx="408" cy="70" r="12" fill="none" stroke={line} strokeOpacity=".6" />
        <path d="M408 58v24M396 70h24" stroke={line} strokeOpacity=".4" />
        <path d="M440 60h46M440 70h46M440 80h46" stroke={stroke} strokeWidth="1.5" />
        <path d="M380 90v-0M372 90h134" stroke={line} strokeOpacity=".5" />
        <path d="M120 90V64h20v26" fill="#132546" stroke={stroke} strokeWidth="1.5" />
        <path d="M300 90V76M300 76h40" stroke={stroke} strokeWidth="1.5" fill="none" />
      </g>

      {/* Kontrollitud tsoonid */}
      {Object.entries(ZONES).map(([id, z]) =>
        done.has(id) ? (
          <rect
            key={`d-${id}`}
            x={z.x}
            y={z.y}
            width={z.w}
            height={z.h}
            fill="rgba(34,197,94,0.07)"
            stroke="#22C55E"
            strokeOpacity={selected === id ? 0.9 : 0.4}
            strokeWidth="1.5"
            strokeDasharray={selected === id ? '0' : '4 4'}
          />
        ) : null,
      )}

      {/* Valitud tsooni skaneerimine */}
      <AnimatePresence>
        {selected && (
          <m.g key={`sel-${selected}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {(() => {
              const z = ZONES[selected];
              return (
                <>
                  <rect
                    x={z.x}
                    y={z.y}
                    width={z.w}
                    height={z.h}
                    fill={phase === 'scan' ? 'rgba(47,168,111,0.10)' : 'transparent'}
                    stroke={phase === 'scan' ? '#2FA86F' : 'transparent'}
                    strokeWidth="1.5"
                  />
                  {/* nurgamärgid */}
                  <g stroke={phase === 'scan' ? '#8EDDB5' : '#22C55E'} strokeWidth="2.5" fill="none" strokeLinecap="round">
                    <path d={`M${z.x - 6} ${z.y + 10}v-16h16`} />
                    <path d={`M${z.x + z.w + 6} ${z.y + 10}v-16h-16`} />
                    <path d={`M${z.x - 6} ${z.y + z.h - 10}v16h16`} />
                    <path d={`M${z.x + z.w + 6} ${z.y + z.h - 10}v16h-16`} />
                  </g>
                  {phase === 'scan' && !reduced && (
                    <m.g
                      initial={{ x: 0 }}
                      animate={{ x: z.w }}
                      transition={{ duration: 1.7, ease: [0.45, 0, 0.55, 1] }}
                    >
                      <rect x={z.x - 50} y={z.y} width="50" height={z.h} fill="url(#demo-scanbeam)" />
                      <rect x={z.x - 1.5} y={z.y - 8} width="3" height={z.h + 16} fill="#8EDDB5" filter="url(#demo-glow)" />
                      <rect x={z.x - 0.5} y={z.y - 8} width="1" height={z.h + 16} fill="#fff" />
                    </m.g>
                  )}
                </>
              );
            })()}
          </m.g>
        )}
      </AnimatePresence>
    </svg>
  );
}

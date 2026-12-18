import { useEffect, useMemo, useRef, useState } from 'react';
import { m, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';
import { ISO, iso, box, faceLeft, faceRight, pts, toPercent } from './isometric.js';
import { heroCheckpoints } from '../data/content.js';
import { usePrefersReducedMotion, useInViewport, useFinePointer } from './hooks.js';

const SCAN_MS = 5600; // skaneerimisjoone läbimise aeg
const CHECK_MS = 800; // ühe kontrollpunkti „kontrollimise“ kestus
const HOLD_MS = 3400; // tulemuse näitamise aeg enne uut tsüklit
const SCAN_TOP = 8;
const SCAN_BOTTOM = 440;

// ── Stseeni geomeetria ───────────────────────────────────────
const hall = box(0, 0, 0, 7, 4, 3.4);
const annex = box(0, 4, 0, 5, 2.2, 2);
const tower = box(7.2, 0.4, 0, 2.2, 2.2, 6);
const roofA = box(1, 0.6, 3.4, 1.3, 0.9, 0.55);
const roofB = box(4.2, 1.6, 3.4, 1.8, 1.1, 0.45);
const vent = box(7.7, 0.9, 6, 1.2, 1.2, 0.55);
const cabinet = box(1.2, 6.2, 0, 0.9, 0.35, 1.6);

const hallWindows = Array.from({ length: 6 }, (_, i) => faceLeft(4, 0.35 + i * 1.1, 2.35, 0.75, 0.6));
const hallSideWindows = Array.from({ length: 3 }, (_, i) => faceRight(7, 0.35 + i * 1.2, 0.6, 0.8, 2.1));
const annexWindows = [faceLeft(6.2, 2.6, 0.7, 0.7, 0.8), faceLeft(6.2, 4.15, 0.7, 0.55, 0.8)];
const exitDoor = faceLeft(6.2, 3.55, 0, 0.7, 1.35);
const exitSign = faceLeft(6.2, 3.6, 1.5, 0.6, 0.22);
const towerSlits = Array.from({ length: 4 }, (_, i) => faceRight(9.4, 0.7, 0.8 + i * 1.3, 1.6, 0.55));
const towerFront = Array.from({ length: 4 }, (_, i) => faceLeft(2.6, 7.5, 0.8 + i * 1.3, 1.6, 0.55));

// Silindriline surveanum
const TANK = { x: 11.2, y: 5, r: 1.05, h: 2.6 };
const tank = (() => {
  const [cx, by] = iso(TANK.x, TANK.y, 0);
  const [, ty] = iso(TANK.x, TANK.y, TANK.h);
  const rx = 1.2247 * TANK.r * ISO.scale;
  const ry = 0.7071 * TANK.r * ISO.scale;
  return {
    body: `M${cx - rx},${ty} L${cx - rx},${by} A${rx},${ry} 0 0 0 ${cx + rx},${by} L${cx + rx},${ty} Z`,
    cx,
    ty,
    rx,
    ry,
    bands: [0.7, 1.6].map((z) => {
      const [, yy] = iso(TANK.x, TANK.y, z);
      return `M${cx - rx},${yy} A${rx},${ry} 0 0 0 ${cx + rx},${yy}`;
    }),
  };
})();

const pipe = pts([
  [10.3, 4.2, 1.9],
  [10.3, 1.5, 1.9],
  [9.4, 1.5, 1.9],
]);
const pipe2 = pts([
  [10.6, 4.1, 1.2],
  [10.6, 1.9, 1.2],
  [9.4, 1.9, 1.2],
]);
const antenna = [iso(8.95, 0.75, 6), iso(8.95, 0.75, 7.4)];

const GRID = (() => {
  const lines = [];
  for (let x = -0.5; x <= 12.5; x += 1) lines.push([iso(x, -0.5, 0), iso(x, 7.5, 0)]);
  for (let y = -0.5; y <= 7.5; y += 1) lines.push([iso(-0.5, y, 0), iso(12.5, y, 0)]);
  return lines;
})();

const plate = pts([
  [-0.5, -0.5, 0],
  [12.5, -0.5, 0],
  [12.5, 7.5, 0],
  [-0.5, 7.5, 0],
]);

// Kontrollpunktid koos ekraanipositsiooni ja käivitusajaga
const CHECKPOINTS = heroCheckpoints.map((cp) => {
  const pos = toPercent(...cp.at);
  const trigger = ((pos.py - SCAN_TOP) / (SCAN_BOTTOM - SCAN_TOP)) * SCAN_MS;
  return { ...cp, ...pos, trigger };
});
// Ühendusjooned skaneerimise järjekorras
const ORDERED = [...CHECKPOINTS].sort((a, b) => a.trigger - b.trigger);
const LAST_DONE = ORDERED[ORDERED.length - 1].trigger + CHECK_MS;

function statusAt(t, cp) {
  if (t < cp.trigger) return 'idle';
  if (t < cp.trigger + CHECK_MS) return 'scan';
  return 'ok';
}

// ── Hoonete joonistus ────────────────────────────────────────
function Solid({ b, scanned }) {
  if (scanned) {
    return (
      <g fill="rgba(47,168,111,0.10)" stroke="#4CC48A" strokeWidth="1" strokeLinejoin="round">
        <polygon points={b.right} />
        <polygon points={b.left} />
        <polygon points={b.top} fill="rgba(47,168,111,0.16)" />
      </g>
    );
  }
  return (
    <g stroke="#2A4270" strokeWidth="1" strokeLinejoin="round">
      <polygon points={b.right} fill="#0E1C36" />
      <polygon points={b.left} fill="#132546" />
      <polygon points={b.top} fill="#1B3156" />
    </g>
  );
}

function Scene({ scanned = false }) {
  const win = scanned ? 'rgba(142,221,181,0.55)' : 'rgba(76,196,138,0.18)';
  const edge = scanned ? '#4CC48A' : '#2A4270';
  return (
    <g>
      <Solid b={hall} scanned={scanned} />
      {hallWindows.map((p, i) => (
        <polygon key={`hw${i}`} points={p} fill={win} />
      ))}
      {hallSideWindows.map((p, i) => (
        <polygon key={`hs${i}`} points={p} fill={win} opacity="0.8" />
      ))}
      <Solid b={roofA} scanned={scanned} />
      <Solid b={roofB} scanned={scanned} />
      <Solid b={annex} scanned={scanned} />
      {annexWindows.map((p, i) => (
        <polygon key={`aw${i}`} points={p} fill={win} />
      ))}
      <polygon points={exitDoor} fill={scanned ? 'rgba(47,168,111,0.25)' : '#0B1830'} stroke={edge} strokeWidth="1" />
      <polygon points={exitSign} fill={scanned ? '#22C55E' : 'rgba(34,197,94,0.45)'} />
      <Solid b={cabinet} scanned={scanned} />
      <Solid b={tower} scanned={scanned} />
      {towerSlits.map((p, i) => (
        <polygon key={`ts${i}`} points={p} fill={win} opacity="0.85" />
      ))}
      {towerFront.map((p, i) => (
        <polygon key={`tf${i}`} points={p} fill={win} />
      ))}
      <Solid b={vent} scanned={scanned} />
      <line
        x1={antenna[0][0]}
        y1={antenna[0][1]}
        x2={antenna[1][0]}
        y2={antenna[1][1]}
        stroke={edge}
        strokeWidth="1.5"
      />
      <polyline points={pipe} fill="none" stroke={scanned ? '#4CC48A' : '#2A4270'} strokeWidth="5" strokeLinejoin="round" />
      <polyline points={pipe} fill="none" stroke={scanned ? '#0B1830' : '#132546'} strokeWidth="2.5" strokeLinejoin="round" />
      <polyline points={pipe2} fill="none" stroke={scanned ? '#4CC48A' : '#2A4270'} strokeWidth="4" strokeLinejoin="round" />
      <polyline points={pipe2} fill="none" stroke={scanned ? '#0B1830' : '#132546'} strokeWidth="2" strokeLinejoin="round" />
      <path d={tank.body} fill={scanned ? 'rgba(47,168,111,0.12)' : '#132546'} stroke={edge} strokeWidth="1" />
      {tank.bands.map((d, i) => (
        <path key={`tb${i}`} d={d} fill="none" stroke={edge} strokeWidth="1" opacity="0.8" />
      ))}
      <ellipse
        cx={tank.cx}
        cy={tank.ty}
        rx={tank.rx}
        ry={tank.ry}
        fill={scanned ? 'rgba(47,168,111,0.2)' : '#1B3156'}
        stroke={edge}
        strokeWidth="1"
      />
    </g>
  );
}

// ── Põhikomponent ────────────────────────────────────────────
export default function HeroGraphic() {
  const reduced = usePrefersReducedMotion();
  const finePointer = useFinePointer();
  const [wrapRef, inView] = useInViewport({ rootMargin: '80px' });

  const [statuses, setStatuses] = useState(() => CHECKPOINTS.map(() => 'idle'));
  const [complete, setComplete] = useState(false);
  const [active, setActive] = useState(null); // hiirega / klaviatuuriga valitud punkt
  const [manual, setManual] = useState(() => new Set());

  const scanRef = useRef(null);
  const clipRef = useRef(null);
  const progressRef = useRef(null);
  const elapsed = useRef(0);

  // Animatsioonitsükkel: kirjutab skaneerimisjoone asukoha otse DOM-i ja
  // uuendab Reacti olekut ainult siis, kui mõne punkti olek muutub.
  useEffect(() => {
    if (reduced) {
      setStatuses(CHECKPOINTS.map(() => 'ok'));
      setComplete(true);
      if (progressRef.current) progressRef.current.textContent = '100%';
      return undefined;
    }
    if (!inView) return undefined;

    let raf;
    let last = performance.now();
    let lastKey = '';
    const total = SCAN_MS + HOLD_MS + 600;

    const tick = (now) => {
      const dt = Math.min(now - last, 64);
      last = now;
      if (!document.hidden) elapsed.current += dt;
      let t = elapsed.current;
      if (t > total) {
        elapsed.current = 0;
        t = 0;
        setManual(new Set());
      }

      const p = Math.min(t / SCAN_MS, 1);
      const y = SCAN_TOP + (SCAN_BOTTOM - SCAN_TOP) * p;
      const fading = t > SCAN_MS + HOLD_MS;
      if (scanRef.current) {
        scanRef.current.setAttribute('transform', `translate(0 ${y.toFixed(1)})`);
        scanRef.current.style.opacity = p >= 1 ? '0' : '1';
      }
      if (clipRef.current) {
        clipRef.current.setAttribute('height', fading ? '0' : y.toFixed(1));
      }
      if (progressRef.current) {
        progressRef.current.textContent = `${Math.round(Math.min(t / LAST_DONE, 1) * 100)}%`;
      }

      const next = fading ? CHECKPOINTS.map(() => 'idle') : CHECKPOINTS.map((cp) => statusAt(t, cp));
      const done = !fading && t >= LAST_DONE;
      const key = next.join() + done;
      if (key !== lastKey) {
        lastKey = key;
        setStatuses(next);
        setComplete(done);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduced, inView]);

  // Kerge 3D-kalle hiire liikumisel
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, { stiffness: 120, damping: 20 });
  const rotateY = useSpring(ry, { stiffness: 120, damping: 20 });
  const tilt = finePointer && !reduced;

  const onMove = (e) => {
    if (!tilt) return;
    const r = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    ry.set(nx * 7);
    rx.set(-ny * 5);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
    setActive(null);
  };

  const activate = (id) => {
    setActive(id);
    setManual((prev) => (prev.has(id) ? prev : new Set(prev).add(id)));
  };

  const effective = statuses.map((s, i) => (manual.has(CHECKPOINTS[i].id) && s === 'idle' ? 'ok' : s));
  const okCount = effective.filter((s) => s === 'ok').length;

  return (
    <div ref={wrapRef} className="relative w-full" style={{ perspective: 1400 }}>
      <m.div
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative w-full"
      >
        <div className="relative w-full" style={{ aspectRatio: `${ISO.width} / ${ISO.height}` }}>
          <svg
            viewBox={`0 0 ${ISO.width} ${ISO.height}`}
            className="absolute inset-0 h-full w-full overflow-visible"
            role="img"
            aria-labelledby="hero-graphic-title"
          >
            <title id="hero-graphic-title">
              Illustratsioon: tööstushoone digitaalne ohutuskontroll, kus skaneerimisjoon kontrollib järjest viit
              kontrollpunkti.
            </title>
            <defs>
              <radialGradient id="hg-plate" cx="50%" cy="45%" r="60%">
                <stop offset="0%" stopColor="#2FA86F" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#2FA86F" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="hg-scan" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2FA86F" stopOpacity="0" />
                <stop offset="100%" stopColor="#2FA86F" stopOpacity="0.28" />
              </linearGradient>
              <linearGradient id="hg-scanline" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#8EDDB5" stopOpacity="0" />
                <stop offset="20%" stopColor="#8EDDB5" stopOpacity="0.9" />
                <stop offset="80%" stopColor="#8EDDB5" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#8EDDB5" stopOpacity="0" />
              </linearGradient>
              <mask id="hg-gridmask">
                <polygon points={plate} fill="url(#hg-fade)" />
              </mask>
              <radialGradient id="hg-fade" cx="50%" cy="50%" r="55%">
                <stop offset="30%" stopColor="#fff" stopOpacity="1" />
                <stop offset="100%" stopColor="#fff" stopOpacity="0" />
              </radialGradient>
              <clipPath id="hg-scanned">
                <rect ref={clipRef} x="0" y="0" width={ISO.width} height={reduced ? ISO.height : 0} />
              </clipPath>
              <filter id="hg-glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="3" />
              </filter>
            </defs>

            {/* Põrand ja ruudustik */}
            <polygon points={plate} fill="url(#hg-plate)" />
            <g mask="url(#hg-gridmask)" stroke="#2A4270" strokeWidth="0.7">
              {GRID.map(([a, b], i) => (
                <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />
              ))}
            </g>

            {/* Hoone: põhikiht ja skaneeritud kiht */}
            <Scene />
            <g clipPath="url(#hg-scanned)">
              <Scene scanned />
            </g>

            {/* Kontrollpunkte ühendavad jooned */}
            <g fill="none" strokeWidth="1.2">
              {ORDERED.slice(1).map((cp, i) => {
                const prev = ORDERED[i];
                const a = effective[CHECKPOINTS.indexOf(prev)] === 'ok';
                const b = effective[CHECKPOINTS.indexOf(cp)] !== 'idle';
                const on = a && b;
                return (
                  <line
                    key={cp.id}
                    x1={prev.px}
                    y1={prev.py}
                    x2={cp.px}
                    y2={cp.py}
                    stroke={complete ? '#22C55E' : '#4CC48A'}
                    strokeDasharray="3 5"
                    className={on && !reduced ? 'animate-dash' : ''}
                    style={{ opacity: on ? 0.75 : 0.12, transition: 'opacity .5s, stroke .6s' }}
                  />
                );
              })}
            </g>

            {/* Skaneerimisjoon */}
            {!reduced && (
              <g ref={scanRef} transform={`translate(0 ${SCAN_TOP})`}>
                <rect x="10" y="-70" width="580" height="70" fill="url(#hg-scan)" />
                <rect x="10" y="-1.5" width="580" height="3" fill="url(#hg-scanline)" filter="url(#hg-glow)" />
                <rect x="10" y="-0.5" width="580" height="1" fill="url(#hg-scanline)" />
              </g>
            )}
          </svg>

          {/* Interaktiivsed kontrollpunktid (HTML-kiht ligipääsetavuse jaoks) */}
          {CHECKPOINTS.map((cp, i) => {
            const s = effective[i];
            const isActive = active === cp.id;
            const flip = parseFloat(cp.left) > 58;
            return (
              <div key={cp.id} className="absolute" style={{ left: cp.left, top: cp.top, zIndex: isActive ? 20 : 10 }}>
                <button
                  type="button"
                  aria-label={`${cp.code} ${cp.label}: ${s === 'ok' ? 'kontrollitud' : s === 'scan' ? 'kontrollimisel' : 'ootel'}`}
                  aria-expanded={isActive}
                  onPointerEnter={() => activate(cp.id)}
                  onFocus={() => activate(cp.id)}
                  onBlur={() => setActive((a) => (a === cp.id ? null : a))}
                  onClick={() => (isActive ? setActive(null) : activate(cp.id))}
                  className="group relative -ml-[18px] -mt-[18px] flex h-9 w-9 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  {s === 'scan' && !reduced && (
                    <span className="absolute inset-0 animate-ping rounded-full bg-brand-400/50" aria-hidden="true" />
                  )}
                  {s === 'ok' && !reduced && (
                    <span className="absolute inset-1 rounded-full bg-safe/25 animate-pulse-soft" aria-hidden="true" />
                  )}
                  <span
                    aria-hidden="true"
                    className={[
                      'relative flex h-[18px] w-[18px] items-center justify-center rounded-full border transition-all duration-500',
                      s === 'ok'
                        ? 'border-safe bg-safe text-navy shadow-[0_0_16px_rgba(34,197,94,0.7)]'
                        : s === 'scan'
                          ? 'border-brand-300 bg-brand text-white shadow-[0_0_18px_rgba(47,168,111,0.9)]'
                          : 'border-brand-400/70 bg-navy-900/80',
                      isActive ? 'scale-125' : 'group-hover:scale-110',
                    ].join(' ')}
                  >
                    {s === 'ok' ? (
                      <Check size={11} strokeWidth={3.5} />
                    ) : (
                      <span className={`h-1.5 w-1.5 rounded-full ${s === 'scan' ? 'bg-white' : 'bg-brand-400'}`} />
                    )}
                  </span>
                </button>

                <AnimatePresence>
                  {isActive && (
                    <m.div
                      role="status"
                      initial={{ opacity: 0, y: 6, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.98 }}
                      transition={{ duration: 0.22 }}
                      className={`pointer-events-none absolute top-1/2 w-52 -translate-y-1/2 rounded-xl border border-white/10 bg-navy-950/90 p-3 text-left shadow-lift backdrop-blur-md ${
                        flip ? 'right-6' : 'left-6'
                      }`}
                    >
                      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-brand-300">
                        <span>{cp.code}</span>
                        <span className={s === 'ok' ? 'text-safe-400' : 'text-brand-300'}>
                          {s === 'ok' ? 'Kontrollitud' : s === 'scan' ? 'Kontrollimisel' : 'Ootel'}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm font-semibold text-white">{cp.label}</p>
                      <p className="mt-0.5 text-xs leading-snug text-slate-300">{cp.note}</p>
                    </m.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}

          {/* Diagnostikapaneel */}
          <div className="absolute bottom-[1%] left-0 hidden w-[40%] max-w-[220px] rounded-xl border border-white/10 bg-navy-950/70 p-3 backdrop-blur-md sm:block">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className={`h-1.5 w-1.5 rounded-full ${complete ? 'bg-safe' : 'bg-brand animate-pulse'}`} />
                Diagnostika
              </span>
              <span ref={progressRef} className="tabular-nums text-brand-300">
                0%
              </span>
            </div>
            <ul className="mt-2.5 space-y-1">
              {ORDERED.map((cp) => {
                const s = effective[CHECKPOINTS.indexOf(cp)];
                return (
                  <li key={cp.id} className="flex items-center justify-between gap-2 font-mono text-[10.5px]">
                    <span className={s === 'idle' ? 'text-slate-500' : 'text-slate-200'}>
                      {cp.code} <span className="text-slate-500">·</span> {cp.label}
                    </span>
                    <span
                      className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors duration-500 ${
                        s === 'ok' ? 'bg-safe' : s === 'scan' ? 'bg-brand' : 'bg-navy-600'
                      }`}
                    />
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Tulemus */}
          <div className="absolute bottom-[1%] right-[2%]" aria-live="polite">
            <AnimatePresence mode="wait">
              {complete ? (
                <m.div
                  key="done"
                  initial={{ opacity: 0, y: 10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-center gap-3 rounded-2xl border border-safe/40 bg-navy-950/85 py-2.5 pl-2.5 pr-4 shadow-[0_10px_40px_-10px_rgba(34,197,94,0.55)] backdrop-blur-md"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-safe text-navy">
                    <Check size={20} strokeWidth={3} />
                  </span>
                  <span className="leading-tight">
                    <span className="block text-sm font-bold text-white">Kontrollitud</span>
                    <span className="block font-mono text-[10.5px] text-slate-400">
                      {okCount}/{CHECKPOINTS.length} kontrollpunkti korras
                    </span>
                  </span>
                </m.div>
              ) : (
                <m.div
                  key="scan"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2.5 rounded-2xl border border-brand/30 bg-navy-950/80 px-4 py-2.5 backdrop-blur-md"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-70" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-300">
                    Kontroll käib · {okCount}/{CHECKPOINTS.length}
                  </span>
                </m.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </m.div>
    </div>
  );
}

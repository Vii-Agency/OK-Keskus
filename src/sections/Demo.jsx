import { useEffect, useRef, useState } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import { Check, Info, RotateCcw, MousePointerClick, ScanLine } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import Reveal from '../components/Reveal.jsx';
import Icon from '../components/Icon.jsx';
import DemoBuilding, { ZONES, VIEW } from '../animations/DemoBuilding.jsx';
import { demo } from '../data/content.js';
import { usePrefersReducedMotion } from '../animations/hooks.js';

const SCAN_MS = 1900;

export default function Demo() {
  const reduced = usePrefersReducedMotion();
  const [selected, setSelected] = useState(null);
  const [phase, setPhase] = useState('idle'); // idle | scan | done
  const [done, setDone] = useState(() => new Set());
  const timer = useRef();

  useEffect(() => () => clearTimeout(timer.current), []);

  const run = (id) => {
    clearTimeout(timer.current);
    setSelected(id);
    if (done.has(id)) {
      setPhase('done');
      return;
    }
    setPhase('scan');
    timer.current = setTimeout(
      () => {
        setPhase('done');
        setDone((prev) => new Set(prev).add(id));
      },
      reduced ? 250 : SCAN_MS,
    );
  };

  const reset = () => {
    clearTimeout(timer.current);
    setSelected(null);
    setPhase('idle');
    setDone(new Set());
  };

  const point = demo.points.find((p) => p.id === selected);
  const allDone = done.size === demo.points.length;

  return (
    <section id="demo" aria-labelledby="demo-pealkiri" className="relative isolate overflow-hidden bg-navy py-24 text-white sm:py-32">
      <div className="bg-blueprint absolute inset-0 -z-10" aria-hidden="true" />
      <div
        className="absolute inset-0 -z-10"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(50% 60% at 30% 50%, rgba(47,168,111,0.14), transparent 70%), linear-gradient(180deg,#0B1830 0%, rgba(11,24,48,0) 18%, rgba(11,24,48,0) 82%, #0B1830 100%)',
        }}
      />

      <div className="container-site">
        <SectionHeading id="demo-pealkiri" dark {...demo} />

        <div className="mt-14 grid gap-6 lg:mt-16 lg:grid-cols-[1.45fr_1fr] lg:gap-8">
          {/* Hoone */}
          <Reveal className="relative rounded-[28px] border border-white/10 bg-navy-950/60 p-3 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.6)] backdrop-blur sm:p-5">
            <div className="flex items-center justify-between px-2 pb-3 font-mono text-[10.5px] uppercase tracking-[0.16em] text-slate-400">
              <span className="flex items-center gap-2">
                <ScanLine size={14} className="text-brand-300" aria-hidden="true" />
                <span className="hidden sm:inline">Objekt ·</span> Näidishoone
              </span>
              <span className="tabular-nums">
                Kontrollitud <span className={allDone ? 'text-safe-400' : 'text-brand-300'}>{done.size}</span>/{demo.points.length}
              </span>
            </div>

            <div className="relative" style={{ aspectRatio: `${VIEW.w} / ${VIEW.h}` }}>
              <DemoBuilding selected={selected} phase={phase} done={done} reduced={reduced} />

              {demo.points.map((p) => {
                const z = ZONES[p.id];
                const isSel = selected === p.id;
                const isDone = done.has(p.id);
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => run(p.id)}
                    aria-pressed={isSel}
                    aria-label={`${p.title}${isDone ? ' – kontrollitud' : ''}`}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 rounded-full focus-visible:outline-white"
                    style={{ left: `${(z.hot[0] / VIEW.w) * 100}%`, top: `${(z.hot[1] / VIEW.h) * 100}%` }}
                  >
                    {!isDone && !isSel && (
                      <span className="absolute inset-0 animate-ping rounded-full bg-brand/40 [animation-duration:2.2s]" aria-hidden="true" />
                    )}
                    <span
                      className={`relative flex h-9 w-9 items-center justify-center rounded-full border-2 transition-all duration-300 sm:h-11 sm:w-11 ${
                        isDone
                          ? 'border-safe bg-safe text-navy shadow-[0_0_24px_rgba(34,197,94,0.6)]'
                          : isSel
                            ? 'border-white bg-brand text-white shadow-[0_0_28px_rgba(47,168,111,0.9)]'
                            : 'border-brand-300 bg-navy-900 text-brand-300 group-hover:scale-110 group-hover:bg-brand group-hover:text-white'
                      }`}
                    >
                      {isDone ? <Check size={18} strokeWidth={3} aria-hidden="true" /> : <Icon name={p.icon} size={17} strokeWidth={2.2} />}
                    </span>
                    <span
                      className={`pointer-events-none absolute left-1/2 top-full mt-1.5 hidden -translate-x-1/2 whitespace-nowrap rounded-md px-2 py-0.5 font-mono text-[10px] tracking-wider sm:block ${
                        isSel ? 'bg-white text-navy' : 'bg-navy-950/80 text-slate-300'
                      }`}
                      aria-hidden="true"
                    >
                      {p.code}
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Infopaneel */}
          <Reveal i={1} className="flex flex-col gap-4">
            <div role="group" aria-label="Kontrollpunktid" className="grid grid-cols-2 gap-2">
              {demo.points.map((p) => {
                const isSel = selected === p.id;
                const isDone = done.has(p.id);
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => run(p.id)}
                    aria-pressed={isSel}
                    className={`flex items-center gap-2.5 rounded-2xl border px-3.5 py-3 text-left text-sm font-semibold transition-all duration-300 ${
                      isSel
                        ? 'border-brand bg-brand/15 text-white'
                        : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:bg-white/[0.06] hover:text-white'
                    }`}
                  >
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                        isDone ? 'bg-safe text-navy' : 'bg-white/10 text-brand-300'
                      }`}
                    >
                      {isDone ? <Check size={15} strokeWidth={3} aria-hidden="true" /> : <Icon name={p.icon} size={15} />}
                    </span>
                    {p.title}
                  </button>
                );
              })}
            </div>

            <div className="relative min-h-[340px] flex-1 overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur" aria-live="polite">
              <AnimatePresence mode="wait">
                {!point ? (
                  <m.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex h-full min-h-[290px] flex-col items-center justify-center text-center"
                  >
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-brand-300">
                      <MousePointerClick size={24} aria-hidden="true" />
                    </span>
                    <p className="mt-5 text-lg font-semibold">Valige kontrollpunkt</p>
                    <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-slate-400">
                      Klõpsake hoonel pulseerival punktil või valige see ülalt nimekirjast.
                    </p>
                  </m.div>
                ) : (
                  <m.div
                    key={point.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.16em]">
                      <span className="text-brand-300">{point.code}</span>
                      <span className={phase === 'done' ? 'text-safe-400' : 'text-brand-300'}>
                        {phase === 'done' ? 'Kontroll lõpetatud' : 'Skaneerimine…'}
                      </span>
                    </div>
                    <h3 className="mt-2 text-2xl font-bold tracking-tight">{point.title}</h3>
                    <p className="mt-0.5 text-sm text-slate-400">{point.zone}</p>
                    <p className="mt-4 text-[0.95rem] leading-relaxed text-slate-300">{point.text}</p>

                    <div className="mt-5 h-1 overflow-hidden rounded-full bg-white/10">
                      <m.div
                        key={`${point.id}-${phase}`}
                        className={`h-full rounded-full ${phase === 'done' ? 'bg-safe' : 'bg-brand'}`}
                        initial={{ width: phase === 'done' ? '100%' : '0%' }}
                        animate={{ width: '100%' }}
                        transition={{ duration: phase === 'done' || reduced ? 0 : SCAN_MS / 1000, ease: 'linear' }}
                      />
                    </div>

                    <ul className="mt-5 space-y-2.5">
                      {point.checks.map((c, i) => {
                        const show = phase === 'done';
                        const isNote = c.result === 'note';
                        return (
                          <m.li
                            key={c.label}
                            initial={false}
                            animate={{ opacity: show ? 1 : 0.45 }}
                            transition={{ delay: show && !reduced ? 0.12 * i : 0 }}
                            className="flex items-start gap-3 text-sm"
                          >
                            <m.span
                              initial={false}
                              animate={{ scale: show ? 1 : 0.85 }}
                              transition={{ delay: show && !reduced ? 0.12 * i : 0, type: 'spring', stiffness: 400, damping: 18 }}
                              className={`mt-px flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                                !show ? 'border border-white/20' : isNote ? 'bg-brand text-white' : 'bg-safe text-navy'
                              }`}
                            >
                              {show &&
                                (isNote ? <Info size={12} strokeWidth={3} aria-hidden="true" /> : <Check size={12} strokeWidth={3.5} aria-hidden="true" />)}
                            </m.span>
                            <span>
                              <span className="text-slate-100">{c.label}</span>
                              {show && isNote && <span className="mt-0.5 block text-xs text-brand-300">{c.note}</span>}
                            </span>
                          </m.li>
                        );
                      })}
                    </ul>

                    {phase === 'done' && (
                      <m.p
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: reduced ? 0 : 0.45 }}
                        className="mt-5 inline-flex items-center gap-2 rounded-full border border-safe/40 bg-safe/10 px-3 py-1.5 text-xs font-semibold text-safe-400"
                      >
                        <Check size={14} strokeWidth={3} aria-hidden="true" />
                        Demo tulemus: {point.checks.some((c) => c.result === 'note') ? 'korras, 1 soovitusega' : 'korras'}
                      </m.p>
                    )}
                  </m.div>
                )}
              </AnimatePresence>
            </div>

            <div className="flex items-start justify-between gap-4">
              <p className="flex items-start gap-2 text-xs leading-relaxed text-slate-400">
                <Info size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
                {demo.disclaimer}
              </p>
              {done.size > 0 && (
                <button
                  type="button"
                  onClick={reset}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-slate-300 transition-colors hover:border-white/30 hover:text-white"
                >
                  <RotateCcw size={13} aria-hidden="true" />
                  Alusta uuesti
                </button>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

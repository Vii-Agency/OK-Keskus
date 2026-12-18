import { m } from 'framer-motion';
import { ArrowRight, ArrowDown } from 'lucide-react';
import HeroGraphic from '../animations/HeroGraphic.jsx';
import { hero } from '../data/content.js';
import { ease } from '../animations/variants.js';

const words = hero.title.split(' ');

export default function Hero() {
  return (
    <section
      id="avaleht"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-navy pb-16 pt-28 text-white sm:pt-32 lg:pb-24 lg:pt-36"
    >
      {/* Taust: ruudustik, kuma ja tehnilised jooned */}
      <div className="bg-blueprint animate-grid-drift absolute inset-0 -z-10 opacity-80" aria-hidden="true" />
      <div
        className="absolute inset-0 -z-10"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(60% 55% at 75% 45%, rgba(47,168,111,0.22) 0%, rgba(11,24,48,0) 70%), radial-gradient(40% 40% at 10% 100%, rgba(47,168,111,0.10) 0%, rgba(11,24,48,0) 70%), linear-gradient(180deg, rgba(6,14,30,0) 60%, #0B1830 100%)',
        }}
      />
      <svg className="absolute inset-0 -z-10 h-full w-full" aria-hidden="true" preserveAspectRatio="none">
        <line x1="0" y1="78%" x2="100%" y2="78%" stroke="rgba(142,221,181,0.10)" strokeDasharray="2 8" />
        <line x1="8%" y1="0" x2="8%" y2="100%" stroke="rgba(142,221,181,0.08)" strokeDasharray="2 8" />
        <line x1="52%" y1="0" x2="52%" y2="100%" stroke="rgba(142,221,181,0.06)" />
      </svg>

      <div className="container-site grid items-center gap-12 lg:grid-cols-[1.02fr_1.18fr] lg:gap-8">
        <div className="relative z-10 max-w-xl">
          <m.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="eyebrow eyebrow-dark"
          >
            {hero.eyebrow}
          </m.p>

          <h1
            id="hero-title"
            className="mt-6 text-[clamp(2.75rem,7vw,5.4rem)] font-extrabold leading-[0.98] tracking-tightest"
          >
            {words.map((w, i) => (
              <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                <m.span
                  className={`inline-block ${i === words.length - 1 ? 'bg-gradient-to-r from-brand-400 via-brand-300 to-leaf-400 bg-clip-text text-transparent' : ''}`}
                  initial={{ y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, ease, delay: 0.12 + i * 0.09 }}
                >
                  {w}
                </m.span>
                {i < words.length - 1 && '\u00a0'}
              </span>
            ))}
          </h1>

          <m.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.45 }}
            className="mt-6 max-w-lg text-lg leading-relaxed text-slate-300 sm:text-xl"
          >
            {hero.subtitle}
          </m.p>

          <m.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.6 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <a href={hero.primaryCta.href} className="btn btn-primary btn-shine">
              {hero.primaryCta.label}
              <ArrowDown size={17} aria-hidden="true" />
            </a>
            <a href={hero.secondaryCta.href} className="btn btn-ghost-dark">
              {hero.secondaryCta.label}
              <ArrowRight size={17} aria-hidden="true" />
            </a>
          </m.div>

          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.85 }}
            className="mt-12 border-t border-white/10 pt-6"
          >
            <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-slate-500">Kontrollime</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {hero.focusAreas.map((a) => (
                <li
                  key={a}
                  className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm text-slate-200"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-safe" aria-hidden="true" />
                  {a}
                </li>
              ))}
            </ul>
          </m.div>
        </div>

        <m.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease, delay: 0.2 }}
          className="relative lg:-mr-6"
        >
          <HeroGraphic />
        </m.div>
      </div>
    </section>
  );
}

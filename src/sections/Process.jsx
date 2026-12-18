import { useRef, useState } from 'react';
import { m, useScroll, useSpring, useMotionValueEvent } from 'framer-motion';
import SectionHeading from '../components/SectionHeading.jsx';
import Icon from '../components/Icon.jsx';
import { process } from '../data/content.js';

export default function Process() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 65%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.001 });
  const n = process.steps.length;
  const [reached, setReached] = useState(0);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const count = Math.min(n, Math.floor(v * (n - 1) + 1.02));
    setReached(v <= 0.001 ? 0 : count);
  });

  return (
    <section id="protsess" aria-labelledby="protsess-pealkiri" className="relative overflow-hidden bg-mist py-24 sm:py-32">
      <div className="bg-blueprint-light absolute inset-0 [mask-image:radial-gradient(70%_60%_at_50%_40%,black,transparent)]" aria-hidden="true" />
      <div className="container-site relative">
        <SectionHeading id="protsess-pealkiri" {...process} align="center" />

        <div ref={ref} className="relative mt-16 lg:mt-20">
          {/* Horisontaalne joon (desktop) */}
          <div className="absolute left-[10%] right-[10%] top-[27px] hidden h-[2px] rounded-full bg-navy/10 lg:block" aria-hidden="true">
            <m.div style={{ scaleX: progress }} className="h-full origin-left rounded-full bg-gradient-to-r from-brand via-brand to-safe" />
          </div>
          {/* Vertikaalne joon (mobiil/tahvel) */}
          <div className="absolute bottom-8 left-[27px] top-2 w-[2px] rounded-full bg-navy/10 lg:hidden" aria-hidden="true">
            <m.div style={{ scaleY: progress }} className="h-full w-full origin-top rounded-full bg-gradient-to-b from-brand to-safe" />
          </div>

          <ol className="relative grid gap-10 lg:grid-cols-5 lg:gap-6">
            {process.steps.map((step, i) => {
              const on = i < reached;
              const last = i === n - 1;
              return (
                <li key={step.no} className="relative flex gap-6 lg:flex-col lg:items-center lg:gap-0 lg:text-center">
                  <div className="relative z-10 shrink-0">
                    <m.span
                      animate={{ scale: on ? 1 : 0.92 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl border-2 transition-colors duration-500 ${
                        on
                          ? last
                            ? 'border-safe bg-safe text-white shadow-[0_10px_30px_-8px_rgba(34,197,94,0.7)]'
                            : 'border-brand bg-brand text-white shadow-glow'
                          : 'border-navy/10 bg-white text-ink-mute'
                      }`}
                    >
                      <Icon name={step.icon} size={22} strokeWidth={1.9} />
                    </m.span>
                  </div>
                  <div className="pt-1 lg:mt-6 lg:px-2 lg:pt-0">
                    <p className={`font-mono text-xs tracking-[0.18em] transition-colors duration-500 ${on ? 'text-brand-600' : 'text-ink-mute'}`}>
                      {step.no}
                    </p>
                    <h3 className="mt-1.5 text-lg font-bold leading-snug tracking-tight">{step.title}</h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">{step.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

import { m } from 'framer-motion';
import SectionHeading from '../components/SectionHeading.jsx';
import Icon from '../components/Icon.jsx';
import { strengths } from '../data/content.js';
import { fadeUp, stagger, viewport, ease } from '../animations/variants.js';

export default function WhyUs() {
  return (
    <section id="miks-meie" aria-labelledby="miks-pealkiri" className="relative overflow-hidden bg-white py-24 sm:py-32">
      <div className="container-site grid gap-14 lg:grid-cols-[0.9fr_1.3fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading id="miks-pealkiri" eyebrow={strengths.eyebrow} title={strengths.title} intro={strengths.intro} />
          {/* Dekoratiivne „kontrollnimekiri“ */}
          <m.div
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            variants={stagger}
            className="mt-10 hidden max-w-sm rounded-2xl border border-navy/[0.07] bg-mist p-5 lg:block"
            aria-hidden="true"
          >
            {['Metoodika', 'Kontroll', 'Dokumentatsioon', 'Soovitused'].map((t, i) => (
              <m.div key={t} variants={fadeUp} custom={i} className="flex items-center gap-3 py-1.5 font-mono text-xs text-ink-soft">
                <span className="flex h-4 w-4 items-center justify-center rounded border border-safe/50 bg-safe/10">
                  <m.svg viewBox="0 0 12 12" className="h-2.5 w-2.5">
                    <m.path
                      d="M2.5 6.2 5 8.5l4.5-5"
                      fill="none"
                      stroke="#16A34A"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={viewport}
                      transition={{ duration: 0.5, delay: 0.4 + i * 0.25 }}
                    />
                  </m.svg>
                </span>
                <span className="tracking-wide">{t}</span>
                <span className="ml-auto h-px flex-1 bg-navy/10" />
                <span className="text-safe-600">OK</span>
              </m.div>
            ))}
          </m.div>
        </div>

        <div className="relative">
          {/* Ühendusjooned kaartide vahel (ainult laiemal ekraanil) */}
          <svg className="pointer-events-none absolute inset-0 hidden h-full w-full sm:block" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {[
              'M50 0 L50 100',
              'M0 50 L100 50',
            ].map((d, i) => (
              <m.path
                key={d}
                d={d}
                stroke="#2FA86F"
                strokeOpacity=".35"
                strokeWidth="1.2"
                strokeDasharray="4 6"
                vectorEffect="non-scaling-stroke"
                fill="none"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={viewport}
                transition={{ duration: 1.4, ease, delay: 0.2 + i * 0.2 }}
              />
            ))}
          </svg>
          <m.ul
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="relative grid gap-5 sm:auto-rows-fr sm:grid-cols-2 sm:gap-12"
          >
            {strengths.items.map((item, i) => (
              <m.li
                key={item.title}
                variants={fadeUp}
                custom={i}
                className="group relative rounded-[24px] border border-navy/[0.07] bg-white p-7 shadow-card transition-all duration-500 hover:-translate-y-1 hover:border-brand/25 hover:shadow-lift sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand-600 transition-colors duration-500 group-hover:bg-brand group-hover:text-white">
                    <Icon name={item.icon} size={22} strokeWidth={1.9} />
                  </span>
                  <span className="font-mono text-xs text-ink-mute">0{i + 1}</span>
                </div>
                <h3 className="mt-6 text-xl font-bold tracking-tight">{item.title}</h3>
                <p className="mt-2.5 leading-relaxed text-ink-soft">{item.text}</p>
                <span className="mt-6 block h-px w-full bg-navy/[0.07]">
                  <span className="block h-px w-10 bg-brand transition-all duration-700 group-hover:w-full" />
                </span>
              </m.li>
            ))}
          </m.ul>
        </div>
      </div>
    </section>
  );
}

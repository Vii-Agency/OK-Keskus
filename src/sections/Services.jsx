import { useState } from 'react';
import { m } from 'framer-motion';
import { Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import ServiceCard from '../components/ServiceCard.jsx';
import ServiceDialog from '../components/ServiceDialog.jsx';
import { services, servicesMeta } from '../data/services.js';
import { servicesSection } from '../data/content.js';
import { stagger, viewport } from '../animations/variants.js';
import { useFinePointer, usePrefersReducedMotion } from '../animations/hooks.js';

export default function Services({ onRequest }) {
  const [open, setOpen] = useState(null);
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();

  const request = (service) => {
    setOpen(null);
    onRequest(service.id);
    requestAnimationFrame(() => document.getElementById('kontakt')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }));
  };

  return (
    <section id="teenused" aria-labelledby="teenused-pealkiri" className="relative overflow-hidden bg-mist py-24 sm:py-32">
      <div className="bg-blueprint-light absolute inset-x-0 top-0 h-80 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
      <div className="container-site relative">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading id="teenused-pealkiri" {...servicesSection} />
          {servicesMeta.isDraft && (
            <p className="flex max-w-xs items-start gap-2 text-sm leading-snug text-ink-mute lg:mb-2 lg:text-right">
              <Info size={16} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
              {servicesMeta.draftNote}
            </p>
          )}
        </div>

        <m.ul
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6"
        >
          {services.map((s, i) => (
            <ServiceCard key={s.id} service={s} index={i} onOpen={setOpen} tilt={fine && !reduced} />
          ))}
        </m.ul>
      </div>

      <ServiceDialog service={open} onClose={() => setOpen(null)} onRequest={request} />
    </section>
  );
}

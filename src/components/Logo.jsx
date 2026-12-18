import { site } from '../data/site.js';

// OK Keskuse logo (läbipaistva taustaga), failid public/logo.webp ja public/logo.png.
// Suhteline tee tagab, et logo töötaks nii domeeni juurkaustas kui ka alamkaustas.
// Logo on mõeldud heledale taustale. Teravama tulemuse saamiseks asenda failid
// suurema resolutsiooniga või SVG-versiooniga, kui see on olemas.
const base = './'; // suhteline tee: töötab nii juur- kui ka alamkaustas

export default function Logo({ className = 'h-10 w-auto sm:h-11' }) {
  return (
    <picture>
      <source srcSet={`${base}logo.webp`} type="image/webp" />
      <img
        src={`${base}logo.png`}
        alt={`${site.name} – ${site.tagline}`}
        width="446"
        height="89"
        className={className}
        decoding="async"
      />
    </picture>
  );
}

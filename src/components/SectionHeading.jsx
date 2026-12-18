import Reveal from './Reveal.jsx';

export default function SectionHeading({ id, eyebrow, title, intro, dark = false, align = 'left', children }) {
  const center = align === 'center';
  return (
    <div className={`max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
      <Reveal>
        <p className={`eyebrow ${dark ? 'eyebrow-dark' : ''} ${center ? 'justify-center' : ''}`}>{eyebrow}</p>
      </Reveal>
      <Reveal i={1}>
        <h2 id={id} className={`h-section mt-4 text-balance ${dark ? '!text-white' : ''}`}>
          {title}
        </h2>
      </Reveal>
      {intro && (
        <Reveal i={2}>
          <p className={`lead mt-5 ${dark ? '!text-slate-300' : ''} ${center ? 'mx-auto max-w-2xl' : 'max-w-2xl'}`}>{intro}</p>
        </Reveal>
      )}
      {children}
    </div>
  );
}

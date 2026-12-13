import Reveal from "./Reveal";

const Section = ({ id, eyebrow, title, intro, children, className = "" }) => (
  <section id={id} className={`scroll-mt-20 py-20 sm:py-28 ${className}`}>
    <div className='container-page'>
      <Reveal>
        <p className='eyebrow'>{eyebrow}</p>
        <h2 className='section-title'>{title}</h2>
        {intro && <p className='muted mt-4 max-w-2xl text-lg leading-relaxed'>{intro}</p>}
      </Reveal>
      <div className='mt-12'>{children}</div>
    </div>
  </section>
);

export default Section;

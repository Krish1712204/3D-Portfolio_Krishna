import { about } from "../constants";
import Reveal from "./Reveal";
import Section from "./Section";

const About = () => (
  <Section id='about' eyebrow='About' title='From data to GenAI products.'>
    <div className='grid gap-10 lg:grid-cols-[1.4fr_1fr]'>
      <Reveal className='space-y-5 text-[17px] leading-relaxed text-slate-700 dark:text-slate-300'>
        {about.paragraphs.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </Reveal>

      <Reveal delay={0.1}>
        <dl className='card divide-y divide-slate-100 p-2 dark:divide-slate-800'>
          {about.facts.map((f) => (
            <div key={f.label} className='px-4 py-4'>
              <dt className='text-[12px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400'>
                {f.label}
              </dt>
              <dd className='mt-1 font-medium text-ink dark:text-slate-100'>{f.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </div>
  </Section>
);

export default About;

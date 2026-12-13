import { learning, skillGroups } from "../constants";
import Reveal from "./Reveal";
import Section from "./Section";

const Skills = () => (
  <Section id='skills' eyebrow='Skills' title='What I work with.' className='bg-white dark:bg-slate-950/40'>
    <div className='grid gap-6 sm:grid-cols-2'>
      {skillGroups.map((g, i) => (
        <Reveal key={g.title} delay={i * 0.05}>
          <div className='card h-full p-6'>
            <h3 className='font-display text-lg font-bold text-ink dark:text-white'>{g.title}</h3>
            <div className='mt-4 flex flex-wrap gap-2'>
              {g.items.map((s) => (
                <span key={s} className='chip'>
                  {s}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      ))}
    </div>

    <Reveal>
      <p className='muted mt-8 text-[15px]'>
        <span className='font-semibold text-ink dark:text-white'>Learning now: </span>
        {learning.join(" · ")}
      </p>
    </Reveal>
  </Section>
);

export default Skills;

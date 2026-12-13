import { experiences } from "../constants";
import Reveal from "./Reveal";
import Section from "./Section";

const Experience = () => (
  <Section
    id='experience'
    eyebrow='Experience'
    title='Where I have worked.'
    intro='SQL, then business intelligence, then AI products: each step built on the last.'
    className='bg-white dark:bg-slate-950/40'
  >
    <ol className='relative space-y-8 border-l-2 border-slate-200 pl-8 sm:pl-10 dark:border-slate-800'>
      {experiences.map((exp, i) => (
        <li key={exp.title} className='relative'>
          <span
            className={`absolute -left-[41px] top-6 h-4 w-4 rounded-full border-4 border-white sm:-left-[49px] dark:border-night ${
              i === 0 ? "bg-accent" : "bg-slate-300 dark:bg-slate-600"
            }`}
          />
          <Reveal>
            <article className='card card-hover p-6 sm:p-7'>
              <div className='flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between'>
                <div className='flex items-start gap-4'>
                  <img
                    src={exp.logo}
                    alt={exp.company}
                    className='h-12 w-12 flex-shrink-0 rounded-xl border border-slate-200 bg-white object-contain p-1.5 dark:border-slate-700'
                  />
                  <div>
                    <h3 className='font-display text-lg font-bold text-ink sm:text-xl dark:text-white'>{exp.title}</h3>
                    <p className='mt-0.5 font-medium text-slate-700 dark:text-slate-300'>{exp.company}</p>
                    <p className='muted text-sm'>{exp.meta}</p>
                  </div>
                </div>
                <span
                  className={`chip w-fit flex-shrink-0 ${
                    i === 0 ? "border-blue-200 bg-accent-soft text-accent dark:border-blue-900 dark:bg-blue-950 dark:text-blue-300" : ""
                  }`}
                >
                  {exp.date}
                </span>
              </div>
              <ul className='mt-5 space-y-2 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300'>
                {exp.points.map((pt) => (
                  <li key={pt} className='flex gap-3'>
                    <span className='mt-[9px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-slate-400' />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </li>
      ))}
    </ol>
  </Section>
);

export default Experience;

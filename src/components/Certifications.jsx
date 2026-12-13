import { achievements, certifications, education } from "../constants";
import { CheckIcon, ExternalIcon } from "./Icons";
import Reveal from "./Reveal";
import Section from "./Section";

const Certifications = () => (
  <Section id='certifications' eyebrow='Credentials' title='Certifications & education.'>
    <div className='grid gap-6 md:grid-cols-2'>
      {certifications.map((c, i) => (
        <Reveal key={c.code} delay={i * 0.05}>
          <article className='card card-hover flex h-full items-start gap-5 p-6'>
            <div
              className='flex h-20 w-20 flex-shrink-0 flex-col items-center justify-center rounded-2xl text-white shadow-soft'
              style={{ backgroundColor: c.color }}
            >
              <span className='text-[10px] font-semibold uppercase tracking-wider opacity-80'>{c.issuer}</span>
              <span className='font-display text-lg font-extrabold'>{c.code}</span>
            </div>
            <div>
              <h3 className='font-display text-lg font-bold leading-snug text-ink dark:text-white'>{c.title}</h3>
              <p className='muted mt-1 text-sm'>Issued by {c.issuer}</p>
              {c.url && (
                <a href={c.url} target='_blank' rel='noopener noreferrer' className='link mt-3 inline-flex items-center gap-1 text-sm'>
                  Verify credential <ExternalIcon />
                </a>
              )}
            </div>
          </article>
        </Reveal>
      ))}
    </div>

    <Reveal>
      <ul className='mt-6 flex flex-wrap gap-x-8 gap-y-3'>
        {achievements.map((a) => (
          <li key={a} className='flex items-center gap-2 text-[15px] font-medium text-slate-700 dark:text-slate-300'>
            <CheckIcon className='h-4 w-4 text-accent dark:text-blue-400' />
            {a}
          </li>
        ))}
      </ul>
    </Reveal>

    <h3 className='mt-16 font-display text-xl font-bold text-ink dark:text-white'>Education</h3>
    <div className='mt-6 space-y-4'>
      {education.map((e, i) => (
        <Reveal key={e.degree} delay={i * 0.05}>
          <article className='card flex flex-col gap-4 p-5 sm:flex-row sm:items-center'>
            <img
              src={e.logo}
              alt={e.school}
              className='h-12 w-12 flex-shrink-0 rounded-xl border border-slate-200 bg-white object-contain p-1 dark:border-slate-700'
            />
            <div className='flex-1'>
              <h4 className='font-semibold text-ink dark:text-white'>{e.degree}</h4>
              <p className='muted text-sm'>{e.school}</p>
            </div>
            <div className='text-sm sm:text-right'>
              <p className='font-semibold text-ink dark:text-white'>{e.grade}</p>
              <p className='muted'>{e.date}</p>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  </Section>
);

export default Certifications;

import { caseStudies, moreProjects } from "../constants";
import { CheckIcon, ImageIcon } from "./Icons";
import Reveal from "./Reveal";
import Section from "./Section";

const Label = ({ children }) => (
  <h4 className='text-[12px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400'>{children}</h4>
);

const MediaSlot = ({ image, name }) =>
  image ? (
    <img src={image} alt={`${name} screenshot`} className='aspect-video w-full rounded-xl border border-slate-200 object-cover dark:border-slate-700' />
  ) : (
    <div className='flex aspect-video w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 text-slate-400 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-500'>
      <ImageIcon />
      <span className='text-sm font-medium'>Screenshot or demo GIF</span>
    </div>
  );

const CaseStudy = ({ study }) => (
  <Reveal>
    <article className='card overflow-hidden'>
      <div className='flex flex-col gap-2 border-b border-slate-100 px-6 py-6 sm:flex-row sm:items-end sm:justify-between sm:px-8 dark:border-slate-800'>
        <div>
          <p className='eyebrow text-[12px]'>Case study</p>
          <h3 className='mt-1 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl dark:text-white'>
            {study.name}
          </h3>
          <p className='muted mt-1 text-[15px]'>{study.subtitle}</p>
        </div>
        <p className='text-sm font-medium text-slate-500 dark:text-slate-400'>
          {study.role} · {study.date}
        </p>
      </div>

      <div className='grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_1.15fr]'>
        <div className='space-y-6'>
          <MediaSlot image={study.image} name={study.name} />
          <div>
            <Label>Tech stack</Label>
            <div className='mt-3 flex flex-wrap gap-2'>
              {study.stack.map((t) => (
                <span key={t} className='chip'>
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className='space-y-6 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300'>
          <div>
            <Label>Problem</Label>
            <p className='mt-2'>{study.problem}</p>
          </div>
          <div>
            <Label>What I built</Label>
            <ul className='mt-2 space-y-2'>
              {study.built.map((b) => (
                <li key={b} className='flex gap-3'>
                  <span className='mt-[9px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-slate-400' />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className='rounded-xl bg-accent-soft p-4 dark:bg-blue-950/40'>
            <Label>Result</Label>
            <ul className='mt-2 space-y-1.5'>
              {study.results.map((r) => (
                <li key={r} className='flex gap-2.5 font-medium text-ink dark:text-slate-100'>
                  <CheckIcon className='mt-0.5 h-5 w-5 flex-shrink-0 text-accent dark:text-blue-400' />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </article>
  </Reveal>
);

const Projects = () => (
  <Section
    id='projects'
    eyebrow='Projects'
    title='Selected work.'
    intro='GenAI and analytics products I have built at work. These are company products, so the code is private.'
  >
    <div className='space-y-10'>
      {caseStudies.map((s) => (
        <CaseStudy key={s.name} study={s} />
      ))}
    </div>

    <h3 className='mt-16 font-display text-xl font-bold text-ink dark:text-white'>More projects</h3>
    <div className='mt-6 grid gap-6 md:grid-cols-3'>
      {moreProjects.map((p, i) => (
        <Reveal key={p.name} delay={i * 0.05}>
          <article className='card card-hover flex h-full flex-col p-6'>
            <p className='text-sm font-medium text-slate-500 dark:text-slate-400'>{p.date}</p>
            <h4 className='mt-1 font-display text-lg font-bold text-ink dark:text-white'>{p.name}</h4>
            <p className='muted mt-2 flex-1 text-[15px] leading-relaxed'>{p.description}</p>
            <div className='mt-5 flex flex-wrap gap-2'>
              {p.tags.map((t) => (
                <span key={t} className='chip'>
                  {t}
                </span>
              ))}
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  </Section>
);

export default Projects;

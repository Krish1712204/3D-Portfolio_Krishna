import { lazy, Suspense, useEffect, useState } from "react";

import profileImg from "../assets/prof.jpg";
import { heroStats, profile } from "../constants";
import { ArrowRightIcon, DownloadIcon, MapPinIcon } from "./Icons";
import Reveal from "./Reveal";

// three.js is only downloaded on larger screens, to keep phones fast.
const HeroModel = lazy(() => import("./HeroModel"));

const useIsDesktop = () => {
  const query = "(min-width: 1024px)";
  const [match, setMatch] = useState(() => window.matchMedia(query).matches);

  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = (e) => setMatch(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return match;
};

const Hero = () => {
  const isDesktop = useIsDesktop();

  return (
    <section id='top' className='relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28'>
      {/* soft background glow */}
      <div className='pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-blue-200/40 blur-3xl dark:bg-blue-900/25' />

      <div className='container-page relative grid items-center gap-12 lg:grid-cols-[1.25fr_1fr]'>
        <Reveal>
          <div className='flex items-center gap-3'>
            <img
              src={profileImg}
              alt={profile.name}
              className='h-14 w-14 rounded-full object-cover ring-4 ring-white shadow-soft dark:ring-slate-800'
            />
            <span className='inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-[13px] font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'>
              <MapPinIcon />
              {profile.location}
            </span>
          </div>

          <h1 className='mt-7 font-display text-[42px] font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-[68px] dark:text-white'>
            {profile.name}
          </h1>
          <p className='mt-4 font-display text-xl font-bold text-accent sm:text-2xl dark:text-blue-400'>
            {profile.role}
          </p>
          <p className='muted mt-5 max-w-xl text-lg leading-relaxed sm:text-xl'>{profile.tagline}</p>

          <div className='mt-9 flex flex-wrap gap-3'>
            <a href='#projects' className='btn-primary'>
              View projects
              <ArrowRightIcon className='h-4 w-4' />
            </a>
            <a href={profile.resume} download className='btn-secondary'>
              <DownloadIcon className='h-4 w-4' />
              Download resume
            </a>
          </div>

          <dl className='mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-slate-200 pt-8 dark:border-slate-800'>
            {heroStats.map((s) => (
              <div key={s.label}>
                <dt className='whitespace-nowrap font-display text-xl font-extrabold text-ink sm:text-2xl dark:text-white'>{s.value}</dt>
                <dd className='muted mt-1 text-[13px] leading-snug'>{s.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {isDesktop && (
          <div className='relative mx-auto h-[380px] w-[380px]' aria-hidden='true'>
            <div className='absolute inset-6 rounded-full bg-gradient-to-br from-blue-100 to-white shadow-lift dark:from-slate-800 dark:to-night' />
            <Suspense fallback={null}>
              <HeroModel />
            </Suspense>
          </div>
        )}
      </div>
    </section>
  );
};

export default Hero;

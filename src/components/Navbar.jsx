import { useEffect, useState } from "react";

import { navLinks, profile } from "../constants";
import { CloseIcon, GithubIcon, LinkedinIcon, MenuIcon, MoonIcon, SunIcon } from "./Icons";

const useTheme = () => {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch (e) {
      // Storage can be blocked (private mode); the toggle still works.
    }
  }, [dark]);

  return [dark, () => setDark((d) => !d)];
};

const iconBtn =
  "inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 transition hover:bg-slate-100 hover:text-ink dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dark, toggleTheme] = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const ThemeButton = (
    <button
      type='button'
      onClick={toggleTheme}
      className={iconBtn}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      title={dark ? "Light mode" : "Dark mode"}
    >
      {dark ? <SunIcon /> : <MoonIcon />}
    </button>
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-slate-800 dark:bg-night/85"
          : "border-b border-transparent"
      }`}
    >
      <nav className='container-page flex h-16 items-center justify-between'>
        <a href='#top' className='flex items-center gap-2.5' onClick={() => setOpen(false)}>
          <span className='flex h-9 w-9 items-center justify-center rounded-xl bg-accent font-display text-sm font-extrabold text-white'>
            KS
          </span>
          <span className='font-display text-[17px] font-bold tracking-tight text-ink dark:text-white'>
            {profile.name}
          </span>
        </a>

        <div className='hidden items-center gap-1 md:flex'>
          <ul className='flex items-center gap-1'>
            {navLinks.map((nav) => (
              <li key={nav.id}>
                <a
                  href={`#${nav.id}`}
                  className='rounded-lg px-3 py-2 text-[14px] font-medium text-slate-600 transition hover:text-accent dark:text-slate-300 dark:hover:text-blue-400'
                >
                  {nav.title}
                </a>
              </li>
            ))}
          </ul>
          <span className='mx-2 h-6 w-px bg-slate-200 dark:bg-slate-700' />
          <a href={profile.github} target='_blank' rel='noopener noreferrer' className={iconBtn} aria-label='GitHub'>
            <GithubIcon />
          </a>
          <a href={profile.linkedin} target='_blank' rel='noopener noreferrer' className={iconBtn} aria-label='LinkedIn'>
            <LinkedinIcon />
          </a>
          {ThemeButton}
        </div>

        <div className='flex items-center gap-1 md:hidden'>
          {ThemeButton}
          <button
            type='button'
            className={iconBtn}
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      {open && (
        <div className='border-t border-slate-200 bg-white px-5 pb-6 pt-2 md:hidden dark:border-slate-800 dark:bg-night'>
          <ul className='flex flex-col'>
            {navLinks.map((nav) => (
              <li key={nav.id}>
                <a
                  href={`#${nav.id}`}
                  onClick={() => setOpen(false)}
                  className='block rounded-lg px-2 py-3 text-[16px] font-medium text-slate-700 hover:text-accent dark:text-slate-200'
                >
                  {nav.title}
                </a>
              </li>
            ))}
          </ul>
          <div className='mt-3 flex gap-2 border-t border-slate-200 pt-4 dark:border-slate-800'>
            <a href={profile.github} target='_blank' rel='noopener noreferrer' className={iconBtn} aria-label='GitHub'>
              <GithubIcon />
            </a>
            <a href={profile.linkedin} target='_blank' rel='noopener noreferrer' className={iconBtn} aria-label='LinkedIn'>
              <LinkedinIcon />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;

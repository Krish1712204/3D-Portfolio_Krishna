import { profile } from "../constants";
import { GithubIcon, LinkedinIcon } from "./Icons";

const Footer = () => (
  <footer className='border-t border-slate-200 py-10 dark:border-slate-800'>
    <div className='container-page flex flex-col items-center justify-between gap-4 text-sm text-slate-500 sm:flex-row dark:text-slate-400'>
      <p>
        © {new Date().getFullYear()} {profile.name}. Built with React, Tailwind CSS and Three.js.
      </p>
      <div className='flex items-center gap-4'>
        <a href={profile.github} target='_blank' rel='noopener noreferrer' aria-label='GitHub' className='hover:text-accent'>
          <GithubIcon />
        </a>
        <a href={profile.linkedin} target='_blank' rel='noopener noreferrer' aria-label='LinkedIn' className='hover:text-accent'>
          <LinkedinIcon />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;

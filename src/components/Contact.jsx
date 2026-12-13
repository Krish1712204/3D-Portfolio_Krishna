import { useState } from "react";
import emailjs from "@emailjs/browser";

import { profile } from "../constants";
import { GithubIcon, LinkedinIcon, MailIcon } from "./Icons";
import Reveal from "./Reveal";
import Section from "./Section";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");

    emailjs
      .send(
        import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          to_name: profile.name,
          from_email: form.email,
          to_email: profile.email,
          message: form.message,
        },
        import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          setStatus("sent");
          setForm({ name: "", email: "", message: "" });
        },
        (error) => {
          console.error(error);
          setStatus("error");
        }
      );
  };

  return (
    <Section id='contact' eyebrow='Contact' title="Let's build something with GenAI." className='bg-white dark:bg-slate-950/40'>
      <div className='grid gap-10 lg:grid-cols-[1fr_1.2fr]'>
        <Reveal>
          <p className='muted text-lg leading-relaxed'>
            I'm always happy to connect with people building with GenAI. Email me, message me on LinkedIn, or use the form.
          </p>
          <div className='mt-8 flex flex-col gap-3'>
            <a href={`mailto:${profile.email}`} className='card card-hover flex items-center gap-4 p-4'>
              <span className='flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent dark:bg-blue-950 dark:text-blue-400'>
                <MailIcon />
              </span>
              <span>
                <span className='block text-sm text-slate-500 dark:text-slate-400'>Email</span>
                <span className='font-semibold text-ink dark:text-white'>{profile.email}</span>
              </span>
            </a>
            <a href={profile.linkedin} target='_blank' rel='noopener noreferrer' className='card card-hover flex items-center gap-4 p-4'>
              <span className='flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent dark:bg-blue-950 dark:text-blue-400'>
                <LinkedinIcon />
              </span>
              <span>
                <span className='block text-sm text-slate-500 dark:text-slate-400'>LinkedIn</span>
                <span className='font-semibold text-ink dark:text-white'>krishna-shelar</span>
              </span>
            </a>
            <a href={profile.github} target='_blank' rel='noopener noreferrer' className='card card-hover flex items-center gap-4 p-4'>
              <span className='flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent dark:bg-blue-950 dark:text-blue-400'>
                <GithubIcon />
              </span>
              <span>
                <span className='block text-sm text-slate-500 dark:text-slate-400'>GitHub</span>
                <span className='font-semibold text-ink dark:text-white'>Krish1712204</span>
              </span>
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={handleSubmit} className='card space-y-5 p-6 sm:p-8'>
            <label className='block'>
              <span className='mb-2 block text-sm font-semibold text-ink dark:text-slate-200'>Name</span>
              <input required type='text' name='name' value={form.name} onChange={handleChange} placeholder='Your name' className='field' />
            </label>
            <label className='block'>
              <span className='mb-2 block text-sm font-semibold text-ink dark:text-slate-200'>Email</span>
              <input required type='email' name='email' value={form.email} onChange={handleChange} placeholder='you@company.com' className='field' />
            </label>
            <label className='block'>
              <span className='mb-2 block text-sm font-semibold text-ink dark:text-slate-200'>Message</span>
              <textarea required rows={5} name='message' value={form.message} onChange={handleChange} placeholder='What would you like to talk about?' className='field resize-y' />
            </label>
            <div className='flex flex-wrap items-center gap-4'>
              <button type='submit' disabled={status === "sending"} className='btn-primary disabled:opacity-60'>
                {status === "sending" ? "Sending..." : "Send message"}
              </button>
              {status === "sent" && <p className='text-sm font-medium text-emerald-600'>Thanks! I'll get back to you soon.</p>}
              {status === "error" && (
                <p className='text-sm font-medium text-red-600'>Something went wrong. Please email me directly.</p>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  );
};

export default Contact;

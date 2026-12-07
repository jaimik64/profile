import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, FileDown, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { personalInfo } from '../data/profileData';
import Reveal from './ui/Reveal';
import { spotlightHandler } from '../hooks/useSpotlight';

export default function Contact({ notify }: { notify: (m: string) => void }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      notify('Email copied to clipboard');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${personalInfo.email}`;
    }
  };

  const links = [
    { label: 'GitHub', handle: '@jaimik64', href: personalInfo.github, icon: FaGithub },
    { label: 'LinkedIn', handle: 'in/jaimikchauhan64', href: personalInfo.linkedin, icon: FaLinkedin },
    { label: 'Resume', handle: 'PDF · download', href: personalInfo.resume, icon: FileDown, download: true },
  ];

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <Reveal className="card spotlight relative overflow-hidden px-6 py-14 text-center md:px-16 md:py-20" onMouseMove={spotlightHandler}>
        <div aria-hidden className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-accent to-transparent" />
        <div aria-hidden className="absolute -top-40 left-1/2 h-80 w-[36rem] -translate-x-1/2 rounded-full bg-accent/10 blur-[100px]" />

        <div className="relative">
          <div className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-accent">
            <span className="text-slate-500">05</span> — Contact
          </div>
          <h2 className="mx-auto max-w-3xl font-display text-4xl font-semibold tracking-tight text-white md:text-6xl">
            Need someone to own the <span className="text-gradient">whole stack?</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-slate-400">
            From Angular screens to Spring Boot services and the SQL underneath, I ship features end to end — and help the team around me ship better too. Email is the fastest way to reach me.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href={`mailto:${personalInfo.email}`} className="btn-primary group">
              <Mail size={18} /> Say hello
              <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <button onClick={copy} className="btn-ghost font-mono text-sm" aria-label="Copy email address">
              {copied ? <Check size={16} className="text-mint" /> : <Copy size={16} />}
              {personalInfo.email}
            </button>
          </div>

          <div className="mx-auto mt-12 grid max-w-2xl gap-3 sm:grid-cols-3">
            {links.map((l, i) => (
              <motion.a
                key={l.label}
                href={l.href}
                {...(l.download ? { download: true } : { target: '_blank', rel: 'noreferrer' })}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + i * 0.08 }}
                whileHover={{ y: -4 }}
                className="group flex items-center gap-3 rounded-xl border border-white/[0.08] bg-ink-800/60 p-4 text-left transition-colors hover:border-accent/40"
              >
                <l.icon size={20} className="text-slate-400 transition-colors group-hover:text-accent" />
                <div className="min-w-0">
                  <div className="text-sm font-medium text-white">{l.label}</div>
                  <div className="truncate font-mono text-[11px] text-slate-500">{l.handle}</div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

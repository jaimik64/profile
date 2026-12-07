import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, FileDown, Mail, MapPin } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { personalInfo, yearsOfExperience } from '../data/profileData';
import CodeWindow from './CodeWindow';
import Magnetic from './ui/Magnetic';
import Counter from './ui/Counter';

const ease = [0.22, 1, 0.36, 1] as const;

function RotatingRole() {
  const roles = personalInfo.rotatingRoles;
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % roles.length), 2600);
    return () => clearInterval(id);
  }, [roles.length]);
  return (
    <span className="relative inline-flex h-[1.35em] overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={roles[i]}
          initial={{ y: '100%', opacity: 0, filter: 'blur(6px)' }}
          animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
          exit={{ y: '-100%', opacity: 0, filter: 'blur(6px)' }}
          transition={{ duration: 0.5, ease }}
          className="text-gradient whitespace-nowrap text-[0.95em]"
        >
          {roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/** Letters rise in one by one with a slight tilt, then lift on hover. */
function HoverName({ word, delay, dot }: { word: string; delay: number; dot?: boolean }) {
  const chars = dot ? [...word, '.'] : [...word];
  return (
    <span className="mr-[0.22em] inline-block overflow-hidden pb-2 last:mr-0">
      {chars.map((ch, i) => (
        <motion.span
          key={i}
          className={`inline-block cursor-default ${dot && i === chars.length - 1 ? 'text-accent' : ''}`}
          initial={{ y: '110%', rotate: 10 }}
          animate={{ y: 0, rotate: 0 }}
          transition={{ duration: 0.9, delay: delay + i * 0.045, ease }}
          whileHover={{ y: -10, color: '#22d3ee', transition: { type: 'spring', stiffness: 500, damping: 12 } }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

export default function Hero() {
  const years = Math.round(yearsOfExperience());

  const quick = [
    { node: <Counter to={years} prefix="~" />, label: 'years experience' },
    { node: <Counter to={20} suffix="+" />, label: 'reusable components' },
    { node: <span className="whitespace-nowrap">Java/TS</span>, label: 'primary languages' },
  ];

  return (
    <section id="top" className="relative flex min-h-[100svh] items-center pb-16 pt-32 lg:pt-28">
      <div className="grid w-full grid-cols-1 items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div className="min-w-0">
          <motion.a
            href="#experience"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="group mb-7 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] py-1.5 pl-1.5 pr-4 text-sm backdrop-blur transition-colors hover:border-accent/50"
          >
            <img src={personalInfo.photo} alt="" className="h-7 w-7 rounded-full object-cover ring-1 ring-white/20" />
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping2 rounded-full bg-mint" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
            </span>
            <span className="text-slate-300">
              {personalInfo.currentRole} at <span className="font-medium text-white">{personalInfo.currentCompany}</span>
            </span>
            <span className="text-accent transition-transform group-hover:translate-x-0.5">→</span>
          </motion.a>

          <h1 className="font-display text-[clamp(2.75rem,8vw,5.75rem)] font-bold leading-[0.95] tracking-tight text-white">
            <HoverName word="Jaimik" delay={0.1} />
            <HoverName word="Chauhan" delay={0.37} dot />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease }}
            className="mt-5 font-display text-xl font-medium text-slate-300 sm:text-2xl"
          >
            <span className="block">{personalInfo.role}</span>
            <span className="mt-1 flex items-center gap-2 text-lg sm:text-xl">
              <span className="font-mono text-sm text-accent">&gt;</span>
              <RotatingRole />
            </span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease }}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg"
          >
            {personalInfo.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6, ease }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <Magnetic>
              <a href={personalInfo.resume} download className="btn-primary group w-full sm:w-auto">
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <FileDown size={18} /> Download resume
              </a>
            </Magnetic>
            <Magnetic>
              <a href={`mailto:${personalInfo.email}`} className="btn-ghost w-full sm:w-auto">
                <Mail size={18} /> Contact me
              </a>
            </Magnetic>
          </motion.div>

          {/* quick stats recruiters scan for */}
          <motion.dl
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.1, delayChildren: 0.75 } } }}
            className="mt-10 grid max-w-lg grid-cols-3 divide-x divide-white/[0.08] rounded-xl border border-white/[0.08] bg-white/[0.02]"
          >
            {quick.map((q) => (
              <motion.div key={q.label} variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }} className="px-4 py-3">
                <dd className="font-display text-xl font-semibold text-white sm:text-2xl">{q.node}</dd>
                <dt className="mt-0.5 text-[11px] leading-tight text-slate-500 sm:text-xs">{q.label}</dt>
              </motion.div>
            ))}
          </motion.dl>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.9 }}
            className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-500"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={15} /> {personalInfo.location}
            </span>
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
              <FaLinkedin size={15} /> LinkedIn
            </a>
            <a href={personalInfo.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
              <FaGithub size={15} /> GitHub
            </a>
          </motion.div>
        </div>

        <div className="relative mx-auto w-full min-w-0 max-w-xl lg:max-w-none">
          <CodeWindow />
        </div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-slate-500 transition-colors hover:text-white md:flex"
        aria-label="Scroll to about"
      >
        scroll
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
          <ArrowDown size={14} />
        </motion.span>
      </motion.a>
    </section>
  );
}

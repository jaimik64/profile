import { useState, type CSSProperties } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { skillGroups } from '../data/profileData';
import SectionHeading from './ui/SectionHeading';
import Architecture from './Architecture';
import Reveal from './ui/Reveal';

const all = skillGroups.flatMap((g) => g.skills);
const coreCount = all.filter((s) => s.core).length;

function Marquee({ reverse = false }: { reverse?: boolean }) {
  const items = reverse ? [...all].reverse() : all;
  return (
    <div className="mask-fade-x flex overflow-hidden">
      <div className={`flex w-max shrink-0 gap-3 pr-3 ${reverse ? 'animate-marquee-rev' : 'animate-marquee'} hover:[animation-play-state:paused]`}>
        {[...items, ...items].map((s, i) => (
          <div key={i} className="flex items-center gap-2.5 rounded-xl border border-white/[0.07] bg-ink-900/70 px-4 py-2.5 text-sm text-slate-300">
            <s.icon size={18} style={{ color: s.color }} />
            {s.name}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TechStack() {
  const [tab, setTab] = useState<string>('all');
  const [coreOnly, setCoreOnly] = useState(false);

  const source = tab === 'all' ? all : skillGroups.find((g) => g.id === tab)!.skills;
  const skills = coreOnly ? source.filter((s) => s.core) : source;
  const blurb = tab === 'all' ? `${all.length} technologies across the stack — ${coreCount} of them I use every day.` : skillGroups.find((g) => g.id === tab)!.blurb;

  const tabs = [{ id: 'all', label: 'All', count: all.length }, ...skillGroups.map((g) => ({ id: g.id, label: g.label, count: g.skills.length }))];

  return (
    <section id="skills" className="relative py-24 md:py-32">
      <SectionHeading
        index="02"
        label="Skills"
        title="One engineer,"
        highlight="every layer."
        description="Java and TypeScript on both sides of the wire — from Angular components to Spring Boot services, SQL and Redis."
      />

      <Reveal className="card p-6 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div role="tablist" aria-label="Skill categories" className="flex flex-wrap gap-1.5">
            {tabs.map((g) => (
              <button
                key={g.id}
                role="tab"
                aria-selected={tab === g.id}
                onClick={() => setTab(g.id)}
                className={`relative rounded-lg px-3.5 py-2 text-sm transition-colors ${tab === g.id ? 'text-ink-950' : 'text-slate-400 hover:text-white'}`}
              >
                {tab === g.id && <motion.span layoutId="skill-tab" className="absolute inset-0 rounded-lg bg-accent" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                <span className="relative font-medium">{g.label}</span>
                <span className={`relative ml-1.5 font-mono text-[10px] ${tab === g.id ? 'text-ink-950/70' : 'text-slate-600'}`}>{g.count}</span>
              </button>
            ))}
          </div>

          <button
            onClick={() => setCoreOnly((v) => !v)}
            aria-pressed={coreOnly}
            className="flex items-center gap-2.5 text-sm text-slate-400 transition-colors hover:text-white"
          >
            <span className={`relative h-5 w-9 rounded-full transition-colors ${coreOnly ? 'bg-accent' : 'bg-ink-600'}`}>
              <motion.span layout transition={{ type: 'spring', stiffness: 500, damping: 30 }} className={`absolute top-0.5 h-4 w-4 rounded-full bg-white ${coreOnly ? 'right-0.5' : 'left-0.5'}`} />
            </span>
            Daily drivers only
          </button>
        </div>

        <AnimatePresence mode="wait">
          <motion.p key={blurb} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-6 text-sm text-slate-400">
            {blurb}
          </motion.p>
        </AnimatePresence>

        <motion.div layout className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          <AnimatePresence mode="popLayout">
            {skills.map((s, i) => (
              <motion.div
                layout
                key={s.name}
                initial={{ opacity: 0, scale: 0.85, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0, transition: { delay: i * 0.025, duration: 0.35, ease: [0.22, 1, 0.36, 1] } }}
                exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.15 } }}
                whileHover={{ y: -4 }}
                className={`group relative flex items-center gap-3 overflow-hidden rounded-xl border p-4 ${s.core ? 'border-accent/20 bg-accent/[0.04]' : 'border-white/[0.07] bg-ink-800/50'}`}
              >
                <div
                  className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{ background: `radial-gradient(120px circle at 20% 50%, ${s.color}26, transparent 70%)` }}
                />
                <s.icon
                  size={24}
                  className="relative shrink-0 text-slate-400 transition-all duration-300 group-hover:scale-110 group-hover:text-[color:var(--c)]"
                  style={{ '--c': s.color } as CSSProperties}
                />
                <span className="relative text-sm font-medium text-slate-200">{s.name}</span>
                {s.core && <Star size={11} className="absolute right-2.5 top-2.5 fill-accent text-accent" aria-label="Daily driver" />}
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-5 flex items-center gap-2 text-xs text-slate-500">
          <Star size={11} className="fill-accent text-accent" /> = used daily in production
        </div>
      </Reveal>

      <Reveal className="mt-6 space-y-3 py-4">
        <Marquee />
        <Marquee reverse />
      </Reveal>

      <Architecture />
    </section>
  );
}

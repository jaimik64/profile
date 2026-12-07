import { motion } from 'framer-motion';
import { Briefcase, Clock, GraduationCap, Languages, MapPin, Sparkles, Zap } from 'lucide-react';
import type { ReactNode } from 'react';
import { education, impact, personalInfo, snapshot, yearsOfExperience } from '../data/profileData';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';
import Counter from './ui/Counter';
import { spotlightHandler } from '../hooks/useSpotlight';

const ease = [0.22, 1, 0.36, 1] as const;

function Fact({ icon: Icon, label, children }: { icon: typeof Clock; label: string; children: ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-white/10 bg-ink-800 text-accent">
        <Icon size={15} />
      </div>
      <div className="min-w-0">
        <div className="font-mono text-[10px] uppercase tracking-widest text-slate-500">{label}</div>
        <div className="mt-0.5 text-sm text-slate-200">{children}</div>
      </div>
    </div>
  );
}

function ChipList({ items, delay = 0, tone = 'default' }: { items: string[]; delay?: number; tone?: 'default' | 'accent' }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      variants={{ show: { transition: { staggerChildren: 0.04, delayChildren: delay } } }}
      className="flex flex-wrap gap-1.5"
    >
      {items.map((t) => (
        <motion.span
          key={t}
          variants={{ hidden: { opacity: 0, scale: 0.8, y: 6 }, show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.35, ease } } }}
          className={tone === 'accent' ? 'chip border-accent/25 bg-accent/[0.08] text-accent-soft' : 'chip'}
        >
          {t}
        </motion.span>
      ))}
    </motion.div>
  );
}

export default function About() {
  const years = Math.round(yearsOfExperience());

  return (
    <section id="about" className="relative py-24 md:py-32">
      <SectionHeading
        index="01"
        label="About"
        title="The engineer behind"
        highlight="the request, end to end."
        description="Here’s the 30-second version, for busy recruiters and hiring managers."
      />

      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        {/* Photo */}
        <Reveal className="card spotlight group overflow-hidden p-3" onMouseMove={spotlightHandler}>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[440px]">
            <img
              src={personalInfo.photo}
              alt="Portrait of Jaimik Chauhan"
              loading="lazy"
              className="h-full w-full object-cover object-[center_35%] grayscale-[35%] transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <div className="font-display text-xl font-semibold text-white">{personalInfo.name}</div>
              <div className="mt-1 font-mono text-xs text-accent">{personalInfo.role}</div>
            </div>
          </div>
        </Reveal>

        {/* Recruiter snapshot with a rotating gradient border */}
        <Reveal delay={0.08} className="relative rounded-2xl p-px">
          <div aria-hidden className="absolute inset-0 overflow-hidden rounded-2xl">
            <div className="absolute left-1/2 top-1/2 aspect-square w-[160%] -translate-x-1/2 -translate-y-1/2 animate-spin-slow bg-[conic-gradient(from_0deg,transparent_0deg,#22d3ee_60deg,transparent_120deg,transparent_200deg,#a78bfa_260deg,transparent_320deg)] opacity-60" />
          </div>
          <div className="relative h-full rounded-[15px] bg-ink-900 p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-accent">
                <Sparkles size={14} /> Snapshot
              </div>
              <span className="inline-flex items-center gap-2 rounded-full border border-mint/30 bg-mint/10 px-3 py-1 text-xs text-mint">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-mint" /> ~{years} yrs shipping production code
              </span>
            </div>

            <p className="mt-5 text-[17px] leading-relaxed text-slate-300">
              I’m a <strong className="font-semibold text-white">full-stack engineer with ~{years} years</strong> at{' '}
              <strong className="font-semibold text-white">Addverb Technology</strong>, building enterprise warehouse software end to end — Angular & React
              interfaces, Java Spring Boot microservices, and the SQL + Redis layer underneath. I also mentor junior developers and review code, so the whole
              team ships cleaner, more reusable work.
            </p>

            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <Fact icon={Briefcase} label="Current role">
                {personalInfo.currentRole} · {personalInfo.currentCompany}
              </Fact>
              <Fact icon={Clock} label="Experience">
                ~{years} years · full-time since Jan 2023
              </Fact>
              <Fact icon={MapPin} label="Based in">
                {personalInfo.location}
              </Fact>
              <Fact icon={Languages} label="Languages">
                {personalInfo.languages.join(' · ')}
              </Fact>
            </div>

            <div className="mt-7 grid gap-5 border-t border-white/[0.06] pt-6 md:grid-cols-2">
              <div>
                <div className="mb-2.5 font-mono text-[10px] uppercase tracking-widest text-slate-500">Core stack</div>
                <ChipList items={snapshot.coreStack} tone="accent" />
              </div>
              <div>
                <div className="mb-2.5 font-mono text-[10px] uppercase tracking-widest text-slate-500">How I work</div>
                <ChipList items={[...snapshot.strengths, ...snapshot.workStyle]} delay={0.15} />
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Impact bento */}
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {impact.map((m, i) => (
          <Reveal key={m.title} delay={i * 0.08} className="card spotlight group overflow-hidden p-6" onMouseMove={spotlightHandler}>
            <div aria-hidden className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-accent/10 blur-2xl transition-all duration-500 group-hover:scale-150 group-hover:bg-violet/20" />
            <div className="relative">
              <div className="flex items-center justify-between">
                <div className="font-display text-4xl font-semibold text-white">
                  {m.value ? <Counter to={m.value} suffix={m.suffix} /> : <span className="text-gradient">{m.display}</span>}
                </div>
                <Zap size={16} className="text-slate-600 transition-all duration-300 group-hover:rotate-12 group-hover:text-accent" />
              </div>
              <h3 className="mt-3 font-medium text-white">{m.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{m.text}</p>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Education */}
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {education.map((e, i) => (
          <Reveal key={e.institution} delay={i * 0.08} className="card flex items-start gap-4 p-6">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-white/10 bg-ink-800 text-accent">
              <GraduationCap size={18} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-medium text-white">{e.degree}</h3>
                <span className="font-mono text-xs text-slate-500">{e.period}</span>
              </div>
              <p className="mt-1 text-sm text-slate-400">{e.institution}</p>
              <span className="chip mt-3">{e.score}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

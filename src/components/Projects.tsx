import { useState, type MouseEvent } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { personalInfo, projects, type Project } from '../data/profileData';
import SectionHeading from './ui/SectionHeading';
import { spotlightHandler } from '../hooks/useSpotlight';

/** Generated "screenshot": a faux app window with an API call, tinted per project. */
function Preview({ p, featured }: { p: Project; featured: boolean }) {
  const [a, b] = p.accent;
  return (
    <div className={`relative overflow-hidden rounded-xl border border-white/[0.07] bg-ink-950 ${featured ? 'h-56 md:h-full md:min-h-[300px]' : 'h-44'}`}>
      <div className="absolute inset-0 opacity-70 transition-transform duration-700 group-hover:scale-110" style={{ background: `radial-gradient(60% 80% at 15% 10%, ${a}55, transparent 60%), radial-gradient(60% 80% at 90% 90%, ${b}55, transparent 60%)` }} />
      <div className="bg-grid absolute inset-0 opacity-60" />
      <div className="absolute inset-x-5 top-5 rounded-lg border border-white/10 bg-ink-900/80 backdrop-blur transition-transform duration-500 group-hover:-translate-y-1">
        <div className="flex items-center gap-1.5 border-b border-white/[0.06] px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="ml-2 truncate font-mono text-[10px] text-slate-500">{p.title.toLowerCase().replace(/\s+/g, '-')}.app</span>
        </div>
        <div className="space-y-2 p-3">
          <div className="flex items-center justify-between font-mono text-[11px]">
            <span className="truncate text-slate-300">{p.endpoint}</span>
            <span className="ml-2 shrink-0 rounded px-1.5 py-0.5 text-[10px]" style={{ background: `${a}22`, color: a }}>
              200
            </span>
          </div>
          <div className="h-1.5 w-3/4 rounded-full bg-white/10" />
          <div className="h-1.5 w-1/2 rounded-full bg-white/10" />
          {featured && (
            <div className="grid grid-cols-3 gap-2 pt-2">
              {[0.7, 0.45, 0.85].map((h, i) => (
                <div key={i} className="flex h-16 items-end rounded-md bg-white/[0.04] p-1.5">
                  <motion.div
                    initial={{ height: 0 }}
                    whileInView={{ height: `${h * 100}%` }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full rounded-sm"
                    style={{ background: `linear-gradient(to top, ${a}, ${b})` }}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ p, i }: { p: Project; i: number }) {
  const featured = i === 0;
  const [hovering, setHovering] = useState(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-5, 5]), { stiffness: 200, damping: 20 });

  const onMove = (e: MouseEvent<HTMLElement>) => {
    spotlightHandler(e);
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    setHovering(false);
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay: (i % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      style={hovering ? { rotateX: rx, rotateY: ry, transformPerspective: 1100 } : undefined}
      onMouseEnter={() => setHovering(true)}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`card spotlight group flex flex-col p-3 ${featured ? 'md:col-span-2 md:grid md:grid-cols-[1.1fr_1fr] md:gap-3' : ''}`}
    >
      <Preview p={p} featured={featured} />

      <div className="flex flex-1 flex-col p-4 md:p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-widest text-slate-500">{p.kind}</div>
            <h3 className={`mt-1.5 font-display font-semibold text-white ${featured ? 'text-2xl md:text-3xl' : 'text-xl'}`}>{p.title}</h3>
            <div className="mt-1 text-xs text-slate-500">
              {p.role} · {p.period}
            </div>
          </div>
          {p.codeLink && (
            <a
              href={p.codeLink}
              target="_blank"
              rel="noreferrer"
              aria-label={`${p.title} source on GitHub`}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/10 text-slate-300 transition-all hover:rotate-45 hover:border-accent hover:bg-accent hover:text-ink-950"
            >
              <ArrowUpRight size={18} />
            </a>
          )}
        </div>

        <dl className="mt-4 space-y-3 text-sm leading-relaxed">
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-widest text-rose-300/80">Problem</dt>
            <dd className="mt-1 text-slate-400">{p.problem}</dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-widest text-mint/90">Solution</dt>
            <dd className="mt-1 text-slate-300">{p.solution}</dd>
          </div>
        </dl>

        {featured && (
          <ul className="mt-4 space-y-1.5">
            {p.highlights.map((h) => (
              <li key={h} className="flex items-center gap-2 text-sm text-slate-300">
                <Check size={14} className="text-accent" /> {h}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
          {p.tags.map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
          {!p.codeLink && <span className="chip border-amber-400/20 text-amber-200/80">private · client</span>}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 md:py-32">
      <SectionHeading
        index="04"
        label="Projects"
        title="Problems I’ve"
        highlight="solved end to end."
        description="Client and personal builds — each owned from the UI down to the database."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <ProjectCard key={p.title} p={p} i={i} />
        ))}
      </div>

      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mt-10 flex justify-center">
        <a href={personalInfo.github} target="_blank" rel="noreferrer" className="btn-ghost group">
          <FaGithub size={18} /> More on GitHub
          <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </motion.div>
    </section>
  );
}

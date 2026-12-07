import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ChevronDown, MapPin } from 'lucide-react';
import { experiences, type Experience as Exp } from '../data/profileData';
import SectionHeading from './ui/SectionHeading';
import { spotlightHandler } from '../hooks/useSpotlight';

function Item({ exp, index }: { exp: Exp; index: number }) {
  const [open, setOpen] = useState(index === 0);
  const preview = 3;
  const visible = open ? exp.achievements : exp.achievements.slice(0, preview);
  const more = exp.achievements.length - preview;

  return (
    <motion.li
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative pl-10 md:pl-0"
    >
      {/* node */}
      <span className="absolute left-[7px] top-8 z-10 md:left-[calc(220px+31px)]">
        <span className={`relative flex h-[18px] w-[18px] items-center justify-center rounded-full border-2 ${exp.current ? 'border-accent bg-ink-950' : 'border-ink-600 bg-ink-950'}`}>
          <span className={`h-1.5 w-1.5 rounded-full ${exp.current ? 'bg-accent' : 'bg-slate-500'}`} />
          {exp.current && <span className="absolute inset-0 animate-ping2 rounded-full border border-accent" />}
        </span>
      </span>

      <div className="md:grid md:grid-cols-[220px_80px_1fr]">
        <div className="pb-3 pt-7 md:text-right">
          <div className="font-mono text-xs text-accent">{exp.period}</div>
          <div className="mt-1 text-xs text-slate-500">{exp.type}</div>
        </div>
        <div className="hidden md:block" />

        <article onMouseMove={spotlightHandler} className="card spotlight p-6 md:p-7">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="font-display text-xl font-semibold text-white">{exp.role}</h3>
              <div className="mt-1 text-[15px] text-slate-300">{exp.company}</div>
              <div className="mt-2 font-mono text-[11px] text-slate-500">{exp.focus}</div>
            </div>
            <div className="flex items-center gap-2">
              {exp.current && <span className="rounded-full border border-mint/30 bg-mint/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-mint">current</span>}
              <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                <MapPin size={12} /> {exp.location}
              </span>
            </div>
          </div>

          <p className="mt-4 text-sm italic text-slate-400">{exp.summary}</p>

          <ul className="mt-4 space-y-2.5">
            <AnimatePresence initial={false}>
              {visible.map((a) => (
                <motion.li
                  key={a}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex gap-3 overflow-hidden text-[15px] leading-relaxed text-slate-300"
                >
                  <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-accent" />
                  <span>{a}</span>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>

          {more > 0 && (
            <button
              onClick={() => setOpen((o) => !o)}
              className="mt-4 inline-flex items-center gap-1 font-mono text-xs text-accent transition-colors hover:text-accent-soft"
              aria-expanded={open}
            >
              {open ? 'show less' : `+${more} more`}
              <ChevronDown size={14} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
            </button>
          )}

          <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-5">
            {exp.stack.map((s) => (
              <span key={s} className="chip">
                {s}
              </span>
            ))}
          </div>
        </article>
      </div>
    </motion.li>
  );
}

export default function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="experience" className="relative py-24 md:py-32">
      <SectionHeading
        index="03"
        label="Experience"
        title="Where I’ve been"
        highlight="shipping."
        description="Enterprise warehouse platforms in production — features owned from UI to database."
      />

      <ol ref={ref} className="relative space-y-8">
        {/* rail */}
        <div aria-hidden className="absolute bottom-0 left-[15px] top-8 w-px bg-white/[0.08] md:left-[calc(220px+39px)]">
          <motion.div style={{ scaleY }} className="h-full w-full origin-top bg-gradient-to-b from-accent via-violet to-transparent" />
        </div>
        {experiences.map((exp, i) => (
          <Item key={exp.company} exp={exp} index={i} />
        ))}
      </ol>
    </section>
  );
}

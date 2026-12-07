import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/profileData';
import { INTRO_KEY } from '../hooks/intro';

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Full-screen name reveal: letters of "Jaimik." rise one by one, then the
 * panel wipes upward to uncover the page. Calls onDone when the wipe starts.
 */
export default function Intro({ onDone }: { onDone: () => void }) {
  const [leaving, setLeaving] = useState(false);
  const letters = [...personalInfo.firstName, '.'];

  useEffect(() => {
    try {
      sessionStorage.setItem(INTRO_KEY, '1');
    } catch {
      /* private mode: just play it */
    }
    // always open on the hero, not wherever the browser restored the scroll
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    document.documentElement.style.overflow = 'hidden';
    const leave = setTimeout(() => {
      setLeaving(true);
      onDone();
    }, 1500);
    const unlock = setTimeout(() => (document.documentElement.style.overflow = ''), 2300);
    return () => {
      clearTimeout(leave);
      clearTimeout(unlock);
      document.documentElement.style.overflow = '';
    };
  }, [onDone]);

  return (
    <motion.div
      aria-hidden
      initial={{ clipPath: 'inset(0 0 0% 0)' }}
      animate={{ clipPath: leaving ? 'inset(0 0 100% 0)' : 'inset(0 0 0% 0)' }}
      transition={{ duration: 0.95, ease }}
      className="fixed inset-0 z-[100] grid place-items-center bg-gradient-to-br from-accent via-sky-400 to-violet text-ink-950"
    >
      {/* drifting shapes */}
      <motion.span
        className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/25 blur-2xl"
        animate={{ x: [0, -30, 0], y: [0, 25, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.span
        className="absolute -bottom-20 left-[12%] h-56 w-56 rounded-[42%_58%_63%_37%/45%_41%_59%_55%] bg-ink-950/15"
        animate={{ rotate: [0, 25, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div animate={{ y: leaving ? -60 : 0, opacity: leaving ? 0 : 1 }} transition={{ duration: 0.7, ease }} className="relative text-center">
        <div className="flex overflow-hidden font-display text-[clamp(64px,13vw,170px)] font-bold leading-[1.05] tracking-[-0.05em]">
          {letters.map((ch, i) => (
            <motion.span
              key={i}
              className={`inline-block ${i === letters.length - 1 ? 'text-white' : ''}`}
              initial={{ y: '110%', rotate: 8 }}
              animate={{ y: 0, rotate: 0 }}
              transition={{ duration: 0.75, delay: 0.1 + i * 0.06, ease }}
            >
              {ch}
            </motion.span>
          ))}
        </div>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.1, delay: 0.3, ease }}
          className="mx-auto mt-2 h-[3px] w-full origin-left rounded-full bg-ink-950/70"
        />
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: leaving ? 0 : 0.85, y: 0 }}
        transition={{ duration: 0.6, delay: leaving ? 0 : 0.6 }}
        className="absolute inset-x-0 bottom-8 text-center font-mono text-sm"
      >
        {personalInfo.role} · {personalInfo.location}
      </motion.p>
    </motion.div>
  );
}

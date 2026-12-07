import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

type Props = { index: string; label: string; title: string; highlight?: string; description?: ReactNode; align?: 'left' | 'center' };

const ease = [0.22, 1, 0.36, 1] as const;

/** Section header: mono eyebrow, then a title that reveals word by word. */
export default function SectionHeading({ index, label, title, highlight, description, align = 'left' }: Props) {
  const center = align === 'center';
  const words = [...title.split(' ').map((w) => ({ w, hi: false })), ...(highlight ? highlight.split(' ').map((w) => ({ w, hi: true })) : [])];

  return (
    <motion.header
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-80px' }}
      transition={{ staggerChildren: 0.05 }}
      className={`mb-12 md:mb-16 ${center ? 'mx-auto max-w-2xl text-center' : 'max-w-3xl'}`}
    >
      <motion.div
        variants={{ hidden: { opacity: 0, x: -12 }, show: { opacity: 1, x: 0, transition: { duration: 0.5, ease } } }}
        className={`mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-accent ${center ? 'justify-center' : ''}`}
      >
        <span className="text-slate-500">{index}</span>
        <motion.span
          variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.6, ease } } }}
          className="h-px w-8 origin-left bg-gradient-to-r from-accent to-transparent"
        />
        <span>{label}</span>
      </motion.div>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
        {words.map(({ w, hi }, i) => (
          <span key={i} className="mr-[0.25em] inline-block overflow-hidden pb-1 align-bottom">
            <motion.span
              className={`inline-block ${hi ? 'text-gradient' : ''}`}
              variants={{ hidden: { y: '110%' }, show: { y: 0, transition: { duration: 0.7, ease } } }}
            >
              {w}
            </motion.span>
          </span>
        ))}
      </h2>
      {description && (
        <motion.p
          variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }}
          className="mt-5 text-base leading-relaxed text-slate-400 md:text-lg"
        >
          {description}
        </motion.p>
      )}
    </motion.header>
  );
}

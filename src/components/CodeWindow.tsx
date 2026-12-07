import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

type Tok = [string, string]; // [text, tailwind color class]

const k = 'text-violet';
const s = 'text-emerald-300';
const p = 'text-slate-400';
const v = 'text-sky-300';
const f = 'text-amber-200';
const c = 'text-slate-500 italic';
const w = 'text-slate-200';

const lines: Tok[][] = [
  [['// engineer.ts', c]],
  [['const ', k], ['engineer', v], [' = {', p]],
  [['  name', w], [': ', p], ["'Jaimik Chauhan'", s], [',', p]],
  [['  role', w], [': ', p], ["'Full-Stack Engineer'", s], [',', p]],
  [['  experience', w], [': ', p], ["'~4 years'", s], [',', p]],
  [['  frontend', w], [': [', p], ["'Angular'", s], [', ', p], ["'React'", s], [', ', p], ["'TS'", s], ['],', p]],
  [['  backend', w], [': [', p], ["'Java'", s], [', ', p], ["'Spring Boot'", s], [', ', p], ["'Microservices'", s], ['],', p]],
  [['  data', w], [': [', p], ["'MySQL'", s], [', ', p], ["'MSSQL'", s], [', ', p], ["'Redis'", s], ['],', p]],
  [['  alsoDoes', w], [': [', p], ["'code review'", s], [', ', p], ["'mentoring'", s], ['],', p]],
  [['};', p]],
  [['', p]],
  [['await ', k], ['engineer', v], ['.', p], ['build', f], ['(', p], ['yourTeam', v], [');', p]],
];

const total = lines.reduce((n, l) => n + l.reduce((m, t) => m + t[0].length, 0) + 1, 0);

export default function CodeWindow() {
  const reduce = useReducedMotion();
  const [chars, setChars] = useState(reduce ? total : 0);
  const done = chars >= total;

  useEffect(() => {
    if (reduce) return;
    const start = setTimeout(() => {
      const id = setInterval(() => {
        setChars((n) => {
          if (n >= total) {
            clearInterval(id);
            return n;
          }
          return n + 2;
        });
      }, 22);
    }, 900);
    return () => clearTimeout(start);
  }, [reduce]);

  // render tokens up to `chars`
  let budget = chars;
  let cursorLine = -1;
  const rendered = lines.map((line, li) => {
    const out: JSX.Element[] = [];
    for (let ti = 0; ti < line.length; ti++) {
      if (budget <= 0) break;
      const [text, cls] = line[ti];
      const shown = text.slice(0, budget);
      budget -= shown.length;
      out.push(
        <span key={ti} className={cls}>
          {shown}
        </span>,
      );
    }
    if (budget > 0) budget -= 1; // newline
    else if (cursorLine === -1) cursorLine = li;
    return out;
  });
  if (cursorLine === -1) cursorLine = lines.length - 1;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotateX: 8 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformPerspective: 1200 }}
      className="relative"
    >
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-accent/40 via-white/5 to-violet/40 opacity-70 blur-[1px]" />
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-ink-900/95 shadow-2xl shadow-accent/10">
        {/* title bar */}
        <div className="flex items-center gap-2 border-b border-white/[0.06] bg-ink-800/60 px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          <div className="ml-3 flex gap-1 font-mono text-[11px]">
            <span className="rounded-md bg-white/[0.06] px-2.5 py-1 text-slate-200">engineer.ts</span>
            <span className="hidden px-2.5 py-1 text-slate-500 sm:inline">api.controller.java</span>
            <span className="hidden px-2.5 py-1 text-slate-500 lg:inline">schema.sql</span>
          </div>
        </div>

        {/* code */}
        <pre className="min-h-[300px] overflow-x-auto px-4 py-4 font-mono text-[12px] leading-[1.75] sm:text-[13px]">
          {rendered.map((toks, i) => (
            <div key={i} className="flex">
              <span className="mr-4 w-5 shrink-0 select-none text-right text-slate-600">{i + 1}</span>
              <span className="whitespace-pre">
                {toks}
                {i === cursorLine && <span className="ml-px inline-block h-[1.1em] w-[7px] translate-y-[3px] animate-blink bg-accent" />}
              </span>
            </div>
          ))}
        </pre>

        {/* terminal */}
        <div className="border-t border-white/[0.06] bg-ink-950/80 px-4 py-3 font-mono text-[11px] sm:text-xs">
          <div className="text-slate-500">
            <span className="text-mint">➜</span> <span className="text-sky-300">~/jaimik</span> npm run ship
          </div>
          <motion.div initial={false} animate={{ opacity: done ? 1 : 0, y: done ? 0 : 4 }} transition={{ duration: 0.4 }} className="mt-1 space-y-0.5">
            <div className="text-slate-400">
              <span className="text-mint">✓</span> ui · api · db compiled <span className="text-slate-600">in 1.8s</span>
            </div>
            <div className="text-slate-400">
              <span className="text-mint">✓</span> deployed <span className="text-slate-600">→</span> <span className="text-accent">200 OK</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* floating badges */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute -right-4 -top-6 hidden animate-float rounded-xl border border-white/10 bg-ink-800/90 px-3 py-2 font-mono text-[11px] shadow-xl backdrop-blur sm:block"
      >
        <span className="text-mint">GET</span> <span className="text-slate-300">/api/v1/orders</span>
        <div className="mt-0.5 text-slate-500">
          <span className="text-accent">200</span> · 38ms · cached
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.7, duration: 0.6 }}
        style={{ animationDelay: '1.5s' }}
        className="absolute -bottom-5 -left-5 hidden animate-float rounded-xl border border-white/10 bg-ink-800/90 px-3 py-2 font-mono text-[11px] shadow-xl backdrop-blur sm:block"
      >
        <span className="text-violet">i18n</span> <span className="text-slate-300">multi-language UI</span>
      </motion.div>
    </motion.div>
  );
}

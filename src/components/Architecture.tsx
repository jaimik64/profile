import { useState } from 'react';
import { motion } from 'framer-motion';
import { Monitor, Network, Layers, Database } from 'lucide-react';
import { architecture } from '../data/profileData';
import Reveal from './ui/Reveal';

const icons = [Monitor, Network, Layers, Database];
const tints = ['#22d3ee', '#a78bfa', '#f59e0b', '#34d399'];

function Connector({ i }: { i: number }) {
  return (
    <div aria-hidden className="relative flex items-center justify-center lg:h-auto">
      {/* horizontal on desktop */}
      <div className="relative hidden h-px w-full bg-gradient-to-r from-white/10 via-white/20 to-white/10 lg:block">
        <span
          className="absolute top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 animate-packet-x rounded-full bg-accent shadow-[0_0_12px_3px_rgba(34,211,238,.6)]"
          style={{ animationDelay: `${i * 0.6}s` }}
        />
        <span
          className="absolute top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 animate-packet-x rounded-full bg-violet shadow-[0_0_12px_3px_rgba(167,139,250,.6)]"
          style={{ animationDelay: `${i * 0.6 + 1.2}s`, animationDirection: 'reverse' }}
        />
      </div>
      {/* vertical on mobile */}
      <div className="relative h-10 w-px bg-gradient-to-b from-white/10 via-white/20 to-white/10 lg:hidden">
        <span
          className="absolute left-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 animate-packet-y rounded-full bg-accent shadow-[0_0_12px_3px_rgba(34,211,238,.6)]"
          style={{ animationDelay: `${i * 0.6}s` }}
        />
      </div>
    </div>
  );
}

/** Animated request-flow diagram: Client → API → Services → Data. */
export default function Architecture() {
  const [hover, setHover] = useState<number | null>(null);

  return (
    <Reveal className="card mt-6 overflow-hidden p-6 md:p-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-slate-500">How a request flows through my work</div>
          <p className="mt-2 text-sm text-slate-400">Hover a layer to see the tools I reach for.</p>
        </div>
        <div className="flex items-center gap-4 font-mono text-[11px] text-slate-500">
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" /> request
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-violet" /> response
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 items-center lg:grid-cols-[1fr_56px_1fr_56px_1fr_56px_1fr]">
        {architecture.map((node, i) => {
          const Icon = icons[i];
          const dim = hover !== null && hover !== i;
          return (
            <div key={node.id} className="contents">
              <motion.div
                onHoverStart={() => setHover(i)}
                onHoverEnd={() => setHover(null)}
                whileHover={{ y: -6 }}
                animate={{ opacity: dim ? 0.45 : 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                className="relative rounded-xl border border-white/[0.08] bg-ink-800/70 p-5"
                style={{ boxShadow: hover === i ? `0 0 0 1px ${tints[i]}55, 0 20px 50px -20px ${tints[i]}66` : undefined }}
              >
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-lg" style={{ background: `${tints[i]}1a`, color: tints[i] }}>
                    <Icon size={18} />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-slate-500">layer 0{i + 1}</div>
                    <div className="font-display font-semibold text-white">{node.title}</div>
                  </div>
                </div>
                <p className="mt-3 text-xs text-slate-400">{node.caption}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {node.tech.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
              {i < architecture.length - 1 && <Connector i={i} />}
            </div>
          );
        })}
      </div>
    </Reveal>
  );
}

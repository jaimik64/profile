import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Briefcase, Code2, Copy, FileDown, FolderGit2, Hash, Mail, Search, User } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { personalInfo } from '../data/profileData';

type Action = { id: string; label: string; group: string; icon: ReactNode; hint?: string; run: () => void };

const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

export default function CommandPalette({ open, setOpen, notify }: { open: boolean; setOpen: (v: boolean) => void; notify: (m: string) => void }) {
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions = useMemo<Action[]>(
    () => [
      { id: 'about', label: 'About', group: 'Navigate', icon: <User size={16} />, run: () => go('about') },
      { id: 'stack', label: 'Skills', group: 'Navigate', icon: <Code2 size={16} />, run: () => go('skills') },
      { id: 'exp', label: 'Experience', group: 'Navigate', icon: <Briefcase size={16} />, run: () => go('experience') },
      { id: 'proj', label: 'Projects', group: 'Navigate', icon: <FolderGit2 size={16} />, run: () => go('projects') },
      { id: 'contact', label: 'Contact', group: 'Navigate', icon: <Hash size={16} />, run: () => go('contact') },
      {
        id: 'copy',
        label: 'Copy email address',
        group: 'Actions',
        hint: personalInfo.email,
        icon: <Copy size={16} />,
        run: () => navigator.clipboard?.writeText(personalInfo.email).then(() => notify('Email copied to clipboard')),
      },
      { id: 'mail', label: 'Send an email', group: 'Actions', icon: <Mail size={16} />, run: () => (window.location.href = `mailto:${personalInfo.email}`) },
      {
        id: 'resume',
        label: 'Download resume',
        group: 'Actions',
        icon: <FileDown size={16} />,
        run: () => {
          const a = document.createElement('a');
          a.href = personalInfo.resume;
          a.download = 'Jaimik_Chauhan_Resume.pdf';
          a.click();
        },
      },
      { id: 'gh', label: 'GitHub', group: 'Links', hint: 'github.com/jaimik64', icon: <FaGithub size={16} />, run: () => window.open(personalInfo.github, '_blank', 'noopener') },
      { id: 'li', label: 'LinkedIn', group: 'Links', hint: 'in/jaimikchauhan64', icon: <FaLinkedin size={16} />, run: () => window.open(personalInfo.linkedin, '_blank', 'noopener') },
    ],
    [notify],
  );

  const filtered = actions.filter((a) => a.label.toLowerCase().includes(query.toLowerCase()) || a.group.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen(!open);
      }
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, setOpen]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setIndex(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  useEffect(() => setIndex(0), [query]);

  const run = (a?: Action) => {
    if (!a) return;
    setOpen(false);
    setTimeout(a.run, 120);
  };

  const onListKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setIndex((i) => (i + 1) % Math.max(filtered.length, 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setIndex((i) => (i - 1 + filtered.length) % Math.max(filtered.length, 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      run(filtered[index]);
    }
  };

  let lastGroup = '';

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-[14vh]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-ink-950/70 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-ink-900/95 shadow-2xl shadow-black/60"
            onKeyDown={onListKey}
          >
            <div className="flex items-center gap-3 border-b border-white/[0.07] px-4">
              <Search size={16} className="text-slate-500" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search…"
                className="h-14 w-full bg-transparent text-[15px] text-white placeholder:text-slate-500 focus:outline-none"
                aria-label="Search commands"
              />
              <kbd className="rounded border border-white/10 px-1.5 py-0.5 font-mono text-[10px] text-slate-500">ESC</kbd>
            </div>
            <ul className="max-h-[50vh] overflow-y-auto p-2" role="listbox">
              {filtered.length === 0 && <li className="px-3 py-8 text-center text-sm text-slate-500">No results for “{query}”</li>}
              {filtered.map((a, i) => {
                const header = a.group !== lastGroup ? a.group : null;
                lastGroup = a.group;
                return (
                  <li key={a.id}>
                    {header && <div className="px-3 pb-1 pt-3 font-mono text-[10px] uppercase tracking-widest text-slate-500">{header}</div>}
                    <button
                      role="option"
                      aria-selected={i === index}
                      onMouseMove={() => setIndex(i)}
                      onClick={() => run(a)}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${i === index ? 'bg-white/[0.07] text-white' : 'text-slate-300'}`}
                    >
                      <span className={i === index ? 'text-accent' : 'text-slate-500'}>{a.icon}</span>
                      <span className="flex-1">{a.label}</span>
                      {a.hint && <span className="hidden font-mono text-xs text-slate-500 sm:block">{a.hint}</span>}
                      {i === index && <ArrowRight size={14} className="text-accent" />}
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="flex items-center justify-between border-t border-white/[0.07] px-4 py-2.5 font-mono text-[10px] text-slate-500">
              <span>↑↓ navigate · ↵ select</span>
              <span>jaimik.dev</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

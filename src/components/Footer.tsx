import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, FileDown } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { personalInfo } from '../data/profileData';

export default function Footer() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 900);
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  return (
    <>
      <footer className="border-t border-white/[0.06]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-slate-500 sm:flex-row sm:px-8">
          <div className="font-mono text-xs">
            © {new Date().getFullYear()} {personalInfo.name} · Built with React, TypeScript &amp; Framer Motion
          </div>
          <div className="flex items-center gap-4">
            <a href={personalInfo.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="transition-colors hover:text-white">
              <FaGithub size={18} />
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition-colors hover:text-white">
              <FaLinkedin size={18} />
            </a>
          </div>
        </div>
      </footer>

      {/* floating résumé pill, once the visitor has scrolled past the hero */}
      <AnimatePresence>
        {show && (
          <motion.a
            href={personalInfo.resume}
            download
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            whileHover={{ y: -3 }}
            className="group fixed bottom-6 left-6 z-40 hidden items-center gap-3 rounded-full border border-white/10 bg-ink-800/90 py-2 pl-2 pr-4 text-sm shadow-2xl shadow-black/50 backdrop-blur transition-colors hover:border-accent/60 md:flex"
          >
            <span className="relative">
              <img src={personalInfo.photo} alt="" className="h-8 w-8 rounded-full object-cover" />
                          </span>
            <span className="leading-tight">
              <span className="block text-xs text-slate-400">
                {personalInfo.name} · {personalInfo.role}
              </span>
              <span className="flex items-center gap-1 text-slate-200">
                <FileDown size={13} className="text-accent" /> Download resume
              </span>
            </span>
          </motion.a>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {show && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            whileHover={{ y: -3 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 right-6 z-40 grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-ink-800/90 text-slate-200 shadow-xl backdrop-blur transition-colors hover:border-accent hover:text-accent"
            aria-label="Back to top"
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}

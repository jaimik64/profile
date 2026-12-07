import { useCallback, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import Background from './components/Background';
import Navbar from './components/Navbar';
import CommandPalette from './components/CommandPalette';
import Hero from './components/Hero';
import About from './components/About';
import TechStack from './components/TechStack';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Intro from './components/Intro';
import { shouldPlayIntro } from './hooks/intro';

export default function App() {
  const [palette, setPalette] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [showIntro, setShowIntro] = useState(shouldPlayIntro);
  const [ready, setReady] = useState(!showIntro);
  const introDone = useCallback(() => {
    setReady(true);
    window.setTimeout(() => setShowIntro(false), 1100); // unmount once the wipe has finished
  }, []);

  const notify = useCallback((m: string) => {
    setToast(m);
    window.setTimeout(() => setToast(null), 2200);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Background />
      {showIntro && <Intro onDone={introDone} />}
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-ink-950">
        Skip to content
      </a>
      {ready && <Navbar onOpenPalette={() => setPalette(true)} />}
      <CommandPalette open={palette} setOpen={setPalette} notify={notify} />

      <main className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* hero mounts after the intro so its entrance plays in view; space is reserved meanwhile */}
        {ready ? <Hero /> : <section id="top" className="min-h-[100svh]" aria-hidden />}
        <About />
        <TechStack />
        <Experience />
        <Projects />
        <Contact notify={notify} />
      </main>
      <Footer />

      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 20, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 20, x: '-50%' }}
            className="fixed bottom-6 left-1/2 z-[80] flex items-center gap-2 rounded-full border border-white/10 bg-ink-800/95 px-4 py-2.5 text-sm text-white shadow-2xl backdrop-blur"
          >
            <CheckCircle2 size={16} className="text-mint" /> {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}

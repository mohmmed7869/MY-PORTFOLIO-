import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Language } from '../types/portfolio';

interface IntroCurtainProps {
  lang: Language;
  name: string;
}

export const IntroCurtain: React.FC<IntroCurtainProps> = ({ lang, name }) => {
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return false;
    }
    try {
      if (sessionStorage.getItem('mm_intro_shown_v1')) return false;
    } catch {
      // Ignore storage access errors
    }
    return true;
  });

  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) return;

    const start = performance.now();
    const duration = 750;
    let rafId = 0;

    const step = (now: number) => {
      const pct = Math.min(1, (now - start) / duration);
      setProgress(Math.round(pct * 100));
      if (pct < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setTimeout(() => {
          setVisible(false);
          try {
            sessionStorage.setItem('mm_intro_shown_v1', '1');
          } catch {
            // Ignore
          }
        }, 120);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [visible]);

  const dismiss = () => {
    setVisible(false);
    try {
      sessionStorage.setItem('mm_intro_shown_v1', '1');
    } catch {
      // Ignore
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          onClick={dismiss}
          className="fixed inset-0 z-[100] bg-[#06070A] flex flex-col items-center justify-center px-6 cursor-pointer select-none"
        >
          <div className="w-full max-w-md space-y-5 text-center">
            <p className="font-mono tabular-nums text-xs tracking-widest text-[#F59E0B] font-semibold">
              {String(progress).padStart(3, '0')}%
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#F4F4F5] tracking-tight">
              {name}
            </h2>
            <p className="text-xs text-[#71717A]">
              {lang === 'ar'
                ? 'هندسة البرمجيات والذكاء الاصطناعي'
                : 'AI & Full-Stack Engineering'}
            </p>
            <div className="w-full h-px bg-white/10 overflow-hidden">
              <div
                className="h-full bg-[#F59E0B] transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

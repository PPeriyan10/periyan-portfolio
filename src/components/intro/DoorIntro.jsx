import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { KeyRound, SkipForward, Sparkles } from 'lucide-react';
import DigitalKey from './DigitalKey';
import DoorReveal from './DoorReveal';
import MagneticEffect from '../effects/MagneticEffect';
import { personalInfo } from '../../data/personal';

/**
 * Full-screen 3D Digital Door & Golden Key intro experience.
 * Sequence: idle -> inserting -> turning -> opening -> complete.
 * Supports Skip Intro, Escape key, and prefers-reduced-motion accessibility.
 */
export default function DoorIntro({ onComplete, reducedMotion }) {
  const [stage, setStage] = useState('idle'); // 'idle' | 'inserting' | 'turning' | 'opening'

  const handleUnlock = useCallback(() => {
    if (stage !== 'idle') return;

    if (reducedMotion) {
      setStage('opening');
      window.setTimeout(() => {
        onComplete();
      }, 320);
      return;
    }

    setStage('inserting');
  }, [stage, reducedMotion, onComplete]);

  useEffect(() => {
    if (reducedMotion) return undefined;

    let timer;
    if (stage === 'inserting') {
      timer = window.setTimeout(() => setStage('turning'), 560);
    } else if (stage === 'turning') {
      timer = window.setTimeout(() => setStage('opening'), 540);
    } else if (stage === 'opening') {
      timer = window.setTimeout(() => onComplete(), 1150);
    }
    return () => {
      if (timer) window.clearTimeout(timer);
    };
  }, [stage, reducedMotion, onComplete]);

  // Allow Escape key to skip intro cleanly
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onComplete();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onComplete]);

  const isDoorOpen = stage === 'opening';
  const isUnlocking = stage !== 'idle';

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: reducedMotion ? 1 : 1.04 }}
      transition={{ duration: reducedMotion ? 0.25 : 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#030612] px-4 py-6"
      role="dialog"
      aria-modal="true"
      aria-label="Unlock My Intelligence Intro"
    >
      {/* Ambient backdrop glow & subtle neural grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 42%, rgba(56, 189, 248, 0.14), rgba(139, 92, 246, 0.08) 38%, transparent 70%)',
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-neural-grid bg-[size:42px_42px] opacity-35" />

      {/* Top Bar: Brand Identity + Skip Intro */}
      <div className="relative z-20 flex w-full max-w-5xl items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-amber-400 shadow-[0_0_12px_#f59e0b]" />
          <span className="font-mono text-[11px] tracking-[0.22em] text-slate-300 sm:text-xs">
            {personalInfo.brandTitle}
          </span>
        </div>

        <button
          type="button"
          onClick={onComplete}
          className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/75 px-3.5 py-1.5 text-xs font-medium text-slate-300 backdrop-blur-md transition hover:border-sky-400/60 hover:text-white"
        >
          <span>Skip Intro</span>
          <SkipForward className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Main Stage: 3D Door + Floating Golden Key */}
      <div className="relative z-10 my-auto flex flex-col items-center justify-center pt-4">
        {/* Quote Header */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 text-center sm:mb-8"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-amber-300">
            <Sparkles className="h-3 w-3" />
            Neural Vault Gate
          </span>
          <h1 className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl">
            {personalInfo.introQuote}
          </h1>
        </motion.div>

        {/* Door Frame + Key Assembly */}
        <div className="relative flex items-center justify-center">
          {/* Outer Portal Frame */}
          <div className="perspective-door relative h-[300px] w-[220px] rounded-t-2xl border border-sky-400/25 bg-[#060b1c] p-2 shadow-[0_24px_80px_rgba(2,6,23,0.95),0_0_50px_rgba(56,189,248,0.12)] sm:h-[360px] sm:w-[268px] md:h-[390px] md:w-[290px]">
            {/* Golden unlock seam light */}
            <motion.div
              animate={{
                opacity: stage === 'turning' || isDoorOpen ? 1 : 0.15,
              }}
              transition={{ duration: 0.35 }}
              className="pointer-events-none absolute -inset-[1px] rounded-t-2xl border border-amber-400/60 shadow-[0_0_30px_rgba(245,158,11,0.3)]"
            />

            {/* Interior Portal Revealed Behind Door */}
            <div className="relative h-full w-full overflow-hidden rounded-t-xl border border-slate-800/80">
              <DoorReveal isOpen={isDoorOpen} />

              {/* 3D Swinging Door Leaf */}
              <motion.div
                style={{ transformOrigin: 'left center' }}
                animate={
                  isDoorOpen
                    ? reducedMotion
                      ? { opacity: 0 }
                      : { rotateY: -108 }
                    : { rotateY: 0, opacity: 1 }
                }
                transition={{
                  duration: reducedMotion ? 0.25 : 1.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="preserve-3d backface-hidden relative z-10 flex h-full w-full flex-col justify-between rounded-t-xl border border-slate-700/80 bg-gradient-to-br from-[#101935] via-[#0a1024] to-[#060a18] p-4 shadow-[inset_0_0_32px_rgba(56,189,248,0.08)]"
              >
                {/* Decorative top circuit panel */}
                <div className="flex items-center justify-between border-b border-sky-500/20 pb-2.5">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-sky-300/80">
                    GATE // 01
                  </span>
                  <span
                    className={`h-2 w-2 rounded-full transition-colors duration-300 ${
                      stage === 'turning' || isDoorOpen
                        ? 'bg-emerald-400 shadow-[0_0_10px_#34d399]'
                        : 'bg-amber-400 shadow-[0_0_10px_#f59e0b]'
                    }`}
                  />
                </div>

                {/* Geometric inlaid door panels */}
                <div className="relative my-3 flex flex-1 flex-col items-center justify-center rounded-lg border border-slate-700/60 bg-slate-950/40 px-3">
                  {/* Subtle vertical neon spine */}
                  <div className="pointer-events-none absolute inset-y-4 left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-sky-400/35 to-transparent" />

                  {/* Lock Cylinder / Keyhole (right side of door leaf) */}
                  <div className="relative ml-auto mr-1 flex h-16 w-16 items-center justify-center rounded-full border border-amber-400/50 bg-[#070b18] shadow-[0_0_24px_rgba(245,158,11,0.25)] sm:h-[72px] sm:w-[72px]">
                    <motion.div
                      animate={
                        stage === 'turning' || isDoorOpen
                          ? { rotate: 90, scale: 1.06 }
                          : { rotate: 0, scale: 1 }
                      }
                      transition={{ duration: 0.45, ease: [0.34, 1.4, 0.64, 1] }}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-amber-300/60 bg-gradient-to-b from-amber-500/20 to-amber-900/20"
                    >
                      {/* Keyhole Slot */}
                      <div className="flex flex-col items-center">
                        <div className="h-3 w-3 rounded-full bg-amber-300 shadow-[0_0_8px_#fde68a]" />
                        <div className="-mt-0.5 h-3.5 w-1.5 rounded-b-sm bg-amber-400" />
                      </div>
                    </motion.div>
                  </div>

                  <span className="mt-4 font-mono text-[10px] tracking-[0.22em] text-slate-400">
                    {stage === 'idle' && 'LOCKED • AWAITING KEY'}
                    {stage === 'inserting' && 'KEY ENGAGING...'}
                    {stage === 'turning' && 'VERIFYING CIPHER...'}
                    {stage === 'opening' && 'DOOR UNLOCKED'}
                  </span>
                </div>

                {/* Bottom door threshold indicator */}
                <div className="flex items-center justify-between border-t border-slate-800/80 pt-2.5 font-mono text-[10px] text-slate-500">
                  <span>DS • AI • ML</span>
                  <span>PERIYAN</span>
                </div>
              </motion.div>
            </div>

            {/* Golden Key positioned beside the keyhole */}
            <div className="absolute right-[-74px] top-1/2 z-30 -translate-y-1/2 sm:right-[-84px]">
              <DigitalKey stage={stage} reducedMotion={reducedMotion} />
            </div>
          </div>
        </div>

        {/* Interactive Unlock Action */}
        <div className="mt-7 flex flex-col items-center gap-3 sm:mt-9">
          <MagneticEffect disabled={reducedMotion}>
            <button
              type="button"
              onClick={handleUnlock}
              disabled={isUnlocking}
              className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-amber-400/60 bg-gradient-to-r from-amber-500/20 via-sky-500/20 to-violet-500/20 px-7 py-3.5 font-display text-sm font-semibold tracking-wide text-white shadow-[0_0_30px_rgba(245,158,11,0.22)] backdrop-blur-md transition-all hover:border-amber-300 hover:shadow-[0_0_38px_rgba(245,158,11,0.38)] disabled:cursor-wait disabled:opacity-80 sm:text-base"
            >
              <KeyRound className="h-4 w-4 text-amber-300 transition-transform duration-300 group-hover:rotate-[-18deg]" />
              <span>
                {stage === 'idle' && 'Unlock My Portfolio'}
                {stage === 'inserting' && 'Inserting Key...'}
                {stage === 'turning' && 'Unlocking...'}
                {stage === 'opening' && 'Entering Portfolio...'}
              </span>
            </button>
          </MagneticEffect>

          <AnimatePresence>
            {stage === 'idle' && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-xs text-slate-400"
              >
                Click to unlock or press <kbd className="rounded border border-slate-700 bg-slate-900 px-1.5 py-0.5 font-mono text-[10px] text-slate-300">Esc</kbd> to skip
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

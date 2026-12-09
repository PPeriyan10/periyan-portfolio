import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Download,
  FileWarning,
  Github,
  Linkedin,
  MapPin,
  Sparkles,
  X,
} from 'lucide-react';
import { personalInfo } from '../../data/personal';
import FloatingStats from '../effects/FloatingStats';
import MagneticEffect from '../effects/MagneticEffect';

export default function Hero({ reducedMotion }) {
  const [imgError, setImgError] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [checkingResume, setCheckingResume] = useState(false);

  const handleResumeDownload = async () => {
    setCheckingResume(true);
    try {
      const response = await fetch(personalInfo.resumeUrl, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';
      if (response.ok && contentType.toLowerCase().includes('pdf')) {
        const link = document.createElement('a');
        link.href = personalInfo.resumeUrl;
        link.download = personalInfo.resumeFileName;
        document.body.appendChild(link);
        link.click();
        link.remove();
      } else {
        setResumeModalOpen(true);
      }
    } catch {
      setResumeModalOpen(true);
    } finally {
      setCheckingResume(false);
    }
  };

  const containerMotion = reducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <section
      id="hero"
      className="relative mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6 sm:pt-14 lg:px-8 lg:pb-28 lg:pt-20"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Identity & Intro */}
        <motion.div {...containerMotion} className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-500/10 px-3.5 py-1.5 text-xs font-medium text-sky-300">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              <span>{personalInfo.availabilityStatus}</span>
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/70 px-3 py-1.5 text-xs text-slate-300">
              <MapPin className="h-3.5 w-3.5 text-violet-300" />
              <span>{personalInfo.location}</span>
            </div>
          </div>

          <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {personalInfo.name}
          </h1>

          <p className="mt-3 font-mono text-xs font-medium tracking-wide text-sky-300 sm:text-sm">
            {personalInfo.roleLine}
          </p>

          <h2 className="mt-5 bg-gradient-to-r from-white via-sky-100 to-violet-200 bg-clip-text font-display text-2xl font-semibold leading-snug text-transparent sm:text-3xl">
            {personalInfo.headline}
          </h2>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {personalInfo.shortIntro}
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <MagneticEffect disabled={reducedMotion}>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(56,189,248,0.3)] transition hover:brightness-110"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </MagneticEffect>

            <MagneticEffect disabled={reducedMotion}>
              <button
                type="button"
                onClick={handleResumeDownload}
                disabled={checkingResume}
                className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/80 px-6 py-3 text-sm font-semibold text-slate-100 backdrop-blur-md transition hover:border-amber-400/60 hover:text-amber-200 disabled:opacity-60"
              >
                <Download className="h-4 w-4 text-amber-300" />
                <span>{checkingResume ? 'Checking...' : 'Download Resume'}</span>
              </button>
            </MagneticEffect>
          </div>

          {/* Social Links */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={personalInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/75 px-4 py-2.5 text-xs font-medium text-slate-200 transition hover:border-sky-400/60 hover:bg-sky-500/10 hover:text-white"
            >
              <Github className="h-4 w-4 text-sky-300 transition group-hover:scale-110" />
              <span>GitHub</span>
              <span className="font-mono text-[11px] text-slate-400 group-hover:text-sky-200">
                ({personalInfo.githubHandle})
              </span>
            </a>

            <a
              href={personalInfo.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/75 px-4 py-2.5 text-xs font-medium text-slate-200 transition hover:border-sky-400/60 hover:bg-sky-500/10 hover:text-white"
            >
              <Linkedin className="h-4 w-4 text-sky-300 transition group-hover:scale-110" />
              <span>LinkedIn</span>
              <span className="font-mono text-[11px] text-slate-400 group-hover:text-sky-200">
                ({personalInfo.linkedinHandle})
              </span>
            </a>
          </div>
        </motion.div>

        {/* Right Column: Profile Frame + Mouse-Reactive Floating Stats */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex flex-col items-center lg:col-span-5"
        >
          <div className="relative flex items-center justify-center">
            {/* Orbital Aura */}
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-sky-500/20 via-violet-500/15 to-amber-400/20 blur-2xl" />

            {/* Profile Card Container */}
            <div className="glass-card relative h-64 w-64 overflow-hidden rounded-[1.75rem] border border-sky-400/30 p-2 sm:h-72 sm:w-72 md:h-80 md:w-80">
              {!imgError ? (
                <img
                  src={personalInfo.profileImage}
                  alt={`${personalInfo.name} – Data Science & AI Portfolio`}
                  onError={() => setImgError(true)}
                  className="h-full w-full rounded-[1.35rem] object-cover object-center"
                />
              ) : (
                /* Clean Futuristic Monogram Fallback when /assets/profile.jpg is not uploaded yet */
                <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-[1.35rem] bg-gradient-to-br from-[#0b1430] via-[#070b1a] to-[#0f172a] p-6 text-center">
                  <div className="absolute inset-0 bg-neural-grid bg-[size:24px_24px] opacity-35" />
                  <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-sky-400/40 bg-sky-500/10 shadow-[0_0_32px_rgba(56,189,248,0.22)]">
                    <span className="font-display text-4xl font-bold text-white">P</span>
                  </div>
                  <p className="relative mt-4 font-display text-sm font-semibold tracking-wider text-white">
                    {personalInfo.name}
                  </p>
                  <p className="relative mt-1 font-mono text-[11px] text-slate-400">
                    Add photo at public/assets/profile.jpg
                  </p>
                </div>
              )}

              {/* Subtle status badge */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-slate-700/80 bg-[#050918]/85 px-3 py-1 font-mono text-[10px] tracking-wider text-sky-300 backdrop-blur-md">
                DATA SCIENCE • AI • ML
              </div>
            </div>

            {/* Layered Mouse-Reactive Floating Stats (Desktop) */}
            <FloatingStats stats={personalInfo.floatingStats} reducedMotion={reducedMotion} />
          </div>

          {/* Mobile/Tablet stacked stats rendered below profile automatically via FloatingStats */}
        </motion.div>
      </div>

      {/* Clean Fallback Modal when resume.pdf is not placed yet */}
      <AnimatePresence>
        {resumeModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Resume Upload Notice"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              className="glass-card relative w-full max-w-md rounded-2xl border border-amber-400/35 p-6"
            >
              <button
                type="button"
                onClick={() => setResumeModalOpen(false)}
                aria-label="Close modal"
                className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-amber-400/35 bg-amber-500/10 text-amber-300">
                <FileWarning className="h-5 w-5" />
              </div>

              <h3 className="mt-4 font-display text-lg font-semibold text-white">
                Resume PDF Not Added Yet
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                To enable direct resume downloads, place your PDF file at{' '}
                <code className="rounded bg-slate-900 px-1.5 py-0.5 font-mono text-xs text-sky-300">
                  public/assets/resume.pdf
                </code>
                .
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href="#contact"
                  onClick={() => setResumeModalOpen(false)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-sky-400"
                >
                  Request Resume via Contact
                </a>
                <button
                  type="button"
                  onClick={() => setResumeModalOpen(false)}
                  className="rounded-full border border-slate-700 px-4 py-2 text-xs font-medium text-slate-300 hover:text-white"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

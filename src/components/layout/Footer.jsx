import { ArrowUp, Github, Linkedin, Mail, RotateCcw } from 'lucide-react';
import { personalInfo } from '../../data/personal';

export default function Footer({ onReplayIntro }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/80 bg-[#030612]/90 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-semibold tracking-wider text-white">
            {personalInfo.brandTitle}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            © {year} {personalInfo.name}. Built with React, Vite, Tailwind CSS &amp; Framer Motion.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onReplayIntro}
            className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/10 px-3.5 py-1.5 text-xs font-medium text-amber-200 transition hover:border-amber-300/60"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Replay Door Intro
          </button>

          <a
            href={personalInfo.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/75 px-3.5 py-1.5 text-xs font-medium text-slate-200 transition hover:border-sky-400/60 hover:bg-sky-500/10 hover:text-white"
          >
            <Github className="h-3.5 w-3.5 text-sky-300" />
            <span>GitHub</span>
          </a>

          <a
            href={personalInfo.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/75 px-3.5 py-1.5 text-xs font-medium text-slate-200 transition hover:border-sky-400/60 hover:bg-sky-500/10 hover:text-white"
          >
            <Linkedin className="h-3.5 w-3.5 text-sky-300" />
            <span>LinkedIn</span>
          </a>

          <a
            href={`mailto:${personalInfo.email}`}
            aria-label="Email"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/70 text-slate-300 transition hover:border-sky-400/60 hover:text-white"
          >
            <Mail className="h-4 w-4" />
          </a>

          <a
            href="#hero"
            aria-label="Back to top"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/70 text-slate-300 transition hover:border-sky-400/60 hover:text-white"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}

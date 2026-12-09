import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Download,
  ExternalLink,
  Eye,
  FileCheck2,
  FileText,
  FileWarning,
  GraduationCap,
  MapPin,
  Sparkles,
  X,
} from 'lucide-react';
import { personalInfo } from '../../data/personal';
import { skillCategories } from '../../data/skills';
import { projects } from '../../data/projects';
import MagneticEffect from '../effects/MagneticEffect';

export default function Resume({ reducedMotion }) {
  const [statusModal, setStatusModal] = useState(null); // null | 'missing' | 'viewer'
  const [checkingAction, setCheckingAction] = useState(''); // '' | 'view' | 'download'

  const verifyRealPdf = async () => {
    try {
      const response = await fetch(personalInfo.resumeUrl, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';
      return response.ok && contentType.toLowerCase().includes('pdf');
    } catch {
      return false;
    }
  };

  const handleViewResume = async () => {
    setCheckingAction('view');
    const exists = await verifyRealPdf();
    setCheckingAction('');
    setStatusModal(exists ? 'viewer' : 'missing');
  };

  const handleDownloadResume = async () => {
    setCheckingAction('download');
    const exists = await verifyRealPdf();
    setCheckingAction('');

    if (exists) {
      const link = document.createElement('a');
      link.href = personalInfo.resumeUrl;
      link.download = personalInfo.resumeFileName;
      document.body.appendChild(link);
      link.click();
      link.remove();
    } else {
      setStatusModal('missing');
    }
  };

  const reveal = reducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <section id="resume" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <motion.div {...reveal}>
        <div className="mb-10">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-sky-400">
            07 // Resume
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            Curriculum Vitae &amp; Profile Snapshot
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Ready to serve your verified PDF directly from{' '}
            <code className="rounded bg-slate-900 px-1.5 py-0.5 font-mono text-xs text-sky-300">
              public/assets/resume.pdf
            </code>{' '}
            with safe availability checks—no broken downloads or placeholder PDFs.
          </p>
        </div>

        <div className="glass-card relative overflow-hidden rounded-2xl border border-sky-400/25 p-6 sm:p-8">
          <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-sky-500/10 blur-3xl" />

          <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
            {/* Left: Resume Overview */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 font-mono text-[11px] text-amber-300">
                <FileText className="h-3.5 w-3.5" />
                <span>PDF Resume Slot • Ready for Upload</span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold text-white">
                {personalInfo.name}
              </h3>
              <p className="mt-1 font-mono text-xs text-sky-300 sm:text-sm">
                {personalInfo.roleLine}
              </p>
              <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-slate-400">
                <MapPin className="h-3.5 w-3.5 text-violet-300" />
                <span>{personalInfo.location}</span>
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-sky-300">
                    <GraduationCap className="h-4 w-4" />
                    <span>Education</span>
                  </div>
                  <p className="mt-1.5 text-xs text-slate-200">
                    MCA (2025–2027) • Pursuing
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">
                    B.Sc. Computer Science (2022–2025) • CGPA: 7.3/10
                  </p>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-violet-300">
                    <Sparkles className="h-4 w-4" />
                    <span>Core Stack &amp; Projects</span>
                  </div>
                  <p className="mt-1.5 text-xs text-slate-200">
                    {skillCategories.length} Skill Domains • {projects.length} Featured Projects
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">
                    Python, SQL, Pandas, Power BI, Flask, MySQL
                  </p>
                </div>
              </div>
            </div>

            {/* Right: View & Download Actions */}
            <div className="flex flex-col gap-3.5 rounded-2xl border border-slate-800/90 bg-slate-950/65 p-5 lg:col-span-5">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-500/10 text-sky-300">
                  <FileCheck2 className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-sm font-semibold text-white">
                    Resume Document
                  </p>
                  <p className="font-mono text-[11px] text-slate-400">
                    Target: /assets/resume.pdf
                  </p>
                </div>
              </div>

              <div className="mt-2 flex flex-col gap-3 sm:flex-row lg:flex-col">
                <MagneticEffect disabled={reducedMotion} className="w-full">
                  <button
                    type="button"
                    onClick={handleViewResume}
                    disabled={checkingAction !== ''}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_20px_rgba(56,189,248,0.24)] transition hover:brightness-110 disabled:opacity-60"
                  >
                    <Eye className="h-4 w-4" />
                    <span>{checkingAction === 'view' ? 'Checking PDF...' : 'View Resume'}</span>
                  </button>
                </MagneticEffect>

                <MagneticEffect disabled={reducedMotion} className="w-full">
                  <button
                    type="button"
                    onClick={handleDownloadResume}
                    disabled={checkingAction !== ''}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-700 bg-slate-900/90 px-5 py-2.5 text-sm font-semibold text-slate-100 transition hover:border-amber-400/60 hover:text-amber-200 disabled:opacity-60"
                  >
                    <Download className="h-4 w-4 text-amber-300" />
                    <span>
                      {checkingAction === 'download' ? 'Checking PDF...' : 'Download Resume'}
                    </span>
                  </button>
                </MagneticEffect>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Resume Modal: Viewer when real PDF exists, or Clean Pending Notice when missing */}
      <AnimatePresence>
        {statusModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setStatusModal(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={statusModal === 'viewer' ? 'Resume PDF Viewer' : 'Resume Upload Notice'}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className={`glass-card relative w-full rounded-2xl border p-6 ${
                statusModal === 'viewer'
                  ? 'max-w-4xl border-sky-400/35'
                  : 'max-w-md border-amber-400/35'
              }`}
            >
              <button
                type="button"
                onClick={() => setStatusModal(null)}
                aria-label="Close resume modal"
                className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              {statusModal === 'viewer' ? (
                <div>
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3 pr-8">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-white">
                        {personalInfo.name} – Resume
                      </h3>
                      <p className="text-xs text-slate-400">{personalInfo.roleLine}</p>
                    </div>
                    <a
                      href={personalInfo.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/40 bg-sky-500/10 px-3.5 py-1.5 text-xs font-medium text-sky-300 hover:bg-sky-500/20"
                    >
                      <span>Open in New Tab</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                  <div className="h-[70vh] w-full overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
                    <iframe
                      src={personalInfo.resumeUrl}
                      title={`${personalInfo.name} Resume PDF`}
                      className="h-full w-full"
                    />
                  </div>
                </div>
              ) : (
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-amber-400/35 bg-amber-500/10 text-amber-300">
                    <FileWarning className="h-5 w-5" />
                  </div>

                  <h3 className="mt-4 font-display text-lg font-semibold text-white">
                    Actual Resume PDF Not Added Yet
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    No fake PDF is generated. Once you place your real resume at{' '}
                    <code className="rounded bg-slate-900 px-1.5 py-0.5 font-mono text-xs text-sky-300">
                      public/assets/resume.pdf
                    </code>
                    , both <strong>View Resume</strong> and <strong>Download Resume</strong> will
                    activate automatically.
                  </p>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href="#contact"
                      onClick={() => setStatusModal(null)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-sky-400"
                    >
                      Request Resume via Contact
                    </a>
                    <button
                      type="button"
                      onClick={() => setStatusModal(null)}
                      className="rounded-full border border-slate-700 px-4 py-2 text-xs font-medium text-slate-300 hover:text-white"
                    >
                      Close
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

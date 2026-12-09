import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, ExternalLink, ImagePlus, ShieldCheck, X } from 'lucide-react';
import { certifications } from '../../data/experience';

export default function Certifications({ reducedMotion }) {
  const [activeCert, setActiveCert] = useState(null);
  const [failedImages, setFailedImages] = useState({});

  const reveal = reducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <section id="certifications" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <motion.div {...reveal}>
        <div className="mb-10">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-sky-400">
            06 // Certifications
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            Credentials &amp; Learning Milestones
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Ready to showcase verified certificate images inside{' '}
            <code className="rounded bg-slate-900 px-1.5 py-0.5 font-mono text-xs text-sky-300">
              public/assets/certificates/
            </code>{' '}
            along with official verification URLs.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, idx) => {
            const hasImage = Boolean(cert.image) && !failedImages[cert.id];
            return (
              <motion.article
                key={cert.id}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="glass-card glass-card-hover flex flex-col overflow-hidden rounded-2xl"
              >
                {/* Certificate Image / Clean Placeholder */}
                <button
                  type="button"
                  onClick={() => setActiveCert(cert)}
                  className="group relative h-40 w-full overflow-hidden border-b border-slate-800/80 bg-[#070d20] text-left"
                >
                  {hasImage ? (
                    <img
                      src={cert.image}
                      alt={cert.title}
                      loading="lazy"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [cert.id]: true }))
                      }
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="relative flex h-full w-full flex-col items-center justify-center p-5 text-center">
                      <div className="absolute inset-0 bg-neural-grid bg-[size:20px_20px] opacity-30" />
                      <div className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-amber-400/35 bg-amber-500/10 text-amber-300 transition group-hover:scale-110">
                        <ImagePlus className="h-5 w-5" />
                      </div>
                      <p className="relative mt-2.5 font-mono text-[11px] text-slate-300">
                        Certificate Image Slot
                      </p>
                      <p className="relative mt-0.5 text-[11px] text-slate-500">
                        Click to preview details
                      </p>
                    </div>
                  )}
                </button>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-amber-300">
                      <Award className="h-3.5 w-3.5" />
                      {cert.date}
                    </span>
                    <span className="font-mono text-[10px] text-slate-500">
                      {cert.credentialId}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-lg font-bold text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-sky-300">{cert.issuer}</p>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-400">{cert.note}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {cert.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-slate-800 bg-slate-900/75 px-2 py-0.5 font-mono text-[10px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex items-center justify-between border-t border-slate-800/80 pt-4">
                    <button
                      type="button"
                      onClick={() => setActiveCert(cert)}
                      className="text-xs font-semibold text-sky-300 transition hover:text-white"
                    >
                      Inspect Slot
                    </button>

                    {cert.verifyUrl ? (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-amber-300 hover:text-amber-200"
                      >
                        <ShieldCheck className="h-3.5 w-3.5" />
                        Verify
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        Verify Link Pending
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </motion.div>

      {/* Certificate Preview Modal */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={activeCert.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card relative w-full max-w-lg rounded-2xl border border-amber-400/35 p-6"
            >
              <button
                type="button"
                onClick={() => setActiveCert(null)}
                aria-label="Close certificate preview"
                className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <h3 className="pr-8 font-display text-xl font-bold text-white">
                {activeCert.title}
              </h3>
              <p className="mt-1 text-sm text-sky-300">
                {activeCert.issuer} • {activeCert.date}
              </p>

              <div className="mt-4 overflow-hidden rounded-xl border border-slate-800 bg-slate-950/70 p-6 text-center">
                {activeCert.image && !failedImages[activeCert.id] ? (
                  <img
                    src={activeCert.image}
                    alt={activeCert.title}
                    className="mx-auto max-h-72 rounded-lg object-contain"
                  />
                ) : (
                  <div className="py-6">
                    <Award className="mx-auto h-10 w-10 text-amber-300/80" />
                    <p className="mt-3 text-sm text-slate-300">
                      Add your certificate image to{' '}
                      <code className="rounded bg-slate-900 px-1.5 py-0.5 font-mono text-xs text-sky-300">
                        public/assets/certificates/
                      </code>{' '}
                      and update <code className="font-mono text-xs text-sky-300">src/data/experience.js</code>.
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

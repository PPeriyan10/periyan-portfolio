import { motion } from 'framer-motion';
import { Award, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { personalInfo } from '../../data/personal';

export default function Education({ reducedMotion }) {
  const reveal = reducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <section id="education" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <motion.div {...reveal}>
        <div className="mb-10">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-sky-400">
            02 // Education
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            Academic Foundation
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Editable academic timeline and specialization details.
          </p>
        </div>

        <div className="relative space-y-6 before:absolute before:bottom-6 before:left-5 before:top-6 before:hidden before:w-px before:bg-gradient-to-b before:from-sky-400/50 before:via-violet-500/40 before:to-transparent md:before:block">
          {personalInfo.education.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={reducedMotion ? false : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card glass-card-hover relative rounded-2xl p-6 sm:p-7 md:ml-14"
            >
              {/* Timeline Node */}
              <div className="absolute -left-[46px] top-7 hidden h-8 w-8 items-center justify-center rounded-full border border-sky-400/40 bg-[#070b18] text-sky-300 shadow-[0_0_16px_rgba(56,189,248,0.25)] md:flex">
                <GraduationCap className="h-4 w-4" />
              </div>

              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                      item.status === 'Pursuing'
                        ? 'border border-sky-400/35 bg-sky-500/15 text-sky-300'
                        : 'border border-emerald-400/30 bg-emerald-500/10 text-emerald-300'
                    }`}
                  >
                    {item.status}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-white">
                    {item.degree}
                  </h3>
                  <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-slate-200">
                    <MapPin className="h-4 w-4 shrink-0 text-violet-300" />
                    <span>{item.institution}</span>
                  </p>
                </div>

                <div className="flex flex-col items-start gap-1.5 text-xs text-slate-400 sm:items-end">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1 font-mono">
                    <Calendar className="h-3.5 w-3.5 text-sky-300" />
                    {item.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-amber-300/90">
                    <Award className="h-3.5 w-3.5" />
                    {item.scoreLabel}
                  </span>
                </div>
              </div>

              <ul className="mt-4 space-y-2 border-t border-slate-800/80 pt-4 text-sm text-slate-300">
                {item.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

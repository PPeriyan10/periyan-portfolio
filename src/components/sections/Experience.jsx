import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, Users } from 'lucide-react';
import { experiences } from '../../data/experience';

export default function Experience({ reducedMotion }) {
  const reveal = reducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <section id="experience" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <motion.div {...reveal}>
        <div className="mb-10">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-sky-400">
            05 // Experience
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            Industry &amp; Internship Exposure
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Editable internship timeline and responsibilities in{' '}
            <code className="rounded bg-slate-900 px-1.5 py-0.5 font-mono text-xs text-sky-300">
              src/data/experience.js
            </code>
            .
          </p>
        </div>

        <div className="space-y-6">
          {experiences.map((exp) => (
            <article
              key={exp.id}
              className="glass-card glass-card-hover rounded-2xl border border-sky-400/20 p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-amber-400/35 bg-amber-500/10 text-amber-300">
                    <Briefcase className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">{exp.role}</h3>
                    <p className="mt-0.5 text-base font-semibold text-sky-300">
                      {exp.organization}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-violet-300">
                      <Users className="h-3.5 w-3.5" />
                      <span>{exp.team}</span>
                    </p>
                  </div>
                </div>

                <div className="flex flex-col items-start gap-1.5 sm:items-end">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/75 px-3 py-1 font-mono text-xs text-slate-200">
                    <Calendar className="h-3.5 w-3.5 text-sky-300" />
                    {exp.period}
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">{exp.mode}</span>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
                {exp.summary}
              </p>

              <ul className="mt-5 grid gap-2.5 border-t border-slate-800/80 pt-5 sm:grid-cols-2">
                {exp.responsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

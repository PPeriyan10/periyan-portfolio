import { motion } from 'framer-motion';
import { Compass, GraduationCap, Sparkles, Target, User } from 'lucide-react';
import { personalInfo } from '../../data/personal';

export default function About({ reducedMotion }) {
  const { about } = personalInfo;

  const reveal = reducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <motion.div {...reveal}>
        <div className="mb-10">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-sky-400">
            01 // About Me
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            Bridging Computer Science &amp; Applied Intelligence
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Personal Intro + Educational Background */}
          <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-center gap-2.5 text-sky-300">
              <User className="h-5 w-5" />
              <h3 className="font-display text-lg font-semibold text-white">
                Personal &amp; Academic Journey
              </h3>
            </div>
            <p className="mt-4 leading-relaxed text-slate-300">{about.personalIntro}</p>
            <div className="mt-5 flex items-start gap-3 rounded-xl border border-slate-800/90 bg-slate-950/50 p-4">
              <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-violet-300" />
              <p className="text-sm leading-relaxed text-slate-300">
                {about.educationalBackground}
              </p>
            </div>
          </div>

          {/* Career Objective + Interests */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="glass-card glass-card-hover rounded-2xl p-6">
              <div className="flex items-center gap-2.5 text-amber-300">
                <Target className="h-5 w-5" />
                <h3 className="font-display text-lg font-semibold text-white">Career Objective</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {about.careerObjective}
              </p>
            </div>

            <div className="glass-card glass-card-hover rounded-2xl p-6">
              <div className="flex items-center gap-2.5 text-violet-300">
                <Compass className="h-5 w-5" />
                <h3 className="font-display text-lg font-semibold text-white">
                  Professional Interests
                </h3>
              </div>
              <ul className="mt-3.5 space-y-2.5">
                {about.interests.map((interest) => (
                  <li key={interest} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                    <span>{interest}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

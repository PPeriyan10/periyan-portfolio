import { useRef } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Brain, Code2, Database, Globe, Wrench } from 'lucide-react';
import { skillCategories } from '../../data/skills';
import { useIsTouchDevice } from '../../hooks/useMousePosition';

const CATEGORY_ICONS = {
  programming: Code2,
  'data-science': BarChart3,
  'ai-ml': Brain,
  web: Globe,
  database: Database,
  tools: Wrench,
};

const LEVEL_STYLES = {
  Core: 'border-sky-400/40 bg-sky-500/15 text-sky-200',
  Proficient: 'border-violet-400/35 bg-violet-500/15 text-violet-200',
  'Working Knowledge': 'border-slate-600/60 bg-slate-800/80 text-slate-200',
  Fundamentals: 'border-amber-400/40 bg-amber-500/10 text-amber-200',
  Basic: 'border-cyan-400/30 bg-cyan-500/10 text-cyan-200',
  'Actively Learning': 'border-amber-400/40 bg-amber-500/10 text-amber-200',
};

function TiltSkillCard({ category, reducedMotion, index }) {
  const cardRef = useRef(null);
  const isTouch = useIsTouchDevice();
  const Icon = CATEGORY_ICONS[category.id] || Code2;

  const handlePointerMove = (e) => {
    if (isTouch || reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    cardRef.current.style.transform = `perspective(900px) rotateX(${(-py * 6).toFixed(
      2
    )}deg) rotateY(${(px * 6).toFixed(2)}deg) translateY(-2px)`;
  };

  const handlePointerLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)';
  };

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
    >
      <div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="glass-card glass-card-hover flex h-full flex-col rounded-2xl p-6 transition-transform duration-200 ease-out will-change-transform"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-500/10 text-sky-300">
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-white">{category.title}</h3>
              <p className="text-xs text-slate-400">{category.subtitle}</p>
            </div>
          </div>
        </div>

        <div className="mt-5 space-y-3">
          {category.skills.map((skill) => (
            <div
              key={skill.name}
              className="rounded-xl border border-slate-800/90 bg-slate-950/55 px-3.5 py-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-medium text-slate-100">{skill.name}</span>
                <span
                  className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium ${
                    LEVEL_STYLES[skill.level] || LEVEL_STYLES['Working Knowledge']
                  }`}
                >
                  {skill.level}
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-400">{skill.focus}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Skills({ reducedMotion }) {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mb-10">
        <span className="font-mono text-xs uppercase tracking-[0.22em] text-sky-400">
          03 // Technical Skills
        </span>
        <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
          Tools, Models &amp; Engineering Stack
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-400">
          Organized by domain with honest proficiency indicators—distinguishing core tools from
          actively expanding areas.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((category, idx) => (
          <TiltSkillCard
            key={category.id}
            category={category}
            index={idx}
            reducedMotion={reducedMotion}
          />
        ))}
      </div>
    </section>
  );
}

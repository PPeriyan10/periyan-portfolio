import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  ExternalLink,
  Eye,
  FolderGit2,
  Github,
  Layers,
  X,
} from 'lucide-react';
import { projects } from '../../data/projects';
import { useIsTouchDevice } from '../../hooks/useMousePosition';

function ProjectCard({ project, index, onSelect, reducedMotion }) {
  const cardRef = useRef(null);
  const glowRef = useRef(null);
  const isTouch = useIsTouchDevice();
  const [imgFailed, setImgFailed] = useState(false);

  const handlePointerMove = (e) => {
    if (isTouch || reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const nx = x / rect.width - 0.5;
    const ny = y / rect.height - 0.5;

    cardRef.current.style.transform = `perspective(1000px) rotateX(${(-ny * 7).toFixed(
      2
    )}deg) rotateY(${(nx * 7).toFixed(2)}deg) translateY(-4px)`;

    if (glowRef.current) {
      glowRef.current.style.opacity = '1';
      glowRef.current.style.background = `radial-gradient(320px circle at ${x}px ${y}px, rgba(56, 189, 248, 0.14), transparent 70%)`;
    }
  };

  const handlePointerLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform =
        'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    }
    if (glowRef.current) {
      glowRef.current.style.opacity = '0';
    }
  };

  const hasImage = Boolean(project.image) && !imgFailed;

  return (
    <motion.article
      initial={reducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="h-full"
    >
      <div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="glass-card glass-card-hover relative flex h-full flex-col overflow-hidden rounded-2xl transition-transform duration-200 ease-out will-change-transform"
      >
        {/* Cursor Spotlight */}
        <div
          ref={glowRef}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
          aria-hidden="true"
        />

        {/* Visual Header / Optional Lazy Image */}
        <div className="relative h-40 w-full overflow-hidden border-b border-slate-800/80 bg-[#070d20]">
          {hasImage ? (
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="relative flex h-full w-full flex-col justify-between p-5">
              <div className="absolute inset-0 bg-neural-grid bg-[size:22px_22px] opacity-35" />
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-sky-500/15 blur-2xl" />
              <div className="relative flex items-center justify-between">
                <span className="rounded-full border border-sky-400/30 bg-sky-500/10 px-2.5 py-0.5 font-mono text-[10px] text-sky-300">
                  {project.category}
                </span>
                <FolderGit2 className="h-5 w-5 text-amber-300/80" />
              </div>
              <div className="relative flex items-center gap-2 font-mono text-[11px] text-slate-400">
                <Layers className="h-3.5 w-3.5 text-violet-300" />
                <span>Preview placeholder • {project.status}</span>
              </div>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-1 flex-col p-6">
          <h3 className="font-display text-lg font-bold leading-snug text-white">
            {project.title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
            {project.shortDescription}
          </p>

          {/* Main Features Preview */}
          <ul className="mt-4 space-y-1.5 text-xs text-slate-300">
            {project.features.slice(0, 3).map((feature) => (
              <li key={feature} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          {/* Tech Stack */}
          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-slate-700/80 bg-slate-900/75 px-2.5 py-1 font-mono text-[11px] text-slate-200"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div className="mt-auto flex flex-wrap items-center gap-2.5 border-t border-slate-800/80 pt-5">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/15 px-3.5 py-1.5 text-xs font-semibold text-sky-300 ring-1 ring-sky-400/35 transition hover:bg-sky-500/25 hover:text-white"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>View Details</span>
            </button>

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-sky-400/50 hover:text-white"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            ) : (
              <span
                title="Editable placeholder: add GitHub URL in src/data/projects.js"
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-950/60 px-3 py-1.5 text-xs text-slate-500"
              >
                <Github className="h-3.5 w-3.5" />
                <span>Repo Soon</span>
              </span>
            )}

            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-amber-400/50 hover:text-amber-200"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Live Demo</span>
              </a>
            ) : (
              <span
                title="Editable placeholder: add Live Demo URL in src/data/projects.js"
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-950/60 px-3 py-1.5 text-xs text-slate-500"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Demo Soon</span>
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects({ reducedMotion }) {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mb-10">
        <span className="font-mono text-xs uppercase tracking-[0.22em] text-sky-400">
          04 // Project Showcase
        </span>
        <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
          Featured Intelligent Systems
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-400">
          Real academic and applied builds in AI, Machine Learning, and Full-Stack Python.
          Repository and demo links can be updated directly in{' '}
          <code className="rounded bg-slate-900 px-1.5 py-0.5 font-mono text-xs text-sky-300">
            src/data/projects.js
          </code>
          .
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            onSelect={setSelectedProject}
            reducedMotion={reducedMotion}
          />
        ))}
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-sky-400/35 p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute right-4 top-4 rounded-lg p-2 text-slate-400 transition hover:bg-slate-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>

              <span className="inline-flex rounded-full border border-sky-400/30 bg-sky-500/10 px-3 py-1 font-mono text-xs text-sky-300">
                {selectedProject.category}
              </span>

              <h3 className="mt-3 pr-8 font-display text-2xl font-bold text-white">
                {selectedProject.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                {selectedProject.fullDescription}
              </p>

              <div className="mt-6">
                <h4 className="font-mono text-xs uppercase tracking-wider text-amber-300">
                  Main Features
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selectedProject.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <h4 className="font-mono text-xs uppercase tracking-wider text-violet-300">
                  Technology Stack
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-700 bg-slate-900/90 px-3 py-1 font-mono text-xs text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-800 pt-5">
                {selectedProject.githubUrl ? (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-sky-400"
                  >
                    <Github className="h-4 w-4" />
                    View Repository
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-xs text-slate-400">
                    <Github className="h-4 w-4" />
                    GitHub Repository Placeholder
                  </span>
                )}

                {selectedProject.demoUrl ? (
                  <a
                    href={selectedProject.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-amber-400/50 bg-amber-500/15 px-4 py-2 text-xs font-semibold text-amber-200 transition hover:bg-amber-500/25"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Open Live Demo
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-xs text-slate-400">
                    <ExternalLink className="h-4 w-4" />
                    Live Demo Placeholder
                  </span>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

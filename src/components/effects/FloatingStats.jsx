import { useEffect, useRef } from 'react';
import { Cpu, FolderGit2, GraduationCap, Briefcase } from 'lucide-react';
import { subscribePointer, useIsTouchDevice } from '../../hooks/useMousePosition';

const ICON_MAP = {
  degree: GraduationCap,
  focus: Cpu,
  projects: FolderGit2,
  internship: Briefcase,
};

const ACCENT_MAP = {
  electric: 'border-sky-400/30 text-sky-300 shadow-[0_10px_30px_rgba(56,189,248,0.12)]',
  violet: 'border-violet-400/30 text-violet-300 shadow-[0_10px_30px_rgba(139,92,246,0.12)]',
  gold: 'border-amber-400/35 text-amber-300 shadow-[0_10px_30px_rgba(245,158,11,0.14)]',
};

const DESKTOP_POSITIONS = [
  '-left-8 top-4 xl:-left-14',
  '-right-8 top-10 xl:-right-14',
  '-left-10 bottom-8 xl:-left-16',
  '-right-6 bottom-2 xl:-right-12',
];

/**
 * Mouse-reactive floating statistic cards around the Hero profile.
 * Each card moves at a distinct speed & direction via rAF direct DOM updates (0 React re-renders).
 * On mobile/tablet, cards stack neatly below the profile image.
 */
export default function FloatingStats({ stats, reducedMotion }) {
  const isTouch = useIsTouchDevice();
  const cardRefs = useRef([]);

  useEffect(() => {
    if (isTouch || reducedMotion) return undefined;

    let targetNx = 0;
    let targetNy = 0;
    const current = stats.map(() => ({ x: 0, y: 0 }));
    let rafId = null;

    const unsubscribe = subscribePointer((ptr) => {
      targetNx = ptr.nx;
      targetNy = ptr.ny;
    });

    const tick = () => {
      stats.forEach((stat, index) => {
        const el = cardRefs.current[index];
        if (!el) return;

        const destX = targetNx * stat.speedX;
        const destY = targetNy * stat.speedY;
        const ease = 0.08 + index * 0.015;

        current[index].x += (destX - current[index].x) * ease;
        current[index].y += (destY - current[index].y) * ease;

        el.style.transform = `translate3d(${current[index].x.toFixed(2)}px, ${current[
          index
        ].y.toFixed(2)}px, 0)`;
      });

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      unsubscribe();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      cardRefs.current.forEach((el) => {
        if (el) el.style.transform = '';
      });
    };
  }, [stats, isTouch, reducedMotion]);

  return (
    <>
      {/* Desktop floating layered parallax cards */}
      <div className="pointer-events-none hidden lg:block">
        {stats.map((stat, idx) => {
          const Icon = ICON_MAP[stat.id] || Cpu;
          const accentClasses = ACCENT_MAP[stat.accent] || ACCENT_MAP.electric;
          const posClass = DESKTOP_POSITIONS[idx % DESKTOP_POSITIONS.length];

          return (
            <div
              key={stat.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className={`pointer-events-auto absolute z-20 w-52 rounded-2xl border bg-[#090f22]/85 p-3.5 backdrop-blur-xl will-change-transform ${accentClasses} ${posClass}`}
            >
              <div className="flex items-start gap-2.5">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-900/90 border border-white/10">
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    {stat.label}
                  </p>
                  <p className="mt-0.5 truncate font-display text-sm font-semibold text-white">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 truncate text-[11px] text-slate-400">{stat.subtext}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile / Tablet clean stacked cards */}
      <div className="mt-6 grid w-full grid-cols-1 gap-3 sm:grid-cols-2 lg:hidden">
        {stats.map((stat) => {
          const Icon = ICON_MAP[stat.id] || Cpu;
          const accentClasses = ACCENT_MAP[stat.accent] || ACCENT_MAP.electric;

          return (
            <div
              key={stat.id}
              className={`rounded-2xl border bg-[#090f22]/80 p-3.5 backdrop-blur-md ${accentClasses}`}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-slate-900/90">
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    {stat.label}
                  </p>
                  <p className="font-display text-sm font-semibold text-white">{stat.value}</p>
                  <p className="truncate text-xs text-slate-400">{stat.subtext}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

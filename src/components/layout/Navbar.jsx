import { useEffect, useState } from 'react';
import { Menu, RotateCcw, X } from 'lucide-react';
import MagneticEffect from '../effects/MagneticEffect';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onReplayIntro, reducedMotion }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.querySelector(l.href)).filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-30 transition-all duration-300 ${
        scrolled
          ? 'border-b border-slate-800/80 bg-[#040712]/80 backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
        aria-label="Primary Navigation"
      >
        <a
          href="#hero"
          className="group flex items-center gap-2.5 font-display text-sm font-bold tracking-wider text-white sm:text-base"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-sky-400/35 bg-sky-500/10 font-mono text-xs text-sky-300 transition group-hover:border-amber-400/60 group-hover:text-amber-300">
            P
          </span>
          <span className="hidden sm:inline">PERIYAN</span>
          <span className="hidden rounded-full border border-slate-700/80 bg-slate-900/70 px-2 py-0.5 font-mono text-[10px] font-normal text-sky-300 md:inline">
            AI • DS
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.href;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                    isActive
                      ? 'bg-sky-500/15 text-sky-300 ring-1 ring-sky-400/30'
                      : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <MagneticEffect disabled={reducedMotion}>
            <button
              type="button"
              onClick={onReplayIntro}
              title="Replay 3D Door Intro"
              className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-200 transition hover:border-amber-300/70 hover:bg-amber-500/20"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Replay Intro</span>
            </button>
          </MagneticEffect>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/80 text-slate-200 lg:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-b border-slate-800/80 bg-[#050917]/95 px-4 pb-5 pt-2 backdrop-blur-xl lg:hidden">
          <ul className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={handleLinkClick}
                  className="block rounded-xl border border-slate-800/80 bg-slate-900/60 px-3.5 py-2.5 text-sm font-medium text-slate-200 transition hover:border-sky-400/40 hover:text-sky-300"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}

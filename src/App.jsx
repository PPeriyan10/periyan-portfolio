import { useEffect, useState, useCallback } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import DoorIntro from './components/intro/DoorIntro';
import CustomCursor from './components/effects/CustomCursor';
import CursorTrail from './components/effects/CursorTrail';
import ParticleBackground from './components/effects/ParticleBackground';
import Navbar from './components/layout/Navbar';
import ScrollProgress from './components/layout/ScrollProgress';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Education from './components/sections/Education';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Experience from './components/sections/Experience';
import Certifications from './components/sections/Certifications';
import Resume from './components/sections/Resume';
import Contact from './components/sections/Contact';
import { useReducedMotion } from './hooks/useReducedMotion';

export default function App() {
  const reducedMotion = useReducedMotion();
  const [showIntro, setShowIntro] = useState(true);

  const handleCompleteIntro = useCallback(() => {
    setShowIntro(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    setShowIntro(true);
  }, [reducedMotion]);

  // Prevent background page scroll while the full-screen 3D door intro is active
  useEffect(() => {
    if (showIntro) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [showIntro]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip text-slate-100">
        {/* Background & Mouse Interaction Layer */}
        <ParticleBackground reducedMotion={reducedMotion} />
        <CursorTrail reducedMotion={reducedMotion} />
        <CustomCursor reducedMotion={reducedMotion} />

        {/* Signature 3D Digital Key & Door Intro */}
        <AnimatePresence mode="wait">
          {showIntro && (
            <DoorIntro
              key="door-intro"
              onComplete={handleCompleteIntro}
              reducedMotion={reducedMotion}
            />
          )}
        </AnimatePresence>

        {/* Main Portfolio Shell */}
        <ScrollProgress reducedMotion={reducedMotion} />
        <Navbar onReplayIntro={handleReplayIntro} reducedMotion={reducedMotion} />

        <main>
          <Hero reducedMotion={reducedMotion} />
          <About reducedMotion={reducedMotion} />
          <Education reducedMotion={reducedMotion} />
          <Skills reducedMotion={reducedMotion} />
          <Projects reducedMotion={reducedMotion} />
          <Experience reducedMotion={reducedMotion} />
          <Certifications reducedMotion={reducedMotion} />
          <Resume reducedMotion={reducedMotion} />
          <Contact reducedMotion={reducedMotion} />
        </main>

        <Footer onReplayIntro={handleReplayIntro} />
      </div>
    </MotionConfig>
  );
}

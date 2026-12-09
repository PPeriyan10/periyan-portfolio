import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgress({ reducedMotion }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX: reducedMotion ? scrollYProgress : scaleX }}
      className="fixed left-0 right-0 top-0 z-40 h-[3px] origin-left bg-gradient-to-r from-sky-400 via-violet-500 to-amber-400"
      aria-hidden="true"
    />
  );
}

import { motion } from 'framer-motion';

/**
 * Glowing digital neural core revealed behind the 3D door when unlocked.
 */
export default function DoorReveal({ isOpen }) {
  return (
    <div className="absolute inset-0 overflow-hidden rounded-t-2xl bg-[#030714]">
      {/* Volumetric radial glow */}
      <motion.div
        initial={{ opacity: 0.15, scale: 0.85 }}
        animate={
          isOpen
            ? { opacity: 1, scale: 1.15 }
            : { opacity: 0.25, scale: 0.9 }
        }
        transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.48)_0%,rgba(139,92,246,0.28)_42%,rgba(245,158,11,0.1)_65%,transparent_80%)]"
      />

      {/* Perspective grid inside the portal */}
      <div
        className="absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(56,189,248,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(139,92,246,0.18) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Concentric data rings */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          animate={isOpen ? { rotate: 360, scale: [0.95, 1.08, 1] } : { rotate: 0 }}
          transition={{ rotate: { duration: 14, repeat: Infinity, ease: 'linear' }, scale: { duration: 1 } }}
          className="h-44 w-44 rounded-full border border-sky-400/40 shadow-[0_0_40px_rgba(56,189,248,0.35)] sm:h-52 sm:w-52"
        />
        <motion.div
          animate={isOpen ? { rotate: -360 } : { rotate: 0 }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
          className="absolute h-32 w-32 rounded-full border border-dashed border-amber-300/50 sm:h-36 sm:w-36"
        />
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={isOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          transition={{ delay: 0.2, duration: 0.45 }}
          className="relative z-10 flex flex-col items-center text-center"
        >
          <span className="font-mono text-[10px] tracking-[0.28em] text-sky-300 uppercase">
            Access Granted
          </span>
          <span className="mt-1 font-display text-sm font-semibold tracking-wider text-white sm:text-base">
            PERIYAN.AI
          </span>
        </motion.div>
      </div>
    </div>
  );
}

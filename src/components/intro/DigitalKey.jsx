import { motion } from 'framer-motion';

/**
 * Custom crafted glowing Golden Digital Key SVG with multi-phase animation states:
 * 'idle' | 'inserting' | 'turning' | 'opening'
 */
export default function DigitalKey({ stage, reducedMotion }) {
  const getAnimation = () => {
    if (reducedMotion) {
      return stage === 'idle' ? { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 } : { opacity: 0.9, scale: 0.95 };
    }

    switch (stage) {
      case 'inserting':
        return {
          x: -64,
          y: 0,
          rotate: 0,
          scale: 0.94,
          opacity: 1,
          transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
        };
      case 'turning':
        return {
          x: -64,
          y: 0,
          rotate: 90,
          scale: 0.94,
          opacity: 1,
          transition: { duration: 0.5, ease: [0.34, 1.4, 0.64, 1] },
        };
      case 'opening':
        return {
          x: -80,
          y: 0,
          rotate: 90,
          scale: 0.85,
          opacity: 0,
          transition: { duration: 0.45, ease: 'easeOut' },
        };
      case 'idle':
      default:
        return {
          x: 0,
          y: [0, -6, 0],
          rotate: [-2, 1.5, -2],
          scale: 1,
          opacity: 1,
          transition: {
            y: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' },
            rotate: { duration: 4.4, repeat: Infinity, ease: 'easeInOut' },
          },
        };
    }
  };

  return (
    <motion.div
      animate={getAnimation()}
      className="pointer-events-none select-none will-change-transform"
      aria-hidden="true"
    >
      <div className="relative flex items-center justify-center">
        {/* Soft golden aura */}
        <div className="absolute inset-0 rounded-full bg-amber-400/20 blur-xl" />

        <svg
          width="116"
          height="52"
          viewBox="0 0 116 52"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative drop-shadow-[0_0_16px_rgba(251,191,36,0.55)]"
        >
          <defs>
            <linearGradient id="goldShaft" x1="6" y1="8" x2="112" y2="44" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="35%" stopColor="#F59E0B" />
              <stop offset="70%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
            <linearGradient id="goldRim" x1="0" y1="0" x2="116" y2="52" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FEF9C3" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
          </defs>

          {/* Key Teeth (Left-pointing to align into door keyhole) */}
          <path
            d="M8 26H16V36H22V30H28V38H34V26"
            stroke="url(#goldShaft)"
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Precision Shaft */}
          <rect x="10" y="22.5" width="60" height="7" rx="3.5" fill="url(#goldShaft)" />
          <line x1="18" y1="25" x2="66" y2="25" stroke="#FEF9C3" strokeOpacity="0.65" strokeWidth="1.2" />

          {/* Collar Ring */}
          <rect x="65" y="18" width="6" height="16" rx="2.5" fill="url(#goldRim)" />

          {/* Ornate Digital Bow */}
          <circle cx="91" cy="26" r="18" stroke="url(#goldShaft)" strokeWidth="4.5" fill="#0b1022" fillOpacity="0.8" />
          <circle cx="91" cy="26" r="11" stroke="url(#goldRim)" strokeWidth="1.5" strokeDasharray="4 3" />
          <circle cx="91" cy="26" r="4.5" fill="#FDE68A" />
          {/* Micro circuit nodes on key bow */}
          <circle cx="91" cy="8" r="2" fill="#38BDF8" />
          <circle cx="91" cy="44" r="2" fill="#38BDF8" />
        </svg>
      </div>
    </motion.div>
  );
}

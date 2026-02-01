import { motion } from 'framer-motion';

interface LogoProps {
  size?: number;
  showText?: boolean;
  className?: string;
}

export function Logo({ size = 40, showText = false, className = '' }: LogoProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <motion.svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        initial={{ rotate: -10, scale: 0.9 }}
        animate={{ rotate: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
      >
        {/* Background circle with gradient */}
        <defs>
          <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4f46e5" />
            <stop offset="50%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#818cf8" />
          </linearGradient>
          <linearGradient id="germanGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#000000" />
            <stop offset="50%" stopColor="#dd0000" />
            <stop offset="100%" stopColor="#ffcc00" />
          </linearGradient>
        </defs>

        {/* Main circle */}
        <circle cx="32" cy="32" r="30" fill="url(#logoGradient)" />

        {/* Inner decorative ring */}
        <circle cx="32" cy="32" r="24" fill="none" stroke="white" strokeOpacity="0.2" strokeWidth="1" />

        {/* German flag stripe accent */}
        <rect x="8" y="28" width="48" height="2" fill="#000000" fillOpacity="0.3" rx="1" />
        <rect x="8" y="31" width="48" height="2" fill="#dd0000" fillOpacity="0.4" rx="1" />
        <rect x="8" y="34" width="48" height="2" fill="#ffcc00" fillOpacity="0.5" rx="1" />

        {/* Letter O */}
        <text
          x="22"
          y="42"
          fontFamily="Inter, system-ui, sans-serif"
          fontSize="24"
          fontWeight="800"
          fill="white"
        >
          O
        </text>

        {/* Letter G */}
        <text
          x="36"
          y="42"
          fontFamily="Inter, system-ui, sans-serif"
          fontSize="24"
          fontWeight="800"
          fill="white"
        >
          G
        </text>

        {/* Small decorative dots */}
        <circle cx="16" cy="20" r="2" fill="white" fillOpacity="0.3" />
        <circle cx="48" cy="44" r="2" fill="white" fillOpacity="0.3" />
      </motion.svg>

      {showText && (
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <span className="text-xl font-bold text-slate-900 dark:text-white">
            Open
          </span>
          <span className="text-xl font-bold text-primary-600 dark:text-primary-400">
            German
          </span>
        </motion.div>
      )}
    </div>
  );
}

// Static version for favicon generation
export function LogoStatic({ size = 64 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="logoGradientStatic" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4f46e5" />
          <stop offset="50%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#818cf8" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="32" r="30" fill="url(#logoGradientStatic)" />
      <circle cx="32" cy="32" r="24" fill="none" stroke="white" strokeOpacity="0.2" strokeWidth="1" />

      <rect x="8" y="28" width="48" height="2" fill="#000000" fillOpacity="0.3" rx="1" />
      <rect x="8" y="31" width="48" height="2" fill="#dd0000" fillOpacity="0.4" rx="1" />
      <rect x="8" y="34" width="48" height="2" fill="#ffcc00" fillOpacity="0.5" rx="1" />

      <text x="22" y="42" fontFamily="Inter, system-ui, sans-serif" fontSize="24" fontWeight="800" fill="white">O</text>
      <text x="36" y="42" fontFamily="Inter, system-ui, sans-serif" fontSize="24" fontWeight="800" fill="white">G</text>

      <circle cx="16" cy="20" r="2" fill="white" fillOpacity="0.3" />
      <circle cx="48" cy="44" r="2" fill="white" fillOpacity="0.3" />
    </svg>
  );
}

import { motion } from 'framer-motion';
import {
  Heart,
  Flame,
  Star,
  Lock,
  Unlock,
  Check,
  X,
  Volume2,
  VolumeX,
  Lightbulb,
  Map,
  Backpack,
  Settings,
  ChevronRight,
  Trophy,
  Target,
  BookOpen,
  MessageCircle,
  Landmark,
  Castle,
  Building2,
  Church,
  Zap,
  Award,
  TrendingUp,
  Play,
  Pause,
  RotateCcw,
  Home,
  ArrowLeft,
  GraduationCap,
  Brain,
  Sparkles,
  CircleCheck,
  CircleX,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface AnimatedIconProps {
  size?: number;
  className?: string;
}

// Pulsing heart icon for lives
export function HeartIcon({ size = 24, className = '', filled = true }: AnimatedIconProps & { filled?: boolean }) {
  return (
    <motion.div
      initial={{ scale: 1 }}
      animate={filled ? { scale: [1, 1.1, 1] } : { scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <Heart
        size={size}
        className={className}
        fill={filled ? 'currentColor' : 'none'}
        strokeWidth={2}
      />
    </motion.div>
  );
}

// Animated flame for streaks
export function FlameIcon({ size = 24, className = '' }: AnimatedIconProps) {
  return (
    <motion.div
      animate={{
        y: [0, -2, 0],
        scale: [1, 1.05, 1],
      }}
      transition={{
        duration: 1.5,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      <Flame size={size} className={className} />
    </motion.div>
  );
}

// Spinning/glowing star for XP
export function StarIcon({ size = 24, className = '' }: AnimatedIconProps) {
  return (
    <motion.div
      animate={{
        rotate: [0, 5, -5, 0],
        scale: [1, 1.1, 1],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      <Star size={size} className={className} fill="currentColor" />
    </motion.div>
  );
}

// Shaking lock
export function LockIcon({ size = 24, className = '' }: AnimatedIconProps) {
  return (
    <motion.div
      whileHover={{
        rotate: [-5, 5, -5, 5, 0],
        transition: { duration: 0.4 },
      }}
    >
      <Lock size={size} className={className} />
    </motion.div>
  );
}

// Bouncing unlock
export function UnlockIcon({ size = 24, className = '' }: AnimatedIconProps) {
  return (
    <motion.div
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: 'spring', stiffness: 200, damping: 15 }}
    >
      <Unlock size={size} className={className} />
    </motion.div>
  );
}

// Success check with bounce
export function CheckIcon({ size = 24, className = '' }: AnimatedIconProps) {
  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: 'spring', stiffness: 400, damping: 15 }}
    >
      <CircleCheck size={size} className={className} />
    </motion.div>
  );
}

// Error X with shake
export function ErrorIcon({ size = 24, className = '' }: AnimatedIconProps) {
  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1, x: [0, -5, 5, -5, 5, 0] }}
      transition={{ duration: 0.4 }}
    >
      <CircleX size={size} className={className} />
    </motion.div>
  );
}

// Pulsing audio icon
export function AudioIcon({ size = 24, className = '', playing = false }: AnimatedIconProps & { playing?: boolean }) {
  return (
    <motion.div
      animate={playing ? {
        scale: [1, 1.1, 1],
      } : {}}
      transition={{
        duration: 0.5,
        repeat: playing ? Infinity : 0,
      }}
    >
      {playing ? (
        <Volume2 size={size} className={className} />
      ) : (
        <VolumeX size={size} className={className} />
      )}
    </motion.div>
  );
}

// Glowing lightbulb for hints
export function LightbulbIcon({ size = 24, className = '' }: AnimatedIconProps) {
  return (
    <motion.div
      animate={{
        filter: ['brightness(1)', 'brightness(1.3)', 'brightness(1)'],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      <Lightbulb size={size} className={className} />
    </motion.div>
  );
}

// Trophy with shine effect
export function TrophyIcon({ size = 24, className = '' }: AnimatedIconProps) {
  return (
    <motion.div
      animate={{
        rotate: [-3, 3, -3],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      <Trophy size={size} className={className} />
    </motion.div>
  );
}

// Sparkles animation
export function SparklesIcon({ size = 24, className = '' }: AnimatedIconProps) {
  return (
    <motion.div
      animate={{
        scale: [1, 1.2, 1],
        opacity: [1, 0.8, 1],
      }}
      transition={{
        duration: 1.5,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      <Sparkles size={size} className={className} />
    </motion.div>
  );
}

// Zap for energy/power
export function ZapIcon({ size = 24, className = '' }: AnimatedIconProps) {
  return (
    <motion.div
      animate={{
        opacity: [1, 0.7, 1],
        scale: [1, 1.1, 1],
      }}
      transition={{
        duration: 0.8,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      <Zap size={size} className={className} fill="currentColor" />
    </motion.div>
  );
}

// Static icon wrapper for consistent styling
export function Icon({ icon: IconComponent, size = 24, className = '' }: AnimatedIconProps & { icon: LucideIcon }) {
  return <IconComponent size={size} className={className} />;
}

// Export all lucide icons for direct use
export {
  Map,
  Backpack,
  Settings,
  ChevronRight,
  Target,
  BookOpen,
  MessageCircle,
  Landmark,
  Castle,
  Building2,
  Church,
  Award,
  TrendingUp,
  Play,
  Pause,
  RotateCcw,
  Home,
  ArrowLeft,
  GraduationCap,
  Brain,
  Volume2,
  X,
  Check,
};

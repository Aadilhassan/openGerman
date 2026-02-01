import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';

interface HeartsProps {
  count: number;
  max?: number;
}

export function Hearts({ count, max = 3 }: HeartsProps) {
  return (
    <div className="flex gap-1.5">
      {Array.from({ length: max }).map((_, index) => (
        <AnimatePresence key={index} mode="wait">
          {index < count ? (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0, rotate: -30, y: 10 }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            >
              <Heart
                size={24}
                className="text-rose-500"
                fill="currentColor"
                strokeWidth={0}
              />
            </motion.div>
          ) : (
            <motion.div
              initial={{ scale: 1.2, opacity: 0 }}
              animate={{ scale: 1, opacity: 0.25 }}
              transition={{ duration: 0.2 }}
            >
              <Heart
                size={24}
                className="text-slate-400 dark:text-slate-600"
                strokeWidth={2}
              />
            </motion.div>
          )}
        </AnimatePresence>
      ))}
    </div>
  );
}

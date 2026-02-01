import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { modules, type Module, type Lesson, type City } from '../../data/lessons';
import { useStore, type LessonStatus } from '../../store/useStore';
import { LockIcon, StarIcon, CheckIcon, Landmark, Castle, Building2, Church, Brain } from '../icons/AnimatedIcons';

const cityConfig: Record<City, { gradient: string; icon: typeof Landmark; iconBg: string }> = {
  berlin: {
    gradient: 'from-red-500 to-rose-600',
    icon: Landmark,
    iconBg: 'bg-red-500',
  },
  munich: {
    gradient: 'from-blue-500 to-indigo-600',
    icon: Castle,
    iconBg: 'bg-blue-500',
  },
  frankfurt: {
    gradient: 'from-emerald-500 to-teal-600',
    icon: Building2,
    iconBg: 'bg-emerald-500',
  },
  hamburg: {
    gradient: 'from-violet-500 to-purple-600',
    icon: Church,
    iconBg: 'bg-violet-500',
  },
  cologne: {
    gradient: 'from-pink-500 to-rose-600',
    icon: Church,
    iconBg: 'bg-pink-500',
  },
};

export function PathMap() {
  const navigate = useNavigate();
  const lessonProgress = useStore((state) => state.lessonProgress);

  const getLessonStatus = (lessonId: string): LessonStatus => {
    // First lesson is always unlocked
    if (lessonId === 'a1-greetings') {
      return lessonProgress[lessonId]?.status || 'unlocked';
    }
    return lessonProgress[lessonId]?.status || 'locked';
  };

  return (
    <div className="py-8 px-4 lg:py-12 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8 lg:mb-12">
          <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white mb-2">
            Your Learning Journey
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Master German through immersive city experiences
          </p>
        </div>

        {/* Modules Grid for Desktop */}
        <div className="space-y-12 lg:space-y-16">
          {modules.map((module, moduleIndex) => (
            <ModuleSection
              key={module.id}
              module={module}
              moduleIndex={moduleIndex}
              getLessonStatus={getLessonStatus}
              onLessonClick={(lessonId) => navigate(`/lesson/${lessonId}`)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

interface ModuleSectionProps {
  module: Module;
  moduleIndex: number;
  getLessonStatus: (lessonId: string) => LessonStatus;
  onLessonClick: (lessonId: string) => void;
}

function ModuleSection({ module, moduleIndex, getLessonStatus, onLessonClick }: ModuleSectionProps) {
  const config = cityConfig[module.city] || cityConfig.berlin;
  const IconComponent = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: moduleIndex * 0.1 }}
    >
      {/* Module Header */}
      <div className={`
        relative overflow-hidden rounded-2xl lg:rounded-3xl p-6 lg:p-8 mb-6
        bg-gradient-to-br ${config.gradient} text-white
      `}>
        <div className="relative z-10 flex items-center gap-4">
          <div className={`w-14 h-14 lg:w-16 lg:h-16 rounded-2xl ${config.iconBg} bg-opacity-30 flex items-center justify-center backdrop-blur-sm`}>
            <IconComponent size={28} className="text-white" />
          </div>
          <div>
            <h2 className="text-2xl lg:text-3xl font-bold">{module.name}</h2>
            <p className="text-white/80 text-sm lg:text-base">{module.description}</p>
          </div>
        </div>
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-32 h-32 lg:w-48 lg:h-48 rounded-full bg-white/10 -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-1/2 w-24 h-24 rounded-full bg-white/5 translate-y-1/2" />
      </div>

      {/* Lessons Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {module.lessons.map((lesson, index) => (
          <LessonCard
            key={lesson.id}
            lesson={lesson}
            index={index}
            status={getLessonStatus(lesson.id)}
            cityGradient={config.gradient}
            onClick={() => onLessonClick(lesson.id)}
          />
        ))}
      </div>
    </motion.div>
  );
}

interface LessonCardProps {
  lesson: Lesson;
  index: number;
  status: LessonStatus;
  cityGradient: string;
  onClick: () => void;
}

function LessonCard({ lesson, index, status, cityGradient, onClick }: LessonCardProps) {
  const isLocked = status === 'locked';
  const isCompleted = status === 'completed';

  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      onClick={onClick}
      disabled={isLocked}
      className={`
        relative group text-left p-5 rounded-2xl border-2 transition-all duration-300
        ${isLocked
          ? 'bg-slate-100 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 cursor-not-allowed'
          : isCompleted
          ? 'bg-white dark:bg-slate-800 border-emerald-200 dark:border-emerald-800 hover:border-emerald-300 dark:hover:border-emerald-700 hover:shadow-lg hover:shadow-emerald-100 dark:hover:shadow-emerald-900/20'
          : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-primary-300 dark:hover:border-primary-700 hover:shadow-lg hover:shadow-primary-100 dark:hover:shadow-primary-900/20'
        }
      `}
      whileHover={isLocked ? {} : { y: -4 }}
      whileTap={isLocked ? {} : { scale: 0.98 }}
    >
      {/* Status Badge */}
      <div className="absolute top-4 right-4">
        {isLocked ? (
          <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center">
            <LockIcon size={16} className="text-slate-400 dark:text-slate-500" />
          </div>
        ) : isCompleted ? (
          <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
            <CheckIcon size={16} className="text-emerald-600 dark:text-emerald-400" />
          </div>
        ) : (
          <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${cityGradient} flex items-center justify-center`}>
            <span className="text-white text-sm font-bold">{index + 1}</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="pr-12">
        <div className="flex items-center gap-2 mb-2">
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
            isLocked
              ? 'bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400'
              : 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
          }`}>
            {lesson.difficulty}
          </span>
        </div>

        <h3 className={`text-lg font-semibold mb-2 ${
          isLocked ? 'text-slate-400 dark:text-slate-500' : 'text-slate-900 dark:text-white'
        }`}>
          {lesson.title}
        </h3>

        <div className={`flex items-center gap-4 text-sm ${
          isLocked ? 'text-slate-400 dark:text-slate-500' : 'text-slate-500 dark:text-slate-400'
        }`}>
          <div className="flex items-center gap-1.5">
            <Brain size={14} />
            <span>{lesson.challenges.length} challenges</span>
          </div>
          <div className="flex items-center gap-1.5">
            <StarIcon size={14} className={isLocked ? '' : 'text-amber-500'} />
            <span>{lesson.xpReward} XP</span>
          </div>
        </div>
      </div>

      {/* Hover gradient overlay */}
      {!isLocked && (
        <div className={`
          absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100
          bg-gradient-to-br ${isCompleted ? 'from-emerald-500/5 to-transparent' : 'from-primary-500/5 to-transparent'}
          transition-opacity duration-300 pointer-events-none
        `} />
      )}
    </motion.button>
  );
}

import { motion } from 'framer-motion';
import { useStore } from '../store/useStore';
import { modules } from '../data/lessons';
import { FlameIcon, StarIcon, TrophyIcon, SparklesIcon } from '../components/icons/AnimatedIcons';
import { BookOpen, Target, Award, GraduationCap, Zap, Users, Clock, TrendingUp } from 'lucide-react';

export function ProfilePage() {
  const stats = useStore((state) => state.stats);
  const lessonProgress = useStore((state) => state.lessonProgress);

  const totalLessons = modules.flatMap((m) => m.lessons).length;
  const completedLessons = Object.values(lessonProgress).filter(
    (p) => p.status === 'completed'
  ).length;

  const getLevel = (xp: number) => {
    if (xp < 100) return { level: 1, title: 'Beginner', nextXp: 100 };
    if (xp < 300) return { level: 2, title: 'Novice', nextXp: 300 };
    if (xp < 600) return { level: 3, title: 'Student', nextXp: 600 };
    if (xp < 1000) return { level: 4, title: 'Learner', nextXp: 1000 };
    if (xp < 1500) return { level: 5, title: 'Explorer', nextXp: 1500 };
    if (xp < 2500) return { level: 6, title: 'Adventurer', nextXp: 2500 };
    if (xp < 4000) return { level: 7, title: 'Achiever', nextXp: 4000 };
    if (xp < 6000) return { level: 8, title: 'Expert', nextXp: 6000 };
    if (xp < 10000) return { level: 9, title: 'Master', nextXp: 10000 };
    return { level: 10, title: 'Legend', nextXp: Infinity };
  };

  const levelInfo = getLevel(stats.xp);
  const progressToNext = levelInfo.nextXp === Infinity
    ? 100
    : (stats.xp / levelInfo.nextXp) * 100;

  return (
    <div className="py-6 px-4 lg:py-12 lg:px-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Your Progress
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          Track your German learning journey
        </p>
      </div>

      {/* Level Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-primary-500 via-primary-600 to-indigo-600 rounded-2xl lg:rounded-3xl p-6 lg:p-8 text-white shadow-xl shadow-primary-500/20 mb-8 relative overflow-hidden"
      >
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-white/10 -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full bg-white/5 translate-y-1/2 -translate-x-1/2" />

        <div className="relative z-10">
          <div className="flex items-center gap-4 lg:gap-6 mb-6">
            <div className="w-16 h-16 lg:w-20 lg:h-20 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
              <GraduationCap size={32} className="text-white" />
            </div>
            <div>
              <p className="text-primary-100 text-sm font-medium mb-1">Current Level</p>
              <h2 className="text-3xl lg:text-4xl font-bold">Level {levelInfo.level}</h2>
              <p className="text-primary-200 text-lg">{levelInfo.title}</p>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-primary-100">Progress to Level {levelInfo.level + 1}</span>
              <span className="font-semibold">{stats.xp} / {levelInfo.nextXp === Infinity ? 'MAX' : levelInfo.nextXp} XP</span>
            </div>
            <div className="h-3 bg-white/20 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-white rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progressToNext}%` }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
              />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          icon={FlameIcon}
          iconSize={24}
          value={stats.streak}
          label="Day Streak"
          color="text-orange-500"
          bgColor="bg-orange-50 dark:bg-orange-900/20"
          borderColor="border-orange-200 dark:border-orange-800"
        />
        <StatCard
          icon={StarIcon}
          iconSize={24}
          value={stats.xp}
          label="Total XP"
          color="text-amber-500"
          bgColor="bg-amber-50 dark:bg-amber-900/20"
          borderColor="border-amber-200 dark:border-amber-800"
        />
        <StatCard
          icon={BookOpen}
          iconSize={22}
          value={completedLessons}
          label="Lessons Done"
          color="text-emerald-500"
          bgColor="bg-emerald-50 dark:bg-emerald-900/20"
          borderColor="border-emerald-200 dark:border-emerald-800"
        />
        <StatCard
          icon={Target}
          iconSize={22}
          value={totalLessons - completedLessons}
          label="Remaining"
          color="text-slate-500"
          bgColor="bg-slate-50 dark:bg-slate-800/50"
          borderColor="border-slate-200 dark:border-slate-700"
        />
      </div>

      {/* Achievements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-800"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
            <Award size={20} className="text-amber-600 dark:text-amber-400" />
          </div>
          <h3 className="font-bold text-xl text-slate-900 dark:text-white">
            Achievements
          </h3>
        </div>

        <div className="grid gap-3 lg:grid-cols-2">
          <AchievementItem
            icon={Zap}
            title="First Steps"
            description="Complete your first lesson"
            unlocked={completedLessons >= 1}
          />
          <AchievementItem
            icon={FlameIcon}
            title="On Fire"
            description="Reach a 7-day streak"
            unlocked={stats.streak >= 7}
          />
          <AchievementItem
            icon={TrendingUp}
            title="Rising Star"
            description="Earn 500 XP"
            unlocked={stats.xp >= 500}
          />
          <AchievementItem
            icon={TrophyIcon}
            title="Berlin Expert"
            description="Complete all Berlin lessons"
            unlocked={completedLessons >= 3}
          />
          <AchievementItem
            icon={Users}
            title="Social Learner"
            description="Complete 5 scenario challenges"
            unlocked={false}
          />
          <AchievementItem
            icon={Clock}
            title="Dedicated"
            description="Study for 30 days total"
            unlocked={false}
          />
        </div>
      </motion.div>
    </div>
  );
}

function StatCard({
  icon: IconComponent,
  iconSize,
  value,
  label,
  color,
  bgColor,
  borderColor,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  iconSize: number;
  value: number;
  label: string;
  color: string;
  bgColor: string;
  borderColor: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`${bgColor} ${borderColor} border rounded-2xl p-5 text-center`}
    >
      <div className={`${color} flex justify-center mb-3`}>
        <IconComponent size={iconSize} />
      </div>
      <p className="text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white">{value}</p>
      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{label}</p>
    </motion.div>
  );
}

function AchievementItem({
  icon: IconComponent,
  title,
  description,
  unlocked,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  title: string;
  description: string;
  unlocked: boolean;
}) {
  return (
    <div className={`flex items-center gap-4 p-4 rounded-xl border transition-colors ${
      unlocked
        ? 'bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800'
        : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 opacity-60'
    }`}>
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
        unlocked
          ? 'bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400'
          : 'bg-slate-200 dark:bg-slate-700 text-slate-400 dark:text-slate-500'
      }`}>
        <IconComponent size={24} />
      </div>
      <div className="flex-1 min-w-0">
        <p className={`font-semibold truncate ${
          unlocked ? 'text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400'
        }`}>
          {title}
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400 truncate">{description}</p>
      </div>
      {unlocked && (
        <div className="text-amber-500">
          <SparklesIcon size={20} />
        </div>
      )}
    </div>
  );
}

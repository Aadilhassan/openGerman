import type { ReactNode } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useStore } from '../../store/useStore';
import { Map, Backpack, Settings, FlameIcon, StarIcon } from '../icons/AnimatedIcons';

interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const location = useLocation();
  const stats = useStore((state) => state.stats);

  const isLessonPage = location.pathname.startsWith('/lesson/');

  if (isLessonPage) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-72 lg:fixed lg:inset-y-0 lg:left-0 lg:z-50">
        <div className="flex flex-col flex-1 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800">
          {/* Logo */}
          <div className="flex items-center gap-3 px-6 py-6 border-b border-slate-200 dark:border-slate-800">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
              <span className="text-white font-bold text-lg">OG</span>
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
                OpenGerman
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">Learn German, naturally</p>
            </div>
          </div>

          {/* Stats Card */}
          <div className="mx-4 mt-6 p-4 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-50 dark:from-slate-800 dark:to-slate-800/50 border border-slate-200 dark:border-slate-700">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <FlameIcon size={20} className="text-orange-500" />
                <span className="text-2xl font-bold text-slate-900 dark:text-white">{stats.streak}</span>
                <span className="text-sm text-slate-500 dark:text-slate-400">day streak</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <StarIcon size={18} className="text-amber-500" />
              <span className="text-lg font-semibold text-slate-700 dark:text-slate-300">{stats.xp}</span>
              <span className="text-sm text-slate-500 dark:text-slate-400">XP earned</span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2">
            <SidebarNavItem to="/" icon={Map} label="Learning Path" />
            <SidebarNavItem to="/profile" icon={Backpack} label="Your Locker" />
            <SidebarNavItem to="/settings" icon={Settings} label="Settings" />
          </nav>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-800">
            <p className="text-xs text-slate-400 dark:text-slate-500">
              v1.0.0 &middot; Open Source
            </p>
          </div>
        </div>
      </aside>

      {/* Mobile Header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-50 glass border-b border-slate-200/50 dark:border-slate-800/50">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">OG</span>
            </div>
            <h1 className="text-lg font-bold text-slate-900 dark:text-white">OpenGerman</h1>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1.5 text-orange-500">
              <FlameIcon size={18} />
              <span className="font-semibold">{stats.streak}</span>
            </div>
            <div className="flex items-center gap-1.5 text-amber-500">
              <StarIcon size={18} />
              <span className="font-semibold">{stats.xp}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 lg:ml-72">
        <div className="pt-16 lg:pt-0 pb-20 lg:pb-0 min-h-screen">
          {children}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 glass border-t border-slate-200/50 dark:border-slate-800/50 safe-area-bottom">
        <div className="flex justify-around py-2 px-4">
          <MobileNavItem to="/" icon={Map} label="Path" />
          <MobileNavItem to="/profile" icon={Backpack} label="Locker" />
          <MobileNavItem to="/settings" icon={Settings} label="Settings" />
        </div>
      </nav>
    </div>
  );
}

function SidebarNavItem({ to, icon: IconComponent, label }: { to: string; icon: typeof Map; label: string }) {
  return (
    <NavLink to={to}>
      {({ isActive }) => (
        <motion.div
          className={`
            flex items-center gap-3 px-4 py-3 rounded-xl
            transition-all duration-200 group
            ${isActive
              ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
            }
          `}
          whileHover={{ x: 4 }}
          whileTap={{ scale: 0.98 }}
        >
          <IconComponent size={20} className={isActive ? 'text-primary-500' : ''} />
          <span className={`font-medium ${isActive ? 'font-semibold' : ''}`}>{label}</span>
          {isActive && (
            <motion.div
              layoutId="sidebar-indicator"
              className="ml-auto w-1.5 h-1.5 rounded-full bg-primary-500"
            />
          )}
        </motion.div>
      )}
    </NavLink>
  );
}

function MobileNavItem({ to, icon: IconComponent, label }: { to: string; icon: typeof Map; label: string }) {
  return (
    <NavLink to={to} className="flex-1">
      {({ isActive }) => (
        <motion.div
          className={`
            flex flex-col items-center py-2 rounded-xl
            transition-colors duration-200
            ${isActive
              ? 'text-primary-600 dark:text-primary-400'
              : 'text-slate-500 dark:text-slate-400'
            }
          `}
          whileTap={{ scale: 0.95 }}
        >
          <IconComponent size={22} />
          <span className={`text-xs mt-1 ${isActive ? 'font-semibold' : 'font-medium'}`}>
            {label}
          </span>
        </motion.div>
      )}
    </NavLink>
  );
}

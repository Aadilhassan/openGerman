import { motion } from 'framer-motion';
import { useStore } from '../store/useStore';
import { Volume2, Lightbulb, Moon, Info, Trash2, ChevronRight } from 'lucide-react';

export function SettingsPage() {
  const settings = useStore((state) => state.settings);
  const setVoiceSpeed = useStore((state) => state.setVoiceSpeed);
  const toggleShowTips = useStore((state) => state.toggleShowTips);
  const toggleDarkMode = useStore((state) => state.toggleDarkMode);

  return (
    <div className="py-6 px-4 lg:py-12 lg:px-8 max-w-2xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white mb-2">
            Settings
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Customize your learning experience
          </p>
        </div>

        <div className="space-y-6">
          {/* Audio Section */}
          <SettingSection
            icon={Volume2}
            title="Audio"
            description="Voice and sound settings"
          >
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
                  Voice Speed
                </label>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min="0.5"
                    max="1.5"
                    step="0.1"
                    value={settings.voiceSpeed}
                    onChange={(e) => setVoiceSpeed(parseFloat(e.target.value))}
                    className="flex-1 h-2 bg-slate-200 dark:bg-slate-700 rounded-full appearance-none cursor-pointer accent-primary-500"
                  />
                  <span className="text-sm font-semibold text-slate-900 dark:text-white w-12 text-right bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-lg">
                    {settings.voiceSpeed}x
                  </span>
                </div>
                <div className="flex justify-between text-xs text-slate-500 mt-2">
                  <span>Slower</span>
                  <span>Normal</span>
                  <span>Faster</span>
                </div>
              </div>
            </div>
          </SettingSection>

          {/* Learning Section */}
          <SettingSection
            icon={Lightbulb}
            title="Learning"
            description="Customize learning features"
          >
            <ToggleSetting
              label="Show Tips"
              description="Display helpful hints during lessons"
              enabled={settings.showTips}
              onToggle={toggleShowTips}
            />
          </SettingSection>

          {/* Appearance Section */}
          <SettingSection
            icon={Moon}
            title="Appearance"
            description="Theme and display options"
          >
            <ToggleSetting
              label="Dark Mode"
              description="Use dark theme throughout the app"
              enabled={settings.darkMode}
              onToggle={toggleDarkMode}
            />
          </SettingSection>

          {/* About Section */}
          <SettingSection
            icon={Info}
            title="About"
            description="App information"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">OpenGerman</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Version 1.0.0</p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
                  <span className="text-white font-bold text-sm">OG</span>
                </div>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                A local-first German language learning app with contextual learning,
                grammar explanations, and gamification. Built with React and TypeScript.
              </p>
            </div>
          </SettingSection>

          {/* Data Section */}
          <SettingSection
            icon={Trash2}
            title="Data"
            description="Manage your progress data"
            danger
          >
            <button
              onClick={() => {
                if (confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
                  localStorage.removeItem('opengerman-storage');
                  window.location.reload();
                }
              }}
              className="flex items-center justify-between w-full p-4 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <Trash2 size={20} />
                <span className="font-medium">Reset All Progress</span>
              </div>
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </SettingSection>
        </div>
      </motion.div>
    </div>
  );
}

function SettingSection({
  icon: IconComponent,
  title,
  description,
  children,
  danger = false,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  title: string;
  description: string;
  children: React.ReactNode;
  danger?: boolean;
}) {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center gap-3">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
          danger
            ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
        }`}>
          <IconComponent size={20} />
        </div>
        <div>
          <h2 className="font-semibold text-slate-900 dark:text-white">{title}</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">{description}</p>
        </div>
      </div>
      <div className="p-5">
        {children}
      </div>
    </div>
  );
}

function ToggleSetting({
  label,
  description,
  enabled,
  onToggle,
}: {
  label: string;
  description: string;
  enabled: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <p className="font-medium text-slate-900 dark:text-white">{label}</p>
        <p className="text-sm text-slate-500 dark:text-slate-400">{description}</p>
      </div>
      <button
        onClick={onToggle}
        className={`
          relative w-14 h-8 rounded-full transition-colors duration-200
          ${enabled ? 'bg-primary-500' : 'bg-slate-300 dark:bg-slate-600'}
        `}
      >
        <motion.div
          className="absolute top-1 w-6 h-6 bg-white rounded-full shadow-sm"
          animate={{ left: enabled ? '1.75rem' : '0.25rem' }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        />
      </button>
    </div>
  );
}

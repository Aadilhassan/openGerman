import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type LessonStatus = 'locked' | 'unlocked' | 'completed';

interface LessonProgress {
  status: LessonStatus;
  bestScore: number;
  completedAt?: number;
}

interface Settings {
  voiceSpeed: number;
  showTips: boolean;
  darkMode: boolean;
}

interface SessionState {
  hearts: number;
  currentLessonId: string | null;
  currentChallengeIndex: number;
  correctAnswers: number;
}

interface UserStats {
  xp: number;
  streak: number;
  lastActiveDate: string | null;
  lessonsCompleted: number;
}

interface AppState {
  // User stats
  stats: UserStats;

  // Progress tracking
  lessonProgress: Record<string, LessonProgress>;

  // Settings
  settings: Settings;

  // Session state (not persisted)
  session: SessionState;

  // Actions - Stats
  addXp: (amount: number) => void;
  updateStreak: () => void;

  // Actions - Progress
  unlockLesson: (lessonId: string) => void;
  completeLesson: (lessonId: string, score: number) => void;
  getLessonStatus: (lessonId: string) => LessonStatus;

  // Actions - Settings
  setVoiceSpeed: (speed: number) => void;
  toggleShowTips: () => void;
  toggleDarkMode: () => void;

  // Actions - Session
  startLesson: (lessonId: string) => void;
  answerCorrect: () => void;
  answerWrong: () => void;
  nextChallenge: () => void;
  endLesson: () => void;
  resetHearts: () => void;
}

const getToday = () => new Date().toISOString().split('T')[0];

const isYesterday = (dateString: string): boolean => {
  const date = new Date(dateString);
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return date.toISOString().split('T')[0] === yesterday.toISOString().split('T')[0];
};

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Initial state
      stats: {
        xp: 0,
        streak: 0,
        lastActiveDate: null,
        lessonsCompleted: 0,
      },

      lessonProgress: {
        'a1-greetings': { status: 'unlocked', bestScore: 0 },
      },

      settings: {
        voiceSpeed: 1,
        showTips: true,
        darkMode: false,
      },

      session: {
        hearts: 3,
        currentLessonId: null,
        currentChallengeIndex: 0,
        correctAnswers: 0,
      },

      // Stats actions
      addXp: (amount) =>
        set((state) => ({
          stats: { ...state.stats, xp: state.stats.xp + amount },
        })),

      updateStreak: () =>
        set((state) => {
          const today = getToday();
          const { lastActiveDate, streak } = state.stats;

          if (lastActiveDate === today) {
            return state;
          }

          let newStreak = streak;
          if (lastActiveDate && isYesterday(lastActiveDate)) {
            newStreak = streak + 1;
          } else if (lastActiveDate !== today) {
            newStreak = 1;
          }

          return {
            stats: {
              ...state.stats,
              streak: newStreak,
              lastActiveDate: today,
            },
          };
        }),

      // Progress actions
      unlockLesson: (lessonId) =>
        set((state) => ({
          lessonProgress: {
            ...state.lessonProgress,
            [lessonId]: state.lessonProgress[lessonId] || { status: 'unlocked', bestScore: 0 },
          },
        })),

      completeLesson: (lessonId, score) =>
        set((state) => {
          const existing = state.lessonProgress[lessonId];
          const bestScore = Math.max(existing?.bestScore || 0, score);

          return {
            lessonProgress: {
              ...state.lessonProgress,
              [lessonId]: {
                status: 'completed',
                bestScore,
                completedAt: Date.now(),
              },
            },
            stats: {
              ...state.stats,
              lessonsCompleted: existing?.status === 'completed'
                ? state.stats.lessonsCompleted
                : state.stats.lessonsCompleted + 1,
            },
          };
        }),

      getLessonStatus: (lessonId) => {
        // First lesson is always unlocked
        if (lessonId === 'a1-greetings') {
          return get().lessonProgress[lessonId]?.status || 'unlocked';
        }
        const progress = get().lessonProgress[lessonId];
        return progress?.status || 'locked';
      },

      // Settings actions
      setVoiceSpeed: (speed) =>
        set((state) => ({
          settings: { ...state.settings, voiceSpeed: speed },
        })),

      toggleShowTips: () =>
        set((state) => ({
          settings: { ...state.settings, showTips: !state.settings.showTips },
        })),

      toggleDarkMode: () =>
        set((state) => ({
          settings: { ...state.settings, darkMode: !state.settings.darkMode },
        })),

      // Session actions
      startLesson: (lessonId) =>
        set({
          session: {
            hearts: 3,
            currentLessonId: lessonId,
            currentChallengeIndex: 0,
            correctAnswers: 0,
          },
        }),

      answerCorrect: () =>
        set((state) => ({
          session: {
            ...state.session,
            correctAnswers: state.session.correctAnswers + 1,
          },
        })),

      answerWrong: () =>
        set((state) => ({
          session: {
            ...state.session,
            hearts: Math.max(0, state.session.hearts - 1),
          },
        })),

      nextChallenge: () =>
        set((state) => ({
          session: {
            ...state.session,
            currentChallengeIndex: state.session.currentChallengeIndex + 1,
          },
        })),

      endLesson: () =>
        set({
          session: {
            hearts: 3,
            currentLessonId: null,
            currentChallengeIndex: 0,
            correctAnswers: 0,
          },
        }),

      resetHearts: () =>
        set((state) => ({
          session: { ...state.session, hearts: 3 },
        })),
    }),
    {
      name: 'opengerman-storage',
      partialize: (state) => ({
        stats: state.stats,
        lessonProgress: state.lessonProgress,
        settings: state.settings,
      }),
    }
  )
);

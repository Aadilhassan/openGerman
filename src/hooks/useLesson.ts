import { useCallback, useMemo } from 'react';
import { useStore } from '../store/useStore';
import { getLessonById, modules } from '../data/lessons';

export function useLesson(lessonId: string | null) {
  const {
    session,
    lessonProgress,
    startLesson,
    answerCorrect,
    answerWrong,
    nextChallenge,
    endLesson,
    addXp,
    updateStreak,
    completeLesson,
    unlockLesson,
  } = useStore();

  const lesson = useMemo(
    () => (lessonId ? getLessonById(lessonId) : null),
    [lessonId]
  );

  const currentChallenge = useMemo(() => {
    if (!lesson) return null;
    return lesson.challenges[session.currentChallengeIndex] || null;
  }, [lesson, session.currentChallengeIndex]);

  const progress = useMemo(() => {
    if (!lesson) return { current: 0, total: 0, percentage: 0 };
    const total = lesson.challenges.length;
    const current = session.currentChallengeIndex;
    return {
      current,
      total,
      percentage: total > 0 ? (current / total) * 100 : 0,
    };
  }, [lesson, session.currentChallengeIndex]);

  const isComplete = useMemo(() => {
    if (!lesson) return false;
    return session.currentChallengeIndex >= lesson.challenges.length;
  }, [lesson, session.currentChallengeIndex]);

  const score = useMemo(() => {
    if (!lesson) return 0;
    const total = lesson.challenges.length;
    return total > 0 ? Math.round((session.correctAnswers / total) * 100) : 0;
  }, [lesson, session.correctAnswers]);

  const handleAnswer = useCallback(
    (correct: boolean) => {
      if (correct) {
        answerCorrect();
      } else {
        answerWrong();
      }
    },
    [answerCorrect, answerWrong]
  );

  const handleNext = useCallback(() => {
    nextChallenge();
  }, [nextChallenge]);

  const handleComplete = useCallback(() => {
    if (!lesson) return;

    const earnedXp = Math.round((lesson.xpReward * score) / 100);
    addXp(earnedXp);
    updateStreak();
    completeLesson(lesson.id, score);

    const allLessons = modules.flatMap((m) => m.lessons);
    const currentIndex = allLessons.findIndex((l) => l.id === lesson.id);
    if (currentIndex >= 0 && currentIndex < allLessons.length - 1) {
      const nextLesson = allLessons[currentIndex + 1];
      unlockLesson(nextLesson.id);
    }

    endLesson();
  }, [lesson, score, addXp, updateStreak, completeLesson, unlockLesson, endLesson]);

  const handleStart = useCallback(() => {
    if (lessonId) {
      startLesson(lessonId);
    }
  }, [lessonId, startLesson]);

  const handleQuit = useCallback(() => {
    endLesson();
  }, [endLesson]);

  return {
    lesson,
    currentChallenge,
    progress,
    isComplete,
    score,
    hearts: session.hearts,
    correctAnswers: session.correctAnswers,
    lessonStatus: lessonId
      ? (lessonId === 'a1-greetings'
          ? lessonProgress[lessonId]?.status || 'unlocked'
          : lessonProgress[lessonId]?.status || 'locked')
      : 'locked',
    handleAnswer,
    handleNext,
    handleComplete,
    handleStart,
    handleQuit,
  };
}

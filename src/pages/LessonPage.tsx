import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useLesson } from '../hooks/useLesson';
import { ProgressBar } from '../components/ui/ProgressBar';
import { Hearts } from '../components/ui/Hearts';
import { Button } from '../components/ui/Button';
import { GrammarModal } from '../components/ui/GrammarModal';
import { VocabCard } from '../components/challenges/VocabCard';
import { TranslateCard } from '../components/challenges/TranslateCard';
import { AudioGuessCard } from '../components/challenges/AudioGuessCard';
import { ScenarioCard } from '../components/challenges/ScenarioCard';
import { SparklesIcon, TrophyIcon } from '../components/icons/AnimatedIcons';
import { X, Lock, RotateCcw, Heart } from 'lucide-react';

export function LessonPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [showGrammar, setShowGrammar] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const {
    lesson,
    currentChallenge,
    progress,
    isComplete,
    score,
    hearts,
    correctAnswers,
    lessonStatus,
    handleAnswer,
    handleNext,
    handleComplete,
    handleStart,
    handleQuit,
  } = useLesson(id || null);

  useEffect(() => {
    if (id && lessonStatus !== 'locked') {
      handleStart();
    }
  }, [id, lessonStatus, handleStart]);

  useEffect(() => {
    if (isComplete) {
      setShowResult(true);
    }
  }, [isComplete]);

  useEffect(() => {
    if (hearts === 0) {
      setShowResult(true);
    }
  }, [hearts]);

  if (!lesson) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="text-center">
          <p className="text-slate-600 dark:text-slate-400 mb-4">Lesson not found</p>
          <Button onClick={() => navigate('/')}>Back to Path</Button>
        </div>
      </div>
    );
  }

  if (lessonStatus === 'locked') {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 bg-slate-50 dark:bg-slate-950">
        <div className="text-center max-w-sm">
          <div className="w-20 h-20 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center mx-auto mb-6">
            <Lock size={40} className="text-slate-400 dark:text-slate-500" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
            Lesson Locked
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mb-6">
            Complete previous lessons to unlock this one.
          </p>
          <Button onClick={() => navigate('/')}>Back to Path</Button>
        </div>
      </div>
    );
  }

  if (showResult) {
    const didWin = hearts > 0 && isComplete;
    const earnedXp = didWin ? Math.round((lesson.xpReward * score) / 100) : 0;

    return (
      <div className="min-h-screen flex items-center justify-center px-4 bg-slate-50 dark:bg-slate-950">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-sm w-full"
        >
          <div className={`w-24 h-24 rounded-full mx-auto mb-6 flex items-center justify-center ${
            didWin
              ? 'bg-gradient-to-br from-amber-400 to-orange-500 shadow-lg shadow-amber-500/30'
              : 'bg-slate-200 dark:bg-slate-800'
          }`}>
            {didWin ? (
              <TrophyIcon size={48} className="text-white" />
            ) : (
              <Heart size={48} className="text-slate-400 dark:text-slate-500" />
            )}
          </div>

          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
            {didWin ? 'Lesson Complete!' : 'Out of Hearts'}
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mb-6">
            {didWin
              ? `You got ${correctAnswers} out of ${lesson.challenges.length} correct!`
              : 'Practice makes perfect. Try again!'}
          </p>

          {didWin && (
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-2xl p-5 mb-6 border border-amber-200 dark:border-amber-800">
              <div className="flex items-center justify-center gap-2 mb-2">
                <SparklesIcon size={24} className="text-amber-500" />
                <p className="text-amber-700 dark:text-amber-300 font-bold text-2xl">
                  +{earnedXp} XP
                </p>
              </div>
              <p className="text-amber-600 dark:text-amber-400 text-sm">
                Score: {score}%
              </p>
            </div>
          )}

          <div className="space-y-3">
            <Button
              onClick={() => {
                if (didWin) {
                  handleComplete();
                }
                navigate('/');
              }}
              fullWidth
              variant={didWin ? 'success' : 'primary'}
            >
              {didWin ? 'Continue' : 'Back to Path'}
            </Button>
            {!didWin && (
              <Button
                onClick={() => {
                  setShowResult(false);
                  handleStart();
                }}
                fullWidth
                variant="secondary"
              >
                <span className="flex items-center justify-center gap-2">
                  <RotateCcw size={18} />
                  Try Again
                </span>
              </Button>
            )}
          </div>
        </motion.div>
      </div>
    );
  }

  const handleChallengeAnswer = (correct: boolean) => {
    handleAnswer(correct);
    setTimeout(() => {
      handleNext();
    }, 1500);
  };

  const renderChallenge = () => {
    if (!currentChallenge) return null;

    const props = {
      challenge: currentChallenge,
      onAnswer: handleChallengeAnswer,
      onShowExplanation: () => setShowGrammar(true),
    };

    switch (currentChallenge.type) {
      case 'vocab':
        return <VocabCard {...props} />;
      case 'translate':
        return <TranslateCard {...props} />;
      case 'audio-guess':
        return <AudioGuessCard {...props} />;
      case 'scenario':
        return <ScenarioCard {...props} />;
      default:
        return <VocabCard {...props} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
      <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 py-4 lg:py-5">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center gap-4">
            <button
              onClick={() => {
                handleQuit();
                navigate('/');
              }}
              className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              <X size={20} />
            </button>
            <div className="flex-1">
              <ProgressBar current={progress.current} total={progress.total} />
            </div>
            <Hearts count={hearts} />
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentChallenge?.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="h-full"
          >
            {renderChallenge()}
          </motion.div>
        </AnimatePresence>
      </main>

      {currentChallenge && (
        <GrammarModal
          isOpen={showGrammar}
          onClose={() => setShowGrammar(false)}
          german={currentChallenge.german}
          english={currentChallenge.english}
          explanation={currentChallenge.explanation}
        />
      )}
    </div>
  );
}

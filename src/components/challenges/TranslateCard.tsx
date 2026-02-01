import { useState } from 'react';
import { motion } from 'framer-motion';
import type { Challenge } from '../../data/lessons';
import { Button } from '../ui/Button';
import { CheckIcon, ErrorIcon } from '../icons/AnimatedIcons';
import { Lightbulb, Languages } from 'lucide-react';

interface TranslateCardProps {
  challenge: Challenge;
  onAnswer: (correct: boolean) => void;
  onShowExplanation: () => void;
}

export function TranslateCard({ challenge, onAnswer, onShowExplanation }: TranslateCardProps) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);

  const isCorrect = selectedOption === challenge.english;

  const handleCheck = () => {
    if (!selectedOption) return;
    setHasAnswered(true);
    onAnswer(isCorrect);
  };

  const handleContinue = () => {
    setSelectedOption(null);
    setHasAnswered(false);
  };

  return (
    <div className="flex flex-col h-full max-w-2xl mx-auto w-full">
      <div className="flex-1 flex flex-col items-center justify-center px-4 lg:px-8 py-8">
        <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm font-medium mb-3">
          <Languages size={18} />
          <span>Translate this sentence</span>
        </div>

        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-slate-100 dark:bg-slate-800 rounded-2xl px-6 lg:px-8 py-6 mb-8 max-w-lg w-full border border-slate-200 dark:border-slate-700"
        >
          <p className="text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white text-center leading-relaxed">
            &ldquo;{challenge.german}&rdquo;
          </p>
        </motion.div>

        <div className="w-full space-y-3">
          {challenge.options?.map((option, index) => {
            const isSelected = selectedOption === option;
            const showCorrect = hasAnswered && option === challenge.english;
            const showWrong = hasAnswered && isSelected && !isCorrect;

            return (
              <motion.button
                key={option}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.08 }}
                onClick={() => !hasAnswered && setSelectedOption(option)}
                disabled={hasAnswered}
                className={`
                  w-full p-4 lg:p-5 rounded-xl border-2 text-left font-medium
                  transition-all duration-200 group
                  ${!hasAnswered && isSelected
                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/30 ring-2 ring-primary-500/20'
                    : !hasAnswered
                    ? 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-750'
                    : showCorrect
                    ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/30'
                    : showWrong
                    ? 'border-red-500 bg-red-50 dark:bg-red-900/30'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 opacity-50'
                  }
                `}
              >
                <span className="flex items-center gap-4">
                  <span className={`
                    w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold
                    transition-colors duration-200
                    ${!hasAnswered && isSelected
                      ? 'bg-primary-500 text-white'
                      : !hasAnswered
                      ? 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400 group-hover:bg-slate-200 dark:group-hover:bg-slate-600'
                      : showCorrect
                      ? 'bg-emerald-500 text-white'
                      : showWrong
                      ? 'bg-red-500 text-white'
                      : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400'
                    }
                  `}>
                    {hasAnswered && showCorrect ? <CheckIcon size={16} /> : hasAnswered && showWrong ? <ErrorIcon size={16} /> : index + 1}
                  </span>
                  <span className={`text-base lg:text-lg ${
                    showCorrect ? 'text-emerald-700 dark:text-emerald-300' :
                    showWrong ? 'text-red-700 dark:text-red-300' :
                    'text-slate-900 dark:text-white'
                  }`}>{option}</span>
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>

      <div className="p-4 lg:p-6 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        {hasAnswered ? (
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-4 rounded-xl flex items-center justify-between ${
                isCorrect
                  ? 'bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-800'
                  : 'bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800'
              }`}
            >
              <div className="flex items-center gap-3">
                {isCorrect ? (
                  <CheckIcon size={24} className="text-emerald-500" />
                ) : (
                  <ErrorIcon size={24} className="text-red-500" />
                )}
                <span className={`font-semibold ${
                  isCorrect ? 'text-emerald-700 dark:text-emerald-300' : 'text-red-700 dark:text-red-300'
                }`}>
                  {isCorrect ? 'Correct!' : 'Not quite...'}
                </span>
              </div>
              <button
                onClick={onShowExplanation}
                className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-medium hover:text-amber-700 dark:hover:text-amber-300 transition-colors"
              >
                <Lightbulb size={18} />
                <span>Why?</span>
              </button>
            </motion.div>
            <Button onClick={handleContinue} fullWidth variant={isCorrect ? 'success' : 'primary'}>
              Continue
            </Button>
          </div>
        ) : (
          <Button
            onClick={handleCheck}
            fullWidth
            disabled={!selectedOption}
            variant="primary"
          >
            Check Answer
          </Button>
        )}
      </div>
    </div>
  );
}

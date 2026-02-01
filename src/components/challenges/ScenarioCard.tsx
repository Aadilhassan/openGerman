import { useState } from 'react';
import { motion } from 'framer-motion';
import type { Challenge } from '../../data/lessons';
import { Button } from '../ui/Button';
import { CheckIcon, ErrorIcon } from '../icons/AnimatedIcons';
import { Lightbulb, MessageCircle, Send } from 'lucide-react';

interface ScenarioCardProps {
  challenge: Challenge;
  onAnswer: (correct: boolean) => void;
  onShowExplanation: () => void;
}

export function ScenarioCard({ challenge, onAnswer, onShowExplanation }: ScenarioCardProps) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);

  const correctAnswer = challenge.options?.[0];
  const isCorrect = selectedOption === correctAnswer;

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
      <div className="flex-1 flex flex-col px-4 lg:px-8 py-6">
        <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm font-medium mb-6 justify-center">
          <MessageCircle size={18} />
          <span>Respond to the conversation</span>
        </div>

        <div className="flex-1 flex flex-col justify-center">
          {/* NPC Message */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-3 mb-8"
          >
            <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white flex-shrink-0 shadow-lg">
              <MessageCircle size={20} />
            </div>
            <div className="bg-white dark:bg-slate-800 rounded-2xl rounded-tl-sm px-5 py-4 max-w-[85%] shadow-sm border border-slate-200 dark:border-slate-700">
              <p className="text-lg font-medium text-slate-900 dark:text-white">
                {challenge.german}
              </p>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-1.5">
                {challenge.english}
              </p>
            </div>
          </motion.div>

          {/* Response Options */}
          <div className="space-y-3">
            <p className="text-slate-600 dark:text-slate-400 text-sm font-medium mb-3">
              Choose your response:
            </p>
            {challenge.options?.map((option, index) => {
              const isSelected = selectedOption === option;
              const showCorrect = hasAnswered && option === correctAnswer;
              const showWrong = hasAnswered && isSelected && !isCorrect;

              return (
                <motion.button
                  key={option}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.08 }}
                  onClick={() => !hasAnswered && setSelectedOption(option)}
                  disabled={hasAnswered}
                  className={`
                    w-full p-4 lg:p-5 rounded-2xl rounded-tr-sm text-left
                    transition-all duration-200
                    ${!hasAnswered && isSelected
                      ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25'
                      : !hasAnswered
                      ? 'bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 hover:border-primary-300 dark:hover:border-primary-700'
                      : showCorrect
                      ? 'bg-emerald-500 text-white'
                      : showWrong
                      ? 'bg-red-500 text-white'
                      : 'bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 opacity-50'
                    }
                  `}
                >
                  <span className={`font-medium text-base lg:text-lg ${
                    (isSelected && !hasAnswered) || showCorrect || showWrong
                      ? 'text-white'
                      : 'text-slate-900 dark:text-white'
                  }`}>
                    {option}
                  </span>
                  {hasAnswered && showCorrect && (
                    <span className="flex items-center gap-1.5 text-emerald-100 text-sm mt-1.5">
                      <CheckIcon size={14} />
                      Best response
                    </span>
                  )}
                </motion.button>
              );
            })}
          </div>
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
                  : 'bg-amber-50 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-800'
              }`}
            >
              <div className="flex items-center gap-3">
                {isCorrect ? (
                  <CheckIcon size={24} className="text-emerald-500" />
                ) : (
                  <ErrorIcon size={24} className="text-amber-500" />
                )}
                <span className={`font-semibold ${
                  isCorrect
                    ? 'text-emerald-700 dark:text-emerald-300'
                    : 'text-amber-700 dark:text-amber-300'
                }`}>
                  {isCorrect ? 'Perfect response!' : 'Good try! See the best answer above.'}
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
            <span className="flex items-center justify-center gap-2">
              <Send size={18} />
              Send Response
            </span>
          </Button>
        )}
      </div>
    </div>
  );
}

'use client';
import { observer } from 'mobx-react-lite';
import { useQuizStore } from '@/src/stores/rootStores';
import { STEPS } from '../utils';

export const QuizProgress = observer(() => {
  const quiz = useQuizStore();
  const { step, questions, answers } = quiz;

  const totalSteps = STEPS.length;
  const currentIndex = STEPS.indexOf(step);
  const stepNumber = currentIndex === -1 ? 1 : currentIndex + 1;

  const totalQuestions = questions.length;
  const answeredQuestions = Math.min(answers.size, totalQuestions);

  const progressPercent = (stepNumber / totalSteps) * 100;

  return (
    <div className="w-full max-w-xl mx-auto mb-4 space-y-2">
      <div className="flex items-center justify-between text-caption text-grey-600">
        <span>
          Questions: {answeredQuestions}/{totalQuestions}
        </span>
        <span>
          Step {stepNumber} of {totalSteps}
        </span>
      </div>

      <div className="h-1.5 w-full rounded-full bg-grey-200 overflow-hidden">
        <div
          className="h-full rounded-full bg-brand-500 transition-all"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </div>
  );
});

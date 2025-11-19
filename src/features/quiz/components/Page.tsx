'use client';

import { useEffect, useState } from 'react';
import { observer } from 'mobx-react-lite';
import { useQuizStore } from '@/src/stores/rootStores';
import { QuizQuestion } from './Question';
import { EmailStep } from './Form';
import { ResultStep } from './Result';
import { QuizProgress } from './Progress';

const QuizPage = observer(() => {
  const quiz = useQuizStore();
  const { hydrate, questions, step } = quiz;
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    hydrate();
    setIsReady(true);
  }, [hydrate]);

  if (!isReady) {
    return (
      <div className="w-full px-4">
        <div className="w-full max-w-xl mx-auto mb-4 space-y-2">
          <div className="h-3 w-32 bg-grey-200 rounded animate-pulse" />
          <div className="h-1.5 w-full bg-grey-100 rounded-full overflow-hidden">
            <div className="h-full w-1/4 bg-grey-200 animate-pulse" />
          </div>
        </div>
        <div className="w-full max-w-xl mx-auto">
          <div className="h-40 rounded-2xl bg-white border border-grey-200 shadow-sm animate-pulse" />
        </div>
      </div>
    );
  }

  let content = null;

  if (step === 'question1') {
    content = <QuizQuestion question={questions[0]} />;
  } else if (step === 'question2') {
    content = <QuizQuestion question={questions[1]} />;
  } else if (step === 'email') {
    content = <EmailStep />;
  } else {
    content = <ResultStep />;
  }

  return (
    <div className="w-full px-4">
      <QuizProgress />
      <div className="flex justify-center">{content}</div>
    </div>
  );
});

export default QuizPage;

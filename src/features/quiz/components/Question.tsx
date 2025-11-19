'use client';
import { observer } from 'mobx-react-lite';
import { Card } from '@/src/components/Card';
import { useQuizStore } from '@/src/stores/rootStores';
import type { Props } from '../types/index';
import { buttonClassName } from '../lib/buttonClassName';

export const QuizQuestion = observer(({ question }: Props) => {
  const quiz = useQuizStore();
  const { answers, setAnswer, questions } = quiz;
  const { title, id: questionnId } = question;
  const selectedId = answers.get(question.id);

  return (
    <Card>
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold text-grey-900">{title}</h2>

        <div className="space-y-3">
          {question.options.map(({ id, label, isCorrect }) => {
            const isSelected = selectedId === id;
            const showCorrectness = !!selectedId;

            return (
              <button
                key={id}
                type="button"
                onClick={() => setAnswer(question.id, id)}
                className={buttonClassName({ isSelected, showCorrectness, isCorrect })}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="flex justify-between text-caption text-grey-500">
          <span>
            Question {questionnId} of {questions.length}
          </span>
        </div>
      </div>
    </Card>
  );
});

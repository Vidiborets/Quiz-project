'use client';

import { observer } from 'mobx-react-lite';
import { Card } from '@/src/components/Card';
import { useQuizStore } from '@/src/stores/rootStores';

export const ResultStep = observer(() => {
  const quiz = useQuizStore();
  const { email, selectedAnswers, reset, correctCount, incorrectCount } = quiz;

  const handleCopy = async () => {
    const summaryLine = `Correct: ${correctCount}, Wrong: ${incorrectCount}\n\n`;

    const resultText =
      `Email: ${email}\n` +
      summaryLine +
      selectedAnswers
        .map(
          ({ question, selectedLabel, isCorrect }, idx) =>
            `Q${idx + 1}: ${question}\nYour answer: ${selectedLabel} (${isCorrect ? 'correct' : 'wrong'})`,
        )
        .join('\n\n');

    try {
      await navigator.clipboard.writeText(resultText);
      alert('Result copied to clipboard');
    } catch {
      alert('Failed to copy result');
    }
  };

  return (
    <Card>
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold text-grey-900">Your result</h2>

        <div className="space-y-2 text-body-2 text-grey-700">
          <p>
            <span className="font-semibold">Email:</span> {email}
          </p>

          <p className="text-grey-800">
            <span className="font-semibold">Summary:</span>{' '}
            <span className="text-green-700">{correctCount} correct</span>
            {' · '}
            <span className="text-red-700">{incorrectCount} wrong</span>
          </p>
        </div>

        <div className="space-y-3">
          {selectedAnswers.map(({ question, selectedLabel, isCorrect }, index) => (
            <div
              key={index}
              className="rounded-xl border border-grey-200 bg-grey-50 px-4 py-3 text-body-2"
            >
              <div className="font-semibold mb-1">
                Q{index + 1}. {question}
              </div>
              <div>
                Your answer:{' '}
                <span className={isCorrect ? 'text-green-700' : 'text-red-700'}>
                  {selectedLabel}
                </span>
              </div>
              <span className="inline-flex items-center rounded-full bg-green-50 px-3 py-1 text-caption text-green-700">
                Score: {correctCount}/{selectedAnswers.length}
              </span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-center rounded-lg border border-brand-500 px-4 py-2 text-sm font-semibold text-brand-600 bg-brand-50 hover:bg-brand-100 transition"
          >
            Copy result
          </button>

          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center justify-center rounded-lg border border-grey-300 px-4 py-2 text-sm font-semibold text-grey-700 bg-white hover:bg-grey-100 transition"
          >
            Start again
          </button>
        </div>
      </div>
    </Card>
  );
});

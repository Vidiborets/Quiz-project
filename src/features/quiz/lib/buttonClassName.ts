import classNames from 'classnames';
import type { ButtonClassNameParams } from '../types';

export const buttonClassName = ({
  showCorrectness,
  isSelected,
  isCorrect,
}: ButtonClassNameParams) => {
  return classNames(
    'w-full text-left rounded-xl border px-4 py-3 transition hover:border-brand-400 hover:bg-brand-50',
    {
      'border-grey-200 bg-white text-grey-800': !showCorrectness || !isSelected,
      'border-green-500 bg-green-50 text-green-800': showCorrectness && isSelected && isCorrect,
      'border-red-500 bg-red-50 text-red-800': showCorrectness && isSelected && !isCorrect,
    },
  );
};

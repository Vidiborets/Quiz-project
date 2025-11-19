export type QuizStep = 'question1' | 'question2' | 'email' | 'result';

export type AnswerOption = {
  id: string;
  label: string;
  isCorrect: boolean;
};

export type Question = {
  id: number;
  title: string;
  options: AnswerOption[];
};

export type Props = {
  question: Question;
};

export type ButtonClassNameParams = {
  isSelected: boolean;
  showCorrectness: boolean;
  isCorrect: boolean;
};

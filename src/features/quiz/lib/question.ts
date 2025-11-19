import type { Question } from '../types/index';

const questions: Question[] = [
  {
    id: 1,
    title: 'Which JavaScript feature is best for managing state in a React app?',
    options: [
      { id: 'a', label: 'Global variables', isCorrect: false },
      { id: 'b', label: 'MobX or other state manager', isCorrect: true },
      { id: 'c', label: 'console.log()', isCorrect: false },
    ],
  },
  {
    id: 2,
    title: 'What is the best place to store purely client-side quiz progress?',
    options: [
      { id: 'a', label: 'localStorage', isCorrect: true },
      { id: 'b', label: 'Database on backend', isCorrect: false },
      { id: 'c', label: 'Environment variables', isCorrect: false },
    ],
  },
];

export { questions };

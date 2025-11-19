import { makeAutoObservable } from 'mobx';
import type { QuizStep } from '../types/index';
import { questions } from '../lib/question';
import { STORAGE_KEY } from '../utils/index';

export class QuizStore {
  step: QuizStep = 'question1';
  answers = new Map<number, string>();
  email = '';
  questions = questions;

  constructor() {
    makeAutoObservable(this, {}, { autoBind: true });
  }

  setAnswer = (questionId: number, optionId: string) => {
    this.answers.set(questionId, optionId);

    if (this.step === 'question1') {
      this.step = 'question2';
    } else if (this.step === 'question2') {
      this.step = 'email';
    }

    this.persist();
  };

  setStep = (step: QuizStep) => {
    this.step = step;
    this.persist();
  };

  setEmail = (email: string) => {
    this.email = email;
    this.persist();
  };

  reset = () => {
    this.step = 'question1';
    this.answers.clear();
    this.email = '';
    this.persist();
  };

  get selectedAnswers() {
    return this.questions.map((q) => {
      const selectedId = this.answers.get(q.id);
      const selected = q.options.find((o) => o.id === selectedId);
      return {
        question: q.title,
        selectedLabel: selected?.label ?? 'No answer',
        isCorrect: selected?.isCorrect ?? false,
      };
    });
  }

  hydrate = () => {
    if (typeof window === 'undefined') return;

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;

      const parsed = JSON.parse(raw) as {
        step: QuizStep;
        answers: [number, string][];
        email: string;
      };

      this.step = parsed.step;
      this.answers = new Map(parsed.answers);
      this.email = parsed.email;
    } catch (e) {
      console.warn('Failed to hydrate quiz state', e);
    }
  };

  persist = () => {
    if (typeof window === 'undefined') return;
    const data = {
      step: this.step,
      answers: Array.from(this.answers.entries()),
      email: this.email,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  };

  get correctCount() {
    return this.selectedAnswers.filter((a) => a.isCorrect).length;
  }

  get incorrectCount() {
    return this.selectedAnswers.filter((a) => !a.isCorrect).length;
  }
}

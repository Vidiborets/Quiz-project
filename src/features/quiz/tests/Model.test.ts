import { QuizStore } from '../stores/Model';
import { STORAGE_KEY } from '../utils/index';

describe('QuizStore', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('initial state is correct', () => {
    const store = new QuizStore();

    expect(store.step).toBe('question1');
    expect(store.email).toBe('');
    expect(store.answers.size).toBe(0);
    expect(store.questions.length).toBe(2);
  });

  it('setAnswer moves between steps and stores answers', () => {
    const store = new QuizStore();

    store.setAnswer(store.questions[0].id, store.questions[0].options[0].id);
    expect(store.step).toBe('question2');
    expect(store.answers.get(store.questions[0].id)).toBe(store.questions[0].options[0].id);

    store.setAnswer(store.questions[1].id, store.questions[1].options[1].id);
    expect(store.step).toBe('email');
    expect(store.answers.get(store.questions[1].id)).toBe(store.questions[1].options[1].id);
  });

  it('reset clears state and persists it', () => {
    const store = new QuizStore();

    store.setAnswer(store.questions[0].id, store.questions[0].options[0].id);
    store.setEmail('test@example.com');
    store.setStep('result');

    expect(store.step).toBe('result');
    expect(store.email).toBe('test@example.com');
    expect(store.answers.size).toBe(1);

    store.reset();

    expect(store.step).toBe('question1');
    expect(store.email).toBe('');
    expect(store.answers.size).toBe(0);

    const stored = localStorage.getItem(STORAGE_KEY);
    expect(stored).not.toBeNull();

    const parsed = JSON.parse(stored as string);
    expect(parsed.step).toBe('question1');
    expect(parsed.email).toBe('');
    expect(parsed.answers.length).toBe(0);
  });

  it('hydrates state from localStorage', () => {
    const firstStore = new QuizStore();

    const q1 = firstStore.questions[0];
    const q2 = firstStore.questions[1];

    const option1 = q1.options[0];
    const option2 = q2.options[1];

    firstStore.setAnswer(q1.id, option1.id);
    firstStore.setAnswer(q2.id, option2.id);
    firstStore.setEmail('user@example.com');
    firstStore.setStep('result');

    const secondStore = new QuizStore();

    expect(secondStore.step).toBe('question1');
    expect(secondStore.email).toBe('');
    expect(secondStore.answers.size).toBe(0);

    secondStore.hydrate();

    expect(secondStore.step).toBe('result');
    expect(secondStore.email).toBe('user@example.com');
    expect(secondStore.answers.get(q1.id)).toBe(option1.id);
    expect(secondStore.answers.get(q2.id)).toBe(option2.id);

    const selected = secondStore.selectedAnswers;
    expect(selected.length).toBe(2);
    expect(selected[0].question).toBe(q1.title);
  });

  it('computes correct and incorrect counts', () => {
    const store = new QuizStore();

    const [q1, q2] = store.questions;

    const correctOptionQ1 = q1.options.find((o) => o.isCorrect);
    const wrongOptionQ2 = q2.options.find((o) => !o.isCorrect);

    expect(correctOptionQ1).toBeDefined();
    expect(wrongOptionQ2).toBeDefined();

    store.setAnswer(q1.id, correctOptionQ1!.id);
    store.setAnswer(q2.id, wrongOptionQ2!.id);

    expect(store.correctCount).toBe(1);
    expect(store.incorrectCount).toBe(1);

    const answers = store.selectedAnswers;
    expect(answers[0].isCorrect).toBe(true);
    expect(answers[1].isCorrect).toBe(false);
  });
});

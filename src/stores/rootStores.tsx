'use client';

import React, { createContext, useContext } from 'react';
import { QuizStore } from '@/src/features/quiz/stores/Model';

class RootStore {
  quizStore: QuizStore;

  constructor() {
    this.quizStore = new QuizStore();
  }
}

const rootStore = new RootStore();
const RootStoreContext = createContext<RootStore | null>(null);

export const RootStoreProvider = ({ children }: { children: React.ReactNode }) => {
  return <RootStoreContext.Provider value={rootStore}>{children}</RootStoreContext.Provider>;
};

export const useRootStore = () => {
  const ctx = useContext(RootStoreContext);
  if (!ctx) throw new Error('useRootStore must be used within RootStoreProvider');
  return ctx;
};

export const useQuizStore = () => useRootStore().quizStore;

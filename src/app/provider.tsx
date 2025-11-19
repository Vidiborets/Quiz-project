'use client';

import React from 'react';
import { RootStoreProvider } from '@/src/stores/rootStores';

export default function Providers({ children }: { children: React.ReactNode }) {
  return <RootStoreProvider>{children}</RootStoreProvider>;
}

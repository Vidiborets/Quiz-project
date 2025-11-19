import type { ReactNode } from 'react';

type AppProps = {
  children?: ReactNode;
};

export function App({ children }: AppProps) {
  return <main style={{ padding: '1.5rem' }}>{children}</main>;
}

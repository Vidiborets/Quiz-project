'use client';

import type { ReactNode } from 'react';
import '../styles/globals.css';
import Providers from './provider';
import Header from '@/src/components/Header';
import Footer from '@/src/components/Footer';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-grey-50 text-grey-900 flex flex-col">
        <Providers>
          <Header />
          <main className="flex-1 flex items-center justify-center px-4 py-8">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import 'modern-normalize/modern-normalize.css';
import './globals.css';

import React from 'react';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';

const interFonts = Inter({
  weight: '400',
  subsets: ['latin'],
  variable: '--inter-font',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'ReadMe Team App',
  description: 'App for your thoughts and inspiration',
};
interface RootLayoutProps {
  children: React.ReactNode;
  modal: React.ReactNode;
}
export default function RootLayout({ children, modal }: RootLayoutProps) {
  return (
    <html lang="en" className={` ${interFonts.variable}`}>
      <body>
        <header>
          <div className="container">
            <Header />
          </div>
        </header>
        <main>
          <div className="container">{children}</div>
        </main>
        <footer>
          <div className="container">
            <Footer />
          </div>
        </footer>
        {modal}
      </body>
    </html>
  );
}

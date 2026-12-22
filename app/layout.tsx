import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import 'modern-normalize/modern-normalize.css';
import './globals.css';
import React from 'react';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import TanstackProvider from '@/components/TanStackProvider/TanStackProvider';
import AuthProvider from '@/components/AuthProvider/AuthProvider';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools/production';
import { ToastContainer } from 'react-toastify';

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
  modal?: React.ReactNode;
}

export default function RootLayout({ children, modal }: RootLayoutProps) {
  return (
    <html lang="en" className={` ${interFonts.variable}`}>
      <body>
        <TanstackProvider>
          <AuthProvider>
            <ReactQueryDevtools initialIsOpen={false} />
            <Header />
            {children}
            <Footer />
            {modal}
            <ToastContainer />
          </AuthProvider>
        </TanstackProvider>
      </body>
    </html>
  );
}

import './globals.css';
import { ReactNode } from 'react';

export const metadata = {
  title: 'Stella Astbury Portfolio',
  description: 'Computer Science & Fitness Tech Projects',
};

export default function RootLayout({ children }: { children: ReactNode }): JSX.Element {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 font-sans">
        <header className="bg-white shadow p-4">
          <h1 className="text-2xl font-bold">Stella Astbury</h1>
          <nav className="space-x-4 mt-2">
            <a href="/">Home</a>
            <a href="/projects">Projects</a>
            <a href="/resume">Resume</a>
            <a href="/contact">Contact</a>
          </nav>
        </header>
        <main className="p-8">{children}</main>
      </body>
    </html>
  );
}

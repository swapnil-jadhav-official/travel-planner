import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import Providers from './providers';
import { MESSAGES } from '@/lib/messages';
import './globals.css';

const geist = Geist({ subsets: ['latin'], variable: '--font-geist-sans' });

export const metadata: Metadata = {
  title: MESSAGES.app.title,
  description: MESSAGES.app.description,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} h-full`} style={{ colorScheme: 'light' }}>
      <body className="min-h-full bg-gray-50 text-gray-900 font-sans antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

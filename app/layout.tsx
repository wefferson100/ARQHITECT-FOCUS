import type { Metadata } from 'next';
import { Inter, Manrope } from 'next/font/google';
import './globals.css';
import { Sidebar } from '@/components/sidebar';
import { TopBar } from '@/components/topbar';
import { MobileNav } from '@/components/mobile-nav';
import { ChatAssistant } from '@/components/chat-assistant';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
});

export const metadata: Metadata = {
  title: 'Discipline Engine | Architect Focus',
  description: 'Peak performance and routine architecture.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable} dark`}>
      <body suppressHydrationWarning className="flex min-h-screen bg-surface">
        <Sidebar />
        <div className="flex-1 flex flex-col min-w-0 md:ml-64 pb-16 md:pb-0">
          <TopBar />
          <main className="flex-1">
            {children}
          </main>
        </div>
        <MobileNav />
        <ChatAssistant />
      </body>
    </html>
  );
}

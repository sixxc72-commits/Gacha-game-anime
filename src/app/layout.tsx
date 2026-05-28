import type { Metadata, Viewport } from 'next';
import './globals.css';
import { GameProvider } from '@/lib/store';
import AppShell from '@/components/AppShell';

export const metadata: Metadata = {
  title: 'WaifuRoll Fantasy',
  description: 'Anime gacha fantasy in your browser.',
};

export const viewport: Viewport = {
  themeColor: '#0a0613',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <GameProvider>
          <AppShell>{children}</AppShell>
        </GameProvider>
      </body>
    </html>
  );
}

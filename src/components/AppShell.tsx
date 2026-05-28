'use client';
import { useGame } from '@/lib/store';
import Link from 'next/link';
import { Home, Sparkles, Users, Heart, Swords, Sofa, User, Gamepad2 } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

const TABS = [
  { href: '/', icon: Home, label: 'Home' },
  { href: '/gacha', icon: Sparkles, label: 'Gacha' },
  { href: '/collection', icon: Users, label: 'Waifu' },
  { href: '/dating', icon: Heart, label: 'Date' },
  { href: '/battle', icon: Swords, label: 'Battle' },
  { href: '/games', icon: Gamepad2, label: 'Games' },
  { href: '/room', icon: Sofa, label: 'Room' },
  { href: '/profile', icon: User, label: 'Me' },
];

function Splash() {
  return (
    <motion.div
      initial={{ opacity: 1 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-bgDark"
    >
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="text-center"
      >
        <h1 className="font-display text-5xl font-black glow-text">WaifuRoll</h1>
        <p className="mt-2 tracking-[0.4em] text-neonPink/80 text-sm">F A N T A S Y</p>
        <motion.div
          className="mx-auto mt-6 h-1 w-40 rounded-full bg-gradient-to-r from-neonPurple to-neonPink"
          initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.2 }}
        />
      </motion.div>
    </motion.div>
  );
}

export default function AppShell({ children }: { children: React.ReactNode }) {
  const { state } = useGame();
  const pathname = usePathname();
  const [splash, setSplash] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setSplash(false), 1400);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className={`min-h-screen ${state.weather === 'rain' ? 'rain' : ''}`}>
      <AnimatePresence>{splash && <Splash />}</AnimatePresence>

      {/* top currency bar */}
      <header className="sticky top-0 z-40 glass px-4 py-2 flex items-center justify-between">
        <Link href="/" className="font-display text-lg font-bold glow-text">WaifuRoll</Link>
        <div className="flex gap-2 text-xs">
          <span className="px-2 py-1 rounded-md bg-yellow-500/15 text-yellow-300">🪙 {state.coins.toLocaleString()}</span>
          <span className="px-2 py-1 rounded-md bg-fuchsia-500/15 text-fuchsia-300">💎 {state.gems.toLocaleString()}</span>
          <span className="px-2 py-1 rounded-md bg-pink-500/15 text-pink-300">🎟 {state.tickets}</span>
        </div>
      </header>

      <main className="pb-24 pt-2 px-3 max-w-md mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 z-40 glass border-t border-neonPurple/30">
        <div className="max-w-md mx-auto grid grid-cols-8 text-[10px]">
          {TABS.map(t => {
            const active = pathname === t.href;
            const Icon = t.icon;
            return (
              <Link key={t.href} href={t.href} className={`flex flex-col items-center py-2 ${active ? 'text-neonPink' : 'text-white/60'}`}>
                <Icon size={18} />
                <span className="mt-0.5">{t.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';

const GAMES = [
  { href: '/games/memory', title: 'Memory Cards', desc: 'Flip & match pairs', icon: '🃏' },
  { href: '/games/quiz', title: 'Anime Quiz', desc: 'Test your otaku IQ', icon: '❓' },
  { href: '/games/wheel', title: 'Lucky Wheel', desc: 'Spin for prizes', icon: '🎡' },
  { href: '/games/tap', title: 'Tap Battle', desc: 'Click as fast as you can', icon: '👊' },
  { href: '/games/fishing', title: 'Fishing', desc: 'Catch rare fish', icon: '🎣' },
  { href: '/games/rhythm', title: 'Rhythm', desc: 'Tap to the beat', icon: '🎵' },
];

export default function GamesPage() {
  return (
    <div className="grid grid-cols-2 gap-3">
      {GAMES.map(g => (
        <Link key={g.href} href={g.href}>
          <motion.div whileTap={{ scale: 0.96 }} className="glass rounded-2xl p-4 h-32 flex flex-col justify-between">
            <div className="text-3xl">{g.icon}</div>
            <div>
              <p className="font-display font-bold text-sm">{g.title}</p>
              <p className="text-[10px] text-white/60">{g.desc}</p>
            </div>
          </motion.div>
        </Link>
      ))}
    </div>
  );
}

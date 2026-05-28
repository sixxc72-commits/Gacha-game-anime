'use client';
import { useGame } from '@/lib/store';
import { EVENTS, MISSIONS } from '@/data/gameData';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Calendar, Trophy, Flame } from 'lucide-react';

export default function HomePage() {
  const { state, doMission } = useGame();
  const today = new Date().toDateString();

  return (
    <div className="space-y-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
        className="glass rounded-2xl p-4 relative overflow-hidden"
      >
        <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-neonPink/30 blur-3xl" />
        <p className="text-xs text-neonPink uppercase tracking-widest">Welcome back</p>
        <h2 className="text-2xl font-display font-bold glow-text">{state.title}</h2>
        <div className="mt-2 flex items-center gap-2 text-xs text-white/70">
          <Flame size={14} className="text-orange-400" /> {state.loginStreak} day streak · Lv {state.level}
        </div>
      </motion.div>

      <section>
        <h3 className="font-display text-sm tracking-widest text-white/70 mb-2 flex items-center gap-2"><Calendar size={14}/> EVENTS</h3>
        <div className="space-y-2">
          {EVENTS.map(e => (
            <motion.div key={e.id} whileTap={{ scale: 0.97 }} className="glass rounded-xl p-3 flex justify-between items-center">
              <div>
                <p className="font-semibold">{e.title}</p>
                <p className="text-xs text-white/60">{e.desc}</p>
              </div>
              <span className="text-xs text-neonPink animate-pulse">⏳ {e.endsIn}</span>
            </motion.div>
          ))}
        </div>
      </section>

      <section>
        <h3 className="font-display text-sm tracking-widest text-white/70 mb-2 flex items-center gap-2"><Trophy size={14}/> DAILY MISSIONS</h3>
        <div className="space-y-2">
          {MISSIONS.map(m => {
            const done = state.missionsDone[m.id] === today;
            return (
              <div key={m.id} className="glass rounded-xl p-3 flex justify-between items-center">
                <div>
                  <p className="text-sm">{m.text}</p>
                  <p className="text-[10px] text-white/50">
                    +{m.reward.coins ?? 0}🪙 {m.reward.gems ? `+${m.reward.gems}💎` : ''} {m.reward.tickets ? `+${m.reward.tickets}🎟` : ''}
                  </p>
                </div>
                <button
                  onClick={() => doMission(m.id)}
                  disabled={done}
                  className={done ? 'btn-ghost opacity-50' : 'btn-neon text-xs'}
                >
                  {done ? '✓ Done' : 'Claim'}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      <Link href="/gacha" className="block">
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="glass card-ur rounded-2xl p-5 text-center">
          <p className="text-xs text-pink-200 tracking-widest">→ SUMMON ←</p>
          <h2 className="font-display text-2xl font-black glow-text mt-1">Pull Your Waifu</h2>
        </motion.div>
      </Link>
    </div>
  );
}

'use client';
import { useEffect, useState } from 'react';
import { useGame } from '@/lib/store';
import { motion } from 'framer-motion';

const EMOJIS = ['🌸','💖','🌙','⚔️','🎀','🦋','✨','🔮'];

export default function MemoryGame() {
  const { state, set, doMission } = useGame();
  const [deck, setDeck] = useState<string[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);

  function reset() {
    const d = [...EMOJIS, ...EMOJIS].sort(() => Math.random() - 0.5);
    setDeck(d); setFlipped([]); setMatched([]); setMoves(0);
  }
  useEffect(reset, []);

  function flip(i: number) {
    if (flipped.includes(i) || matched.includes(i) || flipped.length === 2) return;
    const f = [...flipped, i]; setFlipped(f);
    if (f.length === 2) {
      setMoves(m => m + 1);
      if (deck[f[0]] === deck[f[1]]) {
        setMatched(m => [...m, ...f]); setFlipped([]);
      } else {
        setTimeout(() => setFlipped([]), 800);
      }
    }
  }

  const won = matched.length === deck.length && deck.length > 0;
  useEffect(() => {
    if (won) {
      set({ coins: state.coins + 200, gems: state.gems + 5 });
      doMission('minigame');
    }
    // eslint-disable-next-line
  }, [won]);

  return (
    <div className="space-y-3">
      <div className="flex justify-between">
        <p>Moves: {moves}</p>
        <button onClick={reset} className="btn-ghost text-xs">Reset</button>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {deck.map((e, i) => {
          const show = flipped.includes(i) || matched.includes(i);
          return (
            <motion.button key={i} onClick={() => flip(i)}
              whileTap={{ scale: 0.95 }}
              className={`aspect-square rounded-xl text-3xl flex items-center justify-center ${show ? 'glass card-ssr' : 'bg-neonPurple/30'}`}>
              {show ? e : '?'}
            </motion.button>
          );
        })}
      </div>
      {won && <p className="text-center text-neonPink animate-pulse">🎉 +200🪙 +5💎</p>}
    </div>
  );
}

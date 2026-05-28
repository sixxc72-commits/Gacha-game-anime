'use client';
import { useEffect, useState } from 'react';
import { useGame } from '@/lib/store';
import { motion } from 'framer-motion';

export default function TapGame() {
  const { state, set } = useGame();
  const [taps, setTaps] = useState(0);
  const [time, setTime] = useState(10);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    if (time <= 0) {
      setRunning(false);
      set({ coins: state.coins + taps * 5 });
      return;
    }
    const t = setTimeout(() => setTime(s => s - 1), 1000);
    return () => clearTimeout(t);
  }, [time, running]); // eslint-disable-line

  function start() { setTaps(0); setTime(10); setRunning(true); }

  return (
    <div className="text-center space-y-4">
      <p className="text-xs text-white/60">10 seconds — tap as many times as you can!</p>
      <p className="font-display text-4xl glow-text">{time}s</p>
      <p className="text-2xl">Taps: {taps}</p>
      {running ? (
        <motion.button whileTap={{ scale: 0.85 }} onClick={() => setTaps(t => t + 1)}
          className="w-48 h-48 rounded-full bg-gradient-to-br from-neonPurple to-neonPink shadow-glow mx-auto text-2xl font-bold">
          TAP!
        </motion.button>
      ) : (
        <button onClick={start} className="btn-neon">{taps > 0 ? `+${taps * 5}🪙 · Play again` : 'Start'}</button>
      )}
    </div>
  );
}

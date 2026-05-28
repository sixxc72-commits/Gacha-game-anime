'use client';
import { useState } from 'react';
import { useGame } from '@/lib/store';
import { motion } from 'framer-motion';

const PRIZES = ['100🪙','500🪙','1000🪙','5💎','20💎','1🎟','50💎','10🪙'];

export default function WheelGame() {
  const { state, set } = useGame();
  const [angle, setAngle] = useState(0);
  const [result, setResult] = useState<string | null>(null);
  const [spinning, setSpinning] = useState(false);

  function spin() {
    if (spinning) return;
    if (state.coins < 200) { alert('Need 200🪙'); return; }
    set({ coins: state.coins - 200 });
    setSpinning(true); setResult(null);
    const idx = Math.floor(Math.random() * PRIZES.length);
    const target = 360 * 5 + idx * (360 / PRIZES.length);
    setAngle(a => a + target);
    setTimeout(() => {
      const p = PRIZES[idx];
      setResult(p);
      setSpinning(false);
      if (p.includes('🪙')) set({ coins: state.coins - 200 + parseInt(p) });
      else if (p.includes('💎')) set({ gems: state.gems + parseInt(p) });
      else if (p.includes('🎟')) set({ tickets: state.tickets + parseInt(p) });
    }, 4200);
  }

  return (
    <div className="space-y-4 text-center">
      <p className="text-xs text-white/60">200🪙 per spin</p>
      <div className="relative mx-auto w-64 h-64">
        <motion.div animate={{ rotate: angle }} transition={{ duration: 4, ease: 'easeOut' }}
          className="w-full h-full rounded-full border-4 border-neonPink shadow-glow grid place-items-center"
          style={{ background: 'conic-gradient(#b14aed,#ff4ecd,#b14aed,#ff4ecd,#b14aed,#ff4ecd,#b14aed,#ff4ecd)' }}>
          {PRIZES.map((p, i) => (
            <div key={i} className="absolute text-xs font-bold"
              style={{ transform: `rotate(${i * 45}deg) translateY(-90px)` }}>{p}</div>
          ))}
        </motion.div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 text-2xl">▼</div>
      </div>
      <button onClick={spin} disabled={spinning} className="btn-neon">{spinning ? 'Spinning...' : 'SPIN'}</button>
      {result && <p className="font-display text-2xl glow-text">🎉 {result}</p>}
    </div>
  );
}

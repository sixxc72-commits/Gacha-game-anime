'use client';
import { useEffect, useRef, useState } from 'react';
import { useGame } from '@/lib/store';
import { motion, AnimatePresence } from 'framer-motion';

export default function RhythmGame() {
  const { state, set } = useGame();
  const [notes, setNotes] = useState<{ id: number; lane: number; t: number }[]>([]);
  const [score, setScore] = useState(0);
  const [running, setRunning] = useState(false);
  const startedAt = useRef(0);

  function start() {
    setRunning(true); setScore(0); setNotes([]);
    startedAt.current = Date.now();
    let id = 1;
    const iv = setInterval(() => {
      setNotes(n => [...n, { id: id++, lane: Math.floor(Math.random() * 4), t: Date.now() }]);
    }, 600);
    setTimeout(() => { clearInterval(iv); setRunning(false); set({ coins: state.coins + score * 10 }); }, 15000);
  }

  useEffect(() => {
    if (!running) return;
    const iv = setInterval(() => setNotes(n => n.filter(x => Date.now() - x.t < 2200)), 100);
    return () => clearInterval(iv);
  }, [running]);

  function hit(lane: number) {
    const idx = notes.findIndex(n => n.lane === lane && Date.now() - n.t > 1700);
    if (idx >= 0) {
      setScore(s => s + 1);
      setNotes(n => n.filter((_, i) => i !== idx));
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex justify-between"><p>Score: {score}</p>{!running && <button onClick={start} className="btn-neon text-xs">Start 15s</button>}</div>
      <div className="relative h-80 glass rounded-2xl grid grid-cols-4 overflow-hidden">
        {[0,1,2,3].map(l => (
          <div key={l} className="border-r border-white/10 relative">
            <AnimatePresence>
              {notes.filter(n => n.lane === l).map(n => (
                <motion.div key={n.id}
                  initial={{ y: -40 }} animate={{ y: 280 }} exit={{ opacity: 0 }}
                  transition={{ duration: 2, ease: 'linear' }}
                  className="absolute left-1/2 -translate-x-1/2 w-10 h-10 rounded-lg bg-gradient-to-br from-neonPurple to-neonPink shadow-glow" />
              ))}
            </AnimatePresence>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-4 gap-1">
        {[0,1,2,3].map(l => (
          <motion.button key={l} whileTap={{ scale: 0.9 }} onClick={() => hit(l)}
            className="h-14 rounded-xl bg-neonPurple/30 active:bg-neonPink/50 font-bold">
            {['D','F','J','K'][l]}
          </motion.button>
        ))}
      </div>
    </div>
  );
}

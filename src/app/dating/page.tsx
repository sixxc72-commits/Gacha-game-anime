'use client';
import { useGame } from '@/lib/store';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState, Suspense } from 'react';
import { DIALOGUES, GIFTS } from '@/data/gameData';
import { motion, AnimatePresence } from 'framer-motion';

type Msg = { from: 'me' | 'her'; text: string };

function DatingInner() {
  const { state, update, set } = useGame();
  const sp = useSearchParams();
  const idParam = sp.get('id');
  const list = Object.values(state.inventory);
  const initialId = idParam ? Number(idParam) : list[0]?.id;
  const [activeId, setActiveId] = useState<number | undefined>(initialId);

  useEffect(() => { if (!activeId && list[0]) setActiveId(list[0].id); }, [list, activeId]);

  const c = activeId ? state.inventory[activeId] : undefined;
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState('');
  const [hearts, setHearts] = useState<number[]>([]);

  useEffect(() => {
    if (!c) return;
    const greet = DIALOGUES[c.mood]?.[0] ?? DIALOGUES.default[0];
    setMsgs([{ from: 'her', text: greet }]);
  }, [activeId]);

  function send() {
    if (!input.trim() || !c) return;
    const text = input.trim(); setInput('');
    setMsgs(m => [...m, { from: 'me', text }]);
    setTimeout(() => {
      const pool = DIALOGUES[c.mood] ?? DIALOGUES.default;
      const reply = pool[Math.floor(Math.random() * pool.length)];
      setMsgs(m => [...m, { from: 'her', text: reply }]);
      update(s => ({ ...s, inventory: { ...s.inventory, [c.id]: { ...c, affection: c.affection + 1, lastInteract: Date.now() } } }));
    }, 600);
  }

  function gift(id: string) {
    if (!c) return;
    const g = GIFTS.find(x => x.id === id)!;
    if (state.coins < g.cost) { alert('Not enough coins'); return; }
    set({ coins: state.coins - g.cost });
    update(s => ({ ...s, inventory: { ...s.inventory, [c.id]: { ...c, affection: c.affection + g.affection, mood: 'happy', lastInteract: Date.now() } } }));
    setMsgs(m => [...m, { from: 'her', text: `${g.icon} Thank you so much! I love it!` }]);
    const id2 = Date.now();
    setHearts(h => [...h, id2]);
    setTimeout(() => setHearts(h => h.filter(x => x !== id2)), 2000);
  }

  if (!c) return <p className="text-center text-white/60 py-20">Get a waifu from gacha first!</p>;

  const lvl = Math.floor(c.affection / 50);

  return (
    <div className="space-y-3 relative">
      <div className="flex gap-2 overflow-x-auto">
        {list.map(x => (
          <button key={x.id} onClick={() => setActiveId(x.id)}
            className={`shrink-0 w-12 h-12 rounded-full overflow-hidden border-2 ${x.id === activeId ? 'border-neonPink' : 'border-white/20'}`}>
            <img src={x.img} alt="" className="w-full h-full object-cover" />
          </button>
        ))}
      </div>

      <div className="glass rounded-2xl p-4 flex gap-3 items-center">
        <img src={c.img} alt={c.name} className="w-20 h-24 object-cover rounded-lg" />
        <div className="flex-1">
          <p className="font-display font-bold">{c.name}</p>
          <p className="text-xs text-white/60">Mood: <span className="text-neonPink">{c.mood}</span></p>
          <p className="text-xs">💖 Affection Lv.{lvl} ({c.affection})</p>
          <div className="h-1 bg-white/10 rounded-full mt-1 overflow-hidden">
            <div className="h-full bg-gradient-to-r from-neonPurple to-neonPink" style={{ width: `${c.affection % 50 * 2}%` }} />
          </div>
        </div>
      </div>

      <div className="glass rounded-2xl p-3 h-64 overflow-y-auto space-y-2">
        <AnimatePresence>
          {msgs.map((m, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}
              className={`max-w-[75%] px-3 py-2 rounded-2xl text-sm ${m.from === 'me' ? 'ml-auto bg-neonPurple/40' : 'bg-white/10'}`}>
              {m.text}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="flex gap-2">
        <input value={input} onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && send()}
          placeholder="Say something..."
          className="flex-1 glass rounded-xl px-3 py-2 text-sm outline-none" />
        <button onClick={send} className="btn-neon text-sm">Send</button>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {GIFTS.map(g => (
          <button key={g.id} onClick={() => gift(g.id)} className="glass rounded-xl p-2 text-center">
            <div className="text-2xl">{g.icon}</div>
            <p className="text-xs">{g.name}</p>
            <p className="text-[10px] text-yellow-300">{g.cost}🪙</p>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {hearts.map(h => (
          <motion.div key={h}
            initial={{ opacity: 1, y: 0, scale: 0.5 }}
            animate={{ opacity: 0, y: -200, scale: 1.4 }}
            transition={{ duration: 2 }}
            className="fixed left-1/2 bottom-32 text-4xl pointer-events-none"
          >💕</motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

export default function DatingPage() {
  return <Suspense fallback={<p className="text-white/50 text-center py-10">Loading...</p>}><DatingInner /></Suspense>;
}

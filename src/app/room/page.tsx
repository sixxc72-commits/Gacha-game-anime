'use client';
import { useGame } from '@/lib/store';
import { useState } from 'react';
import { motion } from 'framer-motion';

const WALLPAPERS = [
  { id: 'w1', name: 'Sakura', css: 'from-pink-500/30 to-rose-700/40' },
  { id: 'w2', name: 'Night',  css: 'from-indigo-900/50 to-purple-900/60' },
  { id: 'w3', name: 'Sunset', css: 'from-orange-500/40 to-pink-600/40' },
  { id: 'w4', name: 'Ocean',  css: 'from-cyan-500/30 to-blue-800/40' },
];

const FURNITURE = ['🛏️','🪑','📺','🎮','🌸','🪴','🎂','🍱','💻','🎀'];

export default function RoomPage() {
  const { state } = useGame();
  const fav = Object.values(state.inventory).filter(c => c.favorite).slice(0, 4);
  const [wp, setWp] = useState('w1');
  const [items, setItems] = useState<string[]>(['🛏️','🪴']);

  return (
    <div className="space-y-3">
      <div className={`glass rounded-2xl h-72 bg-gradient-to-br ${WALLPAPERS.find(w => w.id===wp)?.css} relative overflow-hidden`}>
        <div className="absolute inset-x-0 bottom-0 flex justify-around items-end pb-2">
          {fav.length === 0 && <p className="text-white/50 text-xs pb-4">Mark waifus as favorite to display them</p>}
          {fav.map(c => (
            <motion.img key={c.id} src={c.img}
              animate={{ y: [0, -6, 0] }} transition={{ duration: 3, repeat: Infinity, delay: c.id % 3 }}
              className="h-32 w-20 object-cover rounded-lg shadow-glow" />
          ))}
        </div>
        <div className="absolute top-2 left-2 flex flex-wrap gap-1 max-w-[200px]">
          {items.map((it, i) => <span key={i} className="text-2xl">{it}</span>)}
        </div>
      </div>

      <div>
        <p className="text-xs text-white/60 mb-1">Wallpaper</p>
        <div className="flex gap-2">
          {WALLPAPERS.map(w => (
            <button key={w.id} onClick={() => setWp(w.id)}
              className={`h-10 w-16 rounded-lg bg-gradient-to-br ${w.css} ${wp===w.id?'ring-2 ring-neonPink':''}`}>
              <span className="text-[10px]">{w.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs text-white/60 mb-1">Furniture (tap to add)</p>
        <div className="grid grid-cols-5 gap-2">
          {FURNITURE.map(f => (
            <button key={f} onClick={() => setItems(it => [...it, f])} className="glass rounded-lg text-2xl py-2">{f}</button>
          ))}
        </div>
        {items.length > 0 && <button onClick={() => setItems([])} className="btn-ghost mt-2 text-xs">Clear</button>}
      </div>
    </div>
  );
}

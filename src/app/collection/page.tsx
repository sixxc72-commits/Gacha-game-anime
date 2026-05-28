'use client';
import { useGame } from '@/lib/store';
import { useMemo, useState } from 'react';
import { RARITY_ORDER, type Rarity } from '@/data/gameData';
import { rarityClass } from '@/lib/gacha';
import { Star, Lock, Search } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function CollectionPage() {
  const { state, update } = useGame();
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState<Rarity | 'ALL'>('ALL');
  const [sort, setSort] = useState<'rarity' | 'recent' | 'affection'>('rarity');

  const list = useMemo(() => {
    let arr = Object.values(state.inventory);
    if (q) arr = arr.filter(c => c.name.toLowerCase().includes(q.toLowerCase()));
    if (filter !== 'ALL') arr = arr.filter(c => c.rarity === filter);
    if (sort === 'rarity') arr.sort((a, b) => RARITY_ORDER.indexOf(a.rarity) - RARITY_ORDER.indexOf(b.rarity));
    if (sort === 'recent') arr.sort((a, b) => b.obtainedAt - a.obtainedAt);
    if (sort === 'affection') arr.sort((a, b) => b.affection - a.affection);
    return arr;
  }, [state.inventory, q, filter, sort]);

  function toggleFav(id: number) {
    update(s => ({ ...s, inventory: { ...s.inventory, [id]: { ...s.inventory[id], favorite: !s.inventory[id].favorite } } }));
  }
  function toggleLock(id: number) {
    update(s => ({ ...s, inventory: { ...s.inventory, [id]: { ...s.inventory[id], locked: !s.inventory[id].locked } } }));
  }

  return (
    <div className="space-y-3">
      <div className="glass rounded-xl flex items-center px-3 py-2 gap-2">
        <Search size={16} className="text-white/50" />
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search waifu..." className="bg-transparent outline-none flex-1 text-sm" />
      </div>

      <div className="flex gap-1 overflow-x-auto">
        {(['ALL', ...RARITY_ORDER] as const).map(r => (
          <button key={r} onClick={() => setFilter(r)}
            className={`px-3 py-1 rounded-full text-xs ${filter === r ? 'bg-neonPurple' : 'bg-white/5'}`}>{r}</button>
        ))}
        <select value={sort} onChange={e => setSort(e.target.value as any)} className="ml-auto bg-white/5 text-xs rounded-full px-2">
          <option value="rarity">Rarity</option>
          <option value="recent">Recent</option>
          <option value="affection">Affection</option>
        </select>
      </div>

      {list.length === 0 && (
        <p className="text-center text-white/50 text-sm py-10">No characters yet. Try the gacha!</p>
      )}

      <div className="grid grid-cols-3 gap-2">
        {list.map(c => (
          <motion.div layout key={c.id} className={`rounded-lg p-1.5 ${rarityClass(c.rarity)} relative`}>
            <img src={c.img} alt={c.name} loading="lazy" className="w-full aspect-[3/4] object-cover rounded-md" />
            <p className="text-[10px] mt-1 truncate">{c.name}</p>
            <p className={`text-[9px] rarity-${c.rarity} font-bold`}>{c.rarity} {c.count > 1 && `x${c.count}`}</p>
            <div className="absolute top-1 right-1 flex flex-col gap-1">
              <button onClick={() => toggleFav(c.id)}>
                <Star size={14} className={c.favorite ? 'fill-yellow-300 text-yellow-300' : 'text-white/40'} />
              </button>
              <button onClick={() => toggleLock(c.id)}>
                <Lock size={12} className={c.locked ? 'text-pink-300' : 'text-white/40'} />
              </button>
            </div>
            <Link href={`/dating?id=${c.id}`} className="absolute inset-0" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

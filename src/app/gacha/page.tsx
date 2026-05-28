'use client';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { fetchTopCharacters, FALLBACK_CHARS, type JikanChar } from '@/lib/jikan';
import { pickCharByRarity, rollRarity, rarityClass } from '@/lib/gacha';
import { BANNERS, BORDERS, type Rarity } from '@/data/gameData';
import { useGame } from '@/lib/store';

type Pull = { char: JikanChar; rarity: Rarity };

function CinematicOverlay({ rarity, onClose }: { rarity: Rarity; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center"
    >
      <motion.div
        initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', duration: 1.2 }}
        className="text-center"
      >
        <div className={`text-7xl font-display font-black ${rarity === 'UR' ? 'text-pink-300' : 'text-yellow-300'} glow-text`}>
          {rarity}!
        </div>
        <p className="text-white/70 mt-4 animate-pulse">tap to reveal</p>
      </motion.div>
      {/* particles */}
      {Array.from({ length: 30 }).map((_, i) => (
        <motion.span key={i}
          className="absolute w-2 h-2 rounded-full bg-pink-400"
          initial={{ x: 0, y: 0, opacity: 1 }}
          animate={{ x: (Math.random() - 0.5) * 400, y: (Math.random() - 0.5) * 600, opacity: 0 }}
          transition={{ duration: 1.5, delay: Math.random() * 0.3 }}
          style={{ left: '50%', top: '50%' }}
        />
      ))}
    </motion.div>
  );
}

export default function GachaPage() {
  const { state, set, addChar, update, unlockBorder } = useGame();
  const [pool, setPool] = useState<JikanChar[]>([]);
  const [bannerId, setBannerId] = useState('standard');
  const [results, setResults] = useState<Pull[] | null>(null);
  const [cinematic, setCinematic] = useState<Rarity | null>(null);

  useEffect(() => {
    fetchTopCharacters(2).then(d => setPool(d.length ? d : FALLBACK_CHARS)).catch(() => setPool(FALLBACK_CHARS));
  }, []);

  function pull(n: number) {
    if (!pool.length) return;
    const cost = n === 1 ? 160 : 1500;
    if (state.gems < cost) { alert('Not enough gems!'); return; }
    set({ gems: state.gems - cost });

    let pity = { ...state.pity };
    const out: Pull[] = [];
    let topRarity: Rarity = 'N';
    for (let i = 0; i < n; i++) {
      const { rarity, pity: np } = rollRarity(bannerId, pity);
      pity = np;
      const c = pickCharByRarity(pool, rarity);
      out.push({ char: c, rarity });
      addChar({ id: c.mal_id, name: c.name, img: c.images.jpg.image_url, rarity, banner: bannerId });
      if (rarity === 'UR' || (rarity === 'SSR' && topRarity !== 'UR')) topRarity = rarity;
    }
    update(s => ({ ...s, pity }));

    // chance to unlock border
    if (topRarity === 'UR' && Math.random() < 0.5) {
      const lim = BORDERS.find(b => b.rarity === 'UR' || b.rarity === 'LIM');
      if (lim) unlockBorder(lim.id);
    }

    if (topRarity === 'UR' || topRarity === 'SSR') {
      setCinematic(topRarity);
      setTimeout(() => { setCinematic(null); setResults(out); }, 1800);
    } else {
      setResults(out);
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2 overflow-x-auto pb-1">
        {BANNERS.map(b => (
          <button key={b.id}
            onClick={() => setBannerId(b.id)}
            className={`px-3 py-1.5 rounded-full text-xs whitespace-nowrap border ${bannerId === b.id ? 'bg-gradient-to-r from-neonPurple to-neonPink border-transparent' : 'border-white/15 text-white/70'}`}
          >{b.name}</button>
        ))}
      </div>

      <motion.div
        layout
        className={`glass rounded-3xl overflow-hidden bg-gradient-to-br ${BANNERS.find(b=>b.id===bannerId)?.color}`}
      >
        <div className="aspect-[5/4] flex items-end justify-center p-5 relative">
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative text-center">
            <p className="text-xs tracking-widest text-white/80">FEATURED BANNER</p>
            <h2 className="font-display text-2xl font-black glow-text">{BANNERS.find(b=>b.id===bannerId)?.name}</h2>
            <p className="text-[10px] text-white/70 mt-1">Pity SSR {state.pity.ssr}/50 · UR {state.pity.ur}/80</p>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-2 gap-3">
        <motion.button whileTap={{ scale: 0.96 }} onClick={() => pull(1)} className="btn-neon">
          x1 Summon · 160💎
        </motion.button>
        <motion.button whileTap={{ scale: 0.96 }} onClick={() => pull(10)} className="btn-neon">
          x10 Summon · 1500💎
        </motion.button>
      </div>

      <AnimatePresence>
        {cinematic && <CinematicOverlay rarity={cinematic} onClose={() => setCinematic(null)} />}
      </AnimatePresence>

      <AnimatePresence>
        {results && (
          <motion.div
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="grid grid-cols-2 gap-3"
          >
            {results.map((r, i) => (
              <motion.div key={i}
                initial={{ rotateY: 180, opacity: 0 }}
                animate={{ rotateY: 0, opacity: 1 }}
                transition={{ delay: i * 0.08 }}
                className={`rounded-xl p-2 ${rarityClass(r.rarity)}`}
              >
                <img src={r.char.images.jpg.image_url} alt={r.char.name}
                  loading="lazy"
                  className="w-full aspect-[3/4] object-cover rounded-lg" />
                <p className={`text-xs mt-1 font-bold rarity-${r.rarity}`}>{r.rarity}</p>
                <p className="text-xs truncate">{r.char.name}</p>
              </motion.div>
            ))}
            <button onClick={() => setResults(null)} className="col-span-2 btn-ghost">Close</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

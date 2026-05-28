'use client';
import { useState } from 'react';
import { useGame } from '@/lib/store';

const FISH = [
  { name: 'Sardine', icon: '🐟', value: 10, chance: 0.5 },
  { name: 'Pufferfish', icon: '🐡', value: 50, chance: 0.25 },
  { name: 'Tropical', icon: '🐠', value: 100, chance: 0.15 },
  { name: 'Shark', icon: '🦈', value: 500, chance: 0.07 },
  { name: 'Dragon Fish', icon: '🐉', value: 2000, chance: 0.03 },
];

export default function FishingGame() {
  const { state, set } = useGame();
  const [result, setResult] = useState<typeof FISH[0] | null>(null);
  const [casting, setCasting] = useState(false);

  function cast() {
    setCasting(true); setResult(null);
    setTimeout(() => {
      const r = Math.random(); let acc = 0;
      for (const f of FISH) { acc += f.chance; if (r < acc) { setResult(f); set({ coins: state.coins + f.value }); break; } }
      setCasting(false);
    }, 1500);
  }

  return (
    <div className="text-center space-y-6">
      <div className="text-7xl mt-10">{casting ? '🎣' : (result ? result.icon : '🌊')}</div>
      <button onClick={cast} disabled={casting} className="btn-neon">{casting ? 'Casting...' : 'Cast Line'}</button>
      {result && <p>You caught a {result.name}! +{result.value}🪙</p>}
    </div>
  );
}

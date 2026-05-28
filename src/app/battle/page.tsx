'use client';
import { useGame } from '@/lib/store';
import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { rarityClass } from '@/lib/gacha';
import type { Rarity } from '@/data/gameData';

const RARITY_POWER: Record<Rarity, number> = { UR: 1000, SSR: 600, SR: 350, R: 180, N: 80 };
const ELEMENTS = ['🔥','💧','🌿','⚡'];

export default function BattlePage() {
  const { state, set } = useGame();
  const chars = useMemo(() => Object.values(state.inventory), [state.inventory]);
  const [team, setTeam] = useState<number[]>([]);
  const [log, setLog] = useState<string[]>([]);
  const [bossHp, setBossHp] = useState(0);

  const teamPower = team.reduce((sum, id) => {
    const c = state.inventory[id]; if (!c) return sum;
    return sum + RARITY_POWER[c.rarity] + c.affection * 2;
  }, 0);

  function toggle(id: number) {
    setTeam(t => t.includes(id) ? t.filter(x => x !== id) : t.length < 4 ? [...t, id] : t);
  }

  function fight(boss = false) {
    if (!team.length) { alert('Pick at least one waifu'); return; }
    const enemy = boss ? 4500 : 600 + Math.random() * 2000;
    setBossHp(enemy);
    const newLog: string[] = [`⚔️ Battle started! Enemy HP ${Math.round(enemy)}`];
    let hp = enemy;
    let turn = 0;
    while (hp > 0 && turn < 8) {
      const c = state.inventory[team[turn % team.length]];
      const dmg = Math.round((RARITY_POWER[c.rarity] + c.affection * 3) * (0.8 + Math.random() * 0.5));
      hp -= dmg;
      newLog.push(`${ELEMENTS[turn % 4]} ${c.name} → ${dmg} dmg`);
      turn++;
    }
    if (hp <= 0) {
      newLog.push('🏆 Victory!');
      set({ coins: state.coins + (boss ? 5000 : 800), gems: state.gems + (boss ? 50 : 5) });
    } else {
      newLog.push('💀 Defeated...');
    }
    setLog(newLog); setBossHp(0);
  }

  return (
    <div className="space-y-3">
      <div className="glass rounded-2xl p-4">
        <p className="text-xs text-white/60">Team Power</p>
        <p className="font-display text-3xl glow-text">{teamPower.toLocaleString()}</p>
        <p className="text-xs text-white/50">{team.length}/4 waifus</p>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {team.map(id => {
          const c = state.inventory[id];
          return (
            <div key={id} className={`rounded-lg p-1 ${rarityClass(c.rarity)}`} onClick={() => toggle(id)}>
              <img src={c.img} alt="" className="w-full aspect-square object-cover rounded" />
            </div>
          );
        })}
        {Array.from({ length: 4 - team.length }).map((_, i) => (
          <div key={i} className="rounded-lg aspect-square border border-dashed border-white/20" />
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button onClick={() => fight(false)} className="btn-neon">⚔️ Quick Battle</button>
        <button onClick={() => fight(true)} className="btn-neon">👹 Boss Raid</button>
      </div>

      {log.length > 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass rounded-xl p-3 space-y-1 text-sm">
          {log.map((l, i) => <p key={i}>{l}</p>)}
        </motion.div>
      )}

      <h3 className="text-xs text-white/60 tracking-widest mt-4">SELECT WAIFU</h3>
      <div className="grid grid-cols-4 gap-2">
        {chars.map(c => (
          <button key={c.id} onClick={() => toggle(c.id)}
            className={`rounded-lg p-1 ${rarityClass(c.rarity)} ${team.includes(c.id) ? 'ring-2 ring-neonPink' : ''}`}>
            <img src={c.img} alt="" className="w-full aspect-square object-cover rounded" />
            <p className="text-[9px] truncate">{c.name}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

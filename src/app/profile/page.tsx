'use client';
import { useGame } from '@/lib/store';
import { BORDERS } from '@/data/gameData';
import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

const NPCS = ['ShiroDream','OtakuKing','MoonPhantom','SakuraGod','NekoSlayer','VoidWalker','PixelHime','RyuMaster'];

export default function ProfilePage() {
  const { state, set, update, cheat } = useGame();
  const fileRef = useRef<HTMLInputElement>(null);
  const [cheatInput, setCheatInput] = useState('');
  const [msg, setMsg] = useState('');

  function uploadPP(f: File) {
    const r = new FileReader();
    r.onload = e => set({ pp: String(e.target?.result ?? '') });
    r.readAsDataURL(f);
  }

  function tryCheat() {
    if (cheat(cheatInput)) { setMsg('💫 CHEAT ACTIVATED!'); setCheatInput(''); }
    else setMsg('Invalid code');
    setTimeout(() => setMsg(''), 2000);
  }

  const border = BORDERS.find(b => b.id === state.border) ?? BORDERS[0];
  const collected = Object.keys(state.inventory).length;

  const leaderboard = NPCS.map((n, i) => ({ name: n, lv: 90 - i * 8, power: 99000 - i * 7000 }))
    .concat([{ name: 'YOU', lv: state.level, power: Object.values(state.inventory).reduce((s, c) => s + ({UR:1000,SSR:600,SR:350,R:180,N:80}[c.rarity]), 0) }])
    .sort((a, b) => b.power - a.power);

  return (
    <div className="space-y-4">
      <div className="glass rounded-2xl p-5 text-center">
        <motion.div whileTap={{ scale: 0.95 }} onClick={() => fileRef.current?.click()}
          className={`mx-auto w-28 h-28 rounded-full overflow-hidden border-4 ${border.css} cursor-pointer`}>
          {state.pp
            ? <img src={state.pp} className="w-full h-full object-cover" alt="" />
            : <div className="w-full h-full bg-gradient-to-br from-neonPurple to-neonPink grid place-items-center text-4xl">👤</div>}
        </motion.div>
        <input ref={fileRef} type="file" accept="image/*,image/gif" className="hidden"
          onChange={e => e.target.files?.[0] && uploadPP(e.target.files[0])} />
        <h2 className="font-display text-xl glow-text mt-3">{state.title}</h2>
        <p className="text-xs text-white/60">Level {state.level} · {state.exp} EXP · {collected} Waifus</p>
      </div>

      <div>
        <p className="text-xs text-white/60 mb-1">Borders ({state.unlockedBorders.length}/{BORDERS.length})</p>
        <div className="grid grid-cols-3 gap-2">
          {BORDERS.map(b => {
            const owned = state.unlockedBorders.includes(b.id);
            return (
              <button key={b.id} disabled={!owned} onClick={() => set({ border: b.id })}
                className={`glass rounded-xl p-2 border-4 ${b.css} ${state.border === b.id ? 'ring-2 ring-white' : ''} ${owned ? '' : 'opacity-30'}`}>
                <p className="text-[10px]">{b.name}</p>
                <p className={`text-[9px] rarity-${b.rarity === 'LIM' ? 'UR' : b.rarity}`}>{b.rarity}</p>
              </button>
            );
          })}
        </div>
      </div>

      <div className="glass rounded-2xl p-3">
        <p className="text-xs text-white/60 mb-2">🏆 Leaderboard</p>
        {leaderboard.slice(0, 8).map((p, i) => (
          <div key={i} className={`flex justify-between text-sm py-1 ${p.name === 'YOU' ? 'text-neonPink font-bold' : ''}`}>
            <span>#{i + 1} {p.name}</span>
            <span>{p.power.toLocaleString()}</span>
          </div>
        ))}
      </div>

      <div className="glass rounded-2xl p-3 space-y-2">
        <p className="text-xs text-white/60">Settings</p>
        <button onClick={() => set({ bgmOn: !state.bgmOn })} className="btn-ghost w-full text-sm">
          BGM: {state.bgmOn ? 'ON' : 'OFF'}
        </button>
        <button onClick={() => { if (confirm('Reset all data?')) { localStorage.removeItem('wrf:state:v1'); location.reload(); } }}
          className="btn-ghost w-full text-sm text-red-300">Reset Save</button>
      </div>

      <div className="glass rounded-2xl p-3 space-y-2">
        <p className="text-xs text-white/60">Cheat Code</p>
        <div className="flex gap-2">
          <input value={cheatInput} onChange={e => setCheatInput(e.target.value)}
            placeholder="Enter code..."
            className="flex-1 bg-white/5 rounded-lg px-3 py-2 text-sm outline-none" />
          <button onClick={tryCheat} className="btn-neon text-xs">Apply</button>
        </div>
        {msg && <p className="text-xs text-neonPink">{msg}</p>}
      </div>
    </div>
  );
}

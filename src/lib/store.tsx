'use client';
import { createContext, useContext, useEffect, useState, useCallback, ReactNode } from 'react';
import { BORDERS, MISSIONS, type Rarity } from '@/data/gameData';

export type OwnedChar = {
  id: number;
  name: string;
  img: string;
  rarity: Rarity;
  banner: string;
  obtainedAt: number;
  count: number;
  affection: number;
  mood: 'happy' | 'angry' | 'bored' | 'neutral';
  lastInteract: number;
  favorite: boolean;
  locked: boolean;
};

export type GameState = {
  coins: number;
  gems: number;
  tickets: number;
  shards: number;
  level: number;
  exp: number;
  title: string;
  pp: string; // dataURL or url
  border: string;
  unlockedBorders: string[];
  inventory: Record<number, OwnedChar>;
  pity: { ssr: number; ur: number };
  loginStreak: number;
  lastLogin: string;
  missionsDone: Record<string, string>; // missionId -> dateStr
  achievements: string[];
  bgmOn: boolean;
  weather: 'clear' | 'rain' | 'night';
  unlockedAll: boolean;
};

const DEFAULT: GameState = {
  coins: 5000, gems: 300, tickets: 5, shards: 0,
  level: 1, exp: 0, title: 'Novice Summoner',
  pp: '', border: 'b_n', unlockedBorders: ['b_n'],
  inventory: {}, pity: { ssr: 0, ur: 0 },
  loginStreak: 0, lastLogin: '', missionsDone: {}, achievements: [],
  bgmOn: false, weather: 'clear', unlockedAll: false,
};

const KEY = 'wrf:state:v1';

type Ctx = {
  state: GameState;
  set: (p: Partial<GameState>) => void;
  update: (fn: (s: GameState) => GameState) => void;
  cheat: (code: string) => boolean;
  addChar: (c: Omit<OwnedChar, 'count'|'affection'|'mood'|'lastInteract'|'favorite'|'locked'|'obtainedAt'>) => void;
  doMission: (id: string) => void;
  unlockBorder: (id: string) => void;
};

const GameCtx = createContext<Ctx | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<GameState>(DEFAULT);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setState({ ...DEFAULT, ...JSON.parse(raw) });
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {}
  }, [state, ready]);

  // daily login
  useEffect(() => {
    if (!ready) return;
    const today = new Date().toDateString();
    if (state.lastLogin !== today) {
      setState(s => ({
        ...s,
        lastLogin: today,
        loginStreak: s.loginStreak + 1,
        coins: s.coins + 500,
        gems: s.gems + 20,
      }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  // weather rotation
  useEffect(() => {
    const h = new Date().getHours();
    const w = h >= 20 || h < 6 ? 'night' : (Math.random() < 0.3 ? 'rain' : 'clear');
    setState(s => ({ ...s, weather: w as GameState['weather'] }));
  }, []);

  const set = useCallback((p: Partial<GameState>) => setState(s => ({ ...s, ...p })), []);
  const update = useCallback((fn: (s: GameState) => GameState) => setState(fn), []);

  const cheat = useCallback((code: string) => {
    if (code.trim() === 'Lenz12345') {
      setState(s => ({
        ...s,
        coins: s.coins + 999999,
        gems: s.gems + 999999,
        tickets: s.tickets + 999999,
        level: 99, exp: 0,
        unlockedAll: true,
        unlockedBorders: BORDERS.map(b => b.id),
        achievements: [...new Set([...s.achievements, 'cheater'])],
      }));
      return true;
    }
    return false;
  }, []);

  const addChar: Ctx['addChar'] = useCallback((c) => {
    setState(s => {
      const existing = s.inventory[c.id];
      if (existing) {
        return { ...s, shards: s.shards + 10, inventory: { ...s.inventory, [c.id]: { ...existing, count: existing.count + 1 } } };
      }
      return {
        ...s,
        exp: s.exp + 20,
        inventory: {
          ...s.inventory,
          [c.id]: { ...c, count: 1, affection: 0, mood: 'happy', lastInteract: Date.now(), favorite: false, locked: false, obtainedAt: Date.now() }
        },
      };
    });
  }, []);

  const doMission = useCallback((id: string) => {
    setState(s => {
      const today = new Date().toDateString();
      if (s.missionsDone[id] === today) return s;
      const m = MISSIONS.find(m => m.id === id);
      if (!m) return s;
      return {
        ...s,
        coins: s.coins + (m.reward.coins ?? 0),
        gems: s.gems + (m.reward.gems ?? 0),
        tickets: s.tickets + (m.reward.tickets ?? 0),
        missionsDone: { ...s.missionsDone, [id]: today },
      };
    });
  }, []);

  const unlockBorder = useCallback((id: string) => {
    setState(s => s.unlockedBorders.includes(id) ? s : { ...s, unlockedBorders: [...s.unlockedBorders, id] });
  }, []);

  return (
    <GameCtx.Provider value={{ state, set, update, cheat, addChar, doMission, unlockBorder }}>
      {children}
    </GameCtx.Provider>
  );
}

export function useGame() {
  const c = useContext(GameCtx);
  if (!c) throw new Error('useGame must be inside GameProvider');
  return c;
}

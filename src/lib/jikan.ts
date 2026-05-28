import type { Rarity } from '@/data/gameData';

export type JikanChar = {
  mal_id: number;
  name: string;
  images: { jpg: { image_url: string } };
  favorites?: number;
  about?: string | null;
  nicknames?: string[];
};

const CACHE_KEY = 'wrf:jikan:top';
const CACHE_TTL = 1000 * 60 * 60 * 24; // 24h

export async function fetchTopCharacters(pages = 2): Promise<JikanChar[]> {
  if (typeof window !== 'undefined') {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      if (raw) {
        const { ts, data } = JSON.parse(raw);
        if (Date.now() - ts < CACHE_TTL && data?.length) return data;
      }
    } catch {}
  }
  const all: JikanChar[] = [];
  for (let p = 1; p <= pages; p++) {
    try {
      const r = await fetch(`https://api.jikan.moe/v4/top/characters?page=${p}`);
      if (!r.ok) break;
      const j = await r.json();
      all.push(...(j.data ?? []));
      await new Promise(res => setTimeout(res, 400)); // rate limit
    } catch { break; }
  }
  if (typeof window !== 'undefined' && all.length) {
    try { localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: all })); } catch {}
  }
  return all;
}

// Assign deterministic rarity by favorites rank
export function assignRarity(c: JikanChar, index: number): Rarity {
  if (index < 5) return 'UR';
  if (index < 20) return 'SSR';
  if (index < 45) return 'SR';
  if (index < 80) return 'R';
  return 'N';
}

// Fallback if API fails
export const FALLBACK_CHARS: JikanChar[] = Array.from({ length: 30 }, (_, i) => ({
  mal_id: 9000 + i,
  name: `Mystery Waifu #${i + 1}`,
  images: { jpg: { image_url: `https://picsum.photos/seed/waifu${i}/300/400` } },
  favorites: 10000 - i * 100,
}));

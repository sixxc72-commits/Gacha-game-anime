import { BANNERS, RARITY_ORDER, type Rarity } from '@/data/gameData';
import type { JikanChar } from './jikan';
import { assignRarity } from './jikan';

export type PullResult = {
  char: JikanChar;
  rarity: Rarity;
};

const SOFT_PITY_SSR = 50;
const HARD_PITY_UR = 80;

export function rollRarity(bannerId: string, pity: { ssr: number; ur: number }): { rarity: Rarity; pity: typeof pity } {
  const banner = BANNERS.find(b => b.id === bannerId) ?? BANNERS[0];
  // hard pity
  if (pity.ur >= HARD_PITY_UR) return { rarity: 'UR', pity: { ssr: 0, ur: 0 } };
  // soft pity for SSR
  const ssrBoost = pity.ssr >= SOFT_PITY_SSR ? 0.5 : 0;
  const r = Math.random();
  let acc = 0;
  const rates: [Rarity, number][] = [
    ['UR', banner.rate.UR],
    ['SSR', banner.rate.SSR + ssrBoost],
    ['SR', banner.rate.SR],
    ['R', banner.rate.R],
    ['N', banner.rate.N],
  ];
  for (const [rar, rate] of rates) {
    acc += rate;
    if (r < acc) {
      const np = { ssr: rar === 'SSR' || rar === 'UR' ? 0 : pity.ssr + 1, ur: rar === 'UR' ? 0 : pity.ur + 1 };
      return { rarity: rar, pity: np };
    }
  }
  return { rarity: 'N', pity: { ssr: pity.ssr + 1, ur: pity.ur + 1 } };
}

export function pickCharByRarity(pool: JikanChar[], rarity: Rarity): JikanChar {
  // top sorted pool with rarity assigned by index
  const candidates = pool.map((c, i) => ({ c, r: assignRarity(c, i) })).filter(x => x.r === rarity);
  const list = candidates.length ? candidates : pool.map((c, i) => ({ c, r: assignRarity(c, i) }));
  return list[Math.floor(Math.random() * list.length)].c;
}

export function rarityClass(r: Rarity) {
  return { UR: 'card-ur', SSR: 'card-ssr', SR: 'card-sr', R: 'card-r', N: 'card-n' }[r];
}

export function rarityLabel(r: Rarity) {
  return r;
}

export { RARITY_ORDER };

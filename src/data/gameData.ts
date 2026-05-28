// Local JSON-like data
export const BANNERS = [
  { id: 'standard', name: 'Standard Banner', rate: { UR: 0.01, SSR: 0.05, SR: 0.18, R: 0.36, N: 0.40 }, color: 'from-purple-600 to-pink-600' },
  { id: 'limited', name: 'Sakura Spring (Limited)', rate: { UR: 0.02, SSR: 0.08, SR: 0.20, R: 0.30, N: 0.40 }, color: 'from-pink-500 to-rose-400' },
  { id: 'event',   name: 'Valentine Festival',     rate: { UR: 0.015, SSR: 0.07, SR: 0.18, R: 0.35, N: 0.385 }, color: 'from-rose-600 to-fuchsia-600' },
];

export const EVENTS = [
  { id: 'sakura',   title: '🌸 Sakura Festival',  desc: 'Pull the limited spring banner!', endsIn: '5d' },
  { id: 'valentine',title: '💗 Valentine Event',  desc: 'Gift chocolates for affection x2.', endsIn: '3d' },
  { id: 'boss',     title: '👹 Raid: Onikiri',    desc: 'Defeat the demon boss for UR shards.', endsIn: '7d' },
];

export const MISSIONS = [
  { id: 'login',  text: 'Login today',          reward: { coins: 500 } },
  { id: 'pull3',  text: 'Perform 3 summons',    reward: { gems: 30 } },
  { id: 'gift1',  text: 'Gift a character',     reward: { coins: 300 } },
  { id: 'battle', text: 'Win a battle',         reward: { tickets: 1 } },
  { id: 'minigame', text: 'Win a mini-game',    reward: { gems: 20 } },
];

export const DIALOGUES: Record<string, string[]> = {
  happy: ['Eheheh~ you came back! 💕', 'I missed you so much!', 'You always know what to say~'],
  bored: ['You\'re finally here...', 'I was waiting forever, you know.', 'Don\'t leave me alone again.'],
  angry: ['Hmph! Don\'t talk to me.', 'You forgot about me again!', '(turns away)'],
  default: ['Hi there!', 'What shall we do today?', 'You look nice today~'],
};

export const GIFTS = [
  { id: 'flower',    name: 'Bouquet',   cost: 100, affection: 5,  icon: '💐' },
  { id: 'chocolate', name: 'Chocolate', cost: 250, affection: 12, icon: '🍫' },
  { id: 'ring',      name: 'Ring',      cost: 1000,affection: 50, icon: '💍' },
];

export const BORDERS = [
  { id: 'b_n',   name: 'Plain',          rarity: 'N',   css: 'border-white/20' },
  { id: 'b_r',   name: 'Aqua Mist',      rarity: 'R',   css: 'border-cyan-400/70 shadow-[0_0_15px_rgba(34,211,238,0.6)]' },
  { id: 'b_sr',  name: 'Violet Halo',    rarity: 'SR',  css: 'border-violet-400 shadow-[0_0_18px_rgba(167,139,250,0.7)]' },
  { id: 'b_ssr', name: 'Solar Crown',    rarity: 'SSR', css: 'border-yellow-300 shadow-[0_0_22px_rgba(253,224,71,0.85)] animate-pulse-slow' },
  { id: 'b_ur',  name: 'Phantom Bloom',  rarity: 'UR',  css: 'border-pink-400 shadow-[0_0_30px_rgba(244,114,182,0.9)] animate-pulse' },
  { id: 'b_lim', name: 'Sakura Limited', rarity: 'LIM', css: 'border-rose-300 shadow-[0_0_25px_rgba(253,164,175,0.9)] animate-spin-slow' },
];

export const RARITY_ORDER = ['UR','SSR','SR','R','N'] as const;
export type Rarity = typeof RARITY_ORDER[number];

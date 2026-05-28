'use client';
import { useState } from 'react';
import { useGame } from '@/lib/store';

const Q = [
  { q: 'Who is the protagonist of Naruto?', a: ['Naruto', 'Sasuke', 'Goku', 'Luffy'], correct: 0 },
  { q: 'What does "kawaii" mean?', a: ['Strong', 'Cute', 'Cool', 'Fast'], correct: 1 },
  { q: 'Studio behind Spirited Away?', a: ['MAPPA', 'Bones', 'Ghibli', 'Ufotable'], correct: 2 },
  { q: 'Demon Slayer main weapon?', a: ['Gun', 'Bow', 'Katana', 'Spear'], correct: 2 },
  { q: 'Attack on Titan main race?', a: ['Eldians', 'Saiyans', 'Quincy', 'Hollows'], correct: 0 },
];

export default function QuizGame() {
  const { state, set, doMission } = useGame();
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  function pick(idx: number) {
    if (idx === Q[i].correct) setScore(s => s + 1);
    if (i + 1 >= Q.length) {
      setDone(true);
      const reward = (idx === Q[i].correct ? score + 1 : score) * 100;
      set({ coins: state.coins + reward });
      doMission('minigame');
    } else setI(i + 1);
  }

  if (done) return (
    <div className="text-center space-y-4 py-10">
      <h2 className="font-display text-3xl glow-text">Score: {score}/{Q.length}</h2>
      <p>+{score * 100}🪙</p>
      <button onClick={() => { setI(0); setScore(0); setDone(false); }} className="btn-neon">Play again</button>
    </div>
  );

  return (
    <div className="space-y-4">
      <p className="text-xs text-white/60">Question {i + 1}/{Q.length}</p>
      <h2 className="font-display text-xl">{Q[i].q}</h2>
      <div className="space-y-2">
        {Q[i].a.map((opt, k) => (
          <button key={k} onClick={() => pick(k)} className="w-full glass rounded-xl px-4 py-3 text-left">{opt}</button>
        ))}
      </div>
    </div>
  );
}

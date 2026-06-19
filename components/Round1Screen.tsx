'use client';

import { useState, useEffect, useRef } from 'react';
import { SANNHET, NØDT } from '@/lib/gameData';
import { FlagRow, FloatingFlags } from './NorwegianFlag';

interface Props {
  players: string[];
  onFinish: () => void;
}

type CardType = 'sannhet' | 'nødt';

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function Round1Screen({ players, onFinish }: Props) {
  const [currentPlayerIdx, setCurrentPlayerIdx] = useState(0);
  const [phase, setPhase] = useState<'pass' | 'reveal'>('pass');
  const [card, setCard] = useState<{ type: CardType; text: string } | null>(null);
  const [animKey, setAnimKey] = useState(0);

  const usedSannhet = useRef<Set<number>>(new Set());
  const usedNødt = useRef<Set<number>>(new Set());

  const getRandomCard = (playerName: string) => {
    const type: CardType = Math.random() < 0.5 ? 'sannhet' : 'nødt';

    if (type === 'sannhet') {
      const available = SANNHET.map((_, i) => i).filter(i => !usedSannhet.current.has(i));
      if (available.length === 0) usedSannhet.current.clear();
      const pool = SANNHET.map((_, i) => i).filter(i => !usedSannhet.current.has(i));
      const idx = pool[Math.floor(Math.random() * pool.length)];
      usedSannhet.current.add(idx);
      return { type, text: SANNHET[idx] };
    } else {
      const available = NØDT.map((_, i) => i).filter(i => !usedNødt.current.has(i));
      if (available.length === 0) usedNødt.current.clear();
      const pool = NØDT.map((_, i) => i).filter(i => !usedNødt.current.has(i));
      const idx = pool[Math.floor(Math.random() * pool.length)];
      usedNødt.current.add(idx);
      const rawCard = NØDT[idx];
      let text = rawCard.text;
      if (rawCard.usesPlayer) {
        const others = players.filter(p => p !== playerName);
        const randomOther = others[Math.floor(Math.random() * others.length)];
        text = text.replace('{player}', randomOther ?? playerName);
      }
      return { type, text };
    }
  };

  const handlePassReady = () => {
    const c = getRandomCard(players[currentPlayerIdx]);
    setCard(c);
    setAnimKey(k => k + 1);
    setPhase('reveal');
  };

  const handleNext = () => {
    if (currentPlayerIdx >= players.length - 1) {
      onFinish();
    } else {
      setCurrentPlayerIdx(i => i + 1);
      setPhase('pass');
      setCard(null);
    }
  };

  const currentPlayer = players[currentPlayerIdx];
  const isSannhet = card?.type === 'sannhet';

  return (
    <div className="norway-bg min-h-screen relative">
      <FloatingFlags />
      <div className="relative" style={{ zIndex: 2 }}>
        {/* Header */}
        <div className="text-center pt-6 pb-3 px-4">
          <div className="text-4xl">🔥</div>
          <h1 className="text-3xl font-black text-white text-shadow">NØDT ELLER SANNHET</h1>
          <p className="text-yellow-300 font-bold text-sm">Runde 1 av 4</p>
          <FlagRow />
        </div>

        {/* Progress bar */}
        <div className="mx-4 mb-4 bg-white/20 rounded-full h-3">
          <div
            className="h-3 rounded-full transition-all duration-500"
            style={{
              width: `${((currentPlayerIdx) / players.length) * 100}%`,
              background: 'linear-gradient(90deg, #FFD700, #FFA500)',
            }}
          />
        </div>
        <p className="text-center text-white/70 text-sm mb-4">
          Spiller {currentPlayerIdx + 1} av {players.length}
        </p>

        <div className="max-w-md mx-auto px-4 pb-8">
          {phase === 'pass' ? (
            <div className="card-white p-6 text-center bounce-in">
              <div className="text-6xl mb-3">📱</div>
              <h2 className="text-2xl font-black" style={{ color: '#003087' }}>
                Gi telefonen til:
              </h2>
              <div
                className="text-4xl font-black my-4 py-4 px-6 rounded-2xl text-white text-shadow pulse-big"
                style={{ background: '#C8102E' }}
              >
                {currentPlayer} 🇳🇴
              </div>
              <p className="text-gray-500 text-sm mb-5">
                Ikke se på skjermen til det er din tur!
              </p>
              <button className="btn-red text-xl" onClick={handlePassReady}>
                JEG ER KLAR! 💪
              </button>
            </div>
          ) : (
            <div key={animKey} className="flex flex-col gap-4 bounce-in">
              {/* Card */}
              <div
                className="p-6 rounded-2xl text-white text-center shadow-2xl"
                style={{ background: isSannhet ? '#003087' : '#C8102E' }}
              >
                <div className="text-5xl mb-2">
                  {isSannhet ? '💬' : '🎯'}
                </div>
                <div
                  className="text-sm font-black tracking-widest uppercase mb-3 opacity-80"
                  style={{ letterSpacing: '4px' }}
                >
                  {isSannhet ? '— SANNHET —' : '— NØDT —'}
                </div>
                <p className="text-xl font-bold leading-relaxed">
                  {card?.text}
                </p>
              </div>

              {/* Player reminder */}
              <div className="card-white p-4 text-center">
                <p className="text-gray-500 text-sm">Dette gjelder</p>
                <p className="text-2xl font-black" style={{ color: '#C8102E' }}>
                  {currentPlayer} 🇳🇴
                </p>
              </div>

              {/* Next button */}
              <button
                className={isSannhet ? 'btn-blue text-xl' : 'btn-red text-xl'}
                onClick={handleNext}
              >
                {currentPlayerIdx >= players.length - 1
                  ? '🏁 FERDIG MED RUNDE 1!'
                  : `NESTE SPILLER ➡️`}
              </button>
            </div>
          )}

          {/* Player list */}
          <div className="mt-6 card-white p-4">
            <p className="text-sm font-bold text-gray-500 mb-2 text-center">SPILLERE</p>
            <div className="flex flex-wrap gap-2 justify-center">
              {players.map((p, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-full text-sm font-bold text-white"
                  style={{
                    background: i < currentPlayerIdx ? '#4CAF50' : i === currentPlayerIdx ? '#C8102E' : '#ccc',
                    color: i < currentPlayerIdx || i === currentPlayerIdx ? 'white' : '#666',
                  }}
                >
                  {i < currentPlayerIdx ? '✓ ' : i === currentPlayerIdx ? '▶ ' : ''}{p}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

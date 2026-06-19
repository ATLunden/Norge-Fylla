'use client';

import { useState } from 'react';
import { FlagRow, FloatingFlags } from './NorwegianFlag';

interface Props {
  onStart: (players: string[]) => void;
}

export default function SetupScreen({ onStart }: Props) {
  const [players, setPlayers] = useState<string[]>(['', '', '', '', '']);

  const addPlayer = () => {
    if (players.length < 10) setPlayers([...players, '']);
  };
  const removePlayer = (i: number) => {
    if (players.length > 5) setPlayers(players.filter((_, idx) => idx !== i));
  };
  const updatePlayer = (i: number, val: string) => {
    const next = [...players];
    next[i] = val;
    setPlayers(next);
  };

  const validPlayers = players.map(p => p.trim()).filter(Boolean);
  const canStart = validPlayers.length >= 2;

  return (
    <div className="norway-bg min-h-screen relative" style={{ zIndex: 1 }}>
      <FloatingFlags />
      <div className="relative" style={{ zIndex: 2 }}>
        {/* Header */}
        <div className="text-center pt-8 pb-4 px-4">
          <div className="text-6xl mb-2">🇳🇴</div>
          <h1
            className="text-5xl font-black text-white text-shadow"
            style={{ fontFamily: "'Arial Black', sans-serif", letterSpacing: '-1px' }}
          >
            NORGE FYLLA
          </h1>
          <p className="text-yellow-300 text-xl font-bold mt-1 text-shadow">
            🍺 DET ULTIMATE VM-DRIKKESPILLET 🍺
          </p>
          <FlagRow />
        </div>

        {/* Flag decoration bar */}
        <div className="h-3 w-full" style={{ background: '#003087' }} />
        <div className="h-2 w-full bg-white" />
        <div className="h-3 w-full" style={{ background: '#003087' }} />

        {/* Player input section */}
        <div className="max-w-md mx-auto px-4 py-6">
          <div className="card-white p-6">
            <h2 className="text-2xl font-black text-center mb-1" style={{ color: '#C8102E' }}>
              ⚽ LEGG INN SPILLERNE ⚽
            </h2>
            <p className="text-center text-gray-500 text-sm mb-5">
              5–10 spillere · Hvem er klar for å feire? 🇳🇴
            </p>

            <div className="flex flex-col gap-3">
              {players.map((player, i) => (
                <div key={i} className="flex gap-2 items-center">
                  <span className="text-2xl">{['🇳🇴','⚽','🍺','🏆','🎯','🎉','🔥','💥','⭐','🎊'][i % 10]}</span>
                  <input
                    type="text"
                    placeholder={`Spiller ${i + 1}`}
                    value={player}
                    onChange={e => updatePlayer(i, e.target.value)}
                    maxLength={20}
                  />
                  {players.length > 5 && (
                    <button
                      onClick={() => removePlayer(i)}
                      className="text-red-500 font-black text-xl px-2 shrink-0"
                    >
                      ✕
                    </button>
                  )}
                </div>
              ))}
            </div>

            {players.length < 10 && (
              <button
                onClick={addPlayer}
                className="mt-4 w-full py-3 border-3 border-dashed border-blue-300 rounded-xl text-blue-500 font-bold text-lg hover:bg-blue-50 transition-colors"
                style={{ borderStyle: 'dashed', borderWidth: '2px', borderColor: '#003087' }}
              >
                + Legg til spiller
              </button>
            )}

            <div className="mt-2 text-center text-sm text-gray-400">
              {validPlayers.length}/10 spillere lagt inn
            </div>
          </div>

          {/* Start button */}
          <div className="mt-6">
            <button
              className="btn-gold text-2xl py-5"
              disabled={!canStart}
              onClick={() => onStart(validPlayers)}
              style={!canStart ? { opacity: 0.5, cursor: 'not-allowed' } : {}}
            >
              🇳🇴 LA OSS SPILLE! 🇳🇴
            </button>
          </div>

          {/* Round overview */}
          <div className="mt-6 card-blue p-5 text-white">
            <h3 className="font-black text-xl text-center mb-4 text-yellow-300">
              📋 SPILLETS RUNDER
            </h3>
            <div className="flex flex-col gap-3">
              {[
                { num: '1', name: 'NØDT ELLER SANNHET', icon: '🔥' },
                { num: '2', name: 'VM QUIZ', icon: '🧠' },
                { num: '3', name: 'SNURR HJULET', icon: '🎡' },
                { num: '4', name: 'NEDTELLING', icon: '⏱️' },
              ].map(r => (
                <div key={r.num} className="flex items-center gap-3 bg-white/10 rounded-xl p-3">
                  <div className="w-9 h-9 rounded-full bg-yellow-400 flex items-center justify-center font-black text-black text-lg shrink-0">
                    {r.num}
                  </div>
                  <span className="text-lg">{r.icon}</span>
                  <span className="font-bold">{r.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mt-6 pb-8">
            <p className="text-white/60 text-xs">
              🇳🇴 Drikk ansvarlig – for Norge sin del! 🇳🇴
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

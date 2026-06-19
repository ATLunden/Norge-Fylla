'use client';

import { FlagRow } from './NorwegianFlag';

interface Props {
  players: string[];
  onRestart: () => void;
}

export default function FinishScreen({ players, onRestart }: Props) {
  return (
    <div className="norway-bg min-h-screen flex flex-col items-center justify-center px-4 py-8">
      <div className="text-center max-w-md w-full">
        <div className="text-7xl mb-4 float" style={{ display: 'block' }}>🏆</div>
        <h1 className="text-5xl font-black text-white text-shadow mb-2">
          NORGE FYLLA
        </h1>
        <h2 className="text-2xl font-black text-yellow-300 mb-2">
          KOMPLETT! 🇳🇴🍺🇳🇴
        </h2>
        <FlagRow />

        <div className="card-white p-6 mt-4 mb-4">
          <div className="text-4xl mb-2">🎉</div>
          <p className="text-xl font-black mb-1" style={{ color: '#003087' }}>
            Takk for spillet!
          </p>
          <p className="text-gray-500">
            Dere overlevde alle 4 runder! Norge er stolte av dere. 🇳🇴
          </p>
          <div className="mt-4 flex flex-wrap gap-2 justify-center">
            {players.map((p, i) => (
              <span
                key={i}
                className="px-3 py-2 rounded-full font-black text-white text-sm"
                style={{ background: i % 2 === 0 ? '#C8102E' : '#003087' }}
              >
                🇳🇴 {p}
              </span>
            ))}
          </div>
        </div>

        <div className="card-white p-5 mb-6" style={{ background: '#003087' }}>
          <p className="text-white font-bold opacity-80 text-sm mb-1">HUSKER DU AT</p>
          <p className="text-yellow-300 font-black text-lg">
            28 år siden Norge var i VM 😭
          </p>
          <p className="text-white opacity-70 text-sm mt-1">
            Men vi vant drikkespillet! 🏆🍺
          </p>
        </div>

        <button className="btn-gold text-2xl py-5" onClick={onRestart}>
          🔄 SPILL IGJEN!
        </button>

        <p className="text-white/40 text-xs mt-6">
          🇳🇴 Drikk ansvarlig · Norge til VM 2030! 🇳🇴
        </p>
      </div>
    </div>
  );
}

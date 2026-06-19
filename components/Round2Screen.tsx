'use client';

import { useState, useRef } from 'react';
import { QUIZ_QUESTIONS } from '@/lib/gameData';
import { FlagRow, FloatingFlags } from './NorwegianFlag';

interface Props {
  players: string[];
  onFinish: () => void;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function Round2Screen({ players, onFinish }: Props) {
  const shuffledQ = useRef(shuffle(QUIZ_QUESTIONS));
  const [currentPlayerIdx, setCurrentPlayerIdx] = useState(0);
  const [questionIdx, setQuestionIdx] = useState(0);
  const [phase, setPhase] = useState<'pass' | 'question' | 'answer'>('pass');
  const [animKey, setAnimKey] = useState(0);

  const currentPlayer = players[currentPlayerIdx];
  const question = shuffledQ.current[questionIdx % shuffledQ.current.length];

  const handlePassReady = () => {
    setAnimKey(k => k + 1);
    setPhase('question');
  };

  const handleRevealAnswer = () => {
    setAnimKey(k => k + 1);
    setPhase('answer');
  };

  const handleNext = () => {
    if (currentPlayerIdx >= players.length - 1) {
      onFinish();
    } else {
      setCurrentPlayerIdx(i => i + 1);
      setQuestionIdx(i => i + 1);
      setPhase('pass');
    }
  };

  return (
    <div className="norway-bg min-h-screen relative">
      <FloatingFlags />
      <div className="relative" style={{ zIndex: 2 }}>
        <div className="text-center pt-6 pb-3 px-4">
          <div className="text-4xl">🧠</div>
          <h1 className="text-3xl font-black text-white text-shadow">VM QUIZ</h1>
          <p className="text-yellow-300 font-bold text-sm">Runde 2 av 4 · Feil svar = drikk! 🍺</p>
          <FlagRow />
        </div>

        {/* Progress */}
        <div className="mx-4 mb-4 bg-white/20 rounded-full h-3">
          <div
            className="h-3 rounded-full transition-all duration-500"
            style={{
              width: `${(currentPlayerIdx / players.length) * 100}%`,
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
              <h2 className="text-2xl font-black" style={{ color: '#003087' }}>Gi telefonen til:</h2>
              <div
                className="text-4xl font-black my-4 py-4 px-6 rounded-2xl text-white text-shadow pulse-big"
                style={{ background: '#C8102E' }}
              >
                {currentPlayer} 🇳🇴
              </div>
              <p className="text-gray-400 text-sm mb-5">Klarer du VM-trivia? 🤔</p>
              <button className="btn-red text-xl" onClick={handlePassReady}>
                JEG ER KLAR! 🧠
              </button>
            </div>
          ) : phase === 'question' ? (
            <div key={`q-${animKey}`} className="flex flex-col gap-4 bounce-in">
              <div
                className="p-6 rounded-2xl text-white shadow-2xl"
                style={{ background: '#003087' }}
              >
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs font-bold uppercase tracking-widest opacity-70">
                    {question.difficulty === 'easy' ? '⭐ ENKEL' : '🔥 VANSKELIG'}
                  </span>
                  <span className="text-xs opacity-60">Spørsmål {questionIdx + 1}</span>
                </div>
                <div className="text-4xl text-center mb-3">⚽</div>
                <p className="text-xl font-bold text-center leading-relaxed">{question.question}</p>
              </div>

              <div className="card-white p-4 text-center">
                <p className="text-gray-500 text-sm">Spørsmålet er til</p>
                <p className="text-2xl font-black" style={{ color: '#C8102E' }}>{currentPlayer} 🇳🇴</p>
              </div>

              <div
                className="p-4 rounded-xl text-center"
                style={{ background: 'rgba(255,255,255,0.15)' }}
              >
                <p className="text-white text-sm font-bold">
                  💡 La spilleren svare, så avslør svaret!
                </p>
              </div>

              <button className="btn-gold text-xl" onClick={handleRevealAnswer}>
                AVSLØR SVARET 🎯
              </button>
            </div>
          ) : (
            <div key={`a-${animKey}`} className="flex flex-col gap-4 bounce-in">
              <div
                className="p-6 rounded-2xl text-white shadow-2xl"
                style={{ background: '#003087' }}
              >
                <p className="text-sm opacity-70 mb-2 text-center">SPØRSMÅL:</p>
                <p className="text-lg font-bold text-center leading-relaxed opacity-80">{question.question}</p>
              </div>

              <div
                className="p-6 rounded-2xl shadow-2xl text-center"
                style={{ background: '#FFD700' }}
              >
                <p className="text-sm font-black uppercase tracking-widest text-gray-600 mb-2">✅ SVAR:</p>
                <p className="text-2xl font-black text-gray-800">{question.answer}</p>
              </div>

              <div className="card-white p-5 text-center">
                <p className="text-lg font-bold text-gray-600 mb-3">
                  Fikk <span style={{ color: '#C8102E' }} className="font-black">{currentPlayer}</span> det riktig?
                </p>
                <div className="flex gap-3">
                  <div className="flex-1 py-3 rounded-xl bg-green-100 text-green-700 font-bold text-center">
                    ✅ Riktig! Slipp unna
                  </div>
                  <div className="flex-1 py-3 rounded-xl bg-red-100 text-red-700 font-bold text-center">
                    ❌ Feil! Drikk 🍺
                  </div>
                </div>
              </div>

              <button className="btn-red text-xl" onClick={handleNext}>
                {currentPlayerIdx >= players.length - 1
                  ? '🏁 FERDIG MED RUNDE 2!'
                  : 'NESTE SPILLER ➡️'}
              </button>
            </div>
          )}

          {/* Player tracker */}
          <div className="mt-6 card-white p-4">
            <p className="text-sm font-bold text-gray-500 mb-2 text-center">SPILLERE</p>
            <div className="flex flex-wrap gap-2 justify-center">
              {players.map((p, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-full text-sm font-bold"
                  style={{
                    background: i < currentPlayerIdx ? '#4CAF50' : i === currentPlayerIdx ? '#C8102E' : '#e5e5e5',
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

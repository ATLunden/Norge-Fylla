'use client';

import { useState, useEffect, useRef } from 'react';
import { PUNISHMENT_OPTIONS } from '@/lib/gameData';
import { FlagRow, FloatingFlags } from './NorwegianFlag';

interface Props {
  players: string[];
  onFinish: () => void;
}

export default function Round4Screen({ players, onFinish }: Props) {
  const [phase, setPhase] = useState<'vote' | 'ready' | 'countdown' | 'aftermath'>('vote');
  const [selectedPunishment, setSelectedPunishment] = useState<number | null>(null);
  const [countdown, setCountdown] = useState(10);
  const [animKey, setAnimKey] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const playBeep = (freq: number, duration: number) => {
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      const ctx = audioCtxRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.value = freq;
      osc.type = 'sine';
      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + duration);
    } catch {}
  };

  useEffect(() => {
    if (phase === 'countdown') {
      setCountdown(10);
      setAnimKey(k => k + 1);

      intervalRef.current = setInterval(() => {
        setCountdown(c => {
          if (c <= 1) {
            clearInterval(intervalRef.current!);
            playBeep(880, 0.8);
            setPhase('aftermath');
            return 0;
          }
          playBeep(c <= 3 ? 660 : 440, 0.15);
          setAnimKey(k => k + 1);
          return c - 1;
        });
      }, 1000);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [phase]);

  const countdownColor =
    countdown > 6 ? '#003087' :
    countdown > 3 ? '#C8102E' :
    '#FF0000';

  const punishment = selectedPunishment !== null ? PUNISHMENT_OPTIONS[selectedPunishment] : null;

  return (
    <div className="norway-bg min-h-screen relative">
      <FloatingFlags />
      <div className="relative" style={{ zIndex: 2 }}>
        <div className="text-center pt-6 pb-3 px-4">
          <div className="text-4xl">⏱️</div>
          <h1 className="text-3xl font-black text-white text-shadow">NEDTELLING</h1>
          <p className="text-yellow-300 font-bold text-sm">Runde 4 av 4 · FINALE! 🏆</p>
          <FlagRow />
        </div>

        <div className="max-w-md mx-auto px-4 pb-8">
          {phase === 'vote' && (
            <div className="bounce-in">
              <div className="card-white p-5 mb-4 text-center">
                <div className="text-4xl mb-2">🗳️</div>
                <h2 className="text-2xl font-black mb-1" style={{ color: '#003087' }}>
                  VELG STRAFF
                </h2>
                <p className="text-gray-500 text-sm">
                  Gruppen stemmer på hva den TREGESTE spilleren må gjøre!
                </p>
              </div>

              <div className="flex flex-col gap-3 mb-5">
                {PUNISHMENT_OPTIONS.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedPunishment(i)}
                    className="p-4 rounded-2xl text-left transition-all duration-150 font-bold text-lg border-3"
                    style={{
                      background: selectedPunishment === i ? '#003087' : 'white',
                      color: selectedPunishment === i ? 'white' : '#1a1a1a',
                      border: selectedPunishment === i ? '3px solid #001a4d' : '3px solid #e5e5e5',
                      boxShadow: selectedPunishment === i ? '0 4px 0 #001a4d' : '0 4px 0 #e5e5e5',
                    }}
                  >
                    <span className="mr-3 text-2xl">{opt.emoji}</span>
                    {opt.text}
                    {selectedPunishment === i && <span className="ml-2">✓</span>}
                  </button>
                ))}
              </div>

              {selectedPunishment !== null && (
                <div className="bounce-in">
                  <div
                    className="p-4 rounded-xl text-white text-center mb-4 font-bold"
                    style={{ background: '#C8102E' }}
                  >
                    <p className="text-sm opacity-80 mb-1">GRUPPA HAR VALGT:</p>
                    <p className="text-xl">{punishment?.emoji} {punishment?.text}</p>
                  </div>
                  <button className="btn-gold text-xl py-5" onClick={() => setPhase('ready')}>
                    STRAFFEN ER VALGT! 👍
                  </button>
                </div>
              )}
            </div>
          )}

          {phase === 'ready' && (
            <div className="bounce-in flex flex-col gap-4">
              <div className="card-white p-6 text-center">
                <div className="text-5xl mb-3">⚠️</div>
                <h2 className="text-2xl font-black mb-2" style={{ color: '#C8102E' }}>
                  REGLENE
                </h2>
                <div className="text-left flex flex-col gap-2 mb-4">
                  <div className="flex items-start gap-2 p-3 rounded-xl" style={{ background: '#f0f8ff' }}>
                    <span className="text-xl shrink-0">1️⃣</span>
                    <p className="font-bold text-gray-700">Alle holder et glass/flaske klar</p>
                  </div>
                  <div className="flex items-start gap-2 p-3 rounded-xl" style={{ background: '#f0f8ff' }}>
                    <span className="text-xl shrink-0">2️⃣</span>
                    <p className="font-bold text-gray-700">Når nedtellingen starter – drikk opp!</p>
                  </div>
                  <div className="flex items-start gap-2 p-3 rounded-xl" style={{ background: '#fff0f0' }}>
                    <span className="text-xl shrink-0">3️⃣</span>
                    <p className="font-bold text-gray-700">Siste person ferdig MÅ ta straffen:</p>
                  </div>
                  <div
                    className="p-4 rounded-xl text-white text-center text-xl font-black"
                    style={{ background: '#003087' }}
                  >
                    {punishment?.emoji} {punishment?.text}
                  </div>
                </div>
                <p className="text-gray-400 text-sm">Er alle klare? 🍺</p>
              </div>

              <button className="btn-red text-2xl py-6 pulse-big" onClick={() => setPhase('countdown')}>
                🚀 START NEDTELLINGEN!
              </button>
            </div>
          )}

          {phase === 'countdown' && (
            <div className="text-center">
              <div
                className="card-white mx-auto p-8 mb-6 rounded-3xl"
                style={{ maxWidth: '300px' }}
              >
                <p className="text-lg font-black text-gray-600 mb-4 uppercase tracking-widest">
                  DRIKK NÅ!!! 🍺
                </p>
                <div
                  key={animKey}
                  className="bounce-in font-black"
                  style={{
                    fontSize: countdown <= 3 ? '120px' : '100px',
                    color: countdownColor,
                    lineHeight: 1,
                    textShadow: countdown <= 3
                      ? `0 0 30px ${countdownColor}80`
                      : '2px 2px 4px rgba(0,0,0,0.3)',
                    transition: 'color 0.3s',
                  }}
                >
                  {countdown}
                </div>
                <p className="text-sm text-gray-400 mt-4 font-bold">
                  {countdown > 6 ? '⏳ Ta det rolig...' :
                   countdown > 3 ? '🏃 FORT DEG!' :
                   '🔥🔥🔥 SISTE SJANSE!!!'}
                </p>
              </div>

              <div className="text-white/80 text-sm font-bold">
                🇳🇴 For Norge sin ære! 🇳🇴
              </div>
            </div>
          )}

          {phase === 'aftermath' && (
            <div className="bounce-in flex flex-col gap-4 text-center">
              <div
                className="p-6 rounded-2xl text-white"
                style={{ background: '#C8102E' }}
              >
                <div className="text-6xl mb-3">💥</div>
                <h2 className="text-3xl font-black">TIIID!</h2>
                <p className="text-xl opacity-90 mt-2">Hvem var sist? 🐢</p>
              </div>

              <div className="card-white p-5">
                <p className="font-black text-xl mb-2" style={{ color: '#003087' }}>
                  DEN TREGESTE MÅ:
                </p>
                <div
                  className="p-4 rounded-xl text-white text-2xl font-black"
                  style={{ background: '#003087' }}
                >
                  {punishment?.emoji} {punishment?.text}
                </div>
              </div>

              {/* Final celebration */}
              <div
                className="p-6 rounded-2xl text-white"
                style={{ background: '#003087' }}
              >
                <div className="text-5xl mb-3">🇳🇴🏆🇳🇴</div>
                <h3 className="text-2xl font-black">SPILLET ER FERDIG!</h3>
                <p className="opacity-80 mt-1">Norge er alltid vinnerne i hjertene våre 💙</p>
              </div>

              <button className="btn-gold text-2xl py-5" onClick={onFinish}>
                🎊 SPILL IGJEN!
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

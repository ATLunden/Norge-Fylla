'use client';

import { useRef, useEffect, useState, useCallback } from 'react';
import { SPIN_WHEEL_OPTIONS } from '@/lib/gameData';
import { FlagRow, FloatingFlags } from './NorwegianFlag';

interface Props {
  players: string[];
  onFinish: () => void;
}

const SEG_COLORS = [
  '#C8102E', '#003087', '#C8102E', '#003087',
  '#C8102E', '#003087', '#C8102E', '#003087',
  '#C8102E', '#003087', '#C8102E', '#003087',
  '#C8102E', '#003087', '#C8102E',
];

export default function Round3Screen({ players, onFinish }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [currentPlayerIdx, setCurrentPlayerIdx] = useState(0);
  const [phase, setPhase] = useState<'pass' | 'spin' | 'result'>('pass');
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [totalRotation, setTotalRotation] = useState(0);
  const [animKey, setAnimKey] = useState(0);
  const animRef = useRef<number | null>(null);

  const numSegments = SPIN_WHEEL_OPTIONS.length;
  const segAngle = (2 * Math.PI) / numSegments;

  const drawWheel = useCallback((rotation: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const r = cx - 8;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Gold outer rim
    ctx.beginPath();
    ctx.arc(cx, cy, r + 6, 0, 2 * Math.PI);
    ctx.fillStyle = '#FFD700';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#CC8800';
    ctx.stroke();

    for (let i = 0; i < numSegments; i++) {
      const startAngle = rotation + i * segAngle;
      const endAngle = startAngle + segAngle;

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, startAngle, endAngle);
      ctx.closePath();
      ctx.fillStyle = SEG_COLORS[i % SEG_COLORS.length];
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.25)';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(startAngle + segAngle / 2);
      ctx.textAlign = 'right';
      ctx.fillStyle = 'white';
      const fontSize = Math.max(8, Math.floor(r * 0.085));
      ctx.font = `bold ${fontSize}px Arial`;
      ctx.shadowColor = 'rgba(0,0,0,0.8)';
      ctx.shadowBlur = 3;

      const text = SPIN_WHEEL_OPTIONS[i].label;
      const maxW = r - 28;
      const words = text.split(' ');
      let lines: string[] = [];
      let cur = '';
      for (const word of words) {
        const test = cur ? `${cur} ${word}` : word;
        if (ctx.measureText(test).width > maxW && cur) {
          lines.push(cur);
          cur = word;
        } else {
          cur = test;
        }
      }
      if (cur) lines.push(cur);
      lines = lines.slice(0, 3);

      const lineH = fontSize + 2;
      const startY = -((lines.length - 1) * lineH) / 2;
      lines.forEach((line, li) => {
        ctx.fillText(line, r - 12, startY + li * lineH + 3);
      });
      ctx.restore();
    }

    // Center hub
    ctx.beginPath();
    ctx.arc(cx, cy, 24, 0, 2 * Math.PI);
    ctx.fillStyle = '#FFD700';
    ctx.fill();
    ctx.strokeStyle = '#CC8800';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.font = '16px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowBlur = 0;
    ctx.fillText('🇳🇴', cx, cy);
  }, [numSegments, segAngle]);

  useEffect(() => {
    if (phase === 'spin') drawWheel(totalRotation);
  }, [drawWheel, totalRotation, phase]);

  useEffect(() => {
    if (phase === 'spin' && !spinning) drawWheel(totalRotation);
  }, [phase, spinning, drawWheel, totalRotation]);

  const spin = () => {
    if (spinning) return;
    setResult(null);
    setSpinning(true);

    const extraSpins = 8 + Math.random() * 5;
    const extraAngle = Math.random() * 2 * Math.PI;
    const targetRotation = totalRotation + extraSpins * 2 * Math.PI + extraAngle;

    const duration = 3800;
    const startTime = performance.now();
    const startRot = totalRotation;
    const easeOut = (t: number) => 1 - Math.pow(1 - t, 4);

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      const current = startRot + (targetRotation - startRot) * easeOut(t);
      drawWheel(current);

      if (t < 1) {
        animRef.current = requestAnimationFrame(animate);
      } else {
        setTotalRotation(targetRotation);
        setSpinning(false);

        // Pointer is at right side (angle 0). Find segment at that position.
        const norm = (((-targetRotation) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
        const segIdx = Math.floor(norm / segAngle) % numSegments;
        setResult(SPIN_WHEEL_OPTIONS[segIdx].label);
        setAnimKey(k => k + 1);
        setPhase('result');
      }
    };

    animRef.current = requestAnimationFrame(animate);
  };

  const handleNext = () => {
    if (currentPlayerIdx >= players.length - 1) {
      onFinish();
    } else {
      setCurrentPlayerIdx(i => i + 1);
      setResult(null);
      setPhase('pass');
    }
  };

  const currentPlayer = players[currentPlayerIdx];

  return (
    <div className="norway-bg min-h-screen relative">
      <FloatingFlags />
      <div className="relative" style={{ zIndex: 2 }}>
        <div className="text-center pt-6 pb-3 px-4">
          <div className="text-4xl">🎡</div>
          <h1 className="text-3xl font-black text-white text-shadow">SNURR HJULET</h1>
          <p className="text-yellow-300 font-bold text-sm">Runde 3 av 4</p>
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
          {phase === 'pass' && (
            <div className="card-white p-6 text-center bounce-in">
              <div className="text-6xl mb-3">📱</div>
              <h2 className="text-2xl font-black" style={{ color: '#003087' }}>Gi telefonen til:</h2>
              <div
                className="text-4xl font-black my-4 py-4 px-6 rounded-2xl text-white text-shadow pulse-big"
                style={{ background: '#C8102E' }}
              >
                {currentPlayer} 🇳🇴
              </div>
              <p className="text-gray-400 text-sm mb-5">Du får snurre hjulet! 🎡</p>
              <button className="btn-red text-xl" onClick={() => setPhase('spin')}>
                LA OSS SNURRE! 🎡
              </button>
            </div>
          )}

          {(phase === 'spin' || phase === 'result') && (
            <div className="flex flex-col gap-4">
              <div className="card-white p-3 text-center">
                <p className="text-sm text-gray-500">Snurrer for</p>
                <p className="text-xl font-black" style={{ color: '#C8102E' }}>{currentPlayer} 🇳🇴</p>
              </div>

              {/* Wheel */}
              <div className="relative flex justify-center items-center">
                {/* Pointer */}
                <div
                  className="absolute z-10"
                  style={{
                    right: 'calc(50% - 168px)',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: 0,
                    height: 0,
                    borderTop: '18px solid transparent',
                    borderBottom: '18px solid transparent',
                    borderLeft: '36px solid #FFD700',
                    filter: 'drop-shadow(2px 2px 5px rgba(0,0,0,0.6))',
                  }}
                />
                <canvas
                  ref={canvasRef}
                  width={320}
                  height={320}
                  className="rounded-full shadow-2xl"
                />
              </div>

              {phase === 'spin' && !spinning && (
                <button className="btn-gold text-2xl py-5 pulse-big" onClick={spin}>
                  🎡 SNURR!
                </button>
              )}

              {spinning && (
                <div className="text-center text-white font-black text-2xl">
                  🌀 SNURRER... 🌀
                </div>
              )}

              {phase === 'result' && result && (
                <div key={animKey} className="bounce-in card-white p-5 text-center">
                  <div className="text-3xl mb-2">🎯</div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">RESULTATET:</p>
                  <p className="text-lg font-black leading-snug" style={{ color: '#C8102E' }}>
                    {result}
                  </p>
                </div>
              )}

              {phase === 'result' && (
                <button className="btn-blue text-xl" onClick={handleNext}>
                  {currentPlayerIdx >= players.length - 1
                    ? '🏁 SISTE RUNDE! ➡️'
                    : 'NESTE SPILLER ➡️'}
                </button>
              )}
            </div>
          )}

          {/* Player tracker */}
          <div className="mt-4 card-white p-4">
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

'use client';

import { useState } from 'react';
import SetupScreen from '@/components/SetupScreen';
import Round1Screen from '@/components/Round1Screen';
import Round2Screen from '@/components/Round2Screen';
import Round3Screen from '@/components/Round3Screen';
import Round4Screen from '@/components/Round4Screen';
import FinishScreen from '@/components/FinishScreen';

type Phase = 'setup' | 'round1' | 'round2' | 'round3' | 'round4' | 'finish';

export default function Home() {
  const [phase, setPhase] = useState<Phase>('setup');
  const [players, setPlayers] = useState<string[]>([]);

  const handleStart = (names: string[]) => {
    setPlayers(names);
    setPhase('round1');
  };

  const handleRestart = () => {
    setPlayers([]);
    setPhase('setup');
  };

  return (
    <>
      {phase === 'setup' && <SetupScreen onStart={handleStart} />}
      {phase === 'round1' && <Round1Screen players={players} onFinish={() => setPhase('round2')} />}
      {phase === 'round2' && <Round2Screen players={players} onFinish={() => setPhase('round3')} />}
      {phase === 'round3' && <Round3Screen players={players} onFinish={() => setPhase('round4')} />}
      {phase === 'round4' && <Round4Screen players={players} onFinish={() => setPhase('finish')} />}
      {phase === 'finish' && <FinishScreen players={players} onRestart={handleRestart} />}
    </>
  );
}

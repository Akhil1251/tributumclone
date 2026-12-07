'use client';

import { useEffect, useState } from 'react';
import IntroLoader from '@/components/IntroLoader';
import ChessHero from '@/components/ChessHero';

export default function HomeHeroWithIntro() {
  const [heroActive, setHeroActive] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => setHeroActive(true), 4500);
    return () => clearTimeout(id);
  }, []);

  return (
    <>
      <IntroLoader oncePerSession={false} onFinish={() => setHeroActive(true)} />
      <ChessHero active={heroActive} />
    </>
  );
}

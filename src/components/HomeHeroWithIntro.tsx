'use client';

import IntroLoader from '@/components/IntroLoader';
import ChessHero from '@/components/ChessHero';

export default function HomeHeroWithIntro() {
  return (
    <>
      <IntroLoader oncePerSession={false} />
      <ChessHero intro={false} />
    </>
  );
}

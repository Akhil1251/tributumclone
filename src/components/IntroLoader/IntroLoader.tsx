'use client';

import { useCallback, useEffect, useState } from 'react';
import { Inter, Playfair_Display } from 'next/font/google';
import styles from './IntroLoader.module.css';

const inter = Inter({ subsets: ['latin'], weight: ['500'], variable: '--font-inter', display: 'swap' });
const playfair = Playfair_Display({ subsets: ['latin'], weight: ['600', '800'], style: ['normal', 'italic'], variable: '--font-playfair', display: 'swap' });

const STORAGE_KEY = 'tributum-intro-seen';
const INTRO_MS = 5000;   // how long the intro plays before it fades out (matches the CSS animation timings)
const FADE_MS = 850;     // fade-out duration (matches .introOut in the CSS)

// board squares around the move: files b–f, ranks 8–6
const SQUARES = Array.from({ length: 15 });

type Phase = 'checking' | 'playing' | 'leaving' | 'done';

type Props = {
  /** Show the intro only once per browser session. Default: true */
  oncePerSession?: boolean;
  /** Called when the intro has finished (or was skipped, or was already seen this session). */
  onFinish?: () => void;
};

/**
 * Tributum Group intro loader: a full-screen 2D chess animation on black.
 * A white pawn on e7 captures the black queen on d8 diagonally, is promoted to a white queen,
 * and a one-line quote appears below. Then the overlay fades away to reveal the page.
 */
export default function IntroLoader({ oncePerSession = true, onFinish }: Props) {
  const [phase, setPhase] = useState<Phase>('checking');

  const finish = useCallback(() => {
    try { sessionStorage.setItem(STORAGE_KEY, '1'); } catch {}
    setPhase(p => (p === 'playing' ? 'leaving' : p));
  }, []);

  // decide on the client whether to play (sessionStorage is not available during server rendering)
  useEffect(() => {
    let seen = false;
    try { seen = oncePerSession && sessionStorage.getItem(STORAGE_KEY) === '1'; } catch {}
    setPhase(seen ? 'done' : 'playing');
    if (seen) onFinish?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // play, lock scrolling, then fade out
  useEffect(() => {
    if (phase !== 'playing') return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const id = setTimeout(finish, reduced ? 1800 : INTRO_MS);
    return () => { clearTimeout(id); document.body.style.overflow = prevOverflow; };
  }, [phase, finish]);

  // remove the overlay once its fade-out has finished
  useEffect(() => {
    if (phase !== 'leaving') return;
    const id = setTimeout(() => { setPhase('done'); onFinish?.(); }, FADE_MS);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <div
      className={`${styles.intro} ${phase === 'leaving' ? styles.introOut : ''} ${inter.variable} ${playfair.variable}`}
      role="status"
      data-tributum-intro=""
      aria-label="Loading Tributum Group"
    >
      {/* visitors without JavaScript skip the intro */}
      <noscript><style>{'[data-tributum-intro]{display:none!important}'}</style></noscript>
      {/* black cover while checking sessionStorage, so the page never flashes before the intro */}
      {phase !== 'checking' && (
        <>
          <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
            <defs>
              <linearGradient id="tgWhite" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#fffaf0" /><stop offset=".55" stopColor="#efe3cc" /><stop offset="1" stopColor="#cdb994" />
              </linearGradient>
              <linearGradient id="tgBlack" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#3a3a3e" /><stop offset=".5" stopColor="#18181b" /><stop offset="1" stopColor="#050506" />
              </linearGradient>
              <symbol id="tgPawn" viewBox="0 0 100 100">
                <circle cx="50" cy="27" r="12.5" />
                <path d="M36 42.5h28a3 3 0 0 1 0 6H36a3 3 0 0 1 0-6z" />
                <path d="M40.5 48.5C41.5 61 36 70.5 29 78h42c-7-7.5-12.5-17-11.5-29.5z" />
                <path d="M25 78h50a3 3 0 0 1 3 3v3H22v-3a3 3 0 0 1 3-3z" />
                <path d="M19 84h62a3 3 0 0 1 3 3v3.5a2 2 0 0 1-2 2H18a2 2 0 0 1-2-2V87a3 3 0 0 1 3-3z" />
              </symbol>
              <symbol id="tgQueen" viewBox="0 0 100 100">
                <path d="M22 28l10 19 3-25 8 22 7-26 7 26 8-22 3 25 10-19-7 26H29z" />
                <circle cx="22" cy="25" r="4.3" /><circle cx="35" cy="18.5" r="4.3" /><circle cx="50" cy="13.5" r="4.8" />
                <circle cx="65" cy="18.5" r="4.3" /><circle cx="78" cy="25" r="4.3" />
                <path d="M28 54h44a3 3 0 0 1 0 6H28a3 3 0 0 1 0-6z" />
                <path d="M32.5 60C35.5 68 32 73.5 27 78h46c-5-4.5-8.5-10-5.5-18z" />
                <path d="M25 78h50a3 3 0 0 1 3 3v3H22v-3a3 3 0 0 1 3-3z" />
                <path d="M19 84h62a3 3 0 0 1 3 3v3.5a2 2 0 0 1-2 2H18a2 2 0 0 1-2-2V87a3 3 0 0 1 3-3z" />
              </symbol>
            </defs>
          </svg>

          <div className={styles.introBrand}><b>TRIBUTUM</b><span>GROUP</span></div>

          <div className={styles.introStage}>
            <div className={styles.introBoard} aria-hidden="true">
              <div className={styles.introGrid}>
                {SQUARES.map((_, i) => <i key={i} className={styles.introLight} />)}
              </div>
              <div className={`${styles.introMark} ${styles.introE7}`} />
              <div className={`${styles.introMark} ${styles.introD8}`} />
              <div className={styles.introGlow} />
              <span className={`${styles.introPc} ${styles.introD8} ${styles.introBq}`}>
                <svg viewBox="0 0 100 100" className={styles.introBlack}><use href="#tgQueen" /></svg>
              </span>
              <span className={`${styles.introPc} ${styles.introD8} ${styles.introWq}`}>
                <svg viewBox="0 0 100 100" className={styles.introWhite}><use href="#tgQueen" /></svg>
              </span>
              <span className={`${styles.introPc} ${styles.introE7} ${styles.introPawn}`}>
                <span><svg viewBox="0 0 100 100" className={styles.introWhite}><use href="#tgPawn" /></svg></span>
              </span>
              <div className={styles.introRing} />
              <div className={styles.introRing} />
            </div>
            <p className={styles.introQuote}>
              “Every pawn is a potential <em>queen</em>.”<cite>— James Mason</cite>
            </p>
          </div>

        </>
      )}
    </div>
  );
}

'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import styles from './IntroLoader.module.css';

const STORAGE_KEY = 'tributum-intro-seen';
const FALLBACK_MS = 6500; // safety fallback in case video onEnded does not fire
const FADE_MS = 850;      // fade-out duration (matches .introOut in the CSS)

type Phase = 'checking' | 'playing' | 'leaving' | 'done';

type Props = {
  /** Show the intro only once per browser session. Default: true */
  oncePerSession?: boolean;
  /** Called when the intro has finished (or was skipped, or was already seen this session). */
  onFinish?: () => void;
};

/**
 * Tributum Group intro loader: plays the full-screen intro video on black,
 * then fades away to reveal the page.
 */
export default function IntroLoader({ oncePerSession = true, onFinish }: Props) {
  const [phase, setPhase] = useState<Phase>('checking');
  const videoRef = useRef<HTMLVideoElement>(null);

  const finish = useCallback(() => {
    try { sessionStorage.setItem(STORAGE_KEY, '1'); } catch { }
    setPhase(p => (p === 'playing' ? 'leaving' : p));
  }, []);

  // decide on the client whether to play (sessionStorage is not available during server rendering)
  useEffect(() => {
    let seen = false;
    try { seen = oncePerSession && sessionStorage.getItem(STORAGE_KEY) === '1'; } catch { }
    setPhase(seen ? 'done' : 'playing');
    if (seen) onFinish?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // lock scrolling and set a safety fallback timeout while playing
  useEffect(() => {
    if (phase !== 'playing') return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const id = setTimeout(finish, reduced ? 1800 : FALLBACK_MS);
    const v = videoRef.current;
    if (v) {
      v.muted = true;
      v.defaultMuted = true;
      v.play().catch(() => finish());
    }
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
      className={`${styles.intro} ${phase === 'leaving' ? styles.introOut : ''}`}
      role="status"
      data-tributum-intro=""
      aria-label="Loading Tributum Group"
    >
      {/* visitors without JavaScript skip the intro */}
      <noscript><style>{'[data-tributum-intro]{display:none!important}'}</style></noscript>
      {/* black cover while checking sessionStorage, so the page never flashes before the intro */}
      {phase !== 'checking' && (
        <video
          ref={videoRef}
          className={styles.introVideo}
          src="/Chess_Animation_2.0.mp4"
          autoPlay
          muted
          playsInline
          controls={false}
          disablePictureInPicture
          preload="auto"
          onEnded={finish}
          onError={finish}
        />
      )}
    </div>
  );
}

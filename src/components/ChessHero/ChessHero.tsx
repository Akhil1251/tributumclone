
'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { Inter, Playfair_Display } from 'next/font/google';
import styles from './ChessHero.module.css';

const inter = Inter({ subsets: ['latin'], weight: ['300', '400', '500', '600', '700'], variable: '--font-inter', display: 'swap' });
const playfair = Playfair_Display({ subsets: ['latin'], weight: ['600', '700', '800'], style: ['normal', 'italic'], variable: '--font-playfair', display: 'swap' });

/**
 * Tributum Group hero — 3D chess scene on the right, copy on the left.
 * A white marble queen descends, strikes the board, and the black pieces levitate around her.
 */
export default function ChessHero({ active = true }: { active?: boolean }) {
  const heroRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const scenePromise = import('./chessScene');
    if (!active) return;
    let dispose: (() => void) | undefined;
    let cancelled = false;
    scenePromise.then(({ initChessScene }) => {
      if (cancelled || !canvasRef.current) return;
      dispose = initChessScene({
        canvas: canvasRef.current,
        hero: heroRef.current,
        captureCard: null,
        replayBtn: null,
        classes: { ready: styles.ready, show: styles.show },
      });
    });
    return () => { cancelled = true; dispose?.(); };
  }, [active]);

  return (
    <section ref={heroRef} className={`${styles.hero} ${inter.variable} ${playfair.variable}`}>
      <div className={styles['hero-visual']}>
        <canvas ref={canvasRef} aria-label="3D chessboard: a white queen strikes the board and lifts the black pieces away" />
      </div>

      <div className={styles['hero-copy']}>
        <div className={styles.eyebrow}>A Diversified Business Group</div>
        <h1>
          <span className={styles.l}><span>The Strategy to</span></span>
          <span className={styles.l}><span><em>Outplay Rivals.</em></span></span>
          <span className={styles.l}><span>The Vision to</span></span>
          <span className={styles.l}><span><em>Own the Board.</em></span></span>
        </h1>
        <p className={styles.lede}>
          Like a queen commanding the board, Tributum Group brings together diverse businesses, expertise and
          opportunities under one strategy — making the decisive moves that grow your business and leave
          competitors behind.
        </p>
        <div className={styles.ctas}>
          <Link href="/companies" className={`${styles.btn} ${styles['btn-red']}`}>
            Explore Our Companies <span className={styles.arrow}>↗</span>
          </Link>
          <Link href="/about" className={`${styles.btn} ${styles['btn-ghost']}`}>About the Group</Link>
        </div>
        <div className={styles.tag}><i />One group. Four complementary businesses. Every move made to win.</div>
      </div>
    </section>
  );
}

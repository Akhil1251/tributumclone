'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Inter, Playfair_Display } from 'next/font/google';
import styles from './ChessHero.module.css';
import heroArt from './hero-art.webp';

const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'], style: ['normal', 'italic'], variable: '--font-inter', display: 'swap' });
const playfair = Playfair_Display({ subsets: ['latin'], weight: ['600', '700', '800'], style: ['normal', 'italic'], variable: '--font-playfair', display: 'swap' });

const INTRO_KEY = 'tributum-intro-seen';
const INTRO_MS = 5000;          // how long the intro plays before it fades out (matches the CSS timings)
type Phase = 'intro' | 'leaving' | 'done';

// board squares around the move: files b–f, ranks 8–6 (a square is dark when file + rank is even, a = 1)
const SQUARES = [8, 7, 6].flatMap(rank => [2, 3, 4, 5, 6].map(file => (file + rank) % 2 === 0));

type Props = {
  /** Show the full-screen chess intro loader before the hero. Default: true */
  intro?: boolean;
  /** Show the intro only once per browser session (later visits go straight to the hero). Default: true */
  introOncePerSession?: boolean;
};

/**
 * Tributum Group hero: chess artwork (a red queen among white pieces) with the copy on the left.
 * Optional 2D intro loader on black: a white pawn captures the black queen diagonally (e7 → d8),
 * is promoted to a white queen, and a one-line quote appears. Then the loader fades away and the hero plays.
 */
export default function ChessHero({ intro = true, introOncePerSession = true }: Props) {
  const [phase, setPhase] = useState<Phase>(intro ? 'intro' : 'done');

  // finish the intro: fade the overlay out, then remove it
  const finishIntro = useCallback(() => {
    try { sessionStorage.setItem(INTRO_KEY, '1'); } catch {}
    setPhase(p => (p === 'intro' ? 'leaving' : p));
  }, []);

  // intro loader: plain HTML/SVG + CSS animation, so it shows instantly
  useEffect(() => {
    if (phase !== 'intro') return;
    let seen = false;
    try { seen = introOncePerSession && sessionStorage.getItem(INTRO_KEY) === '1'; } catch {}
    if (seen) { setPhase('done'); return; }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const id = setTimeout(finishIntro, reduced ? 1800 : INTRO_MS);
    return () => { clearTimeout(id); document.body.style.overflow = prevOverflow; };
  }, [phase, introOncePerSession, finishIntro]);

  // remove the overlay once its fade-out has finished
  useEffect(() => {
    if (phase !== 'leaving') return;
    const id = setTimeout(() => setPhase('done'), 950);
    return () => clearTimeout(id);
  }, [phase]);

  const heroActive = phase !== 'intro';

  return (
    <>
      {phase !== 'done' && (
        <div
          className={`${styles.intro} ${phase === 'leaving' ? styles.introOut : ''} ${inter.variable} ${playfair.variable}`}
          role="status"
          aria-label="Loading Tributum Group"
        >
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
                {SQUARES.map((dark, i) => <i key={i} className={dark ? styles.introDark : styles.introLight} />)}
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

          <button className={styles.introSkip} type="button" onClick={finishIntro}>Skip intro →</button>
        </div>
      )}

      <section className={`${styles.hero} ${heroActive ? '' : styles.waiting} ${inter.variable} ${playfair.variable}`}>
        <div className={styles.art}>
          <Image
            src={heroArt}
            alt="A red queen stands out among white chess pieces on a polished board"
            fill
            priority
            sizes="100vw"
            quality={90}
          />
        </div>

        <div className={styles.copy}>
          <p className={styles.eyebrow}>A Diversified Business Group</p>
          <h1>
            <span className={styles.l}><span>Strategy That Moves</span></span>
            <span className={styles.l}><span><em>Business Forward.</em></span></span>
          </h1>
          <p className={styles.lede}>
            Tributum Group brings together <strong>complementary businesses,</strong> expertise and opportunities to help
            enterprises navigate complexity, unlock potential and drive sustainable growth <strong>across industries.</strong>
          </p>
          <div className={styles.ctas}>
            <Link href="/companies" className={`${styles.btn} ${styles.btnRed}`}>
              Explore Our Companies <span className={styles.arrow}>↗</span>
            </Link>
            <Link href="/about" className={`${styles.btn} ${styles.btnGhost}`}>About the Group</Link>
          </div>
          <p className={styles.tag}><i />One group. Four complementary businesses.</p>
        </div>
      </section>
    </>
  );
}

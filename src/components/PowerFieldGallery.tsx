'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import Reveal from '@/components/Reveal';

const PHOTOS = [
  {
    src: '/atmospole/field-2.jpg',
    title: 'First Atmospole demonstration in Delhi',
  },
  {
    src: '/atmospole/field-1.jpg',
    title: 'First Atmospole deployment in Rajghat Delhi',
  },
];

export default function PowerFieldGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') setActiveIndex((i) => (i === null ? null : (i + 1) % PHOTOS.length));
      if (e.key === 'ArrowLeft') setActiveIndex((i) => (i === null ? null : (i - 1 + PHOTOS.length) % PHOTOS.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex]);

  return (
    <section className="border-t border-line/60 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="eyebrow">Field Deployments</p>
          <h2 className="display mt-4 text-3xl sm:text-5xl">
            AtmosPOLE™ <em>on the Ground.</em>
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {PHOTOS.map((photo, idx) => (
            <Reveal
              key={photo.src}
              delay={idx * 80}
              className="group cursor-pointer overflow-hidden rounded-3xl border border-line bg-white shadow-[0_12px_32px_-16px_rgba(12,21,39,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-brand/40"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="block w-full cursor-pointer text-left"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-ink/5">
                  <Image
                    src={photo.src}
                    alt={photo.title}
                    fill
                    className="object-cover object-bottom transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                  <span className="absolute right-4 top-4 rounded-full bg-black/55 p-2.5 text-white backdrop-blur-sm transition-colors group-hover:bg-brand">
                    <Expand className="h-4 w-4" />
                  </span>
                  <div className="absolute bottom-5 left-6 right-6 text-white">
                    <h3 className="font-display text-xl sm:text-2xl">{photo.title}</h3>
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-ink shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[4/3] w-full">
              <Image
                src={PHOTOS[activeIndex].src}
                alt={PHOTOS[activeIndex].title}
                fill
                className="object-contain"
              />
            </div>
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close gallery"
              className="absolute right-4 top-4 rounded-full bg-black/60 p-2 text-white hover:bg-black"
            >
              <X className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex((activeIndex - 1 + PHOTOS.length) % PHOTOS.length)}
              aria-label="Previous photo"
              className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2.5 text-white hover:bg-black"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex((activeIndex + 1) % PHOTOS.length)}
              aria-label="Next photo"
              className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2.5 text-white hover:bg-black"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <div className="border-t border-white/10 bg-ink p-5 text-white">
              <p className="font-display text-lg">{PHOTOS[activeIndex].title}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

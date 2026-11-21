"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import { poleFeatures } from "@/data/atmospole";

/* Clickable anatomy of the AtmosPOLE™ unit. */
export default function AtmosPoleExplorer() {
  const [active, setActive] = useState(0);
  const f = poleFeatures[active];

  return (
    <div className="grid items-start gap-10 lg:grid-cols-12">
      <div className="relative mx-auto w-full max-w-[340px] overflow-hidden rounded-3xl bg-night lg:col-span-4">
        <Image
          src="/atmospole/pole-street.jpg"
          alt="AtmosPOLE unit in a residential street"
          width={700}
          height={1981}
          className="h-auto w-full"
          sizes="340px"
        />
        {poleFeatures.map((p, i) => (
          <button
            key={p.title}
            type="button"
            onClick={() => setActive(i)}
            aria-label={p.title}
            aria-pressed={active === i}
            className="group absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
          >
            <span
              className={`relative flex h-7 w-7 items-center justify-center rounded-full border-2 text-[0.65rem] font-semibold shadow-lg transition-all ${
                active === i ? "scale-110 border-white bg-brand text-white" : "border-white bg-white/90 text-ink group-hover:bg-brand group-hover:text-white"
              }`}
            >
              {active === i && <span className="absolute inset-0 animate-ping rounded-full bg-brand/60" />}
              <span className="relative">{i + 1}</span>
            </span>
          </button>
        ))}
      </div>

      <div className="lg:col-span-8">
        <ol className="flex flex-wrap gap-2">
          {poleFeatures.map((p, i) => (
            <li key={p.title}>
              <button
                type="button"
                onClick={() => setActive(i)}
                className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                  active === i ? "border-brand bg-brand text-white" : "border-white/15 text-white/75 hover:border-white/40 hover:text-white"
                }`}
              >
                <span className="mr-1.5 opacity-60">{String(i + 1).padStart(2, "0")}</span>
                {p.title}
              </button>
            </li>
          ))}
        </ol>

        <div key={active} className="mt-10 animate-[fadein_.5s_ease] border-l-2 border-brand pl-6 md:pl-8">
          <p className="text-xs uppercase tracking-[0.2em] text-white/45">
            Feature {String(active + 1).padStart(2, "0")} / {String(poleFeatures.length).padStart(2, "0")}
          </p>
          <h3 className="display mt-3 text-3xl md:text-4xl">{f.title}</h3>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70 md:text-lg">{f.text}</p>
          <ul className="mt-6 space-y-2.5">
            {f.points.map((pt) => (
              <li key={pt} className="flex items-center gap-3 text-sm text-white/85">
                <Check className="h-4 w-4 text-[#ff5d63]" /> {pt}
              </li>
            ))}
          </ul>
        </div>

        <DetailView index={active} onChange={setActive} />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------
   Detail view — a "camera" that pans and zooms to the selected feature.
   Uses the sharp head-unit close-up for the crown parts and the street
   photo for the column; crossfades when the source photo changes.
------------------------------------------------------------------- */
const SOURCES = {
  head: { src: "/atmospole/pole-head.jpg", w: 1187, h: 525, alt: "AtmosPOLE head unit" },
  street: { src: "/atmospole/pole-street.jpg", w: 700, h: 1981, alt: "AtmosPOLE unit in a residential street" },
} as const;
type SourceKey = keyof typeof SOURCES;
const FRAME_RATIO = 16 / 9; // width / height of the detail frame
const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/* Position (in % of the frame) that centres point (x, y) of a photo at `zoom` × frame width */
function framing(key: SourceKey, x: number, y: number, zoom: number) {
  const s = SOURCES[key];
  // never let the photo be shorter than the frame
  const minZoom = (s.w / s.h) / FRAME_RATIO;
  const z = Math.max(zoom, minZoom, 1);
  const imgW = z * 100;
  const imgH = z * (s.h / s.w) * FRAME_RATIO * 100;
  const left = clamp(50 - (x / 100) * imgW, 100 - imgW, 0);
  const top = clamp(50 - (y / 100) * imgH, 100 - imgH, 0);
  return { imgW, left, top, markX: left + (x / 100) * imgW, markY: top + (y / 100) * imgH };
}

const EASE = "duration-700 ease-[cubic-bezier(.2,.7,.2,1)] motion-reduce:transition-none";

function DetailView({ index, onChange }: { index: number; onChange: (i: number) => void }) {
  const f = poleFeatures[index];
  const n = poleFeatures.length;
  const d = f.detail as { src: SourceKey; x: number; y: number; zoom: number };

  // remember where each photo was last framed so the hidden one doesn't jump
  const last = useRef<Record<SourceKey, ReturnType<typeof framing>>>({
    head: framing("head", 50, 40, 1.9),
    street: framing("street", 43, 40, 2.1),
  });
  const now = framing(d.src, d.x, d.y, d.zoom);
  last.current[d.src] = now;

  return (
    <figure className="mt-8 sm:mt-12">
      <div className="relative aspect-video overflow-hidden rounded-3xl bg-night ring-1 ring-white/10">
        {(Object.keys(SOURCES) as SourceKey[]).map((key) => {
          const fr = last.current[key];
          const s = SOURCES[key];
          return (
            <Image
              key={key}
              src={s.src}
              alt={key === d.src ? `Close-up of the AtmosPOLE ${f.title.toLowerCase()}` : ""}
              aria-hidden={key !== d.src}
              width={s.w}
              height={s.h}
              sizes="(min-width: 1024px) 2000px, 1400px"
              quality={90}
              className={`absolute max-w-none transition-[left,top,width,opacity] ${EASE} ${key === d.src ? "opacity-100" : "opacity-0"}`}
              style={{ width: `${fr.imgW}%`, height: "auto", left: `${fr.left}%`, top: `${fr.top}%` }}
            />
          );
        })}

        {/* focus ring on the selected part */}
        <span
          aria-hidden
          className={`pointer-events-none absolute h-10 w-10 -translate-x-1/2 sm:h-16 sm:w-16 -translate-y-1/2 rounded-full border-2 border-white/90 shadow-[0_0_0_9999px_rgba(8,22,41,0.22)] transition-[left,top] ${EASE}`}
          style={{ left: `${now.markX}%`, top: `${now.markY}%` }}
        >
          <span className="absolute inset-0 animate-ping rounded-full border border-white/60" />
        </span>

        {/* caption + controls */}
        <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black/70 to-transparent px-3 pb-3 pt-8 sm:gap-4 sm:p-6">
          <div key={index} className="animate-[fadein_.5s_ease]">
            <p className="hidden font-mono text-[0.68rem] uppercase tracking-[0.18em] text-white/60 sm:block">
              Detail · {String(index + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
            </p>
            <p className="font-display text-sm text-white sm:mt-1 sm:text-xl">{f.title}</p>
          </div>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={() => onChange((index - 1 + n) % n)}
              aria-label="Previous feature"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/30 sm:h-10 sm:w-10 bg-white/10 text-white backdrop-blur transition-colors hover:bg-white hover:text-ink"
            >
              <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>
            <button
              type="button"
              onClick={() => onChange((index + 1) % n)}
              aria-label="Next feature"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-brand sm:h-10 sm:w-10 text-white transition-colors hover:bg-white hover:text-ink"
            >
              <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>
          </div>
        </figcaption>
      </div>
    </figure>
  );
}

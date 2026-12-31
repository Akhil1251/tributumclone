"use client";
import { useEffect, useState } from "react";
import { clocks } from "@/data/site";

export default function Clocks() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(t);
  }, []);
  return (
    <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-mono text-xs uppercase tracking-[0.1em] text-white/80 sm:justify-start sm:gap-x-6">
      {clocks.map((c) => (
        <li key={c.tz} className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
          <span className="font-medium text-white/85">{c.city}</span>
          <span className="tabular-nums font-semibold text-white">
            {now
              ? now.toLocaleTimeString("en-GB", { timeZone: c.tz, hour: "2-digit", minute: "2-digit" })
              : "--:--"}
          </span>
        </li>
      ))}
    </ul>
  );
}

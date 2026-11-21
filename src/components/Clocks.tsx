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
    <ul className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[0.7rem] uppercase tracking-[0.1em] text-white/50">
      {clocks.map((c) => (
        <li key={c.tz} className="flex items-center gap-2">
          <span>{c.city}</span>
          <span className="tabular-nums text-white/85">
            {now
              ? now.toLocaleTimeString("en-GB", { timeZone: c.tz, hour: "2-digit", minute: "2-digit" })
              : "--:--"}
          </span>
        </li>
      ))}
    </ul>
  );
}

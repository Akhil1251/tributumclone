import type { ReactNode } from "react";
import Aurora from "./Aurora";

/* Dark navy band with a slowly flowing CSS aurora behind the content. */
export default function DarkSection({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`relative overflow-hidden bg-[#0b1d3a] bg-night text-white ${className}`}>
      <Aurora className="z-0" />
      <div className="relative z-10">{children}</div>
    </section>
  );
}

/* ------------------------------------------------------------------
   Aurora — a slowly flowing gradient for dark sections, CSS only.
   No WebGL, no JavaScript: it can't crash, and costs almost nothing
   (only transforms animate). Respects prefers-reduced-motion.
------------------------------------------------------------------- */
export default function Aurora({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`aurora pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <span className="aurora-blob aurora-a" />
      <span className="aurora-blob aurora-b" />
      <span className="aurora-blob aurora-c" />
      <span className="aurora-grain" />
    </div>
  );
}

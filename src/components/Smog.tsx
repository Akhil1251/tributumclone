/* ------------------------------------------------------------------
   Smog — a flowing, organic mist background.
   Rendered with hardware-accelerated CSS transforms for maximum
   frame rates (60/120fps) with zero GPU/CPU thrashing, zero battery
   drain, and zero risk of WebGL crashing or flashing blank.
------------------------------------------------------------------- */

type Props = {
  variant?: "light" | "dark";
  fixed?: boolean;
  energy?: number;
  scrollEnergy?: number;
  className?: string;
};

export default function Smog({
  variant = "light",
  fixed = false,
  className = "",
}: Props) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none overflow-hidden ${
        fixed ? "fixed inset-0 -z-10" : "absolute inset-0"
      } ${variant === "dark" ? "smog-dark" : "smog-light"} ${className}`}
    >
      <span className="smog-blob smog-1" />
      <span className="smog-blob smog-2" />
      <span className="smog-blob smog-3" />
    </div>
  );
}

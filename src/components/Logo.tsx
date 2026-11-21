import Image from "next/image";
import Link from "next/link";

export default function Logo({ dark = false, compact = false }: { dark?: boolean; compact?: boolean }) {
  return (
    <Link href="/" aria-label="Tributum Group — Home" className="group inline-flex items-center gap-3">
      <Image
        src="/logo-mark.png"
        alt=""
        width={44}
        height={44}
        priority
        className={compact ? "h-8 w-8 sm:h-9 sm:w-9" : "h-10 w-10 sm:h-11 sm:w-11"}
      />
      <span className={`${compact ? "h-7 sm:h-8" : "h-9"} w-px ${dark ? "bg-white/30" : "bg-ink"}`} aria-hidden />
      <span className="flex flex-col leading-none">
        <span
          className={`font-logo font-bold tracking-[0.02em] ${compact ? "text-[1.15rem] sm:text-[1.3rem]" : "text-[1.35rem] sm:text-[1.5rem]"} ${dark ? "text-white" : "text-ink"}`}
        >
          TRIBUTUM
        </span>
        <span className="mt-0.5 text-[0.56rem] font-medium tracking-[0.42em] text-brand sm:text-[0.62rem]">
          GROUP
        </span>
      </span>
    </Link>
  );
}

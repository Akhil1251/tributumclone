import Image from "next/image";
import Link from "next/link";

export default function Logo({
  compact = false,
  showTagline = false,
}: {
  dark?: boolean;
  compact?: boolean;
  showTagline?: boolean;
}) {
  return (
    <Link href="/" aria-label="Tributum Group — Home" className="group inline-flex items-center">
      {showTagline ? (
        <Image
          src="/logo-full.png"
          alt="Tributum Group — A Diversified Business Group"
          width={420}
          height={134}
          priority
          className="h-12 w-auto sm:h-14"
        />
      ) : (
        <Image
          src="/logo.png"
          alt="Tributum Group"
          width={420}
          height={92}
          priority
          className={compact ? "h-8 w-auto sm:h-9" : "h-9 w-auto sm:h-10"}
        />
      )}
    </Link>
  );
}

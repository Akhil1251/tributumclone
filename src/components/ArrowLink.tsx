import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ArrowLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline" | "ghost" | "light";
  className?: string;
}) {
  const styles = {
    primary: "bg-brand text-white hover:bg-brand-dark",
    outline: "border border-ink/20 text-ink hover:border-brand hover:text-brand",
    ghost: "text-ink hover:text-brand px-0",
    light: "bg-white text-ink hover:bg-brand hover:text-white",
  }[variant];
  return (
    <Link
      href={href}
      className={`group inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3 text-sm font-medium transition-colors ${styles} ${variant === "ghost" ? "!px-0" : ""} ${className}`}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={1.6} />
    </Link>
  );
}

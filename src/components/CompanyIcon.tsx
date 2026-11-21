import { Compass, Landmark, Ship, Zap, type LucideProps } from "lucide-react";
import type { CompanyId } from "@/data/site";

const map = { consultants: Compass, capital: Landmark, impex: Ship, power: Zap } as const;

export default function CompanyIcon({ id, ...props }: { id: CompanyId } & LucideProps) {
  const Icon = map[id];
  return <Icon strokeWidth={1.4} {...props} />;
}

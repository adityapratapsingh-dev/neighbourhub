import {
  GraduationCap,
  Hammer,
  Leaf,
  PawPrint,
  Sparkles,
  Truck,
  Wrench,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import type { IconName } from '@/lib/types';

const ICONS: Record<IconName, LucideIcon> = {
  sparkles: Sparkles,
  wrench: Wrench,
  zap: Zap,
  graduation: GraduationCap,
  hammer: Hammer,
  leaf: Leaf,
  truck: Truck,
  paw: PawPrint,
};

export function CategoryIcon({
  name,
  className,
}: {
  name: IconName;
  className?: string;
}) {
  const Icon = ICONS[name] ?? Sparkles;
  return <Icon className={className} aria-hidden="true" />;
}

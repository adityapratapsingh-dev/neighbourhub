import type { CategoryId, IconName } from './types';

export interface CategoryMeta {
  id: CategoryId;
  name: string;
  blurb: string;
  icon: IconName;
  tint: string;
  fg: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'cleaning',
    name: 'Cleaning',
    blurb: 'Homes, offices & deep cleans',
    icon: 'sparkles',
    tint: 'bg-sky-50',
    fg: 'text-sky-600',
  },
  {
    id: 'plumbing',
    name: 'Plumbing',
    blurb: 'Leaks, drains & installations',
    icon: 'wrench',
    tint: 'bg-blue-50',
    fg: 'text-blue-600',
  },
  {
    id: 'electrical',
    name: 'Electrical',
    blurb: 'Wiring, lighting & repairs',
    icon: 'zap',
    tint: 'bg-amber-50',
    fg: 'text-amber-600',
  },
  {
    id: 'tutoring',
    name: 'Tutoring',
    blurb: 'Maths, science & languages',
    icon: 'graduation',
    tint: 'bg-violet-50',
    fg: 'text-violet-600',
  },
  {
    id: 'handyman',
    name: 'Handyman',
    blurb: 'Fixes, assembly & odd jobs',
    icon: 'hammer',
    tint: 'bg-orange-50',
    fg: 'text-orange-600',
  },
  {
    id: 'gardening',
    name: 'Gardening',
    blurb: 'Lawns, hedges & planting',
    icon: 'leaf',
    tint: 'bg-emerald-50',
    fg: 'text-emerald-600',
  },
  {
    id: 'moving',
    name: 'Moving',
    blurb: 'Moves, deliveries & hauling',
    icon: 'truck',
    tint: 'bg-rose-50',
    fg: 'text-rose-600',
  },
  {
    id: 'petcare',
    name: 'Pet Care',
    blurb: 'Walking, sitting & grooming',
    icon: 'paw',
    tint: 'bg-teal-50',
    fg: 'text-teal-600',
  },
];

export const CATEGORY_BY_ID = Object.fromEntries(
  CATEGORIES.map((category) => [category.id, category]),
) as Record<CategoryId, CategoryMeta>;

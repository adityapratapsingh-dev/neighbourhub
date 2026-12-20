'use client';

import { ArrowUpRight, BadgeCheck, MapPin } from 'lucide-react';
import { CATEGORY_BY_ID } from '@/lib/catalog';
import { money } from '@/lib/format';
import type { Provider } from '@/lib/types';
import { Avatar } from './Avatar';
import { CategoryIcon } from './CategoryIcon';
import { Stars } from './Stars';

export function ProviderCard({
  provider,
  onOpen,
}: {
  provider: Provider;
  onOpen: (provider: Provider) => void;
}) {
  const category = CATEGORY_BY_ID[provider.category];

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-5 transition duration-200 hover:-translate-y-1 hover:border-brand-300 hover:shadow-lg">
      <div className="flex items-start gap-3">
        <Avatar name={provider.name} colors={provider.colors} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <h3 className="truncate font-semibold text-gray-900">{provider.name}</h3>
            {provider.verified && (
              <BadgeCheck
                size={16}
                className="shrink-0 text-sky-500"
                aria-label="Verified professional"
              />
            )}
          </div>
          <p className="text-sm text-gray-500">{category.name}</p>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-gray-500">
            {provider.reviewCount > 0 ? (
              <>
                <Stars rating={provider.rating} size={13} />
                <span className="font-semibold text-gray-800">{provider.rating.toFixed(1)}</span>
                <span>({provider.reviewCount})</span>
              </>
            ) : (
              <span className="rounded-full bg-brand-50 px-2 py-0.5 font-semibold text-brand-600">
                New on NeighbourHub
              </span>
            )}
          </div>
        </div>
      </div>

      <p className="mt-4 line-clamp-2 text-sm leading-relaxed text-gray-600">
        {provider.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {provider.skills.slice(0, 3).map((skill) => (
          <span
            key={skill}
            className="rounded-full bg-gray-50 px-2.5 py-1 text-xs font-medium text-gray-600"
          >
            {skill}
          </span>
        ))}
      </div>

      <div className="mt-auto flex items-end justify-between gap-3 pt-5">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-1 text-xs text-gray-500">
            <MapPin size={12} aria-hidden="true" />
            {provider.distance.toFixed(1)} mi away
            {provider.availableToday && (
              <span className="ml-1 inline-flex items-center gap-1 text-emerald-600">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Today
              </span>
            )}
          </div>
          <div className="mt-1 text-xl font-bold text-gray-900">
            {money(provider.rate)}
            <span className="text-sm font-normal text-gray-500">/hr</span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onOpen(provider)}
          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-gray-900 px-3.5 py-2.5 text-sm font-semibold text-white transition group-hover:bg-brand-500 hover:bg-brand-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
        >
          View profile
          <ArrowUpRight size={15} aria-hidden="true" />
        </button>
      </div>

      <div className="mt-4 flex items-center gap-2 border-t border-gray-100 pt-3 text-xs text-gray-500">
        <span className={`flex h-6 w-6 items-center justify-center rounded-md ${category.tint}`}>
          <CategoryIcon name={category.icon} className={`h-3.5 w-3.5 ${category.fg}`} />
        </span>
        Replies {provider.responseTime}
      </div>
    </article>
  );
}

'use client';

import { Filter, Search, SlidersHorizontal, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CATEGORIES, CATEGORY_BY_ID } from '@/lib/catalog';
import { money } from '@/lib/format';
import type { CategoryId, Provider, SortKey, View } from '@/lib/types';
import { CategoryIcon } from './CategoryIcon';
import { ProviderCard } from './ProviderCard';

export const PRICE_MIN = 20;
export const PRICE_MAX = 150;

const RATING_OPTIONS = [
  { value: 0, label: 'Any' },
  { value: 4, label: '4.0+' },
  { value: 4.5, label: '4.5+' },
  { value: 4.8, label: '4.8+' },
];

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: 'popular', label: 'Most popular' },
  { value: 'rating', label: 'Highest rated' },
  { value: 'price-low', label: 'Price: low to high' },
  { value: 'price-high', label: 'Price: high to low' },
  { value: 'distance', label: 'Nearest first' },
];

function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex w-full items-center justify-between gap-3 text-left text-sm font-medium text-gray-700"
    >
      {label}
      <span
        className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition ${
          checked ? 'bg-brand-500' : 'bg-gray-200'
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition ${
            checked ? 'translate-x-4' : 'translate-x-0.5'
          }`}
        />
      </span>
    </button>
  );
}

export function SearchView({
  providers,
  query,
  setQuery,
  category,
  setCategory,
  maxPrice,
  setMaxPrice,
  minRating,
  setMinRating,
  availableOnly,
  setAvailableOnly,
  verifiedOnly,
  setVerifiedOnly,
  sort,
  setSort,
  onOpenProvider,
  onNavigate,
  onReset,
}: {
  providers: Provider[];
  query: string;
  setQuery: (value: string) => void;
  category: CategoryId | null;
  setCategory: (value: CategoryId | null) => void;
  maxPrice: number;
  setMaxPrice: (value: number) => void;
  minRating: number;
  setMinRating: (value: number) => void;
  availableOnly: boolean;
  setAvailableOnly: (value: boolean) => void;
  verifiedOnly: boolean;
  setVerifiedOnly: (value: boolean) => void;
  sort: SortKey;
  setSort: (value: SortKey) => void;
  onOpenProvider: (provider: Provider) => void;
  onNavigate: (view: View) => void;
  onReset: () => void;
}) {
  const [showFilters, setShowFilters] = useState(false);

  const counts = useMemo(
    () =>
      providers.reduce<Record<string, number>>((acc, provider) => {
        acc[provider.category] = (acc[provider.category] ?? 0) + 1;
        return acc;
      }, {}),
    [providers],
  );

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();

    const filtered = providers.filter((provider) => {
      if (category && provider.category !== category) return false;
      if (maxPrice < PRICE_MAX && provider.rate > maxPrice) return false;
      if (provider.rating < minRating) return false;
      if (availableOnly && !provider.availableToday) return false;
      if (verifiedOnly && !provider.verified) return false;
      if (term) {
        const haystack = [
          provider.name,
          CATEGORY_BY_ID[provider.category].name,
          provider.description,
          ...provider.skills,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(term)) return false;
      }
      return true;
    });

    return filtered.sort((a, b) => {
      switch (sort) {
        case 'rating':
          return b.rating - a.rating || b.reviewCount - a.reviewCount;
        case 'price-low':
          return a.rate - b.rate;
        case 'price-high':
          return b.rate - a.rate;
        case 'distance':
          return a.distance - b.distance;
        case 'popular':
        default:
          return b.reviewCount - a.reviewCount || b.rating - a.rating;
      }
    });
  }, [providers, query, category, maxPrice, minRating, availableOnly, verifiedOnly, sort]);

  const hasFilters =
    query.trim() !== '' ||
    category !== null ||
    maxPrice < PRICE_MAX ||
    minRating > 0 ||
    availableOnly ||
    verifiedOnly;

  const heading = category
    ? `${CATEGORY_BY_ID[category].name} professionals`
    : 'Top professionals near you';

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col gap-4 border-b border-gray-100 pb-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-medium text-brand-600">Browse services</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            {heading}
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            {results.length} {results.length === 1 ? 'professional' : 'professionals'} available
            {category ? ` in ${CATEGORY_BY_ID[category].name.toLowerCase()}` : ' nearby'}
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative flex-1 sm:w-72">
            <Search
              size={17}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              aria-hidden="true"
            />
            <label htmlFor="results-search" className="sr-only">
              Search professionals
            </label>
            <input
              id="results-search"
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search name or service"
              className="w-full rounded-lg border border-gray-200 bg-white py-2.5 pl-9 pr-8 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-gray-400 hover:text-gray-700"
              >
                <X size={14} />
              </button>
            )}
          </div>
          <div className="flex items-center gap-2">
            <label htmlFor="sort" className="text-sm text-gray-500">
              Sort
            </label>
            <select
              id="sort"
              value={sort}
              onChange={(event) => setSort(event.target.value as SortKey)}
              className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm font-medium text-gray-800 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => setShowFilters((open) => !open)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 lg:hidden"
              aria-expanded={showFilters}
            >
              <Filter size={15} aria-hidden="true" />
              Filters
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-8 lg:flex-row">
        <aside className={`${showFilters ? 'block' : 'hidden'} w-full shrink-0 lg:block lg:w-72`}>
          <div className="space-y-6 lg:sticky lg:top-24">
            <section className="rounded-2xl border border-gray-200 bg-white p-5">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400">
                  Categories
                </h2>
                {hasFilters && (
                  <button
                    type="button"
                    onClick={onReset}
                    className="text-xs font-semibold text-brand-600 hover:text-brand-700"
                  >
                    Reset
                  </button>
                )}
              </div>
              <div className="mt-3 space-y-1">
                <button
                  type="button"
                  onClick={() => setCategory(null)}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition ${
                    category === null
                      ? 'bg-brand-50 text-brand-600'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <span>All services</span>
                  <span className="text-xs text-gray-400">{providers.length}</span>
                </button>
                {CATEGORIES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCategory(item.id)}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition ${
                      category === item.id
                        ? 'bg-brand-50 text-brand-600'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <CategoryIcon name={item.icon} className={`h-4 w-4 ${item.fg}`} />
                      {item.name}
                    </span>
                    <span className="text-xs text-gray-400">{counts[item.id] ?? 0}</span>
                  </button>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-gray-200 bg-white p-5">
              <h2 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-gray-400">
                <SlidersHorizontal size={13} aria-hidden="true" />
                Filters
              </h2>

              <div className="mt-4">
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="price-range" className="font-semibold text-gray-700">
                    Max hourly rate
                  </label>
                  <span className="font-bold text-gray-900">{money(maxPrice)}</span>
                </div>
                <input
                  id="price-range"
                  type="range"
                  min={PRICE_MIN}
                  max={PRICE_MAX}
                  step={5}
                  value={maxPrice}
                  onChange={(event) => setMaxPrice(Number(event.target.value))}
                  className="nh-range mt-3 w-full"
                />
                <div className="mt-1 flex justify-between text-xs text-gray-400">
                  <span>{money(PRICE_MIN)}</span>
                  <span>{money(PRICE_MAX)}+</span>
                </div>
              </div>

              <div className="mt-5">
                <span className="text-sm font-semibold text-gray-700">Minimum rating</span>
                <div className="mt-2 grid grid-cols-4 gap-1.5">
                  {RATING_OPTIONS.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setMinRating(option.value)}
                      className={`rounded-lg border px-2 py-1.5 text-xs font-semibold transition ${
                        minRating === option.value
                          ? 'border-brand-500 bg-brand-50 text-brand-600'
                          : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 space-y-3 border-t border-gray-100 pt-4">
                <Toggle
                  checked={availableOnly}
                  onChange={setAvailableOnly}
                  label="Available today"
                />
                <Toggle
                  checked={verifiedOnly}
                  onChange={setVerifiedOnly}
                  label="Verified pros only"
                />
              </div>
            </section>

            <div className="rounded-2xl border border-brand-100 bg-brand-50 p-5">
              <p className="text-sm font-semibold text-brand-700">
                Can&apos;t find the right fit?
              </p>
              <p className="mt-1 text-xs leading-relaxed text-brand-700/80">
                Post your job and let local pros come to you.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('jobs')}
                className="mt-3 w-full rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-600"
              >
                Post a job
              </button>
            </div>
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          {results.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((provider) => (
                <ProviderCard key={provider.id} provider={provider} onOpen={onOpenProvider} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white px-6 py-20 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-brand-500">
                <Search size={24} aria-hidden="true" />
              </span>
              <h2 className="mt-5 text-lg font-bold text-gray-900">No professionals match yet</h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-gray-500">
                Try widening your price range or clearing a filter. You can also post a job and
                let local pros get in touch.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-2">
                <button
                  type="button"
                  onClick={onReset}
                  className="rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-600"
                >
                  Clear filters
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('jobs')}
                  className="rounded-lg border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                >
                  Post a job
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

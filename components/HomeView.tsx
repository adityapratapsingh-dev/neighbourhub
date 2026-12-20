'use client';

import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  MessageSquare,
  Search,
  ShieldCheck,
  Star,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import { CATEGORIES } from '@/lib/catalog';
import type { CategoryId, Provider, View } from '@/lib/types';
import { CategoryIcon } from './CategoryIcon';
import { ProviderCard } from './ProviderCard';

const POPULAR = [
  { label: 'Plumbing', category: 'plumbing' as CategoryId },
  { label: 'Cleaning', category: 'cleaning' as CategoryId },
  { label: 'Tutoring', category: 'tutoring' as CategoryId },
  { label: 'Electrical', category: 'electrical' as CategoryId },
];

const STEPS = [
  {
    icon: Search,
    title: 'Search nearby',
    body: 'Tell us what you need and filter by price, rating and availability.',
  },
  {
    icon: MessageSquare,
    title: 'Compare pros',
    body: 'Read verified reviews, check skills and pick the neighbour who fits.',
  },
  {
    icon: CalendarCheck,
    title: 'Book in seconds',
    body: 'Pick a date and time. No upfront payment and free cancellation.',
  },
];

export function HomeView({
  providers,
  onSearch,
  onOpenProvider,
  onNavigate,
  onBecomePro,
}: {
  providers: Provider[];
  onSearch: (query: string, category: CategoryId | null) => void;
  onOpenProvider: (provider: Provider) => void;
  onNavigate: (view: View) => void;
  onBecomePro: () => void;
}) {
  const [query, setQuery] = useState('');

  const featured = [...providers]
    .filter((provider) => provider.reviewCount > 0)
    .sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount)
    .slice(0, 4);

  const counts = providers.reduce<Record<string, number>>((acc, provider) => {
    acc[provider.category] = (acc[provider.category] ?? 0) + 1;
    return acc;
  }, {});

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    onSearch(query, null);
  };

  return (
    <div>
      <section className="relative overflow-hidden border-b border-gray-100 bg-gray-50">
        <div className="nh-dot-grid absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative mx-auto max-w-4xl px-4 py-16 text-center sm:py-24">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-3 py-1 text-xs font-semibold text-brand-600 shadow-sm">
            <BadgeCheck size={14} aria-hidden="true" />
            Trusted by 2,400+ neighbours
          </span>
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
            Find trusted local pros,
            <span className="text-brand-500"> right around the corner.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-gray-600 sm:text-lg">
            Book vetted cleaners, plumbers, tutors and more. Compare real reviews, see
            transparent hourly rates and arrange a visit in minutes.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-8 flex max-w-2xl flex-col gap-2 rounded-2xl border border-gray-200 bg-white p-2 shadow-sm transition focus-within:border-transparent focus-within:ring-2 focus-within:ring-brand-500 sm:flex-row sm:items-center"
          >
            <div className="flex flex-1 items-center gap-3 px-3 py-2">
              <Search size={20} className="shrink-0 text-brand-500" aria-hidden="true" />
              <label htmlFor="hero-search" className="sr-only">
                What service do you need?
              </label>
              <input
                id="hero-search"
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="What service do you need?"
                className="w-full bg-transparent text-base text-gray-800 outline-none placeholder:text-gray-400"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-500 px-7 py-3 text-sm font-semibold text-white transition hover:bg-brand-600 sm:py-3.5"
            >
              Search
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </form>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-sm">
            <span className="text-gray-500">Popular:</span>
            {POPULAR.map((item) => (
              <button
                key={item.category}
                type="button"
                onClick={() => onSearch('', item.category)}
                className="rounded-full border border-gray-200 bg-white px-3 py-1 text-xs font-medium text-gray-600 transition hover:border-brand-300 hover:text-brand-600"
              >
                {item.label}
              </button>
            ))}
          </div>

          <dl className="mx-auto mt-10 grid max-w-2xl grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { label: 'Vetted pros', value: '2,400+' },
              { label: 'Average rating', value: '4.9' },
              { label: 'Jobs completed', value: '18k' },
              { label: 'Avg. reply time', value: '< 30m' },
            ].map((stat) => (
              <div key={stat.label}>
                <dt className="text-xs font-medium uppercase tracking-wide text-gray-500">
                  {stat.label}
                </dt>
                <dd className="mt-1 text-xl font-bold text-gray-900 sm:text-2xl">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
              Popular services
            </h2>
            <p className="mt-1 text-gray-600">Whatever needs doing, a neighbour can help.</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('search')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 transition hover:text-brand-700"
          >
            Browse all
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => onSearch('', category.id)}
              className="group flex flex-col items-start rounded-2xl border border-gray-200 bg-white p-5 text-left transition duration-200 hover:-translate-y-1 hover:border-brand-300 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
            >
              <span
                className={`flex h-11 w-11 items-center justify-center rounded-xl ${category.tint} transition group-hover:scale-105`}
              >
                <CategoryIcon name={category.icon} className={`h-5 w-5 ${category.fg}`} />
              </span>
              <span className="mt-4 font-semibold text-gray-900">{category.name}</span>
              <span className="mt-0.5 text-xs text-gray-500">{category.blurb}</span>
              <span className="mt-3 text-xs font-medium text-gray-400">
                {counts[category.id] ?? 0} pros nearby
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="border-y border-gray-100 bg-gray-50 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                Top-rated this week
              </h2>
              <p className="mt-1 text-gray-600">
                Real neighbours, real reviews, consistently great work.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('search')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 transition hover:text-brand-700"
            >
              View all pros
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((provider) => (
              <ProviderCard key={provider.id} provider={provider} onOpen={onOpenProvider} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            How NeighbourHub works
          </h2>
          <p className="mt-2 text-gray-600">Three steps from “I need a hand” to “all sorted”.</p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {STEPS.map((step, index) => (
            <div key={step.title} className="relative rounded-2xl border border-gray-200 bg-white p-6">
              <span className="absolute right-5 top-5 text-3xl font-bold text-gray-100">
                0{index + 1}
              </span>
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-500">
                <step.icon size={22} aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-gray-600">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 overflow-hidden rounded-3xl bg-gray-900 p-8 text-white sm:p-12 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/90">
              <Users size={14} aria-hidden="true" />
              For local professionals
            </span>
            <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
              Turn your skills into a thriving local business.
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-gray-300 sm:text-base">
              Create a free profile, set your own rates and get discovered by neighbours
              who need exactly what you do. No listing fees, no exclusivity.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onBecomePro}
                className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-600 hover:shadow-lg"
              >
                Create your pro profile
                <ArrowRight size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('jobs')}
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Browse job requests
              </button>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { icon: ShieldCheck, label: 'Free to join', body: 'No listing or subscription fees.' },
              { icon: Star, label: 'Build your reputation', body: 'Verified reviews that win repeat work.' },
              { icon: CalendarCheck, label: 'You set availability', body: 'Take bookings that fit your diary.' },
              { icon: BadgeCheck, label: 'Get verified', body: 'Stand out with a trust badge.' },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                <item.icon size={20} className="text-brand-400" aria-hidden="true" />
                <p className="mt-2 text-sm font-semibold">{item.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-gray-400">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

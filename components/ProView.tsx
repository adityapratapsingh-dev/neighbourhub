'use client';

import { BadgeCheck, CalendarCheck, CircleDollarSign, Eye, Star } from 'lucide-react';
import { useState } from 'react';
import { CATEGORIES } from '@/lib/catalog';
import { useMarketplace } from '@/lib/store';
import type { CategoryId } from '@/lib/types';
import { CategoryIcon } from './CategoryIcon';

const inputClass =
  'w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-100';

const BENEFITS = [
  {
    icon: Eye,
    title: 'Get discovered nearby',
    body: 'Your profile appears in local search and category pages the moment you publish.',
  },
  {
    icon: CircleDollarSign,
    title: 'Set your own rates',
    body: 'Choose an hourly rate that reflects your skills. No listing or commission fees.',
  },
  {
    icon: CalendarCheck,
    title: 'Take bookings your way',
    body: 'Accept requests that fit your diary and availability. You stay in control.',
  },
  {
    icon: Star,
    title: 'Build trust with reviews',
    body: 'Collect verified reviews after each job and grow a reputation that wins repeat work.',
  },
];

export function ProView({ onCreated }: { onCreated: (category: CategoryId) => void }) {
  const { addProvider, notify } = useMarketplace();

  const [name, setName] = useState('');
  const [category, setCategory] = useState<CategoryId>('cleaning');
  const [rate, setRate] = useState('');
  const [description, setDescription] = useState('');
  const [skills, setSkills] = useState('');
  const [availableToday, setAvailableToday] = useState(true);
  const [error, setError] = useState('');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setError('');

    if (name.trim().length < 2) {
      setError('Enter the name neighbours should see on your profile.');
      return;
    }
    const amount = Number(rate);
    if (!Number.isFinite(amount) || amount <= 0) {
      setError('Set an hourly rate greater than zero.');
      return;
    }
    if (description.trim().length < 20) {
      setError('Tell neighbours a bit more about your experience (at least 20 characters).');
      return;
    }

    const skillList = skills
      .split(',')
      .map((skill) => skill.trim())
      .filter(Boolean);

    addProvider({
      name,
      category,
      rate: amount,
      description,
      skills: skillList.length > 0 ? skillList : ['General help'],
      availableToday,
    });

    notify('Your pro profile is live. Neighbours can now find you.', 'success');
    onCreated(category);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <p className="text-sm font-medium text-brand-600">For professionals</p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
          Become a NeighbourHub pro
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-gray-600 sm:text-base">
          Join a network of trusted local professionals. Create your free profile, set your
          rates and start receiving booking requests from neighbours today.
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_420px]">
        <div>
          <div className="grid gap-4 sm:grid-cols-2">
            {BENEFITS.map((benefit) => (
              <div
                key={benefit.title}
                className="rounded-2xl border border-gray-200 bg-white p-5"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-500">
                  <benefit.icon size={20} aria-hidden="true" />
                </span>
                <h2 className="mt-3 text-sm font-semibold text-gray-900">{benefit.title}</h2>
                <p className="mt-1 text-xs leading-relaxed text-gray-500">{benefit.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-2xl bg-gray-900 p-6 text-white">
            <div className="flex items-center gap-2 text-brand-400">
              <Star size={16} className="fill-brand-400" aria-hidden="true" />
              <Star size={16} className="fill-brand-400" aria-hidden="true" />
              <Star size={16} className="fill-brand-400" aria-hidden="true" />
              <Star size={16} className="fill-brand-400" aria-hidden="true" />
              <Star size={16} className="fill-brand-400" aria-hidden="true" />
            </div>
            <blockquote className="mt-3 text-sm leading-relaxed text-gray-200">
              “I joined NeighbourHub to fill a few gaps in my week. Within a month I had a
              waiting list of regular clients and I haven&apos;t advertised anywhere else since.”
            </blockquote>
            <p className="mt-3 text-xs font-semibold text-gray-400">
              Sofia A. · Gardener · Member since 2020
            </p>
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-gray-200 bg-white p-5">
            <BadgeCheck size={20} className="mt-0.5 shrink-0 text-sky-500" aria-hidden="true" />
            <p className="text-xs leading-relaxed text-gray-600">
              Profiles created here are stored on this device for the demo. In production,
              identity checks and insurance verification would run before a profile goes live.
            </p>
          </div>
        </div>

        <section className="lg:sticky lg:top-24 lg:self-start">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6"
          >
            <h2 className="text-lg font-bold text-gray-900">Create your profile</h2>
            <p className="mt-1 text-xs text-gray-500">All fields except skills are required.</p>

            <div className="mt-5 space-y-3">
              <div>
                <label htmlFor="pro-name" className="mb-1 block text-xs font-semibold text-gray-600">
                  Display name
                </label>
                <input
                  id="pro-name"
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="e.g. Jamie Rivera"
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="pro-category" className="mb-1 block text-xs font-semibold text-gray-600">
                    Category
                  </label>
                  <select
                    id="pro-category"
                    value={category}
                    onChange={(event) => setCategory(event.target.value as CategoryId)}
                    className={inputClass}
                  >
                    {CATEGORIES.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="pro-rate" className="mb-1 block text-xs font-semibold text-gray-600">
                    Hourly rate ($)
                  </label>
                  <input
                    id="pro-rate"
                    type="number"
                    min={1}
                    step={1}
                    value={rate}
                    onChange={(event) => setRate(event.target.value)}
                    placeholder="35"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="pro-description" className="mb-1 block text-xs font-semibold text-gray-600">
                  About you
                </label>
                <textarea
                  id="pro-description"
                  rows={4}
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  placeholder="Your experience, what you cover and what makes you great to work with."
                  className={`${inputClass} resize-none`}
                />
              </div>

              <div>
                <label htmlFor="pro-skills" className="mb-1 block text-xs font-semibold text-gray-600">
                  Services <span className="font-normal text-gray-400">(comma separated)</span>
                </label>
                <input
                  id="pro-skills"
                  type="text"
                  value={skills}
                  onChange={(event) => setSkills(event.target.value)}
                  placeholder="Deep clean, Move-out, Eco products"
                  className={inputClass}
                />
              </div>

              <label className="flex cursor-pointer items-center gap-2 rounded-lg bg-gray-50 px-3 py-2.5">
                <input
                  type="checkbox"
                  checked={availableToday}
                  onChange={(event) => setAvailableToday(event.target.checked)}
                  className="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500"
                />
                <span className="text-sm font-medium text-gray-700">Available today</span>
              </label>

              {error && (
                <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-600"
              >
                <CategoryIcon
                  name={CATEGORIES.find((item) => item.id === category)?.icon ?? 'sparkles'}
                  className="h-4 w-4"
                />
                Publish my profile
              </button>
              <p className="text-center text-xs text-gray-400">
                Free to join · no listing fees · cancel any time
              </p>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}

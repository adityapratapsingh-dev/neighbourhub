'use client';

import { Briefcase, CheckCircle2, MapPin, Plus, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CATEGORIES, CATEGORY_BY_ID } from '@/lib/catalog';
import { money } from '@/lib/format';
import { useMarketplace } from '@/lib/store';
import type { CategoryId, View } from '@/lib/types';
import { CategoryIcon } from './CategoryIcon';
import { TimeAgo } from './TimeAgo';

const inputClass =
  'w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-100';

export function JobsView({ onNavigate }: { onNavigate: (view: View) => void }) {
  const { jobs, user, addJob, removeJob, notify } = useMarketplace();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<CategoryId>('plumbing');
  const [budget, setBudget] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [filter, setFilter] = useState<'all' | CategoryId>('all');
  const [confirmId, setConfirmId] = useState<string | null>(null);

  const visibleJobs = useMemo(() => {
    const filtered = filter === 'all' ? jobs : jobs.filter((job) => job.category === filter);
    return [...filtered].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  }, [jobs, filter]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setError('');

    if (title.trim().length < 4) {
      setError('Give your job a clear title (at least 4 characters).');
      return;
    }
    const amount = Number(budget);
    if (!Number.isFinite(amount) || amount <= 0) {
      setError('Enter a budget greater than zero.');
      return;
    }
    if (description.trim().length < 10) {
      setError('Add a little more detail so pros can quote accurately.');
      return;
    }

    addJob({
      title,
      category,
      budget: amount,
      description,
      location,
      author: user?.name ?? 'You',
    });
    notify('Job posted. Local pros can now see your request.', 'success');
    setTitle('');
    setBudget('');
    setLocation('');
    setDescription('');
  };

  const handleRemove = (id: string) => {
    removeJob(id);
    setConfirmId(null);
    notify('Job request removed.', 'info');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-brand-600">Community board</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            Job requests
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-gray-500">
            Post what you need and let trusted local pros get in touch. Browsing is free for
            everyone.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('pro')}
          className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
        >
          <Briefcase size={15} aria-hidden="true" />
          I&apos;m a pro
        </button>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[360px_1fr]">
        <section className="lg:sticky lg:top-24 lg:self-start">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
          >
            <h2 className="flex items-center gap-2 text-lg font-bold text-gray-900">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 text-brand-500">
                <Plus size={16} aria-hidden="true" />
              </span>
              Post a job
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              Takes about a minute. You can remove it at any time.
            </p>

            <div className="mt-4 space-y-3">
              <div>
                <label htmlFor="job-title" className="mb-1 block text-xs font-semibold text-gray-600">
                  Job title
                </label>
                <input
                  id="job-title"
                  type="text"
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="e.g. Fix a leaking kitchen tap"
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="job-category" className="mb-1 block text-xs font-semibold text-gray-600">
                    Category
                  </label>
                  <select
                    id="job-category"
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
                  <label htmlFor="job-budget" className="mb-1 block text-xs font-semibold text-gray-600">
                    Budget ($)
                  </label>
                  <input
                    id="job-budget"
                    type="number"
                    min={1}
                    step={1}
                    value={budget}
                    onChange={(event) => setBudget(event.target.value)}
                    placeholder="80"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="job-location" className="mb-1 block text-xs font-semibold text-gray-600">
                  Neighbourhood <span className="font-normal text-gray-400">(optional)</span>
                </label>
                <input
                  id="job-location"
                  type="text"
                  value={location}
                  onChange={(event) => setLocation(event.target.value)}
                  placeholder="e.g. Camden"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="job-description" className="mb-1 block text-xs font-semibold text-gray-600">
                  Details
                </label>
                <textarea
                  id="job-description"
                  rows={4}
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  placeholder="What needs doing, when, and anything a pro should know."
                  className={`${inputClass} resize-none`}
                />
              </div>

              {error && (
                <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full rounded-lg bg-brand-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-600"
              >
                Post job request
              </button>
            </div>
          </form>
        </section>

        <section>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-4">
            <p className="text-sm font-semibold text-gray-700">
              {visibleJobs.length} open {visibleJobs.length === 1 ? 'request' : 'requests'}
            </p>
            <div className="flex items-center gap-2">
              <label htmlFor="job-filter" className="text-sm text-gray-500">
                Filter
              </label>
              <select
                id="job-filter"
                value={filter}
                onChange={(event) => setFilter(event.target.value as 'all' | CategoryId)}
                className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-800 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
              >
                <option value="all">All categories</option>
                {CATEGORIES.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {visibleJobs.length === 0 ? (
            <div className="mt-6 flex flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white px-6 py-16 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-brand-500">
                <Briefcase size={24} aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-lg font-bold text-gray-900">No open requests here</h2>
              <p className="mt-2 max-w-sm text-sm text-gray-500">
                Be the first to post in this category. Your request will appear instantly.
              </p>
              <button
                type="button"
                onClick={() => setFilter('all')}
                className="mt-5 rounded-lg border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
              >
                Show all categories
              </button>
            </div>
          ) : (
            <ul className="mt-4 space-y-3">
              {visibleJobs.map((job) => {
                const meta = CATEGORY_BY_ID[job.category];
                return (
                  <li
                    key={job.id}
                    className="rounded-2xl border border-gray-200 bg-white p-5 transition hover:border-brand-200 hover:shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="font-semibold text-gray-900">{job.title}</h2>
                          {job.mine && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2 py-0.5 text-xs font-semibold text-brand-600">
                              <CheckCircle2 size={12} aria-hidden="true" />
                              Your request
                            </span>
                          )}
                        </div>
                        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full ${meta.tint} px-2 py-1 font-semibold ${meta.fg}`}
                          >
                            <CategoryIcon name={meta.icon} className="h-3.5 w-3.5" />
                            {meta.name}
                          </span>
                          {job.location && (
                            <span className="inline-flex items-center gap-1">
                              <MapPin size={12} aria-hidden="true" />
                              {job.location}
                            </span>
                          )}
                          <span>
                            Posted by {job.author} · <TimeAgo iso={job.createdAt} />
                          </span>
                        </div>
                      </div>
                      <div className="shrink-0 text-right">
                        <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                          Budget
                        </p>
                        <p className="text-xl font-bold text-gray-900">{money(job.budget)}</p>
                      </div>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-gray-600">{job.description}</p>

                    <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3">
                      <span className="text-xs font-medium text-emerald-600">Open for offers</span>
                      {job.mine &&
                        (confirmId === job.id ? (
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleRemove(job.id)}
                              className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-rose-700"
                            >
                              Remove
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmId(null)}
                              className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-700 transition hover:bg-gray-50"
                            >
                              Keep
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmId(job.id)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-600 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
                          >
                            <Trash2 size={13} aria-hidden="true" />
                            Remove
                          </button>
                        ))}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

'use client';

import {
  BadgeCheck,
  CalendarCheck,
  CheckCircle2,
  Clock,
  MapPin,
  ShieldCheck,
  Star,
  UserRound,
} from 'lucide-react';
import { useState } from 'react';
import { CATEGORY_BY_ID } from '@/lib/catalog';
import {
  TIME_SLOTS,
  formatDate,
  formatSlot,
  money,
  todayISO,
  tomorrowISO,
} from '@/lib/format';
import { getProviderReviews } from '@/lib/seed';
import { useMarketplace } from '@/lib/store';
import type { Booking, Provider } from '@/lib/types';
import { Avatar } from './Avatar';
import { CategoryIcon } from './CategoryIcon';
import { Modal } from './Modal';
import { Stars } from './Stars';

const inputClass =
  'w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-100';

export function ProviderModal({
  provider,
  onClose,
  onViewBookings,
}: {
  provider: Provider;
  onClose: () => void;
  onViewBookings: () => void;
}) {
  const { user, signIn, addBooking, notify } = useMarketplace();
  const category = CATEGORY_BY_ID[provider.category];
  const reviews = getProviderReviews(provider);

  const [date, setDate] = useState(tomorrowISO);
  const [time, setTime] = useState('10:00');
  const [note, setNote] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState<Booking | null>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setError('');

    let customerName = user?.name ?? '';
    if (!user) {
      if (!name.trim()) {
        setError('Please enter your name so the pro knows who booked.');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        setError('Please enter a valid email address.');
        return;
      }
      signIn(name, email);
      customerName = name;
    }

    if (!date) {
      setError('Choose a date for your booking.');
      return;
    }

    const booking = addBooking({ provider, date, time, note, customerName });
    setConfirmed(booking);
    notify(`Booking requested with ${provider.name}.`, 'success');
  };

  return (
    <Modal open onClose={onClose} labelledBy="provider-modal-title" wide>
      <div className="border-b border-gray-100 bg-gray-50 p-5 sm:p-6">
        <div className="flex items-start gap-4 pr-8">
          <Avatar name={provider.name} colors={provider.colors} size="lg" />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2
                id="provider-modal-title"
                className="text-xl font-bold tracking-tight text-gray-900 sm:text-2xl"
              >
                {provider.name}
              </h2>
              {provider.verified && (
                <span className="inline-flex items-center gap-1 rounded-full bg-sky-50 px-2 py-0.5 text-xs font-semibold text-sky-700">
                  <BadgeCheck size={13} aria-hidden="true" />
                  Verified
                </span>
              )}
              {provider.availableToday && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Available today
                </span>
              )}
            </div>
            <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-gray-600">
              <span className={`inline-flex items-center gap-1.5 ${category.fg}`}>
                <CategoryIcon name={category.icon} className="h-4 w-4" />
                {category.name}
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin size={13} aria-hidden="true" />
                {provider.distance.toFixed(1)} mi away
              </span>
              {provider.reviewCount > 0 && (
                <span className="inline-flex items-center gap-1.5">
                  <Stars rating={provider.rating} size={14} />
                  <span className="font-semibold text-gray-900">
                    {provider.rating.toFixed(1)}
                  </span>
                  <span className="text-gray-500">({provider.reviewCount} reviews)</span>
                </span>
              )}
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-8 p-5 sm:p-6 md:grid-cols-[1fr_320px]">
        <div className="order-2 space-y-7 md:order-1">
          <section>
            <h3 className="text-sm font-bold uppercase tracking-wide text-gray-400">About</h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-700">{provider.description}</p>
          </section>

          <section>
            <h3 className="text-sm font-bold uppercase tracking-wide text-gray-400">Services</h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {provider.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-gray-200 bg-white px-3 py-1 text-xs font-medium text-gray-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-sm font-bold uppercase tracking-wide text-gray-400">
              Track record
            </h3>
            <dl className="mt-3 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-gray-50 p-3">
                <dt className="text-xs text-gray-500">Jobs completed</dt>
                <dd className="text-lg font-bold text-gray-900">{provider.jobsDone}</dd>
              </div>
              <div className="rounded-xl bg-gray-50 p-3">
                <dt className="text-xs text-gray-500">Member since</dt>
                <dd className="text-lg font-bold text-gray-900">{provider.since}</dd>
              </div>
              <div className="rounded-xl bg-gray-50 p-3">
                <dt className="text-xs text-gray-500">Typical reply</dt>
                <dd className="text-lg font-bold text-gray-900">{provider.responseTime}</dd>
              </div>
              <div className="rounded-xl bg-gray-50 p-3">
                <dt className="text-xs text-gray-500">Hourly rate</dt>
                <dd className="text-lg font-bold text-gray-900">{money(provider.rate)}</dd>
              </div>
            </dl>
          </section>

          <section>
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold uppercase tracking-wide text-gray-400">
                Reviews
              </h3>
              {provider.reviewCount > 0 && (
                <span className="flex items-center gap-1 text-xs font-semibold text-gray-600">
                  <Star size={13} className="fill-amber-400 text-amber-400" aria-hidden="true" />
                  {provider.rating.toFixed(1)} average
                </span>
              )}
            </div>

            {reviews.length > 0 ? (
              <ul className="mt-3 space-y-4">
                {reviews.map((review) => (
                  <li key={review.id} className="rounded-xl border border-gray-100 p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-xs font-semibold text-gray-600">
                          {review.author.slice(0, 1)}
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-gray-900">{review.author}</p>
                          <p className="text-xs text-gray-400">{review.dateLabel}</p>
                        </div>
                      </div>
                      <Stars rating={review.rating} size={13} />
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-gray-600">{review.text}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 rounded-xl border border-dashed border-gray-200 bg-gray-50 p-4 text-sm text-gray-500">
                No reviews yet. Be the first neighbour to book {provider.name.split(' ')[0]}.
              </p>
            )}
          </section>
        </div>

        <aside className="order-1 md:order-2">
          <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:sticky md:top-24">
            {confirmed ? (
              <div className="text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                  <CheckCircle2 size={26} aria-hidden="true" />
                </span>
                <h3 className="mt-3 text-lg font-bold text-gray-900">Booking requested</h3>
                <p className="mt-1 text-sm text-gray-600">
                  {provider.name} will confirm your request shortly. You can manage it in My
                  Bookings.
                </p>
                <div className="mt-4 rounded-xl bg-gray-50 p-3 text-left text-sm">
                  <p className="flex items-center gap-2 text-gray-700">
                    <CalendarCheck size={15} className="text-brand-500" aria-hidden="true" />
                    {formatDate(confirmed.date)}
                  </p>
                  <p className="mt-1 flex items-center gap-2 text-gray-700">
                    <Clock size={15} className="text-brand-500" aria-hidden="true" />
                    {formatSlot(confirmed.time)}
                  </p>
                  <p className="mt-2 text-xs text-gray-500">
                    {money(provider.rate)}/hr · no charge until the job is done
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onViewBookings}
                  className="mt-4 w-full rounded-lg bg-brand-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-600"
                >
                  View my bookings
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-2 w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                >
                  Keep browsing
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="text-2xl font-bold text-gray-900">{money(provider.rate)}</span>
                    <span className="text-sm text-gray-500">/hr</span>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-700">
                    <ShieldCheck size={13} aria-hidden="true" />
                    No upfront payment
                  </span>
                </div>

                <div>
                  <label htmlFor="booking-date" className="mb-1 block text-xs font-semibold text-gray-600">
                    Preferred date
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    min={todayISO()}
                    value={date}
                    onChange={(event) => setDate(event.target.value)}
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label htmlFor="booking-time" className="mb-1 block text-xs font-semibold text-gray-600">
                    Preferred time
                  </label>
                  <select
                    id="booking-time"
                    value={time}
                    onChange={(event) => setTime(event.target.value)}
                    className={inputClass}
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {formatSlot(slot)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="booking-note" className="mb-1 block text-xs font-semibold text-gray-600">
                    What do you need? <span className="font-normal text-gray-400">(optional)</span>
                  </label>
                  <textarea
                    id="booking-note"
                    rows={2}
                    value={note}
                    onChange={(event) => setNote(event.target.value)}
                    placeholder="e.g. Two-bedroom flat, focus on kitchen and bathroom"
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {user ? (
                  <p className="flex items-center gap-2 rounded-xl bg-gray-50 px-3 py-2 text-xs text-gray-600">
                    <UserRound size={14} className="text-brand-500" aria-hidden="true" />
                    Booking as <span className="font-semibold text-gray-900">{user.name}</span>
                  </p>
                ) : (
                  <div className="space-y-2 rounded-xl bg-gray-50 p-3">
                    <p className="text-xs font-semibold text-gray-600">
                      Your details (used for this booking)
                    </p>
                    <input
                      type="text"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="Full name"
                      aria-label="Full name"
                      className={inputClass}
                    />
                    <input
                      type="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="Email address"
                      aria-label="Email address"
                      className={inputClass}
                    />
                  </div>
                )}

                {error && (
                  <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full rounded-lg bg-brand-500 px-4 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-600 hover:shadow-md"
                >
                  Request booking
                </button>
                <p className="text-center text-xs text-gray-400">
                  Free to request · cancel any time before the visit
                </p>
              </form>
            )}
          </div>
        </aside>
      </div>
    </Modal>
  );
}

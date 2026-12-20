'use client';

import { CalendarCheck, CalendarX2, Clock, MapPin, Search, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CATEGORY_BY_ID } from '@/lib/catalog';
import { formatDate, formatSlot, money, todayISO } from '@/lib/format';
import { useMarketplace } from '@/lib/store';
import type { View } from '@/lib/types';
import { Avatar } from './Avatar';

export function BookingsView({ onNavigate }: { onNavigate: (view: View) => void }) {
  const { bookings, providers, hydrated, cancelBooking, notify } = useMarketplace();
  const [confirmId, setConfirmId] = useState<string | null>(null);

  const sorted = useMemo(
    () =>
      [...bookings].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      ),
    [bookings],
  );

  const confirmed = sorted.filter((booking) => booking.status === 'confirmed');
  const nextBooking = useMemo(() => {
    const today = todayISO();
    return [...confirmed]
      .filter((booking) => booking.date >= today)
      .sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`))[0];
  }, [confirmed]);

  const handleCancel = (id: string) => {
    cancelBooking(id);
    setConfirmId(null);
    notify('Booking cancelled. No charge was made.', 'info');
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-brand-600">Your diary</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            My bookings
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Track requests, check visit details and manage your plans.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('search')}
          className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-600"
        >
          <Search size={15} aria-hidden="true" />
          Find a pro
        </button>
      </div>

      {!hydrated ? (
        <div className="mt-8 space-y-3" aria-hidden="true">
          {[0, 1].map((item) => (
            <div key={item} className="h-32 animate-pulse rounded-2xl border border-gray-100 bg-gray-50" />
          ))}
        </div>
      ) : sorted.length === 0 ? (
        <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white px-6 py-20 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-brand-500">
            <CalendarCheck size={24} aria-hidden="true" />
          </span>
          <h2 className="mt-5 text-lg font-bold text-gray-900">No bookings yet</h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-gray-500">
            When you request a booking it will show up here with the date, time and contact
            details. Free to request and free to cancel.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('search')}
            className="mt-6 rounded-lg bg-brand-500 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-600"
          >
            Browse professionals
          </button>
        </div>
      ) : (
        <>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-gray-200 bg-white p-4">
              <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                Upcoming
              </p>
              <p className="mt-1 text-2xl font-bold text-gray-900">{confirmed.length}</p>
            </div>
            <div className="rounded-2xl border border-gray-200 bg-white p-4">
              <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                Next visit
              </p>
              <p className="mt-1 text-sm font-bold text-gray-900">
                {nextBooking ? formatDate(nextBooking.date) : 'Nothing scheduled'}
              </p>
              {nextBooking && (
                <p className="text-xs text-gray-500">{formatSlot(nextBooking.time)}</p>
              )}
            </div>
            <div className="rounded-2xl border border-gray-200 bg-white p-4">
              <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                Total requests
              </p>
              <p className="mt-1 text-2xl font-bold text-gray-900">{sorted.length}</p>
            </div>
          </div>

          <ul className="mt-6 space-y-3">
            {sorted.map((booking) => {
              const provider = providers.find((item) => item.id === booking.providerId);
              const category = CATEGORY_BY_ID[booking.category];
              const isCancelled = booking.status === 'cancelled';

              return (
                <li
                  key={booking.id}
                  className={`rounded-2xl border bg-white p-5 transition ${
                    isCancelled
                      ? 'border-gray-100 opacity-70'
                      : 'border-gray-200 hover:border-brand-200 hover:shadow-sm'
                  }`}
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-3">
                      <Avatar
                        name={booking.providerName}
                        colors={provider?.colors ?? ['#9CA3AF', '#6B7280']}
                      />
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="font-semibold text-gray-900">{booking.providerName}</h2>
                          <span
                            className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                              isCancelled
                                ? 'bg-gray-100 text-gray-500'
                                : 'bg-emerald-50 text-emerald-700'
                            }`}
                          >
                            {isCancelled ? 'Cancelled' : 'Confirmed'}
                          </span>
                        </div>
                        <p className="text-sm text-gray-500">{category.name}</p>
                        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-700">
                          <span className="inline-flex items-center gap-1.5">
                            <CalendarCheck size={14} className="text-brand-500" aria-hidden="true" />
                            {formatDate(booking.date)}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Clock size={14} className="text-brand-500" aria-hidden="true" />
                            {formatSlot(booking.time)}
                          </span>
                          <span className="inline-flex items-center gap-1.5 text-gray-500">
                            <MapPin size={14} aria-hidden="true" />
                            {money(booking.rate)}/hr
                          </span>
                        </div>
                        {booking.note && (
                          <p className="mt-2 rounded-lg bg-gray-50 px-3 py-2 text-sm text-gray-600">
                            “{booking.note}”
                          </p>
                        )}
                        <p className="mt-2 text-xs text-gray-400">
                          Requested by {booking.customerName}
                        </p>
                      </div>
                    </div>

                    {!isCancelled && (
                      <div className="shrink-0 sm:text-right">
                        {confirmId === booking.id ? (
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleCancel(booking.id)}
                              className="rounded-lg bg-rose-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-rose-700"
                            >
                              Yes, cancel
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmId(null)}
                              className="rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-700 transition hover:bg-gray-50"
                            >
                              Keep it
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmId(booking.id)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-600 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
                          >
                            <Trash2 size={13} aria-hidden="true" />
                            Cancel booking
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>

          {confirmed.length === 0 && (
            <div className="mt-4 flex items-center gap-2 rounded-xl bg-gray-50 px-4 py-3 text-sm text-gray-500">
              <CalendarX2 size={16} aria-hidden="true" />
              All bookings are cancelled. Browse pros to book again.
            </div>
          )}
        </>
      )}
    </div>
  );
}

'use client';

import { LogIn, ShieldCheck, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { useMarketplace } from '@/lib/store';
import { Modal } from './Modal';

const inputClass =
  'w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-100';

export function AuthModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { signIn, notify } = useMarketplace();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setError('');

    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    signIn(name, email);
    notify(`Welcome to NeighbourHub, ${name.trim().split(' ')[0]}!`, 'success');
    setName('');
    setEmail('');
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} labelledBy="auth-title">
      <div className="p-6 sm:p-7">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-500">
          <Sparkles size={22} aria-hidden="true" />
        </span>
        <h2 id="auth-title" className="mt-4 text-xl font-bold tracking-tight text-gray-900">
          Welcome to NeighbourHub
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Sign in to manage bookings and job requests. No password needed for this demo.
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-3">
          <div>
            <label htmlFor="auth-name" className="mb-1 block text-xs font-semibold text-gray-600">
              Full name
            </label>
            <input
              id="auth-name"
              type="text"
              autoComplete="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Alex Morgan"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="auth-email" className="mb-1 block text-xs font-semibold text-gray-600">
              Email address
            </label>
            <input
              id="auth-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="alex@example.com"
              className={inputClass}
            />
          </div>

          {error && (
            <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-600"
          >
            <LogIn size={16} aria-hidden="true" />
            Continue
          </button>
        </form>

        <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-gray-400">
          <ShieldCheck size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
          Your details stay on this device. This demo does not send data to a server.
        </p>
      </div>
    </Modal>
  );
}

'use client';

import {
  Briefcase,
  CalendarCheck,
  ChevronDown,
  LogOut,
  Menu,
  Sparkles,
  User as UserIcon,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { initials } from '@/lib/format';
import { useMarketplace } from '@/lib/store';
import type { View } from '@/lib/types';

const NAV_ITEMS: { view: View; label: string }[] = [
  { view: 'home', label: 'Home' },
  { view: 'search', label: 'Browse Services' },
  { view: 'bookings', label: 'My Bookings' },
  { view: 'jobs', label: 'Job Board' },
];

export function Navbar({
  view,
  onNavigate,
  onSignIn,
  onBecomePro,
}: {
  view: View;
  onNavigate: (view: View) => void;
  onSignIn: () => void;
  onBecomePro: () => void;
}) {
  const { user, signOut, notify } = useMarketplace();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const accountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!accountOpen) return;
    const handlePointer = (event: MouseEvent) => {
      if (accountRef.current && !accountRef.current.contains(event.target as Node)) {
        setAccountOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointer);
    return () => document.removeEventListener('mousedown', handlePointer);
  }, [accountOpen]);

  const go = (next: View) => {
    onNavigate(next);
    setMobileOpen(false);
    setAccountOpen(false);
  };

  const handleSignOut = () => {
    signOut();
    setAccountOpen(false);
    setMobileOpen(false);
    notify('Signed out. See you soon!', 'info');
    onNavigate('home');
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-white/95 backdrop-blur transition-shadow ${
        scrolled ? 'border-transparent shadow-sm' : 'border-gray-100'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-20 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <button
            type="button"
            onClick={() => go('home')}
            className="flex items-center gap-2 rounded-lg text-xl font-bold tracking-tight text-brand-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 sm:text-2xl"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500 text-white shadow-sm">
              <Sparkles size={18} aria-hidden="true" />
            </span>
            <span className="max-[380px]:hidden">NeighbourHub</span>
          </button>

          <div className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.view}
                type="button"
                onClick={() => go(item.view)}
                aria-current={view === item.view ? 'page' : undefined}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                  view === item.view
                    ? 'bg-brand-50 text-brand-600'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onBecomePro}
            className="hidden rounded-lg px-3 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-50 hover:text-gray-900 sm:block"
          >
            Become a Pro
          </button>

          {user ? (
            <div className="relative" ref={accountRef}>
              <button
                type="button"
                onClick={() => setAccountOpen((open) => !open)}
                aria-expanded={accountOpen}
                aria-haspopup="menu"
                className="flex items-center gap-2 rounded-full border border-gray-200 py-1 pl-1 pr-2.5 transition hover:border-gray-300 hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-500 text-xs font-semibold text-white">
                  {initials(user.name)}
                </span>
                <span className="hidden max-w-[8rem] truncate text-sm font-medium text-gray-700 sm:block">
                  {user.name.split(' ')[0]}
                </span>
                <ChevronDown size={14} className="text-gray-400" aria-hidden="true" />
              </button>

              {accountOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-64 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg nh-pop-in"
                >
                  <div className="border-b border-gray-100 px-4 py-3">
                    <p className="truncate text-sm font-semibold text-gray-900">{user.name}</p>
                    <p className="truncate text-xs text-gray-500">{user.email}</p>
                  </div>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => go('bookings')}
                    className="flex w-full items-center gap-3 px-4 py-3 text-sm text-gray-700 transition hover:bg-gray-50"
                  >
                    <CalendarCheck size={16} className="text-gray-400" aria-hidden="true" />
                    My bookings
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => go('jobs')}
                    className="flex w-full items-center gap-3 px-4 py-3 text-sm text-gray-700 transition hover:bg-gray-50"
                  >
                    <Briefcase size={16} className="text-gray-400" aria-hidden="true" />
                    My job requests
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={handleSignOut}
                    className="flex w-full items-center gap-3 border-t border-gray-100 px-4 py-3 text-sm text-gray-700 transition hover:bg-gray-50"
                  >
                    <LogOut size={16} className="text-gray-400" aria-hidden="true" />
                    Sign out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <button
                type="button"
                onClick={onSignIn}
                className="hidden rounded-lg px-3 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-50 hover:text-gray-900 sm:block"
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={onSignIn}
                className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-600 hover:shadow-md sm:px-5 sm:py-2.5"
              >
                Get Started
              </button>
            </>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="rounded-lg p-2 text-gray-600 transition hover:bg-gray-50 md:hidden"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="border-t border-gray-100 bg-white px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.view}
                type="button"
                onClick={() => go(item.view)}
                className={`flex items-center justify-between rounded-lg px-3 py-3 text-left text-sm font-medium transition ${
                  view === item.view
                    ? 'bg-brand-50 text-brand-600'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBecomePro();
              }}
              className="flex items-center gap-2 rounded-lg px-3 py-3 text-left text-sm font-medium text-gray-700 transition hover:bg-gray-50"
            >
              <UserIcon size={16} className="text-gray-400" aria-hidden="true" />
              Become a Pro
            </button>
            {!user && (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onSignIn();
                }}
                className="mt-1 rounded-lg border border-gray-200 px-3 py-3 text-left text-sm font-semibold text-gray-800 transition hover:bg-gray-50"
              >
                Sign in
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

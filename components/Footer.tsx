'use client';

import { Sparkles } from 'lucide-react';
import type { View } from '@/lib/types';
import type { InfoTopic } from './InfoModal';

export function Footer({
  onNavigate,
  onInfo,
}: {
  onNavigate: (view: View) => void;
  onInfo: (topic: InfoTopic) => void;
}) {
  return (
    <footer className="mt-auto w-full border-t border-gray-100 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <div className="flex items-center gap-2 text-lg font-bold tracking-tight text-brand-500">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500 text-white">
                <Sparkles size={15} aria-hidden="true" />
              </span>
              NeighbourHub
            </div>
            <p className="mt-3 text-sm leading-relaxed text-gray-500">
              The local marketplace for trusted help, just around the corner.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 text-sm sm:grid-cols-3">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400">
                Explore
              </h2>
              <ul className="mt-3 space-y-2">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('search')}
                    className="text-gray-600 transition hover:text-brand-600"
                  >
                    Browse services
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('jobs')}
                    className="text-gray-600 transition hover:text-brand-600"
                  >
                    Job board
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('bookings')}
                    className="text-gray-600 transition hover:text-brand-600"
                  >
                    My bookings
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400">
                Professionals
              </h2>
              <ul className="mt-3 space-y-2">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('pro')}
                    className="text-gray-600 transition hover:text-brand-600"
                  >
                    Become a pro
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onInfo('help')}
                    className="text-gray-600 transition hover:text-brand-600"
                  >
                    Help centre
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400">
                Legal
              </h2>
              <ul className="mt-3 space-y-2">
                <li>
                  <button
                    type="button"
                    onClick={() => onInfo('terms')}
                    className="text-gray-600 transition hover:text-brand-600"
                  >
                    Terms of service
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onInfo('privacy')}
                    className="text-gray-600 transition hover:text-brand-600"
                  >
                    Privacy policy
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-gray-100 pt-6 text-xs text-gray-400 sm:flex-row">
          <p>© {new Date().getFullYear()} NeighbourHub. All rights reserved.</p>
          <p>Built as a local marketplace demo. Data stays in your browser.</p>
        </div>
      </div>
    </footer>
  );
}

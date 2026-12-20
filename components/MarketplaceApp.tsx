'use client';

import { useEffect, useState } from 'react';
import { useMarketplace } from '@/lib/store';
import type { CategoryId, Provider, SortKey, View } from '@/lib/types';
import { AuthModal } from './AuthModal';
import { BookingsView } from './BookingsView';
import { Footer } from './Footer';
import { HomeView } from './HomeView';
import { InfoModal, type InfoTopic } from './InfoModal';
import { JobsView } from './JobsView';
import { Navbar } from './Navbar';
import { ProView } from './ProView';
import { ProviderModal } from './ProviderModal';
import { PRICE_MAX, SearchView } from './SearchView';
import { ToastViewport } from './ToastViewport';

export function MarketplaceApp() {
  const { providers, toasts, dismissToast } = useMarketplace();

  const [view, setView] = useState<View>('home');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryId | null>(null);
  const [maxPrice, setMaxPrice] = useState(PRICE_MAX);
  const [minRating, setMinRating] = useState(0);
  const [availableOnly, setAvailableOnly] = useState(false);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [sort, setSort] = useState<SortKey>('popular');
  const [selected, setSelected] = useState<Provider | null>(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [infoTopic, setInfoTopic] = useState<InfoTopic | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [view]);

  const resetFilters = () => {
    setQuery('');
    setCategory(null);
    setMaxPrice(PRICE_MAX);
    setMinRating(0);
    setAvailableOnly(false);
    setVerifiedOnly(false);
    setSort('popular');
  };

  const navigate = (next: View) => {
    setView(next);
  };

  const startSearch = (nextQuery: string, nextCategory: CategoryId | null) => {
    setQuery(nextQuery);
    setCategory(nextCategory);
    setMaxPrice(PRICE_MAX);
    setMinRating(0);
    setAvailableOnly(false);
    setVerifiedOnly(false);
    setSort('popular');
    navigate('search');
  };

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar
        view={view}
        onNavigate={navigate}
        onSignIn={() => setAuthOpen(true)}
        onBecomePro={() => navigate('pro')}
      />

      <main className="flex-1">
        {view === 'home' && (
          <HomeView
            providers={providers}
            onSearch={startSearch}
            onOpenProvider={setSelected}
            onNavigate={navigate}
            onBecomePro={() => navigate('pro')}
          />
        )}

        {view === 'search' && (
          <SearchView
            providers={providers}
            query={query}
            setQuery={setQuery}
            category={category}
            setCategory={setCategory}
            maxPrice={maxPrice}
            setMaxPrice={setMaxPrice}
            minRating={minRating}
            setMinRating={setMinRating}
            availableOnly={availableOnly}
            setAvailableOnly={setAvailableOnly}
            verifiedOnly={verifiedOnly}
            setVerifiedOnly={setVerifiedOnly}
            sort={sort}
            setSort={setSort}
            onOpenProvider={setSelected}
            onNavigate={navigate}
            onReset={resetFilters}
          />
        )}

        {view === 'bookings' && <BookingsView onNavigate={navigate} />}

        {view === 'jobs' && <JobsView onNavigate={navigate} />}

        {view === 'pro' && (
          <ProView
            onCreated={(nextCategory) => startSearch('', nextCategory)}
          />
        )}
      </main>

      <Footer onNavigate={navigate} onInfo={setInfoTopic} />

      {selected && (
        <ProviderModal
          key={selected.id}
          provider={selected}
          onClose={() => setSelected(null)}
          onViewBookings={() => {
            setSelected(null);
            navigate('bookings');
          }}
        />
      )}

      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
      <InfoModal topic={infoTopic} onClose={() => setInfoTopic(null)} />
      <ToastViewport toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}

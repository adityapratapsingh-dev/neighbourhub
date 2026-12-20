'use client';

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { uid } from './format';
import { SEED_JOBS, SEED_PROVIDERS } from './seed';
import { useHydrated, usePersistentState } from './use-persistent-state';
import type {
  Booking,
  CategoryId,
  Job,
  Provider,
  Toast,
  ToastTone,
  User,
} from './types';

const STORAGE_KEYS = {
  user: 'neighbourhub:user',
  providers: 'neighbourhub:providers',
  bookings: 'neighbourhub:bookings',
  jobs: 'neighbourhub:jobs',
} as const;

const EMPTY_PROVIDERS: Provider[] = [];
const EMPTY_BOOKINGS: Booking[] = [];
const EMPTY_JOBS: Job[] = [];

const NEW_PROVIDER_COLORS: [string, string][] = [
  ['#FF5722', '#FF8A65'],
  ['#0EA5E9', '#38BDF8'],
  ['#8B5CF6', '#A78BFA'],
  ['#10B981', '#34D399'],
  ['#F59E0B', '#FBBF24'],
  ['#EC4899', '#F472B6'],
];

export interface NewProviderInput {
  name: string;
  category: CategoryId;
  rate: number;
  description: string;
  skills: string[];
  availableToday: boolean;
}

export interface NewBookingInput {
  provider: Provider;
  date: string;
  time: string;
  note: string;
  customerName: string;
}

export interface NewJobInput {
  title: string;
  category: CategoryId;
  budget: number;
  description: string;
  location: string;
  author: string;
}

interface MarketplaceContextValue {
  hydrated: boolean;
  user: User | null;
  providers: Provider[];
  bookings: Booking[];
  jobs: Job[];
  toasts: Toast[];
  signIn: (name: string, email: string) => void;
  signOut: () => void;
  addProvider: (input: NewProviderInput) => Provider;
  addBooking: (input: NewBookingInput) => Booking;
  cancelBooking: (id: string) => void;
  addJob: (input: NewJobInput) => Job;
  removeJob: (id: string) => void;
  notify: (message: string, tone?: ToastTone) => void;
  dismissToast: (id: string) => void;
}

const MarketplaceContext = createContext<MarketplaceContextValue | null>(null);

export function MarketplaceProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = usePersistentState<User | null>(STORAGE_KEYS.user, null);
  const [customProviders, setCustomProviders] = usePersistentState<Provider[]>(
    STORAGE_KEYS.providers,
    EMPTY_PROVIDERS,
  );
  const [bookings, setBookings] = usePersistentState<Booking[]>(
    STORAGE_KEYS.bookings,
    EMPTY_BOOKINGS,
  );
  const [userJobs, setUserJobs] = usePersistentState<Job[]>(
    STORAGE_KEYS.jobs,
    EMPTY_JOBS,
  );
  const [toasts, setToasts] = useState<Toast[]>([]);

  const hydrated = useHydrated();

  const providers = useMemo(
    () => [...customProviders, ...SEED_PROVIDERS],
    [customProviders],
  );

  const jobs = useMemo(() => [...userJobs, ...SEED_JOBS], [userJobs]);

  const signIn = useCallback((name: string, email: string) => {
    setUser({ name: name.trim(), email: email.trim() });
  }, [setUser]);

  const signOut = useCallback(() => {
    setUser(null);
  }, [setUser]);

  const notify = useCallback((message: string, tone: ToastTone = 'success') => {
    setToasts((current) => [...current, { id: uid(), message, tone }].slice(-3));
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const addProvider = useCallback(
    (input: NewProviderInput) => {
      const colors =
        NEW_PROVIDER_COLORS[customProviders.length % NEW_PROVIDER_COLORS.length];
      const provider: Provider = {
        id: `pro-${uid()}`,
        name: input.name.trim(),
        category: input.category,
        rate: Math.max(1, Math.round(input.rate)),
        rating: 0,
        reviewCount: 0,
        description: input.description.trim(),
        distance: 0.5,
        verified: false,
        availableToday: input.availableToday,
        responseTime: 'New pro',
        skills: input.skills.filter(Boolean).slice(0, 6),
        jobsDone: 0,
        since: new Date().getFullYear(),
        colors,
        custom: true,
      };
      setCustomProviders((current) => [provider, ...current]);
      return provider;
    },
    [customProviders.length, setCustomProviders],
  );

  const addBooking = useCallback(
    (input: NewBookingInput) => {
      const booking: Booking = {
        id: uid(),
        providerId: input.provider.id,
        providerName: input.provider.name,
        category: input.provider.category,
        rate: input.provider.rate,
        date: input.date,
        time: input.time,
        note: input.note.trim(),
        createdAt: new Date().toISOString(),
        status: 'confirmed',
        customerName: input.customerName.trim(),
      };
      setBookings((current) => [booking, ...current]);
      return booking;
    },
    [setBookings],
  );

  const cancelBooking = useCallback(
    (id: string) => {
      setBookings((current) =>
        current.map((booking) =>
          booking.id === id ? { ...booking, status: 'cancelled' as const } : booking,
        ),
      );
    },
    [setBookings],
  );

  const addJob = useCallback(
    (input: NewJobInput) => {
      const job: Job = {
        id: uid(),
        title: input.title.trim(),
        category: input.category,
        budget: Math.max(1, Math.round(input.budget)),
        description: input.description.trim(),
        location: input.location.trim() || 'Nearby',
        createdAt: new Date().toISOString(),
        author: input.author.trim() || 'You',
        mine: true,
        status: 'open',
      };
      setUserJobs((current) => [job, ...current]);
      return job;
    },
    [setUserJobs],
  );

  const removeJob = useCallback(
    (id: string) => {
      setUserJobs((current) => current.filter((job) => job.id !== id));
    },
    [setUserJobs],
  );

  const value: MarketplaceContextValue = {
    hydrated,
    user,
    providers,
    bookings,
    jobs,
    toasts,
    signIn,
    signOut,
    addProvider,
    addBooking,
    cancelBooking,
    addJob,
    removeJob,
    notify,
    dismissToast,
  };

  return (
    <MarketplaceContext.Provider value={value}>{children}</MarketplaceContext.Provider>
  );
}

export function useMarketplace(): MarketplaceContextValue {
  const context = useContext(MarketplaceContext);
  if (!context) {
    throw new Error('useMarketplace must be used inside a MarketplaceProvider');
  }
  return context;
}

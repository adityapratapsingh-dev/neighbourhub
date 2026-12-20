export type CategoryId =
  | 'cleaning'
  | 'plumbing'
  | 'electrical'
  | 'tutoring'
  | 'handyman'
  | 'gardening'
  | 'moving'
  | 'petcare';

export type IconName =
  | 'sparkles'
  | 'wrench'
  | 'zap'
  | 'graduation'
  | 'hammer'
  | 'leaf'
  | 'truck'
  | 'paw';

export interface Provider {
  id: string;
  name: string;
  category: CategoryId;
  rate: number;
  rating: number;
  reviewCount: number;
  description: string;
  distance: number;
  verified: boolean;
  availableToday: boolean;
  responseTime: string;
  skills: string[];
  jobsDone: number;
  since: number;
  colors: [string, string];
  custom?: boolean;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  dateLabel: string;
  text: string;
}

export interface Job {
  id: string;
  title: string;
  category: CategoryId;
  budget: number;
  description: string;
  location: string;
  createdAt: string;
  author: string;
  mine?: boolean;
  status: 'open' | 'closed';
}

export interface Booking {
  id: string;
  providerId: string;
  providerName: string;
  category: CategoryId;
  rate: number;
  date: string;
  time: string;
  note: string;
  createdAt: string;
  status: 'confirmed' | 'cancelled';
  customerName: string;
}

export interface User {
  name: string;
  email: string;
}

export type SortKey = 'popular' | 'rating' | 'price-low' | 'price-high' | 'distance';

export type ToastTone = 'success' | 'error' | 'info';

export interface Toast {
  id: string;
  message: string;
  tone: ToastTone;
}

export type View = 'home' | 'search' | 'bookings' | 'jobs' | 'pro';

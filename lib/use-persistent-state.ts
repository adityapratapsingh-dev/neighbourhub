'use client';

import { useCallback, useSyncExternalStore } from 'react';

const listeners = new Map<string, Set<() => void>>();
const snapshots = new Map<string, { raw: string | null; value: unknown }>();

function emit(key: string) {
  listeners.get(key)?.forEach((listener) => listener());
}

function subscribe(key: string, listener: () => void) {
  let set = listeners.get(key);
  if (!set) {
    set = new Set();
    listeners.set(key, set);
  }
  set.add(listener);

  const handleStorage = (event: StorageEvent) => {
    if (event.key !== key) return;
    snapshots.delete(key);
    listener();
  };
  window.addEventListener('storage', handleStorage);

  return () => {
    set.delete(listener);
    window.removeEventListener('storage', handleStorage);
  };
}

function getSnapshot<T>(key: string, initial: T): T {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(key);
  } catch {
    return initial;
  }

  const cached = snapshots.get(key);
  if (cached && cached.raw === raw) return cached.value as T;

  let value = initial;
  if (raw !== null) {
    try {
      value = JSON.parse(raw) as T;
    } catch {
      value = initial;
    }
  }

  snapshots.set(key, { raw, value });
  return value;
}

const subscribeToHydration = () => () => {};
const getHydrated = () => true;
const getServerHydrated = () => false;

export function useHydrated(): boolean {
  return useSyncExternalStore(subscribeToHydration, getHydrated, getServerHydrated);
}

export function usePersistentState<T>(key: string, initial: T) {
  const value = useSyncExternalStore(
    useCallback((listener: () => void) => subscribe(key, listener), [key]),
    useCallback(() => getSnapshot(key, initial), [key, initial]),
    useCallback(() => initial, [initial]),
  );

  const setValue = useCallback(
    (update: T | ((current: T) => T)) => {
      const current = getSnapshot(key, initial);
      const next =
        typeof update === 'function'
          ? (update as (current: T) => T)(current)
          : update;

      const serialized = JSON.stringify(next);
      try {
        window.localStorage.setItem(key, serialized);
      } catch {
        // Storage may be full or blocked; keep the value in memory for this session.
      }

      let raw: string | null = null;
      try {
        raw = window.localStorage.getItem(key);
      } catch {
        raw = null;
      }
      snapshots.set(key, { raw, value: next });
      emit(key);
    },
    [key, initial],
  );

  return [value, setValue] as const;
}

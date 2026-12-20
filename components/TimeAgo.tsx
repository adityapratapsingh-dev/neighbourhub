'use client';

import { relativeTime } from '@/lib/format';

export function TimeAgo({ iso, className }: { iso: string; className?: string }) {
  return (
    <span className={className} suppressHydrationWarning>
      {relativeTime(iso)}
    </span>
  );
}

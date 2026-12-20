'use client';

import { MarketplaceApp } from '@/components/MarketplaceApp';
import { MarketplaceProvider } from '@/lib/store';

export default function Page() {
  return (
    <MarketplaceProvider>
      <MarketplaceApp />
    </MarketplaceProvider>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { Providers } from './providers';

export function ClientProviders({ children }: { children: React.ReactNode }) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return <>{children}</>;
  }

  return <Providers>{children}</Providers>;
}


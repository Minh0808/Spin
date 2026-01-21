'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Provider, useSelector } from 'react-redux';
import type { RootState } from '../redux/store';
import { store } from '../redux/store';

function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  const accessToken = useSelector(
    (state: RootState) => state.auth.token
  );

  useEffect(() => {
    if (!accessToken && pathname !== '/login') {
      router.replace('/login');
    }

    if (accessToken && pathname === '/login') {
      router.replace('/');
    }
  }, [accessToken, pathname, router]);

  return <>{children}</>;
}

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <AuthGuard>{children}</AuthGuard>
    </Provider>
  );
}

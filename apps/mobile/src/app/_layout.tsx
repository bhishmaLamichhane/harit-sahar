import { Slot, useRouter, useSegments } from 'expo-router';
import { useEffect } from 'react';
import * as SecureStore from 'expo-secure-store';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    (async () => {
      const token = await SecureStore.getItemAsync('accessToken');
      const inAuthGroup = segments[0] === '(auth)';
      if (!token && !inAuthGroup) router.replace('/(auth)/login');
      if (token && inAuthGroup) router.replace('/(tabs)');
    })();
  }, [segments]);

  return <>{children}</>;
}

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthGuard>
        <Slot />
      </AuthGuard>
    </QueryClientProvider>
  );
}

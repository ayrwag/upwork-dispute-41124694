import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export const useSessionManagement = (checkTokenAndLogout: () => void) => {
  const router = useRouter();

  useEffect(() => {
    checkTokenAndLogout();

    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === 'auth-event' && event.newValue) {
        try {
          const data = JSON.parse(event.newValue);
          if (data.type === 'expired') {
            router.push('/sessionexpired');
          } else if (data.type === 'logout') {
            router.push('/sunset');
          }
        } catch {
          // ignore parse errors
        }
      }
    };

    const handleLocal = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail?.type === 'expired') {
        router.push('/sessionexpired');
      } else if (detail?.type === 'logout') {
        router.push('/sunset');
      }
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('auth-event-local', handleLocal as EventListener);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('auth-event-local', handleLocal as EventListener);
    };
  }, [checkTokenAndLogout, router]);
};

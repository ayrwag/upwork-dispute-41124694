import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export const useSessionManagement = (checkTokenAndLogout: () => void) => {
  const router = useRouter();

  useEffect(() => {
    checkTokenAndLogout();

    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === 'logout-event') {
        router.push('/sunset');
      }
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [checkTokenAndLogout, router]);
};

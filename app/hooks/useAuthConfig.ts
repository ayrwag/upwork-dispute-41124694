// useAuthConfig.ts
import { useUserStore } from '../store/userStore';

export const useAuthConfig = (): string => {
  const token = useUserStore((state) => state.user?.token);

  if (!token) {
    return 'invalid token';
  }

  return token;
};

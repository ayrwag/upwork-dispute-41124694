// useAuthConfig.ts
import { useUserStore } from '../store/userStore';

export interface AuthConfig {
  headers: {
    Authorization: string;
  };
}

export const useAuthConfig = (): AuthConfig | null => {
  const token = useUserStore((state) => state.user?.token);

  if (!token) {
    console.error('No token provided (DOP)');
    return null; // Explicitly return null if no token is available
  }

  const config: AuthConfig = { // Explicitly declare config as AuthConfig for clarity and type-checking
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  return config;
};

// app/hooks/withAuth.tsx
'use client';
import React, { useEffect, useState, ComponentType } from 'react';
import { useUserStore } from '../store/userStore';
import useServerLogout from '../hooks/useServerLogout';

const withAuth = <P extends object>(WrappedComponent: ComponentType<P>): React.FC<P> => {
  const ComponentWithAuth: React.FC<P> = (props) => {
    const isTokenExpired = useUserStore((state) => state.isTokenExpired);
    const logout = useUserStore((state) => state.logout);
    const [isMounted, setIsMounted] = useState(false);
    const user = useUserStore((state) => state.user);
    const serverLogout = useServerLogout();

    useEffect(() => {
      setIsMounted(true);
    }, []);

    useEffect(() => {
      if (isMounted) {
        if (isTokenExpired()) {
          const token = user?.token || '';
          if (token) {
            serverLogout(token);
          }
          logout();
          window.location.href = '/sessionexpired';
        }
      }
    }, [isMounted, isTokenExpired, logout, serverLogout, user?.token]);

    if (!isMounted) {
      return null; // or a loading spinner
    }

    return <WrappedComponent {...(props as P)} />;
  };

  // Set display name for debugging purposes
  ComponentWithAuth.displayName = `withAuth(${WrappedComponent.displayName || WrappedComponent.name || 'Component'})`;

  return ComponentWithAuth;
};

export default withAuth;

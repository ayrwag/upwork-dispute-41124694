import React, { useEffect, useState, ComponentType } from 'react';
import { useUserStore } from '../store/userStore';

const withAuth = <P extends object>(WrappedComponent: ComponentType<P>) => {
  const ComponentWithAuth: React.FC<P> = (props) => {
    const isTokenExpired = useUserStore((state) => state.isTokenExpired);
    const logout = useUserStore((state) => state.logout);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
      setIsMounted(true);
    }, []);

    useEffect(() => {
      if (isMounted) {
        if (isTokenExpired()) {
          logout();
          window.location.href = '/login';
        }
      }
    }, [isMounted, isTokenExpired, logout]);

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

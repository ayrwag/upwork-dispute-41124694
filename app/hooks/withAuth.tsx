// app/hooks/withAuth.tsx
'use client';
import React, { useEffect, useState, ComponentType } from 'react';
import { useRouter } from 'next/navigation';
import { useUserStore } from '../store/userStore';
import useServerLogout from '../hooks/useServerLogout';
import AALayout from '../components/AALayout';
import { BreadcrumbComponent } from '../components/BreadcrumbComponent';
import styles from '../components/AALayout.module.css';

const withAuth = <P extends object>(WrappedComponent: ComponentType<P>): React.FC<P> => {
  const ComponentWithAuth: React.FC<P> = (props) => {
    const isTokenExpired = useUserStore((state) => state.isTokenExpired);
    const logout = useUserStore((state) => state.logout);
    const expireSession = useUserStore((state) => state.expireSession);
    const [isMounted, setIsMounted] = useState(false);
    const [authState, setAuthState] = useState<'checking' | 'valid' | 'invalid' | 'redirecting'>('checking');
    const user = useUserStore((state) => state.user);
    const serverLogout = useServerLogout();
    const router = useRouter();

    useEffect(() => {
      setIsMounted(true);
    }, []);

    useEffect(() => {
      if (isMounted) {
        if (isTokenExpired()) {
          setAuthState('invalid');
          const token = user?.token || '';
          if (token) {
            serverLogout(token);
          }
          expireSession();
          setAuthState('redirecting');
          return;
        } else {
          setAuthState('valid');
        }
      }
    }, [isMounted, isTokenExpired, logout, expireSession, serverLogout, user?.token, router]);

    // Show auth status loading states
    if (!isMounted || authState === 'checking' || authState === 'invalid' || authState === 'redirecting') {
      const isRedirecting = authState === 'invalid' || authState === 'redirecting';
      const statusText = isRedirecting ? 'Session Expired...' : 'Loading...';
      
      return (
        <AALayout>
          <BreadcrumbComponent location={statusText} />
          <div className={styles.contentContainer}>
            <div className={styles.content}>
              <p>&nbsp;</p>
            </div>
          </div>
        </AALayout>
      );
    }

    // Only render the wrapped component if auth is valid
    if (authState === 'valid') {
      return <WrappedComponent {...(props as P)} />;
    }

    return null;
  };

  // Set display name for debugging purposes
  ComponentWithAuth.displayName = `withAuth(${WrappedComponent.displayName || WrappedComponent.name || 'Component'})`;

  return ComponentWithAuth;
};

export default withAuth;

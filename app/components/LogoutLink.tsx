import React from 'react';
import { useRouter } from 'next/navigation';
import { useUserStore } from '../store/userStore';
import useServerLogout from '../hooks/useServerLogout';

interface LogoutLinkProps {
  className?: string;
}

const LogoutLink: React.FC<LogoutLinkProps> = ({ className }) => {
  const logout = useUserStore((state) => state.logout);
  const router = useRouter();
  const serverLogout = useServerLogout();
  const user = useUserStore((state) => state.user);

  const handleLogout = async (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    e.preventDefault();
    const token = user?.token || '';
    console.log('LogoutLink Logging out:', token);
    if (token) {
      serverLogout(token);
    }
    logout();
    router.push('/');
  };

  return (
    <a href="/logout" onClick={handleLogout} className={className}>Log Out</a>
  );
};

export default LogoutLink;

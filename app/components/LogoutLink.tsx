import React from 'react';
import { useRouter } from 'next/navigation';
import { useUserStore } from '../store/userStore';

interface LogoutLinkProps {
  className?: string;
}

const LogoutLink: React.FC<LogoutLinkProps> = ({ className }) => {
  const logout = useUserStore((state) => state.logout);
  const router = useRouter();

  const handleLogout = async (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    e.preventDefault();
    logout();
    router.push('/');
  };

  return (
    <a href="/logout" onClick={handleLogout} className={className}>Log Out</a>
  );
};

export default LogoutLink;

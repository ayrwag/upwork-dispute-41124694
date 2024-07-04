'use client';
import React from 'react';
import { Button, Dialog } from '@radix-ui/themes';
import AccountModal from './AccountModal';
import Image from 'next/image';
import AccountImg from 'public/icons/avatar_cloud.svg';

const LoginOrSignup: React.FC = () => {
  const [modalFace, setModalFace] = React.useState<string>('signup');

  const handleOpenSignup = () => {
    setModalFace('signup');
  };
  
  return (
    <>
      <Dialog.Root>
        <Dialog.Trigger>
          <Button
            style={{ color: '#e4dfdf', cursor: 'pointer' }}
            variant="ghost"
            size="3"
            className="text-white responsive-text-sm font-noto"
          >
            Sign up
          </Button>
        </Dialog.Trigger>
        <AccountModal startingFace='signup'/>
      </Dialog.Root>
      <div className="mx-3 responsive-text-sm"> | </div>
      <Dialog.Root>
        <Dialog.Trigger>
          <Button
            style={{ color: 'white', cursor: 'pointer' }}
            variant="ghost"
            size="3"
            className="text-white responsive-text-sm font-noto"
          >
            Login
          </Button>
        </Dialog.Trigger>
        <AccountModal startingFace='login'/>
      </Dialog.Root>
      <Image
        src={AccountImg}
        alt="account placeholder image"
        style={{ width: '2.5vw', marginLeft: '1vw' }}
      />
    </>
  );
};

export default LoginOrSignup;

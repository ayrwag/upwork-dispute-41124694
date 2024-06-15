'use client';
import React from 'react';
import { Button, Dialog } from '@radix-ui/themes';
import LoginModal from './LoginModal';
import SignupModal from './SignupModal';
import Image from 'next/image';
import AccountImg from 'public/icons/avatar_cloud.svg';

const LoginOrSignup = () => (
  <>
    <Dialog.Root>
      <Dialog.Trigger>
        <Button
          style={{ color: 'white', cursor: 'pointer' }}
          variant="ghost"
          size="3"
          className="text-white responsive-text-sm font-noto"
        >
          Sign up
        </Button>
      </Dialog.Trigger>
      <SignupModal />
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
      <LoginModal />
    </Dialog.Root>
    <Image
      src={AccountImg}
      alt="account placeholder image"
      style={{ width: '2.5vw', marginLeft: '1vw' }}
    />
  </>
);

export default LoginOrSignup;

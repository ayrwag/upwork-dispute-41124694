'use client';
import React from 'react';
import { Button, Dialog } from '@radix-ui/themes';
import LoginModal from './LoginModal';

const LoginOrSignup = () => (
  <>
    <Button
      variant="ghost"
      size="3"
      style={{ color: 'white', cursor: 'pointer' }}
      className="cursor-pointer responsive-text-sm font-noto"
    >
      Sign up
    </Button>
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
  </>
);

export default LoginOrSignup;

'use client';
import React from 'react';
import { Button, Dialog } from '@radix-ui/themes';
import AccountModal from './AccountModal';
import styles from './CustomButton.module.css';

const LoginButton: React.FC = () => {
  return (
    <Dialog.Root>
      <Dialog.Trigger>
        <Button className={ styles.actionButton }>
          Log In
        </Button>
      </Dialog.Trigger>
      <AccountModal startingFace='login'/>
    </Dialog.Root>
  );
};

export default LoginButton;

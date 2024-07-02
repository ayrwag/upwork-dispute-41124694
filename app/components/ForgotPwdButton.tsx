'use client';
import React from 'react';
import { Button, Dialog } from '@radix-ui/themes';
import AccountModal from './AccountModal';
import styles from './CustomButton.module.css';

const ForgotPasswordButton: React.FC = () => {
  const [modalFace, setModalFace] = React.useState<string>('forgotpassword');

  const handleOpenSignup = () => {
    setModalFace('forgotpassword');
  };
  
  return (
    <Dialog.Root>
      <Dialog.Trigger>
        <Button className={ styles.actionButton }>
          Forgot Password
        </Button>
      </Dialog.Trigger>
      <AccountModal startingFace='forgotpassword'/>
    </Dialog.Root>
  );
};

export default ForgotPasswordButton;

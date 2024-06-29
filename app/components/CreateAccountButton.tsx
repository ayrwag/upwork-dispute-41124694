'use client';
import React from 'react';
import { Button, Dialog } from '@radix-ui/themes';
import AccountModal from './AccountModal';
import styles from './CustomButton.module.css';

const CreateAccountButton: React.FC = () => {
  const [modalFace, setModalFace] = React.useState<string>('signup');

  const handleOpenSignup = () => {
    setModalFace('signup');
  };
  
  return (
    <Dialog.Root>
      <Dialog.Trigger>
        <Button className={ styles.actionButton }>
          Create an Account
        </Button>
      </Dialog.Trigger>
      <AccountModal startingFace='signup'/>
    </Dialog.Root>
  );
};

export default CreateAccountButton;

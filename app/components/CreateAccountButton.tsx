'use client';
import React from 'react';
import { Button, Dialog } from '@radix-ui/themes';
import AccountModal from './AccountModal';
import styles from './CustomButton.module.css';

const CreateAccountButton = React.forwardRef<HTMLButtonElement, React.ComponentPropsWithoutRef<typeof Button>>(
  (props, ref) => {
    const [modalFace, setModalFace] = React.useState<string>('signup');

    const handleOpenSignup = () => {
      setModalFace('signup');
    };

    return (
      <Dialog.Root>
        <Dialog.Trigger>
          <Button
            ref={ref}
            {...props}
            className={`${styles.actionButton} ${props.className}`}
          >
            Create an Account
          </Button>
        </Dialog.Trigger>
        <AccountModal startingFace='signup'/>
      </Dialog.Root>
    );
  }
);

CreateAccountButton.displayName = 'CreateAccountButton';

export default CreateAccountButton;

"use client"

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import * as Toast from '@radix-ui/react-toast';
import styles from './ValidateCtaToast.module.css'; // Importing the CSS module

interface ValidateCtaToastProps {
  showOnLoad: boolean;
}

export function ValidateCtaToast({ showOnLoad }: ValidateCtaToastProps) {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (showOnLoad) {
      setOpen(true);
    }
  }, [showOnLoad]);

  return (
    <Toast.Provider swipeDirection="right">
      <Toast.Root 
        className={styles.toastRoot} 
        open={open} 
        onOpenChange={(isOpen) => { if (!isOpen) setOpen(false); }}
        duration={8000}
      >
        <Toast.Title className={styles.toastTitle}>Remember to verify your email address!</Toast.Title>
        <Toast.Description className={styles.toastDescription}>
          Click the button to go to the verification screen. The verification code will be in your email inbox.
        </Toast.Description>
        <Toast.Action asChild altText="Verify Email">
          <button className={styles.toastButton} onClick={() => router.push('/validate')}>Verify Email</button>
        </Toast.Action>
      </Toast.Root>
      <Toast.Viewport className={styles.toastViewport} />
    </Toast.Provider>
  );
}

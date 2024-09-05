// ConsentBanner.tsx
'use client';
import React, { useState, useEffect } from 'react';
import { useConsentStore } from '../store/consentStore';
import styles from './ConsentBanner.module.css';
import { useDeviceType } from '../hooks/useDeviceType';
import ConsentSettingsModal from './ConsentSettingsModal';
import * as Dialog from '@radix-ui/react-dialog';
import { useAuthConfig } from '../hooks/useAuthConfig';
import { useUserStore } from '../store/userStore';

const ConsentBanner: React.FC = () => {
  const [openModal, setOpenModal] = useState<boolean>(false);
  const initialSettings = { functional: true, performance: false, marketing: false };
  const deviceType = useDeviceType();
  const { consent, setConsent } = useConsentStore();
  const { user, saveConsent } = useUserStore((state) => ({ user: state.user, saveConsent: state.saveConsent }));

  useEffect(() => {
    if (!user) return;

    const storedConsent = useConsentStore.getState().consent;
    if (storedConsent && storedConsent.version !== 0) {
      if (!user.consents || user.consents.version < storedConsent.version) {
        // Call saveConsent to handle API update and state sync
        saveConsent(storedConsent);
      }
    }
  }, [user, saveConsent]);

  const handleAccept = async () => {
    const newConsent = { functional: true, performance: true, marketing: true, version: 1 };
    setConsent(newConsent);
    if (user) {
      await saveConsent(newConsent);
    }
  };

  const handleReject = async () => {
    const newConsent = { functional: true, performance: false, marketing: false, version: 1 };
    setConsent(newConsent);
    if (user) {
      await saveConsent(newConsent);
    }
  };

  const handleManage = () => {
    setOpenModal(true);
  };

  if (consent || (user?.consents && Object.keys(user.consents).length > 0 && user.consents.version !== 0)) {
    return null;
  }

  return (
    <div className={`${styles.consentBanner} ${deviceType === 'mobile' ? styles.mobile : styles.desktop}`}>
      <p>
        We use local storage (it&apos;s like cookies) to improve your experience on our site. 
        By clicking &quot;Accept&quot;, you consent to our use of local storage. 
        If you have a login, you can change your choices any time in your settings.
      </p>
      <div className={styles.consentButtons}>
        <button onClick={handleAccept} className={styles.acceptButton}>Accept</button>
        <button onClick={handleReject} className={styles.rejectButton}>Reject</button>
        <button onClick={handleManage} className={styles.settingsButton}>Settings</button>
      </div>
      <a href="/privacypolicy" className={styles.learnMore}>Privacy Policy</a>
      <Dialog.Root open={openModal} onOpenChange={setOpenModal}>
        <Dialog.Overlay className={styles.overlay} />
        <Dialog.Content className={styles.glassmorphism}>
          <ConsentSettingsModal
            open={openModal}
            onClose={() => setOpenModal(false)}
            initialSettings={initialSettings}
          />
        </Dialog.Content>
      </Dialog.Root>
    </div>
  );
};

export default ConsentBanner;

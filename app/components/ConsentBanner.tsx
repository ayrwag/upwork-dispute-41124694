// ConsentBanner.tsx
'use client';
import React, { useState } from 'react';
import { useConsentStore } from '../store/consentStore';
import styles from './ConsentBanner.module.css';
import { useDeviceType } from '../hooks/useDeviceType';
import ConsentSettingsModal from './ConsentSettingsModal';
import * as Dialog from '@radix-ui/react-dialog';

const ConsentBanner: React.FC = () => {
  const [openModal, setOpenModal] = useState<boolean>(false);
  const initialSettings = { functional: true, performance: false, marketing: false }; // Initial settings state
  const deviceType = useDeviceType();
  const { consent, setConsent } = useConsentStore();

  if (consent !== null) {
    return null;
  }

  const handleAccept = () => {
    setConsent({ functional: true, performance: true, marketing: true, consentversion: 1 });
  };

  const handleReject = () => {
    setConsent({ functional: true, performance: false, marketing: false, consentversion: 1 });
  };

  const handleManage = () => {
    setOpenModal(true);
  };

  return (
    <div className={`${styles.consentBanner} ${deviceType === 'mobile' ? styles.mobile : styles.desktop}`}>
      <p>
        We use local storage to improve your experience on our site. 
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
            sessionId={'test'}
            initialSettings={initialSettings}
          />
        </Dialog.Content>
      </Dialog.Root>
    </div>
  );
};

export default ConsentBanner;

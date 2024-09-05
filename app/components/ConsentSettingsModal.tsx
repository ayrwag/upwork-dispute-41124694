// app/components/ConsentSettingsModal.tsx
'use client';
import React, { useState, useEffect } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { Switch } from '@radix-ui/react-switch';
import styles from './ConsentSettingsModal.module.css';
import { useConsentStore } from '../store/consentStore';
import { useUserStore } from '../store/userStore';

interface ConsentSettingsModalProps {
  open: boolean;
  onClose: () => void;
  initialSettings: { functional: boolean; performance: boolean; marketing: boolean };
}

const ConsentSettingsModal: React.FC<ConsentSettingsModalProps> = ({
  open,
  onClose,
  initialSettings,
}) => {
  const [settings, setSettings] = useState(initialSettings);
  const { setConsent } = useConsentStore();
  const { user, saveConsent } = useUserStore((state) => ({ user: state.user, saveConsent: state.saveConsent }));

  useEffect(() => {
    setSettings(initialSettings);
  }, [initialSettings]);

  const handleToggle = (type: 'performance' | 'marketing') => {
    setSettings((prev) => ({ ...prev, [type]: !prev[type] }));
  };

  const handleSave = async () => {
    const newConsent = {
      functional: settings.functional,
      performance: settings.performance,
      marketing: settings.marketing,
      version: 1,
    };

    try {
      if (user) {
        await saveConsent(newConsent);
      } else {
        setConsent(newConsent);
      }
      onClose();
    } catch (error) {
      console.error('Failed to save consent settings:', error);
    }
  };

  if (!open) return null;

  return (
    <Dialog.Root open={open} onOpenChange={onClose}>
      <Dialog.Portal>
        <Dialog.Overlay className={styles.overlay} />
        <Dialog.Content className={styles.glassmorphism} aria-describedby="consent-description">
          <Dialog.Title className={styles.title}>Cookie Preferences</Dialog.Title>
          <p id="consent-description" className={styles.description}>
            Adjust your preferences for the types of cookies we use. Functional cookies are required for the site to work and cannot be disabled.
          </p>
          <div className={styles.switchContainer}>
            <div className={styles.switchItem}>
              <label className={styles.switchLabel}>Functional (Required)</label>
              <Switch
                checked={settings.functional}
                disabled
                className={styles.switch}
                aria-label="Functional (Required) switch"
              />
            </div>
            <div className={styles.switchItem}>
              <label className={styles.switchLabel}>Performance</label>
              <p className={styles.switchDescription}>Helps us understand how you use the site to improve it.</p>
              <Switch
                checked={settings.performance}
                onCheckedChange={() => handleToggle('performance')}
                className={styles.switch}
                aria-label="Performance switch"
              />
            </div>
            <div className={styles.switchItem}>
              <label className={styles.switchLabel}>Marketing</label>
              <p className={styles.switchDescription}>Used for personalized ads and tracking.</p>
              <Switch
                checked={settings.marketing}
                onCheckedChange={() => handleToggle('marketing')}
                className={styles.switch}
                aria-label="Marketing switch"
              />
            </div>
          </div>
          <div className={styles.buttonGroup}>
            <button className={styles.saveButton} onClick={handleSave}>
              Save
            </button>
            <button className={styles.cancelButton} onClick={onClose}>
              Cancel
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default ConsentSettingsModal;

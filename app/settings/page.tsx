// app/settings/page.tsx
'use client';
import React, { useEffect, useState } from 'react';
import { useUserStore } from '../store/userStore';
import { useConsentStore } from '../store/consentStore';
import { useSessionManagement } from '../hooks/useSessionManagement';
import { BreadcrumbComponent } from '../components/BreadcrumbComponent';
import AALayout from '../components/AALayout';
import { Switch } from '@radix-ui/react-switch';
import axios from 'axios';
import styles from '../components/AALayout.module.css';
import settingsStyles from './SettingsPage.module.css';
import SavingNotification from '../components/SavingNotification';
import { useAuthConfig } from '@/app/hooks/useAuthConfig';
import { createAuthHeaders } from '@/lib/utils';

type SavingStatus = {
  performance: 'idle' | 'saving' | 'saved';
  marketing: 'idle' | 'saving' | 'saved';
};

const SettingsPage: React.FC = () => {
  const checkTokenAndLogout = useUserStore((state) => state.checkTokenAndLogout);
  const { consent, setConsent } = useConsentStore();
  const [loadingConsent, setLoadingConsent] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [savingStatus, setSavingStatus] = useState<SavingStatus>({
    performance: 'idle',
    marketing: 'idle'
  });
  const token = useAuthConfig();

  useSessionManagement(checkTokenAndLogout);

  useEffect(() => {
    const fetchConsentSettings = async () => {
      if (!token || token === 'invalid token') return;
      try {
        setLoadingConsent(true);
        const headers = createAuthHeaders(token);
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/userconsent/`,
          headers
        );
        setConsent(response.data);
      } catch {
        setError('Failed to load consent settings. Please try again later.');
      } finally {
        setLoadingConsent(false);
      }
    };

    if (token) {
      fetchConsentSettings();
    }
  }, [setConsent, token]);

  const handleToggleChange = async (
    type: 'performance' | 'marketing',
    value: boolean
  ) => {
    if (consent) {
      try {
        setSavingStatus((prev) => ({ ...prev, [type]: 'saving' }));
        const updatedConsent = { ...consent, [type]: value };
        const headers = createAuthHeaders(token);
        await axios.put(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/userconsent/${consent.userconsentid}`,
          updatedConsent,
          headers
        );
        setConsent(updatedConsent);
        setSavingStatus((prev) => ({ ...prev, [type]: 'saved' }));
        setTimeout(() => {
          setSavingStatus((prev) => ({ ...prev, [type]: 'idle' }));
        }, 3000);
      } catch (err) {
        setError('Failed to update consent settings. Please try again.');
        console.log(err);
        setSavingStatus((prev) => ({ ...prev, [type]: 'idle' }));
      }
    }
  };

  const isSaving = Object.values(savingStatus).includes('saving');
  const isSaved = Object.values(savingStatus).includes('saved');

  return (
    <AALayout>
      <div>
        <BreadcrumbComponent location="Settings" />
        <div className={styles.contentContainer}>
          <div className={styles.content}>
            <h1>My Settings</h1>
            <h3>Privacy and Data Preferences</h3>
            <p className={settingsStyles.description}>
              Manage your preferences here. You can customize how we use your
              data to improve your experience. We use local storage (similar to
              cookies but more secure) to store your settings and improve the
              site&apos;s functionality.
            </p>
            {loadingConsent ? (
              <p>Loading your settings...</p>
            ) : error ? (
              <div className={settingsStyles.error}>{error}</div>
            ) : (
              consent && (
                <div className={settingsStyles.settingsContainer}>
                  <div className={settingsStyles.consentSettings}>
                    <div className={settingsStyles.switchItem}>
                      <label className={settingsStyles.switchLabel}>
                        Functional (Required)
                      </label>
                      <Switch
                        checked={consent.functional}
                        disabled
                        className={settingsStyles.switch}
                      />
                      <p className={settingsStyles.switchDescription}>
                        Functional settings store necessary data in local
                        storage for the site to operate correctly, such as your
                        preferences and login status. These cannot be turned
                        off.
                      </p>
                    </div>
                    <div className={settingsStyles.switchItem}>
                      <label className={settingsStyles.switchLabel}>
                        Performance
                      </label>
                      <Switch
                        checked={consent.performance}
                        onCheckedChange={(checked) =>
                          handleToggleChange('performance', checked)
                        }
                        className={settingsStyles.switch}
                      />
                      <p className={settingsStyles.switchDescription}>
                        Performance settings use local storage to collect
                        information on how you interact with the site, helping
                        us improve its functionality and user experience. This
                        data is anonymous and used solely for enhancing
                        performance.
                      </p>
                    </div>
                    <div className={settingsStyles.switchItem}>
                      <label className={settingsStyles.switchLabel}>
                        Marketing
                      </label>
                      <Switch
                        checked={consent.marketing}
                        onCheckedChange={(checked) =>
                          handleToggleChange('marketing', checked)
                        }
                        className={settingsStyles.switch}
                      />
                      <p className={settingsStyles.switchDescription}>
                        Marketing settings allow us to personalize content
                        recommendations based on your preferences and usage
                        patterns stored locally. We do not serve ads but use
                        this setting to suggest relevant features and services.
                      </p>
                    </div>
                  </div>
                </div>
              )
            )}
            {error && (
              <button
                className={settingsStyles.retryButton}
                onClick={() => window.location.reload()}
              >
                Retry
              </button>
            )}
          </div>
        </div>
        {(isSaving || isSaved) && (
          <SavingNotification status={isSaving ? 'saving' : 'saved'} />
        )}
      </div>
    </AALayout>
  );
};

export default SettingsPage;

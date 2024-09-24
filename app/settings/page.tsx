// app/settings/page.tsx
'use client';
import React, { useEffect, useState } from 'react';
import { useUserStore } from '../store/userStore';
import { useConsentStore } from '../store/consentStore';
import { useSessionManagement } from '../hooks/useSessionManagement';
import { BreadcrumbComponent } from '../components/BreadcrumbComponent';
import AALayout from '../components/AALayout';
import { Switch } from '@radix-ui/react-switch';
import axios, { AxiosRequestConfig } from 'axios';
import styles from '../components/AALayout.module.css';
import settingsStyles from './SettingsPage.module.css';
import SavingNotification from '../components/SavingNotification';
import { useAuthConfig } from '@/app/hooks/useAuthConfig';
import { createAuthHeaders } from '@/lib/utils';
import SunSign from '../components/SunSign';

type SavingStatus = {
  performance: 'idle' | 'saving' | 'saved';
  marketing: 'idle' | 'saving' | 'saved';
};

const SettingsPage: React.FC = () => {
  const checkTokenAndLogout = useUserStore((state) => state.checkTokenAndLogout);
  const { consent, setConsent } = useConsentStore();
  const [sunSign, setSunSign] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [savingStatus, setSavingStatus] = useState<SavingStatus>({
    performance: 'idle',
    marketing: 'idle'
  });
  const token = useAuthConfig();

  useSessionManagement(checkTokenAndLogout);

  useEffect(() => {
    const fetchSettings = async (headers: AxiosRequestConfig) => {
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/users/settings/`,
          headers
        );
        console.log(response.data);
        setConsent(response.data.userconsent);
        setSunSign(response.data.user.sunsign);
      } catch {
        setError('Failed to load settings. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    };

    if (token && token !== 'invalid token') {
      const headers = createAuthHeaders(token);
      fetchSettings(headers);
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
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/userconsent/`,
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
            {sunSign && (
                <div>
                  <h3>Your Sun Sign</h3>
                  <p className={settingsStyles.description}>
                    Use your sun sign to explore personalized content including
                    your daily horoscope and zodiac compatibility.
                  </p>
                  <SunSign sunSign={sunSign} />
              </div>
          )}
            <h3>Privacy and Data Preferences</h3>
            <p className={settingsStyles.description}>
              Manage your preferences here. You can customize how we use your
              data to improve your experience. We use local storage (similar to
              cookies but more secure) to store your settings and improve the
              site&apos;s functionality.
            </p>
            {isLoading ? (
              <p>Loading your settings...</p>
            ) : error ? (
              <div className={settingsStyles.error}>{error}</div>
            ) : (
              <div>
                {consent && (
                  <div className={settingsStyles.settingsContainer}>
                    <div className={settingsStyles.consentSettings}>
                      <div className={settingsStyles.switchItem}>
                        <label className={settingsStyles.switchLabel}>
                          Functional (Required)
                        </label>
                        <Switch
                          checked={consent?.functional || false}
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
                          checked={consent?.performance || false}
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
                          checked={consent?.marketing || false}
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
                )}
              </div>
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

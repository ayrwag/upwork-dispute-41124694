// app/settings/page.tsx
'use client';
import React, { useEffect, useState } from 'react';
import withAuth from '../hooks/withAuth';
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
import SaveBirthdate from '../components/SaveBirthdate';
import SetLocationForm from '../components/SetLocation';
import UserProfileSection from '../components/UserProfileSection';
import Link from 'next/link';
import CustomButton from '../components/CustomButton';
import { useRouter } from 'next/navigation';

type SavingStatus = {
  performance: 'idle' | 'saving' | 'saved';
  marketing: 'idle' | 'saving' | 'saved';
};

const SettingsPage: React.FC = () => {
  const checkTokenAndLogout = useUserStore((state) => state.checkTokenAndLogout);
  const currentMembership = useUserStore((state) => state.currentMembership);
  const fetchMembership = useUserStore((state) => state.fetchMembership);
  const { consent, setConsent } = useConsentStore();
  const [sunSign, setSunSign] = useState<string | null>(null);
  const [hasBirthdate, setHasBirthdate] = useState<boolean>(false);
  const [hasLocation, setHasLocation] = useState<boolean>(false);
  const [locationData, setLocationData] = useState<any>(null);
  const [validEmailChangeTkn, setValidEmailChangeTkn] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [savingStatus, setSavingStatus] = useState<SavingStatus>({
    performance: 'idle',
    marketing: 'idle'
  });
  const token = useAuthConfig();
  const router = useRouter();

  useSessionManagement(checkTokenAndLogout);

  useEffect(() => {
    const fetchSettings = async (headers: AxiosRequestConfig) => {
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/users/settings/`,
          headers
        );
        const locationResponse = await axios.get(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/userLocations/?locationtype=current`,
          headers
        );
        
        // Handle both single object and array responses
        let hasLocationData = false;
        let locationDataToStore = null;
        
        if (locationResponse.data) {
          if (Array.isArray(locationResponse.data)) {
            hasLocationData = locationResponse.data.length > 0;
            locationDataToStore = hasLocationData ? locationResponse.data[0] : null;
          } else if (typeof locationResponse.data === 'object' && locationResponse.data.userlocationid) {
            hasLocationData = true;
            locationDataToStore = locationResponse.data;
          }
        }
        
        setConsent(response.data.userconsent);
        setSunSign(response.data.user.sunsign);
        setHasBirthdate(response.data.user.hasbirthdate);
        setValidEmailChangeTkn(response.data.user.hasvalidchangeemailtoken);
        
        // Store the full location data and update hasLocation based on whether we have location data
        if (hasLocationData && locationDataToStore) {
          setLocationData(locationDataToStore);
          setHasLocation(true);
        } else {
          setLocationData(null);
          setHasLocation(false);
        }
      } catch {
        setError('Failed to load settings. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    };

    if (token && token !== 'invalid token') {
      const headers = createAuthHeaders(token);
      fetchSettings(headers);
      fetchMembership(); // Fetch membership data
    }
  }, [setConsent, token, fetchMembership]);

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

  const handleBirthdateSubmit = async (sunsign: string, hasbirthdate: boolean) => {
    setHasBirthdate(hasbirthdate);
    setSunSign(sunsign);
  };

  const handleLocationSaved = (newLocationData: any) => {
    setLocationData(newLocationData);
    setHasLocation(true);
  };

  return (
    <AALayout>
      <div>
        <BreadcrumbComponent location="Settings" />
        <div className={styles.contentContainer}>
          <div className={styles.content}>
            <h1>My Settings</h1>
            <div>
              <h3>Your Sun Sign</h3>
              <p className={settingsStyles.description}>
                Choose your sun sign for horoscopes, or enter your birthdate
                for more personalized content. These are optional, but may enhance
                your experience on the site.
              </p>
              {!hasBirthdate ? (
                <SaveBirthdate onBirthdateSaved={handleBirthdateSubmit} initialSunSign={sunSign} />
              ) : (
                <p className={settingsStyles.description}>✔️ You have entered your birthdate.</p>
              )}
              {sunSign && hasBirthdate && (
                <SunSign sunSign={sunSign} />
              )}
            </div>
            <UserProfileSection validEmailChangeToken={validEmailChangeTkn} />
            <div>
              <h3 className={settingsStyles.heading}>Your Membership</h3>
              <p className={settingsStyles.description}>
                View and manage your current membership status and subscription details.
              </p>
              {currentMembership ? (
                <div className={settingsStyles.membershipInfo}>
                  <div className={settingsStyles.membershipDetails}>
                    <p><strong>Current Plan:</strong> {currentMembership.MembershipType.name}</p>
                    <p><strong>Status:</strong> {currentMembership.status}</p>
                    <p><strong>Started:</strong> {new Date(currentMembership.startdateutc).toLocaleDateString('en-US')}</p>
                    <p><strong>Ends:</strong> {new Date(currentMembership.enddateutc).toLocaleDateString('en-US')}</p>
                    <p><strong>Price Paid:</strong> ${currentMembership.pricepaid}</p>
                  </div>
                  <div className={settingsStyles.membershipActions}>
                    <Link href="/membership" className={settingsStyles.membershipLink}>
                      Manage Membership
                    </Link>
                  </div>
                </div>
              ) : (
                <div className={settingsStyles.membershipInfo}>
                  <p className={settingsStyles.description}>You don&apos;t have an active membership.</p>
                  <div className={settingsStyles.membershipActions}>
                    <Link href="/membership" className={settingsStyles.membershipLink}>
                      View Membership Options
                    </Link>
                  </div>
                </div>
              )}
            </div>
            <div>
              <h3 className={settingsStyles.heading}>Your Location</h3>
              {hasLocation && locationData && (
                <p className={settingsStyles.description}>
                  ✔️ You have entered your current location as <strong>{locationData.displayname}</strong>.
                  <br />
                </p>
              )}
              {!hasLocation && (
                <p className={settingsStyles.description}>
                  You haven&apos;t set your current location yet.
                </p>
              )}
              <p className={settingsStyles.description}>Your current location may be used for horoscopes, weather alerts, and additional services.</p>
              <SetLocationForm 
                onLocationSaved={handleLocationSaved} 
                locationType="current"
                useCompactStyling={true}
                showSaveButton={true}
              />
            </div>
            <h3 className={settingsStyles.heading}>Privacy and Data Preferences</h3>
            <p className={settingsStyles.description}>
              Manage your preferences here. You can customize how we use your
              data to enhance your experience on our site. We use web storage
              technologies, including local storage and cookies, to store your
              settings and improve the site&apos;s functionality. Local storage
              allows us to store data in your browser, which can persist even
              after you close your browser window.
            </p>
            <p className={settingsStyles.description}>
              Your choices here will be respected and applied to how we handle
              your data. We&apos;re committed to transparency and giving you
              control over your information. For more details on how we use and
              protect your data, please refer to our
              full <Link href="/privacypolicy">Privacy Policy</Link>.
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
      <CustomButton type='close' onClick={() => router.back()}>
        Close
      </CustomButton>
    </AALayout>
  );
};

export default withAuth(SettingsPage);

// app/admin/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { createAuthHeaders } from '@/lib/utils';
import { useAuthConfig } from '../hooks/useAuthConfig';
import * as Switch from '@radix-ui/react-switch';
import * as Tabs from '@radix-ui/react-tabs';
import styles from './page.module.css';

type UserType = 'member' | 'default';
type ReadingType = 'standard' | 'collective' | 'dailyOutlook';
type LimitType = 'context' | 'history';
type TimeFrame = 'daily' | 'annual' | 'weekly' | 'monthly' | 'seasonal';

interface Message {
    type: 'success' | 'error' | '';
    content: string;
}

interface WordCounts {
    standard: number;
    collective: number;
    dailyOutlook: number;
}

interface ReadingsConfig {
    interpretationWordCounts: {
        member: WordCounts;
        default: WordCounts;
        [key: string]: WordCounts;
    };
}

interface HoroscopeLimits {
    daily: number | null;
    annual: number | null;
    weekly: number | null;
    monthly: number | null;
    seasonal: number | null;
}

interface HoroscopesConfig {
    contextLimits: HoroscopeLimits;
    historyLimits: HoroscopeLimits;
    [key: string]: HoroscopeLimits;
}

interface AdminConfig {
    maintenanceMode: boolean;
}

interface AdminSetting {
    category: string;
    config: AdminConfig | ReadingsConfig | HoroscopesConfig;
    createdAt: string;
    updatedAt: string;
}

function isReadingsConfig(config: AdminConfig | ReadingsConfig | HoroscopesConfig): config is ReadingsConfig {
    return 'interpretationWordCounts' in config;
}

function isHoroscopesConfig(config: AdminConfig | ReadingsConfig | HoroscopesConfig): config is HoroscopesConfig {
    return 'contextLimits' in config || 'historyLimits' in config;
}

function isAdminConfig(config: AdminConfig | ReadingsConfig | HoroscopesConfig): config is AdminConfig {
    return 'maintenanceMode' in config;
}

const AdminPage = () => {
    const router = useRouter();
    const [adminSettings, setAdminSettings] = useState<AdminSetting[] | null>(null);
    const [loading, setLoading] = useState(true);
    const [isAdmin, setIsAdmin] = useState(false);
    const token = useAuthConfig();
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState<Message>({ type: '', content: '' });

    useEffect(() => {
        const verifyAdminAccess = async () => {
            if (!token) {
                router.replace('/notfound');
                return;
            }
    
            try {
                const headers = createAuthHeaders(token);
                await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/users/isadmin`, headers);
                setIsAdmin(true);
            } catch (error) {
                router.replace('/notfound');
            }
        };

        if (token && token !== 'invalid token') {
            verifyAdminAccess();
        }
    }, [router, token]);
    
    useEffect(() => {
        const fetchAdminSettings = async () => {
            try {
                const headers = createAuthHeaders(token);
                const response = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/admin/settings`, headers);
                setAdminSettings(response.data);
            } catch (error) {
                setMessage({ type: 'error', content: 'Error accessing admin settings' });
                console.error('Error fetching admin settings:', error);
            }
            setLoading(false);
        };
    
        if (isAdmin && token) {
            fetchAdminSettings();
        }
    }, [isAdmin, token]);

    const handleMaintenanceModeToggle = async (checked: boolean) => {
        if (!adminSettings) return;

        try {
            const updatedSettings = adminSettings.map(setting => {
                if (setting.category === 'admin' && isAdminConfig(setting.config)) {
                    return {
                        ...setting,
                        config: {
                            ...setting.config,
                            maintenanceMode: checked
                        }
                    };
                }
                return setting;
            });
            
            const headers = createAuthHeaders(token);
            const response = await axios.put(
                `${process.env.NEXT_PUBLIC_API_BASE_URL}/admin/settings`,
                { admin: { maintenanceMode: checked } },
                headers
            );
            
            setAdminSettings(updatedSettings);
            setMessage({ type: 'success', content: 'Maintenance mode updated successfully' });
        } catch (error) {
            setMessage({ type: 'error', content: 'Failed to update maintenance mode' });
        }
    };

    const handleWordCountChange = async (userType: UserType, readingType: ReadingType, value: string) => {
        if (!adminSettings) return;

        const updatedSettings = adminSettings.map(setting => {
            if (setting.category === 'readings' && isReadingsConfig(setting.config)) {
                return {
                    ...setting,
                    config: {
                        ...setting.config,
                        interpretationWordCounts: {
                            ...setting.config.interpretationWordCounts,
                            [userType]: {
                                ...setting.config.interpretationWordCounts[userType],
                                [readingType]: parseInt(value) || 0
                            }
                        }
                    }
                };
            }
            return setting;
        });
        setAdminSettings(updatedSettings);
    };

    const handleLimitChange = (limitType: LimitType, timeframe: TimeFrame, value: string) => {
        if (!adminSettings) return;

        const updatedSettings = adminSettings.map(setting => {
            if (setting.category === 'horoscopes' && isHoroscopesConfig(setting.config)) {
                const key = `${limitType}Limits` as const;
                return {
                    ...setting,
                    config: {
                        ...setting.config,
                        [key]: {
                            ...setting.config[key],
                            [timeframe]: value === '' ? null : parseInt(value) || 0
                        }
                    }
                };
            }
            return setting;
        });
        setAdminSettings(updatedSettings);
    };

    const saveSettings = async () => {
        if (!adminSettings || !token) return;

        setSaving(true);
        try {
            const headers = createAuthHeaders(token);
            
            const updates: { admin?: any; readings?: any; horoscopes?: any } = {};
            
            const adminSetting = adminSettings.find((s: AdminSetting) => s.category === 'admin');
            if (adminSetting && isAdminConfig(adminSetting.config)) {
                updates.admin = adminSetting.config;
            }

            const readingsSetting = adminSettings.find((s: AdminSetting) => s.category === 'readings');
            if (readingsSetting && isReadingsConfig(readingsSetting.config)) {
                updates.readings = readingsSetting.config;
            }

            const horoscopesSetting = adminSettings.find((s: AdminSetting) => s.category === 'horoscopes');
            if (horoscopesSetting && isHoroscopesConfig(horoscopesSetting.config)) {
                updates.horoscopes = horoscopesSetting.config;
            }

            const response = await axios.put(
                `${process.env.NEXT_PUBLIC_API_BASE_URL}/admin/settings`,
                updates,
                headers
            );
            
            setAdminSettings(response.data);
            setMessage({ type: 'success', content: 'Settings saved successfully' });
        } catch (error) {
            setMessage({ type: 'error', content: 'Failed to save settings' });
        }
        setSaving(false);
    };

    if (loading || !isAdmin || !adminSettings) {
        return null;
    }

    const adminConfig = adminSettings.find(s => s.category === 'admin')?.config as AdminConfig | undefined;
    const readingsConfig = adminSettings.find(s => s.category === 'readings')?.config as ReadingsConfig | undefined;
    const horoscopesConfig = adminSettings.find(s => s.category === 'horoscopes')?.config as HoroscopesConfig | undefined;

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1 className={styles.title}>Admin Settings</h1>
                <button 
                    onClick={saveSettings}
                    disabled={saving}
                    className={styles.saveButton}
                >
                    {saving ? 'Saving...' : 'Save All Changes'}
                </button>
            </div>

            {message.content && (
                <div className={`${styles.message} ${
                    message.type === 'error' ? styles.messageError : styles.messageSuccess
                }`}>
                    {message.content}
                </div>
            )}

            <div className={styles.gridContainer}>
                <div className={styles.card}>
                    <div className={styles.cardHeader}>
                        <h2 className={styles.cardTitle}>System Settings</h2>
                        <p className={styles.cardDescription}>Manage system-wide settings and maintenance mode</p>
                    </div>
                    <div className={styles.settingRow}>
                        <div>
                            <h3 className={styles.settingLabel}>Maintenance Mode</h3>
                            <p className={styles.settingDescription}>Enable to put the site into maintenance mode</p>
                        </div>
                        <Switch.Root
                            checked={adminConfig?.maintenanceMode}
                            onCheckedChange={handleMaintenanceModeToggle}
                            className={styles.switch}
                        >
                            <Switch.Thumb className={styles.switchThumb} />
                        </Switch.Root>
                    </div>
                </div>

                <div className={styles.card}>
                    <div className={styles.cardHeader}>
                        <h2 className={styles.cardTitle}>Reading Settings</h2>
                        <p className={styles.cardDescription}>Configure word count limits for different reading types</p>
                    </div>
                    <Tabs.Root defaultValue="member">
                        <Tabs.List className={styles.tabsList}>
                            <Tabs.Trigger 
                                value="member" 
                                className={styles.tabTrigger}
                            >
                                Member Limits
                            </Tabs.Trigger>
                            <Tabs.Trigger 
                                value="default"
                                className={styles.tabTrigger}
                            >
                                Default Limits
                            </Tabs.Trigger>
                        </Tabs.List>
                        
                        {(['member', 'default'] as const).map((userType) => (
                            <Tabs.Content key={userType} value={userType} className={styles.tabContent}>
                                {readingsConfig?.interpretationWordCounts[userType] && 
                                 Object.entries(readingsConfig.interpretationWordCounts[userType]).map(([readingType, limit]) => (
                                    <div key={readingType} className={styles.inputGroup}>
                                        <label className={styles.label}>
                                            {readingType} Reading
                                        </label>
                                        <input
                                            type="number"
                                            value={limit as number}
                                            onChange={(e) => handleWordCountChange(userType, readingType as ReadingType, e.target.value)}
                                            className={styles.input}
                                        />
                                    </div>
                                ))}
                            </Tabs.Content>
                        ))}
                    </Tabs.Root>
                </div>

                <div className={styles.card}>
                    <div className={styles.cardHeader}>
                        <h2 className={styles.cardTitle}>Horoscope Settings</h2>
                        <p className={styles.cardDescription}>Configure context and history limits for horoscopes</p>
                    </div>
                    <Tabs.Root defaultValue="context">
                        <Tabs.List className={styles.tabsList}>
                            <Tabs.Trigger 
                                value="context"
                                className={styles.tabTrigger}
                            >
                                Context Limits
                            </Tabs.Trigger>
                            <Tabs.Trigger 
                                value="history"
                                className={styles.tabTrigger}
                            >
                                History Limits
                            </Tabs.Trigger>
                        </Tabs.List>
                        
                        {(['context', 'history'] as const).map((limitType) => (
                            <Tabs.Content key={limitType} value={limitType} className={styles.tabContent}>
                                {horoscopesConfig?.[`${limitType}Limits`] && 
                                 Object.entries(horoscopesConfig[`${limitType}Limits`]).map(([timeframe, limit]) => (
                                    <div key={timeframe} className={styles.inputGroup}>
                                        <label className={styles.label}>
                                            {timeframe}
                                        </label>
                                        <input
                                            type="number"
                                            min="1"
                                            value={limit === null ? '' : (limit as number)}
                                            onChange={(e) => {
                                                const value = e.target.value;
                                                if (value === '') {
                                                    handleLimitChange(limitType, timeframe as TimeFrame, '');
                                                } else {
                                                    const numValue = parseInt(value);
                                                    if (numValue > 0) {
                                                        handleLimitChange(limitType, timeframe as TimeFrame, value);
                                                    }
                                                }
                                            }}
                                            placeholder={limit === null ? 'No limit' : ''}
                                            className={styles.input}
                                        />
                                        <button
                                            onClick={() => handleLimitChange(limitType, timeframe as TimeFrame, '')}
                                            className={styles.resetButton}
                                            type="button"
                                        >
                                            Set to no limit
                                        </button>
                                    </div>
                                ))}
                            </Tabs.Content>
                        ))}
                    </Tabs.Root>
                </div>
            </div>
        </div>
    );
};

export default AdminPage;

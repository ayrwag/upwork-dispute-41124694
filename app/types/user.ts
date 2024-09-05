import { ConsentSettings } from "./consentSettings";

export interface User {
    userId: number;
    email: string;
    token: string;
    firstName: string;
    roleId: number;
    roleName: string;
    referralCode: string;
    referredAccountsCount: number;
    isTestAccount: boolean;
    lastLogin: string;
    isEmailVerified: boolean;
    createdAt: string;
    consents?: {
        functional: boolean;
        performance: boolean;
        marketing: boolean;
        version: number;
    };
}

export interface Dashboard {
    user: {
      firstname: string;
      userid: string;
    };
    membership: {
      membershipid: string;
      membershiptype: string;
      enddateutc: string; // Timestamp with time zone
    };
    referral: {
      referralcode: string;
      referredaccountscount: number;
    };
    loginHistory: {
      lastLogin: string; // Timestamp with time zone
    };
    preferences: {
      settings: any; // JSON type for settings
    };
    readings: Array<{
      readingid: string;
      timestamputc: string; // Timestamp with time zone
      status: string;
      readingtype: string;
    }>;
    moods: Array<{
      moodid: string;
      dateutc: string; // Timestamp with time zone
      moodvalue: string;
    }>;
  }

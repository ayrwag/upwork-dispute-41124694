import React from 'react';
import ChangeName from './ChangeName';
import ChangeEmail from './ChangeEmail';
import settingsStyles from '../settings/SettingsPage.module.css';

interface UserProfileSectionProps {
  validEmailChangeToken: boolean;
}

const UserProfileSection: React.FC<UserProfileSectionProps> = ({ validEmailChangeToken }) => {
  return (
    <div>
      <h3 className={settingsStyles.heading}>Your Name and Email</h3>
      <p className={settingsStyles.description}>Change your name here.</p>
      <div>
        <ChangeName />
        <ChangeEmail validChangeEmailToken={validEmailChangeToken} />
      </div>
    </div>
  );
};

export default UserProfileSection; 
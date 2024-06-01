'use client';
import { Dialog } from '@radix-ui/themes';
import styles from './styles/login.module.css';
import LoginLogo from '../../public/layouts/logo-login.svg';
import React, { useState } from 'react';
import Image from 'next/image';
import LoginForm from './LoginForm';
import ForgotPw from './ForgotPw';
import GoToSignupTextBox from './GoToSignupTextBox';

const LoginModal = () => {
  const [showLoginForm, setShowLoginForm] = useState<boolean>(true);

  const onCloseAutoFocus = () => {
    setShowLoginForm(true);
  };
  
  return (
    <Dialog.Content className={styles.glassmorphism }>
      <Image src={LoginLogo} alt="Atmos logo" className={styles.modalLogo} />
      <div className={styles.loginlinkarea}>
        <Dialog.Title className="flex flex-col">
          <div className={styles.logintitle}>
            Atmospheric {<br />} Arcana
            <span className={styles.tm}>TM</span>
          </div>
          </Dialog.Title>
      </div>
      {showLoginForm ? (
        <LoginForm setShowLoginForm={setShowLoginForm} />
      ) : (
        <ForgotPw setShowLoginForm={setShowLoginForm} />
      )}
      <GoToSignupTextBox />
    </Dialog.Content>
  );
};

export default LoginModal;

'use client';
import { Dialog, Button, Flex, Text, TextField } from '@radix-ui/themes';
import styles from './styles/login.module.css';
import LoginLogo from '../../public/layouts/logo-login.svg';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { useUserStore } from '../store/userStore';
import Link from 'next/link';
import ArrowLogin from '../../public/icons/arrow-login.svg';
import LoginForm from './LoginForm';
import ForgotPw from './ForgotPw';

const LoginModal = () => {
  const [showLoginForm, setShowLoginForm] = useState<boolean>(true);
  // const [showSignUp, setShowSignUp] = useState<boolean>(false);
  const onCloseAutoFocus = () => {
    console.log('onCloseAutoFocus called');
    setShowLoginForm(true);
  };
  return (
    <Dialog.Content
      maxWidth="450px"
      className={styles.glassmorphism}
      onCloseAutoFocus={onCloseAutoFocus}
    >
      <Image
        src={LoginLogo}
        alt="Atomos login"
        className="mx-auto"
        style={{ marginBottom: -36 }}
      />
      <Dialog.Title>
        <div className="login-title text-primary">
          Atmospheric {<br />} Arcana
        </div>
      </Dialog.Title>
      {showLoginForm ? (
        <LoginForm setShowLoginForm={setShowLoginForm} />
      ) : (
        <ForgotPw setShowLoginForm={setShowLoginForm} />
      )}
      <div className="flex items-center justify-center mt-5">
        <p className="mr-5 text-primary text-sm">Don’t have an account?</p>

        <Button
          variant="ghost"
          size="3"
          className="text-primary font-semibold"
          // onClick={() => setShowSignUp(true)}
        >
          Sign Up
        </Button>
      </div>
    </Dialog.Content>
  );
};

export default LoginModal;

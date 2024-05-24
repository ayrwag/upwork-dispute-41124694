'use client';
import { Dialog, Button, Flex, Text, TextField } from '@radix-ui/themes';
import styles from './styles/login.module.css';
import LoginLogo from '../../public/layouts/logo-login.svg';

import React, { useState, Dispatch, SetStateAction } from 'react';
import Image from 'next/image';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { useUserStore } from '../store/userStore';
import Link from 'next/link';
import ArrowLogin from '../../public/icons/arrow-login.svg';

interface IProps {
  setShowLoginForm: Dispatch<SetStateAction<boolean>>;
}

const ForgotPw = (props: IProps) => {
  const { setShowLoginForm } = props;
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [confirmEmail, setConfirmEmail] = useState('');
  const { login } = useUserStore();
  const [errorMessage, setErrorMessage] = useState('');
  const handleForgotPw = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // insert function to handle forgot password

    // try {
    //   const response = await axios.post(
    //     `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/login`,
    //     {
    //       email,
    //       confirmEmail,
    //     }
    //   );

    //   login(response.data);
    //   router.push('/dashboard');
    // } catch (error) {
    //   console.error('Login failed:', error);
    //   setErrorMessage('Login failed. Please try again.');
    // }
  };
  return (
    <Dialog.Content maxWidth="450px" className={styles.glassmorphism}>
      <Image
        src={LoginLogo}
        alt="Atmos login"
        className="mx-auto"
        style={{ marginBottom: -36 }}
      />
      <Dialog.Title>
        <div className="login-title text-primary">
          Atmospheric {<br />} Arcana™
        </div>
        <div className="login-title-md">Forgot Login or Password? </div>
        <div className="login-title-sm ">Let us help you! </div>
      </Dialog.Title>
      <Dialog.Description>
        <p className="landing-text-sm my-4">
          Please enter your email address below, and we will send your login
          information{' '}
        </p>
      </Dialog.Description>
      <form onClick={handleForgotPw}>
        <Flex direction="column" gap="3">
          <TextField.Root
            placeholder="Email"
            className={styles.inputBox}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <TextField.Root
            placeholder="Confirm email"
            className={styles.inputBox}
            value={confirmEmail}
            onChange={(e) => setConfirmEmail(e.target.value)}
            type="email"
          />
        </Flex>
        {errorMessage && <div className="text-sm">{errorMessage}</div>}
        <Link href="#">
          <p
            onClick={() => setShowLoginForm(true)}
            className="landing-text-sm my-4"
          >
            Or Login here
          </p>
        </Link>
        <Flex gap="3" mt="4" justify="end">
          <Button className={`${styles.loginBtn} text-primary w-full`}>
            Email me with login
            <Image src={ArrowLogin} alt="login" />
          </Button>
        </Flex>
      </form>
      <div className="flex items-center justify-center mt-5">
        <p className="mr-5 text-primary text-sm">Don’t have an account?</p>

        <Button variant="ghost" size="3" className="text-primary font-semibold">
          {' '}
          Sign Up
        </Button>
      </div>
    </Dialog.Content>
  );
};

export default ForgotPw;

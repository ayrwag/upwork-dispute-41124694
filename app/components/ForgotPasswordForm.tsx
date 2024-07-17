'use client';
import { Dialog, Button, Flex, TextField } from '@radix-ui/themes';
import styles from './styles/login.module.css';
import React, { useState, useEffect, Dispatch, SetStateAction } from 'react';
import Image from 'next/image';
import axios from 'axios';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import ArrowLogin from '../../public/icons/arrow-login.svg';

interface IProps {
  setFace: Dispatch<SetStateAction<string>>
}

const ForgotPw = (props: IProps) => {
  const { setFace } = props;
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [confirmEmail, setConfirmEmail] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [infoMessage, setInfoMessage] = useState('');
  const pathName = usePathname();

  const handleForgotPw = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (infoMessage) {
      return;
    }
    if (email !== confirmEmail) {
      setErrorMessage('Emails do not match. Please try again.');
      return;
    }

    setInfoMessage('Sending your request...');
    
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/forgotpwd`,
        {
          email
        }
      );
      if (pathName !== '/resetlinksent') {
        router.push('/resetlinksent');
      } else {
        window.location.reload();
      }
    } catch (error) {
      setInfoMessage('');
      if (axios.isAxiosError(error)) {
        setErrorMessage(error.response?.data?.message || 'Password reset failed. Please reach out to support@atmostarot.com if you continue to experience issues.');
      } else {
        setErrorMessage('Login failed. Please try again.');
      }
    }
  };

  useEffect(() => {
    setErrorMessage('');
  }, [email, confirmEmail]);

  return (
    <>
      <Dialog.Description>
        <div className={styles.logintitlearea}>
          <div className={styles.logintitlesm}>Forgot Username or Password? </div>
          <div className={styles.logintitlesm}>Let us help you! </div>
        </div>
        <div className={styles.loginsubtitlearea}>
          <p
            className={styles.landingtextsm} 
            style={{ lineHeight: '1.2', paddingBottom: '1vh' }}
          >
            Please enter your email address below, and<br />
            we will send your login information
          </p>
        </div>
      </Dialog.Description>
      <form onSubmit={handleForgotPw}>
        <Flex direction="column" gap="3">
          <TextField.Root
            placeholder="Email"
            className={styles.inputBox}
            value={email}
            onChange={(e) => {setEmail(e.target.value);}}
            type="email"
            required
          />

          <TextField.Root
            placeholder="Confirm email"
            className={styles.inputBox}
            value={confirmEmail}
            onChange={(e) => {setConfirmEmail(e.target.value);}}
            type="email"
            required
          />
        </Flex>
        {errorMessage && <div className={styles.errortext}>{errorMessage}</div>}
        {infoMessage && <div className={styles.errortext}>{infoMessage}</div>}
        <div className={styles.loginlinkarea}>
          <Link href="#">
            <p
              onClick={() => setFace('login')}
              className={styles.landingtextsm} 
            >
              Or Login here
            </p>
          </Link>
        </div>
        <Flex gap="1" mt="4" justify="end">
          <Button type="submit" className={`${styles.loginBtn} text-primary w-full`}>
            Email me with login
            <Image src={ArrowLogin} alt="login" />
          </Button>
        </Flex>
      </form>
    </>
  );
};

export default ForgotPw;

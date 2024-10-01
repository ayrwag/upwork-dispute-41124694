'use client';
import { Dialog, Button, Flex } from '@radix-ui/themes';
import styles from './styles/login.module.css';
import React, { useState, useEffect, Dispatch, SetStateAction } from 'react';
import Image from 'next/image';
import axios from 'axios';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import ArrowLogin from '../../public/icons/arrow-login.svg';
import { useDeviceType } from '../hooks/useDeviceType';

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
  const [successMessage, setSuccessMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const pathName = usePathname();
  const deviceType = useDeviceType();

  useEffect(() => {
    setErrorMessage('');
    setSuccessMessage('');
  }, [email, confirmEmail]);

  const handleInputChange = (setter: React.Dispatch<React.SetStateAction<string>>) => 
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setErrorMessage('');
      setSuccessMessage('');
      setter(e.target.value);
  };

  const handleForgotPw = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  
    if (email !== confirmEmail) {
      setErrorMessage('Emails do not match. Please try again.');
      setIsSubmitting(false);
      return;
    }
  
    setInfoMessage('Sending your request...');
    setIsSubmitting(true);
  
    try {
      await axios.post(`${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/forgotpwd`, { email });
  
      setInfoMessage(''); 
      setSuccessMessage('Password reset link sent! Please check your email.');
      
      setTimeout(() => {
        if (pathName !== '/resetlinksent') {
          router.push('/resetlinksent');
        } else {
          window.location.reload();
        }
      }, 1300);
    } catch (error) {
      setInfoMessage('');
      setErrorMessage(
        axios.isAxiosError(error)
          ? error.response?.data?.message || 'Password reset failed. Please reach out to support@atmostarot.com if you continue to experience issues.'
          : 'Password reset failed. Please try again.'
      );
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Dialog.Description>
        <div className={styles.logintitlearea}>
          <div className={styles.logintitlesm}>Forgot Username or Password? </div>
          <div className={styles.logintitlesm}>Let us help you! </div>
        </div>
        <div className={styles.loginsubtitlearea}>
          <p className={styles.landingtextsm}>
            Please enter your email address below, and { deviceType !== 'mobile' && <br /> }
            we will send your login information
          </p>
        </div>
      </Dialog.Description>
      <form onSubmit={handleForgotPw}>
        <Flex direction="column" gap="3" className={styles.flexColumn}>
          <input
            placeholder="Email"
            className={styles.inputBox}
            value={email}
            onChange={handleInputChange(setEmail)}
            type="email"
            required
          />

          <input
            placeholder="Confirm email"
            className={styles.inputBox}
            value={confirmEmail}
            onChange={handleInputChange(setConfirmEmail)}
            type="email"
            required
          />
        </Flex>
        {errorMessage && <div className={styles.errortext}>{errorMessage}</div>}
        {successMessage && <div className={styles.successMessage}>{successMessage}</div>}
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

        <Flex gap="1" mt="4" justify="end" className={styles.flexEnd}>
          <Button type="submit" className={styles.loginBtn} disabled={isSubmitting}>
            Email me with login
            <Image src={ArrowLogin} alt="login" />
          </Button>
        </Flex>
      </form>
    </>
  );
};

export default ForgotPw;

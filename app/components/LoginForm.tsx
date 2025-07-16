'use client';
import { Button, Flex } from '@radix-ui/themes';
import styles from './styles/login.module.css';
import React, { useState, Dispatch, SetStateAction } from 'react';
import Image from 'next/image';
import axios from 'axios';
import { usePathname, useRouter } from 'next/navigation';
import { useUserStore } from '../store/userStore';
import Link from 'next/link';
import ArrowLogin from '../../public/icons/arrow-login.svg';
import Eye from '../../public/icons/eye.svg';
import EyeSlash from '../../public/icons/eyeslash.svg';

interface IProps {
    setFace: Dispatch<SetStateAction<string>>
}

const LoginForm = (props: IProps) => {
  const router = useRouter();
  const { setFace } = props;
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const { login, fetchCoins } = useUserStore();
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const pathname = usePathname();
  
  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/login`,
        {
          email,
          password,
        }
      );

      setSuccessMessage('Login successful. Redirecting...');
      setTimeout(() => {
        login(response.data);
        fetchCoins();
        if (pathname === '/sessionexpired') {
            router.back();
        } else {
            router.push('/');
        }
      }, 1300);
    } catch (error) {
      console.error('Login failed:', error);
      if (axios.isAxiosError(error)) {
        setErrorMessage(error.response?.data?.message || 'Login failed. Please try again.');
      } else {
        setErrorMessage('Login failed. Please try again.');
      }
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (setter: React.Dispatch<React.SetStateAction<string>>) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMessage('');
    setter(e.target.value);
  };

  return (
      <form onSubmit={handleLogin}>
        <Flex direction="column" gap="5">
          <input
            type="text"
            placeholder="Login"
            autoComplete='username'
            className={styles.inputBox}
            value={email}
            onChange={handleInputChange(setEmail)}
          />

          <div className={styles.passwordContainer}>
            <input
              type={showPassword ? "text" : "password"}
              autoComplete='current-password'
              placeholder="Password"
              className={styles.inputBox}
              value={password}
              onChange={handleInputChange(setPassword)}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className={styles.toggleButton}
            >
              {showPassword ? (
                <Image
                  src={EyeSlash}
                  alt='Hide Password'
                  className={styles.eyeIcon}
                  title='Hide Password'
                />
              ) : (
                <Image
                  src={Eye}
                  alt='Show Password'
                  className={styles.eyeIcon} 
                  title='Show Password'
                />
              )}
            </button>
          </div>
        </Flex>
        {errorMessage && (
          <div className="landing-text-xs pl-1vw" style={{ color: "maroon" }}>{errorMessage}</div>
        )}
        {successMessage && (
          <div className="landing-text-xs pl-1vw" style={{ color: "darkgreen" }}>{successMessage}</div>
        )}
        <div className={styles.loginlinkarea}>
          <Link href="#">
            <p
              onClick={() => setFace('forgotpassword')}
              className={styles.landingtextsm}
            >
              Forgot Username or Password?
            </p>
          </Link>
        </div>
        <Flex gap="3" mt="4" justify="end">
          <Button className={`${styles.loginBtn} text-primary w-full`} disabled={isSubmitting}>
            {isSubmitting ? (
              <span className={styles.spinner} aria-label="Logging in..." />
            ) : (
              <>
                Login
                <Image src={ArrowLogin} alt="login" style={{ width: "auto", height: "50%" }} />
              </>
            )}
          </Button>
        </Flex>
      </form>
  );
};

export default LoginForm;

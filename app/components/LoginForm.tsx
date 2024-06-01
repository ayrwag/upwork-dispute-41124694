'use client';
import { Button, Flex, TextField, Text } from '@radix-ui/themes';
import styles from './styles/login.module.css';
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

const LoginForm = (props: IProps) => {
  const router = useRouter();
  const { setShowLoginForm } = props;
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useUserStore();
  const [errorMessage, setErrorMessage] = useState('');
  
  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/login`,
        {
          email,
          password,
        }
      );

      login(response.data);
      router.push('/');
    } catch (error) {
      console.error('Login failed:', error);
      setErrorMessage('Login failed. Please try again.');
    }
  };

  return (
      <form onSubmit={handleLogin}>
        <Flex direction="column" gap="5">
          <TextField.Root
            placeholder="Login"
            autoComplete='username'
            className={styles.inputBox}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <TextField.Root
            type="password"
            autoComplete='current-password'
            placeholder="Password"
            className={styles.inputBox}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </Flex>
        {errorMessage && (
          <div className="landing-text-xs pl-1vw">{errorMessage}</div>
        )}
        <div className={styles.loginlinkarea}>
          <Link href="#">
            <p
              onClick={() => setShowLoginForm(false)}
              className={styles.landingtextsm}
            >
              Forgot Username or Password?
            </p>
          </Link>
        </div>
        <Flex gap="3" mt="4" justify="end">
          <Button className={`${styles.loginBtn} text-primary w-full`}>
            Login
            <Image src={ArrowLogin} alt="login" style={{ width: "auto", height: "50%" }} />
          </Button>
        </Flex>
      </form>
  );
};

export default LoginForm;

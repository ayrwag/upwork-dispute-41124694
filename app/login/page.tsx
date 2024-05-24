'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import Logo from '../../public/logo.png';
import { useUserStore } from '../store/userStore';

const LoginPage = () => {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useUserStore();
  const [errorMessage, setErrorMessage] = useState('');
  const [domLoaded, setDomLoaded] = useState(false);

  useEffect(() => {
    setDomLoaded(true);
  }, []);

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
    <>
      {domLoaded && (
        <div className="flex items-center justify-center h-screen bg-gray-100">
          <div className="w-full max-w-xs">
            <div className="mb-5 text-center">
              <Image
                src={Logo}
                alt="Atmospheric Arcana™ Logo"
                width={450}
                height={450}
                className="mx-auto"
                priority
              />
              <h2 className="mt-2 text-3xl font-extrabold text-gray-900">
                Please sign in...
              </h2>
            </div>

            <form
              onSubmit={handleLogin}
              className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4"
            >
              {errorMessage && (
                <p className="text-red-500 text-xs italic">{errorMessage}</p>
              )}
              <div className="mb-4">
                <input
                  type="email"
                  autoComplete="email"
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  required
                />
              </div>
              <div className="mb-6">
                <input
                  type="password"
                  autoComplete="current-password"
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  required
                />
              </div>
              <div className="flex items-center justify-between">
                <button
                  type="submit"
                  className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                >
                  Login
                </button>
              </div>
            </form>
            <div className="text-center">
              <a
                href="/forgot-password"
                className="inline-block align-baseline font-bold text-sm text-blue-500 hover:text-blue-800"
              >
                Forgot Password?
              </a>
            </div>

            <div className="text-center mt-4">
              <a
                href="/signup"
                className="inline-block align-baseline font-bold text-sm text-blue-500 hover:text-blue-800"
              >
                Sign Up!
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default LoginPage;

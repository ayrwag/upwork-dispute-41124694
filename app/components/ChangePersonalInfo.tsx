// app/components/ChangePersonalInfo.tsx
'use client';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuthConfig } from '@/app/hooks/useAuthConfig';
import { createAuthHeaders } from '@/lib/utils';
import { useTheme } from "next-themes";
import styles from './ChangePersonalInfo.module.css';

interface ChangePersonalInfoFormProps {
  success: string | null | undefined;
  setSuccess: (value: string | null) => void;
  error: string | null | undefined;
  setError: (value: string) => void;
}

const ChangePersonalInfoForm: React.FC<ChangePersonalInfoFormProps> = ({
  success,
  setSuccess,
  error,
  setError
}) => {
  const [email, setEmail] = useState<string>('');
  const [firstname, setFirstname] = useState<string>('');
  const [face, setFace] = useState<string>('');
  const { theme, setTheme } = useTheme();
  const token = useAuthConfig();

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const headers = createAuthHeaders(token);
      const response = await axios.put(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/users/nameOrEmail`,
        { firstname, email },
        headers
      );
      setSuccess('Saved!');

      setTimeout(() => {
        setSuccess(null);
        setFirstname('');
        setEmail('');
      }, 1800);
    } catch (error) {
      console.error(error);
      setError('Failed to update personal information. Please try again later.');
    }
  };

  // useEffect(() => {

  // };

  return (
    <div className={styles.form}>
      <p className={styles.description}>Enter a new email or name:</p>
      {error && <p className={styles.error}>{error}</p>}
      {success && <p className={styles.success}>{success}</p>}
      <form onSubmit={handleFormSubmit}>
        <label className={styles.label} htmlFor="email">New Email:</label>
        {theme === "dark" ? (
          <>
            <div className={styles.inputWrapper}>
              <input
                className={styles.inputDark}
                type="email"
                id="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                placeholder="Email"
              />
            </div>
            <div className={styles.inputWrapper}>
              <label className={styles.label} htmlFor="firstname">First Name:</label>
              <input
                className={styles.inputDark}
                type="text"
                id="firstname"
                name="firstname"
                value={firstname}
                onChange={(e) => setFirstname(e.target.value)}
                placeholder="First name"
              />
            </div>
          </>
        ) : (
            <>
              <div className={styles.inputWrapper}>
                <input
                  className={styles.input}
                  type="email"
                  id="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  placeholder="Email"
                />
              </div>
              <div className={styles.inputWrapper}>
                <label className={styles.label} htmlFor="firstname">First Name:</label>
                <input
                  className={styles.input}
                  type="text"
                  id="firstname"
                  name="firstname"
                  value={firstname}
                  onChange={(e) => setFirstname(e.target.value)}
                  placeholder="First name"
                />
              </div>
            </>
        )}
        <div>
          <button
            className={styles.button}
            type="submit"
            disabled={!firstname && !email}
          >
            Update my info
          </button>
        </div>
      </form>
    </div>
  );
};

export default ChangePersonalInfoForm;

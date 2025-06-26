// app/components/ChangePersonalInfo.tsx
'use client';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuthConfig } from '@/app/hooks/useAuthConfig';
import { createAuthHeaders } from '@/lib/utils';
import { useTheme } from "next-themes";
import styles from './ChangePersonalInfo.module.css';

interface ChangeNameFormProps {
  success: string | null | undefined;
  setSuccess: (value: string | null) => void;
  error: string | null | undefined;
  setError: (value: string) => void;
}

const ChangeNameForm: React.FC<ChangeNameFormProps> = ({
  success,
  setSuccess,
  error,
  setError
}) => {
  const [firstname, setFirstname] = useState<string>('');
  const { theme, setTheme } = useTheme();
  const token = useAuthConfig();

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const headers = createAuthHeaders(token);
      const response = await axios.put(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/users/changeName`,
        { firstname },
        headers
      );
      setSuccess('Saved!');

      setTimeout(() => {
        setSuccess(null);
        setFirstname('');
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
      <p className={styles.description}>Enter a new first name:</p>
      {error && <p className={styles.error}>{error}</p>}
      {success && <p className={styles.success}>{success}</p>}
      <form onSubmit={handleFormSubmit}>
        {theme === "dark" ? (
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
        ) : (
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
        )}
        <div>
          <button
            className={styles.button}
            type="submit"
            disabled={!firstname}
          >
            Update my name
          </button>
        </div>
      </form>
    </div>
  );
};

export default ChangeNameForm;

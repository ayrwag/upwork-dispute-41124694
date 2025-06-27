// app/components/ChangePersonalInfo.tsx
'use client';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuthConfig } from '@/app/hooks/useAuthConfig';
import { createAuthHeaders } from '@/lib/utils';
import { useTheme } from "next-themes";
import styles from './ChangePersonalInfo.module.css';

const ChangeNameForm: React.FC = () => {
  const [firstname, setFirstname] = useState<string>('');
  const [nameError, setNameError] = useState<string | null>(null);
  const [nameSuccess, setNameSuccess] = useState<string | null>(null);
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
      setNameSuccess('Saved!');

      setTimeout(() => {
        setNameSuccess(null);
        setFirstname('');
      }, 1800);
    } catch (error) {
      console.error(error);
      setNameError('Failed to update personal information. Please try again later.');
    }
  };

  // useEffect(() => {

  // };

  return (
    <div className={styles.form}>
      <p className={styles.description}>Enter a new first name:</p>
      {nameError && <p className={styles.error}>{nameError}</p>}
      {nameSuccess && <p className={styles.success}>{nameSuccess}</p>}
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

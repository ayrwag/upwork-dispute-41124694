// app/components/SignupForm.tsx
'use client';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import styles from './SignupForm.module.css';
import TsAndCsSheet from './TsAndCsSheet';
import Image from 'next/image';
import Eye from '../../public/icons/eye.svg';
import EyeSlash from '../../public/icons/eyeslash.svg';

interface SignupFormProps {
  email: string;
  setEmail: (value: string) => void;
  password: string;
  setPassword: (value: string) => void;
  verifyPassword: string;
  setVerifyPassword: (value: string) => void;
  firstName: string;
  setFirstName: (value: string) => void;
  birthdate: string;
  setBirthdate: (value: string) => void;
  isOver18: boolean;
  setIsOver18: (value: boolean) => void;
  referralCode: string;
  setReferralCode: (value: string) => void;
  acceptTerms: boolean;
  setAcceptTerms: (value: boolean) => void;
  onSignup: () => void;
  error: string | undefined;
  setFace: (value: string) => void;
}

const SignupForm: React.FC<SignupFormProps> = ({
  email,
  setEmail,
  password,
  setPassword,
  verifyPassword,
  setVerifyPassword,
  firstName,
  setFirstName,
  birthdate,
  setBirthdate,
  referralCode,
  setReferralCode,
  acceptTerms,
  setAcceptTerms,
  isOver18,
  setIsOver18,
  onSignup,
  error,
  setFace,
}) => {
  const [isCheckboxDisabled, setIsCheckboxDisabled] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [referralCodeStatus, setReferralCodeStatus] = useState<'valid' | 'invalid' | 'expired' | 'error' | null>(null);
  const [referralCodeMessage, setReferralCodeMessage] = useState<string | null>(null);
  const [isReferralValidating, setIsReferralValidating] = useState(false);

  useEffect(() => {
    if (birthdate) {
      const birthDateObj = new Date(birthdate);
      const currentYear = new Date().getFullYear();
      const birthYear = birthDateObj.getFullYear();

      if (birthYear > currentYear - 150 && birthYear <= currentYear) {
        const ageDifMs = Date.now() - birthDateObj.getTime();
        const ageDate = new Date(ageDifMs);
        const age = Math.abs(ageDate.getUTCFullYear() - 1970);

        if (age >= 18) {
          setIsOver18(true);
          setIsCheckboxDisabled(true);
        } else {
          setIsOver18(false);
          setIsCheckboxDisabled(true);
        }
      } else {
        setIsOver18(false);
        setIsCheckboxDisabled(false);
      }
    } else {
      setIsCheckboxDisabled(false);
    }
  }, [birthdate, setIsOver18]);

  const handleReferralCodeBlur = () => {
    if (!referralCode) {
      setReferralCodeStatus(null);
      setReferralCodeMessage(null);
      return;
    }
  
    setIsReferralValidating(true);
    axios
      .get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/referralcodes/validate/${referralCode}`)
      .then((response) => {
        const { isvalid, expired } = response.data;
        if (isvalid && !expired) {
          setReferralCodeStatus('valid');
          setReferralCodeMessage('Referral code is valid.');
        } else if (isvalid && expired) {
          setReferralCodeStatus('expired');
          setReferralCodeMessage('This referral code is valid but has expired.');
        }
      })
      .catch((error) => {
        if (error.response) {
          setReferralCodeStatus('invalid');
          setReferralCodeMessage(error.response.data?.message || 'Referral code is not valid.');
        } else if (error.request) {
          setReferralCodeStatus('error');
          setReferralCodeMessage('Unable to validate the referral code due to a server issue. Please try again later.');
        } else {
          setReferralCodeStatus('error');
          setReferralCodeMessage('An unexpected error occurred. Please try again.');
        }
      })
      .finally(() => {
        setIsReferralValidating(false);
      });
  };
      
  const handleReferralCodeChange = (value: string) => {
    setReferralCode(value);
    setReferralCodeStatus(null);
    setReferralCodeMessage(null);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isReferralValidating) {
      return;
    }
    onSignup();
  };

  return (
    <div className={styles.container}>
      <div className={styles.formcontent}>
        <h2 className={styles.title}>Create Your Account</h2>
        <p className={styles.description}>Sign up to access exclusive content and features.</p>
        {error && <p className={styles.error}>{error}</p>}
        <form onSubmit={handleFormSubmit}>
          <div className={styles['input-group']}>
            <label className={styles.label} htmlFor="email">Email:</label>
            <input
              className={styles.input}
              type="email"
              id="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </div>
          <div className={styles['input-group']}>
            <label className={styles.label} htmlFor="password">Password:</label>
            <div className={styles.passwordContainer}>
              <input
                className={styles.input}
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="new-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className={styles.toggleButton}
                aria-label={showPassword ? 'Hide Passwords' : 'Show Passwords'}
              >
                {showPassword ? (
                  <Image
                    src={EyeSlash}
                    alt='Hide Passwords'
                    className={styles.eyeIcon}
                    title='Hide Passwords'
                  />
                ) : (
                  <Image
                    src={Eye}
                    alt='Show Passwords'
                    className={styles.eyeIcon}
                    title='Show Passwords'
                  />
                )}
              </button>
            </div>
          </div>
          <div className={styles['input-group']}>
            <label className={styles.label} htmlFor="verify-password">Verify Password:</label>
            <input
              className={styles.input}
              type={showPassword ? "text" : "password"}
              id="verify-password"
              name="verify-password"
              value={verifyPassword}
              onChange={(e) => setVerifyPassword(e.target.value)}
              required
              autoComplete="new-password"
            />
          </div>
          <div className={styles['input-group']}>
            <label className={styles.label} htmlFor="firstname">First Name:</label>
            <input
              className={styles.input}
              type="text"
              id="firstname"
              name="firstname"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
              autoComplete="given-name"
            />
          </div>
          <div className={styles['input-group']}>
            <label className={styles.label} htmlFor="birthdate">Birthdate (optional):</label>
            <input
              className={styles.input}
              type="date"
              id="birthdate"
              name="birthdate"
              value={birthdate}
              onChange={(e) => setBirthdate(e.target.value)}
              autoComplete="off"
            />
          </div>
          <div className={styles['input-group']}>
            <label className={styles.checkboxContainer}>
              <input
                className={styles.checkbox}
                type="checkbox"
                id="over18"
                name="over18"
                checked={isOver18}
                onChange={(e) => setIsOver18(e.target.checked)}
                disabled={isCheckboxDisabled}
                required
              />
              <span className={styles.checkboxText}>
                I confirm that I am 18 years old or over
              </span>
            </label>
          </div>
          <div className={styles['input-group']}>
            <label className={styles.label} htmlFor="referralCode">Referral Code (optional):</label>
            <input
              className={styles.input}
              type="text"
              id="referralCode"
              name="referralCode"
              value={referralCode}
              onChange={(e) => handleReferralCodeChange(e.target.value)}
              onBlur={handleReferralCodeBlur}
              autoComplete="off"
            />
            {referralCodeStatus && (
              <p className={referralCodeStatus === 'valid' ? styles.success : styles.error}>
                {referralCodeMessage}
              </p>
            )}
          </div>
          <div className={styles['input-group']}>
            <label className={styles.checkboxContainer}>
              <input
                className={styles.checkbox}
                type="checkbox"
                id="terms"
                name="terms"
                checked={acceptTerms}
                onChange={(e) => setAcceptTerms(e.target.checked)}
                required
              />
              <span className={styles.checkboxText}>
                I accept the{" "}
                <span onClick={(e) => e.preventDefault()}>
                  <TsAndCsSheet title="Terms & Conditions" link="/termsandconditions" />
                </span>{" "}
                and{" "}
                <span onClick={(e) => e.preventDefault()}>
                  <TsAndCsSheet title="Privacy Policy" link="/privacypolicy" />
                </span>.
              </span>
            </label>
          </div>
          <div>
            <button
              className={styles.button}
              type="submit"
              disabled={isReferralValidating}
            >
              Sign Up for free!
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignupForm;

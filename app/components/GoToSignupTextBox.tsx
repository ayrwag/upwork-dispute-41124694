import React, { Dispatch, SetStateAction } from 'react';
import { Button } from '@radix-ui/themes';
import styles from './GoToSignupTextBox.module.css';

interface IProps {
  setFace: Dispatch<SetStateAction<string>>
}

const GoToSignupTextBox = (props: IProps) => {
  const { setFace } = props;

  return (
    <div className={styles.signuparea}>
      <p className={styles.signuptext}>
        Don&apos;t have an account?
      </p>

      <Button
        variant="ghost"
        size="3"
        className={styles.signupbutton}
        style={{ color: '#1e354b', fontWeight: 'bold' }}
        onClick={() => setFace('signup')}
      >
        Sign Up
      </Button>
    </div>
  );
};

export default GoToSignupTextBox;

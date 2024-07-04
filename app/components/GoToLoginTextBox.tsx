import React, { Dispatch, SetStateAction } from 'react';
import { Button } from '@radix-ui/themes';
import styles from './GoToSignupTextBox.module.css';

interface IProps {
  setFace: Dispatch<SetStateAction<string>>
}

const GoToLoginTextBox = (props: IProps) => {
  const { setFace } = props;

  return (
    <div className={styles.signuparea}>
      <p className={styles.signuptext}>
        Already have an account?
      </p>

      <Button
        variant="ghost"
        size="3"
        className={styles.signupbutton}
        style={{ color: '#193147', fontWeight: 'bold' }}
        onClick={() => setFace('login')}
      >
        Log in
      </Button>
    </div>
  );
};

export default GoToLoginTextBox;

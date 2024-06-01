import { Button } from '@radix-ui/themes';
import styles from './GoToSignupTextBox.module.css';

const GoToSignupTextBox = () => {
  return (
    <div className={styles.signuparea}>
      <p className={styles.signuptext}>
        Don’t have an account?
      </p>

      <Button
        variant="ghost"
        size="3"
        className={styles.signupbutton}
        style={{ color: '#1e354b', fontWeight: 'bold' }}
      >
        Sign Up
      </Button>
    </div>
  );
};

export default GoToSignupTextBox;

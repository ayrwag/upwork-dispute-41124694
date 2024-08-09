// app/components/PubLayout.tsx
import { ReactNode } from 'react';
import styles from './PubLayout.module.css';
import Footer from './Footer';

interface IProps {
  children: ReactNode;
}
const PubLayout = (props: IProps) => {
  return (
    <div className={styles.bgimg}>
      <div className={styles.outer}>
        <div>{props.children}</div>
      </div>
      <Footer />
    </div>
  );
};

export default PubLayout;

import { ReactNode } from 'react';
import './styles/landing.css';
import Footer from './Footer';

interface IProps {
  children: ReactNode;
}
const PubLayout = (props: IProps) => {
  return (
    <div className="bg-img">
      <div className="outer">
        <div>{props.children}</div>
      </div>
      <Footer />
    </div>
  );
};

export default PubLayout;

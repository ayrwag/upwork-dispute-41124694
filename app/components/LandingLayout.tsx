import { ReactNode } from 'react';
import './styles/landing.css';
import CloudBanner from './CloudBanner';

interface IProps {
  children: ReactNode;
}

const LandingLayout = (props: IProps) => {
  return (
    <div className="bg-img">
      <div className="outer">
        <div>
          <CloudBanner />
        </div>
        <div>{props.children}</div>
      </div>
    </div>
  );
};

export default LandingLayout;

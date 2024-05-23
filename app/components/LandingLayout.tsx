import { ReactNode } from 'react';
import './styles/landing.css';

interface IProps {
  children: ReactNode;
}
const LandingLayout = (props: IProps) => {
  return (
    <div className="bg-img">
      <div className="outer">
        <div className="inner">{props.children}</div>
      </div>
    </div>
  );
};

export default LandingLayout;

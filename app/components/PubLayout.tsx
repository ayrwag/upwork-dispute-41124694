import { ReactNode } from 'react';
import './styles/landing.css';

interface IProps {
  children: ReactNode;
}
const PubLayout = (props: IProps) => {
  return (
    <div className="bg-img">
      <div className="outer">
        <div>{props.children}</div>
      </div>
    </div>
  );
};

export default PubLayout;

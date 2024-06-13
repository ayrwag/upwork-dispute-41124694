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
      <div className='footer'>
        &copy; 2024 ZeminiBlue Technologies, LLC. All rights reserved.
      </div>
    </div>
  );
};

export default PubLayout;

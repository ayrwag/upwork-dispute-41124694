import { ReactNode } from 'react';
import './styles/landing.css';
import Cloud1 from '@/public/landing/clouds/cloud1.png';
import Cloud2 from '@/public/landing/clouds/cloud2.png';
import Cloud3 from '@/public/landing/clouds/cloud3.png';
import Cloud4 from '@/public/landing/clouds/cloud4.png';
import Cloud5 from '@/public/landing/clouds/cloud5.png';
import Image from 'next/image';

interface IProps {
  children: ReactNode;
}
const LandingLayout = (props: IProps) => {
  return (
    <div className="bg-img">
      <div className="outer">
        <div className="clouds">
          <Image
            src={Cloud1}
            alt="decorative element cloud"
            className="cloud1"
          />
          <Image
            src={Cloud2}
            alt="decorative element cloud"
            className="cloud2"
          />
          <Image
            src={Cloud3}
            alt="decorative element cloud"
            className="cloud3"
          />
          <Image
            src={Cloud4}
            alt="decorative element cloud"
            className="cloud4"
          />
          <Image
            src={Cloud5}
            alt="decorative element cloud"
            className="cloud5"
          />
        </div>
        <div className="">{props.children}</div>
      </div>
    </div>
  );
};

export default LandingLayout;

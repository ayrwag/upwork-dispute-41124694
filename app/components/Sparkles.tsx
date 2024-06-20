import Image from 'next/image';
import React from 'react';
import Sparkle from '../../public/icons/sparkle.svg';
import SparkleBig from '../../public/icons/sparklebig.svg';
import SunFlares from '../../public/icons/sunflares.svg';

interface Image {
    src: string;
    alt: string;
}

const Sparkles: React.FC = () => {
    return (
        <div>
            <Image src={SparkleBig} alt="" className="sparklebig" style={{ top: '-15%', left: '20.5%', width: '16vw', height: '16vw', rotate: '-17deg', zIndex: '200', opacity: '0'  }} />
            <Image src={Sparkle} alt="" className="sparkle2" style={{ top: '6.3%', left: '29.7%', width: '8.4vw', height: '8.4vw', opacity: '0' }} />
            <Image src={Sparkle} alt="" className="sparkle3" style={{ top: '76.2%', left: '74%', width: '10vw', height: '10vw', rotate: '45deg', opacity: '0'  }} />
            <Image src={Sparkle} alt="" className="sparkle4" style={{ top: '3%', left: '81.5%', width: '10vw', height: '10vw', rotate: '30deg', opacity: '0'  }} />
            <Image src={SunFlares} alt="" style={{ position: 'absolute', top: '4.3%', left: '29%', width: '22vw', height: '22vw', opacity: '0.85', zIndex: '200', rotate: '-7deg' }} />
        </div>
    );
};

export default Sparkles;

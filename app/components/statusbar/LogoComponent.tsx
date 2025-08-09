import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Logo from '../../../public/layouts/logo-login.svg';
import { useDeviceType } from '@/app/hooks/useDeviceType';

const LogoComponent = ({ linkDisabled = false }) => {
    const deviceType = useDeviceType();

    const logoImage = (
        <div className={deviceType === 'mobile' ? 'ml-8' : 'flex items-center no-underline'}>
            <Image
                src={Logo}
                alt="Atmospheric Arcana™ Logo"
                width={135}
                style={{height: 'auto'}}
                priority
            />
            {deviceType != 'mobile' && (
                <div className="font-['MakBold'] text-white text-xl font-bold leading-none ">
                    Atmospheric Arcana
                    <span className="text-[10px] absolute text-white ml-2">TM</span>
                </div>
            )}
        </div>
    );

    return (
        <div className={deviceType === 'mobile' ? 'absolute left-px top-px -translate-x-[35%]' : 'absolute left-5 flex items-center'}>
            {linkDisabled ? (
                logoImage
            ) : (
                <Link href="/" passHref>
                    {logoImage}
                </Link>
            )}
        </div>
    );
};

export default LogoComponent;

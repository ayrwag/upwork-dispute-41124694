'use client';
import './styles/landing.css';
import Image from 'next/image';
import React, { CSSProperties, useState } from 'react';
import cardImg from '../../public/icons/two_cards.png';
import Link from 'next/link';
import ArrowRight from '../../public/icons/arrow_right.svg';
import { useUserStore } from '../store/userStore';
import PubLayout from './PubLayout';
import AtmosLogo from '@/public/icons/logo-landing.png';
import TopStatusBar from './TopStatusBar';
import LoginOrSignup from './LoginOrSignup';
import Sparkle from '../../public/icons/sparkle.svg';
import SparkleBig from '../../public/icons/sparklebig.svg';
import SunFlares from '../../public/icons/sunflares.svg';
import CloudBanner from './CloudBanner';

const LandingPage = () => {
  const user = useUserStore((state) => state.user);
  const links = [
    {
      title: 'Tarot Reading Market',
      styles: { left: '22%', top: '16%' },
      href: '/newreading',
    },
    {
      title: 'Fun! Quizzes!',
      styles: { left: '70%', top: '16%' },
      href: '/fun',
    },
    {
      title: 'Explore Tarot',
      styles: { left: '15%', top: '45%' },
      href: '/exploretarot',
    },
    {
      title: 'The Collective Forecast Center',
      styles: { left: '75%', top: '45%' },
      href: '/community',
    },
    {
      title: 'My Tarot Journey',
      styles: { left: '22%', top: '70%' },
      href: '/myjourney',
    },
  ];

  if (user && !user.isEmailVerified) {
    links.push({
      title: 'Verify Email',
      styles: { left: '70%', top: '70%' },
      href: '/validate',
    });
  }

  return (
    <PubLayout>
      <CloudBanner />
      <div
        className="flex fixed text-white items-center"
        style={{ right: 35, top: 24, zIndex: 200 }}
      >
        {user ? <TopStatusBar /> : <LoginOrSignup />}
      </div>

      <div>
        {links.map((link, i) => {
          return (
            <Link
              key={link.title}
              href={link.href}
              style={link.styles}
              className="absolute z-100 w-12-percent text-primary"
            >
              <div style={{width: '93%'}}>
                <Image
                  src={cardImg}
                  alt={link.title}
                  style={{ width: '100%' }}
                />

                <span className="absolute card-text text-center">
                  {link.title}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
      <Image src={SparkleBig} alt="" className="sparklebig" style={{ top: '-15%', left: '20.5%', width: '16vw', height: '16vw', rotate: '-17deg', zIndex: '200', opacity: '0'  }} />
      <Image src={Sparkle} alt="" className="sparkle2" style={{ top: '6.3%', left: '29.7%', width: '8.4vw', height: '8.4vw', opacity: '0' }} />
      <Image src={Sparkle} alt="" className="sparkle3" style={{ top: '76.2%', left: '74%', width: '10vw', height: '10vw', rotate: '45deg', opacity: '0'  }} />
      <Image src={Sparkle} alt="" className="sparkle4" style={{ top: '3%', left: '81.5%', width: '10vw', height: '10vw', rotate: '30deg', opacity: '0'  }} />
      <Image src={SunFlares} alt="" style={{ position: 'absolute', top: '4.3%', left: '29%', width: '22vw', height: '22vw', opacity: '0.85', zIndex: '200', rotate: '-7deg' }} />
      <div className="landing-box">
        <Image src={AtmosLogo} alt="Atmos logo" className="logo-center" />
        <div className="flex">
          <div className="landing-title text-primary">
            Atmospheric {<br />} Arcana
            <span className="tm">TM</span>
          </div>
        </div>

        <p className="landing-subtitle text-primary noto-reg">
          A new path to tarot insight
        </p>
        <Link href="/do" style={{ zIndex: 200 }}>
          <div
            className="enter-btn-img"
            style={{ boxShadow: '0 8px 8px 0px rgba(0,0,0,0.25)', display: 'inline-block' }}
          >
            <div className="flex enter-btn-content">
              <div className="enter-btn-sub-text noto-reg">get your</div>
              <div className="flex items-center" style={{ flex: '1', justifyContent: 'center' }}>
                <div
                  className="enter-btn-text noto-reg"
                  style={{ fontFamily: 'NotoSans-Regular' }}
                >
                  Daily Outlook
                </div>
              </div>
              <div style={{ display: 'inline-flex', alignItems: 'center' }}>
                <Image
                  src={ArrowRight}
                  alt="Arrow Right"
                  className="arrow-icon"
                />
              </div>
            </div>
          </div>
        </Link>
      </div>
    </PubLayout>
  );
};

export default LandingPage;

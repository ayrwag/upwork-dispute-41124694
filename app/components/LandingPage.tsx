'use client';
import './styles/landing.css';
import Shines from '../../public/layouts/logo-shines.svg';
import Image from 'next/image';
import React, { CSSProperties, useState } from 'react';
import cardImg from '../../public/icons/card-icon.svg';
import Link from 'next/link';
import EnterBtn from '../../public/layouts/enter-btn.svg';
import ArrowRight from '../../public/icons/arrow_right.svg';
import { useUserStore } from '../store/userStore';
import LandingLayout from './LandingLayout';
import LoginImg from '../../public/icons/login-btn.svg';
import AtmosLogo from '@/public/icons/logo-landing.png';
import TopStatusBar from './TopStatusBar';
import LoginOrSignup from './LoginOrSignup';

const LandingPage = () => {
  const user = useUserStore((state) => state.user);
  const links = [
    {
      title: 'New Tarot Reading',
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

  return (
    <LandingLayout>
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
      <Image src={Shines} alt="shines" className="logo-img" />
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
        <Link href="/do/form" style={{ zIndex: 200 }}>
          <div
            className="enter-btn-img"
            style={{ boxShadow: '0 4px 4px 0px rgba(0,0,0,0.25)', display: 'inline-block' }}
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
    </LandingLayout>
  );
};

export default LandingPage;

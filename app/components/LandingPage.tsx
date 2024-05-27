'use client';
import './styles/landing.css';
import Shines from '../../public/layouts/logo-shines.svg';
import Image from 'next/image';
import React, { CSSProperties, useState } from 'react';
import cardImg from '../../public/icons/card-icon.svg';
import Link from 'next/link';
import { Button, Dialog } from '@radix-ui/themes';
import EnterBtn from '../../public/layouts/enter-btn.svg';
import ArrowRight from '../../public/icons/arrow_right.svg';
import { useUserStore } from '../store/userStore';
import LogoutLink from './LogoutLink';
import LandingLayout from './LandingLayout';
import LoginImg from '../../public/icons/login-btn.svg';
import LoginModal from './LoginModal';
import AtmosLogo from '@/public/icons/logo-landing.png';

const LandingPage = () => {
  const user = useUserStore((state) => state.user);
  const logout = useUserStore((state) => state.logout);
  const links = [
    {
      title: 'New Tarot Reading',
      styles: { left: '22%', top: '15%' },
      href: '/newreading',
    },
    {
      title: 'Fun! Quizzes! Slots!',
      styles: { left: '70%', top: '15%' },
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
        {user ? (
          <Button
            variant="ghost"
            size="3"
            style={{ color: 'white', cursor: 'pointer' }}
            className="cursor-pointer"
            onClick={() => logout()}
          >
            Log out
          </Button>
        ) : (
          <>
            <Button
              variant="ghost"
              size="3"
              style={{ color: 'white', cursor: 'pointer' }}
              className="login-out-btn"
            >
              Sign up
            </Button>
            <div className="mx-3 font-lg"> | </div>
            <Dialog.Root>
              <Dialog.Trigger>
                <Button
                  style={{ color: 'white', cursor: 'pointer' }}
                  variant="ghost"
                  size="3"
                  className="text-white login-out-btn"
                >
                  Login
                </Button>
              </Dialog.Trigger>
              <LoginModal />
            </Dialog.Root>
          </>
        )}

        <Image src={LoginImg} alt="Login to Atmos" className="ml-4 avatar" />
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
              <div className="">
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

        <p className="landing-subtitle text-primary">
          A new path to tarot insight
        </p>
        <Link href="/do/form" style={{ zIndex: 200 }}>
          <div
            className="enter-btn-img"
            style={{ boxShadow: '0 4px 4px 0px rgba(0,0,0,0.25)' }}
          >
            <div className="flex enter-btn-content">
              <div className="enter-btn-sub-text">get your</div>
              <div className="flex items-center">
                <div className="enter-btn-text" style={{}}>
                  Daily Outlook
                </div>
              </div>

              <Image
                src={ArrowRight}
                alt="Arrow Right"
                className="arrow-icon"
              />
            </div>
          </div>
        </Link>
      </div>
    </LandingLayout>
  );
};

export default LandingPage;

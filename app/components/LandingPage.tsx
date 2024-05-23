'use client';
import './styles/landing.css';
import logo from '../../public/layouts/logo-shines.svg';
import Image from 'next/image';
import React, { CSSProperties, useState } from 'react';
import cardImg from '../../public/layouts/card-icon.png';
import Link from 'next/link';
import { Button, Dialog } from '@radix-ui/themes';
import EnterBtn from '../../public/layouts/enter-btn.svg';
import ArrowRight from '../../public/icons/arrow_right.svg';
import { useUserStore } from '../store/userStore';
import LogoutLink from './LogoutLink';
import LandingLayout from './LandingLayout';
import LoginImg from '../../public/icons/login-btn.svg';
import LoginModal from './LoginModal';

const LandingPage = () => {
  const user = useUserStore((state) => state.user);
  console.log('user?', user);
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
  const logOutUser = () => {
    // write function to log out user here
  };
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
            onClick={logOutUser}
          >
            Log out
          </Button>
        ) : (
          <>
            <Button
              variant="ghost"
              size="3"
              style={{ color: 'white', cursor: 'pointer' }}
              className="cursor-pointer"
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
                  className="text-white"
                >
                  Login
                </Button>
              </Dialog.Trigger>
              <LoginModal />
            </Dialog.Root>
          </>
        )}

        <Image src={LoginImg} alt="Login to Atmos" className="ml-4" />
      </div>

      <div>
        {links.map((link, i) => {
          return (
            <Link
              key={link.title}
              href={link.href}
              style={link.styles}
              className="absolute z-100"
            >
              <div className="">
                <Image src={cardImg} alt={link.title} />

                <span className="absolute card-text text-center">
                  {link.title}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
      <Image src={logo} alt="Atmos logo" className="logo-img" />
      <div className="landing-box">
        <h1 className="landing-title text-primary">
          Atmospheric {<br />} Arcana
        </h1>
        <p className="landing-subtitle text-primary">
          A new path to tarot insight
        </p>
        <div>
          <Link href="/do/form">
            <div>
              <Image
                src={ArrowRight}
                alt="Arrow Right"
                className="arrow-icon"
              />
              <Image
                src={EnterBtn}
                alt="button background image"
                className="shadow-md enter-btn-img"
              />
              <div className="enter-btn-sub-text">get your</div>
              <div className="enter-btn-text">Daily Outlook</div>
            </div>
          </Link>
        </div>
      </div>
    </LandingLayout>
  );
};

export default LandingPage;

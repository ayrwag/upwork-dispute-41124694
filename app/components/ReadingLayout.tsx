import { ReactNode } from 'react';
import './styles/landing.css';
import styles from './ReadingLayout.module.css';
import LogoReading from '../../public/layouts/logo-login.svg';
import Image from 'next/image';
import { HamburgerMenuIcon } from '@radix-ui/react-icons';
import { DropdownMenu, Button, IconButton } from '@radix-ui/themes';
import LoginImg from '../../public/icons/avatar_cloud.svg';
import ReadingSubMenu from './ReadingSubMenu';

interface IProps {
  children: ReactNode;
}
const ReadingLayout = (props: IProps) => {
  return (
    <div className={styles.bgImg}>
      <div className={`${styles.logoNav} flex items-center justify-between`}>
        <div className="flex items-center">
          <Image
            src={LogoReading}
            alt="Atomos Logo"
            className={styles.logoImg}
          />
          <h1 className={`${styles.logotext} mb-5`}>Atmospheric Arcana </h1>
          <p className={`text-xs primary-bold ${styles.tm}`}>TM</p>
        </div>
        <div className={styles.menu}>
          <p className="text-white secondary-normal">Hello John,</p>
          <Image src={LoginImg} alt="Login to Atomos" className="ml-4" />
          <DropdownMenu.Root>
            <DropdownMenu.Trigger>
              <Button variant="soft" className="text-white bg-transparent">
                <DropdownMenu.TriggerIcon className="text-white bg-transparent" />
              </Button>
            </DropdownMenu.Trigger>
          </DropdownMenu.Root>
          <IconButton variant="ghost">
            <HamburgerMenuIcon
              color="white"
              className={`${styles.hamburgerIcon}`}
            />
          </IconButton>
        </div>
      </div>

      <ReadingSubMenu />

      <div className={styles.outer}>{props.children}</div>
    </div>
  );
};

export default ReadingLayout;

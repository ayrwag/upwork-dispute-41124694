import React from 'react';
import styles from '../styles/TopStatusBar.module.css';
import { useRouter } from 'next/navigation';
import { useUserStore } from '../../store/userStore';
import { useTheme } from "next-themes";
import { SunIcon, MoonIcon } from "@radix-ui/react-icons";
import HamburgerMenuIcon from '../../../public/icons/hamburgermenu.svg';
import Image from 'next/image';
import MenuCloudImg from '/public/menucloud.png';
import {
    Menubar,
    MenubarContent,
    MenubarItem,
    MenubarMenu,
    MenubarSeparator,
    MenubarTrigger,
    MenubarSub,
    MenubarSubTrigger,
    MenubarSubContent
  } from "@/components/ui/menubar"
  import useServerLogout from '../../hooks/useServerLogout';
import { useDeviceType } from '@/app/hooks/useDeviceType';
  
const UserMenu = () => {
    const { theme, setTheme } = useTheme();
    const router = useRouter();
    const logout = useUserStore((state) => state.logout);
    const user = useUserStore((state) => state.user);
    const firstName = user?.firstName || '';
    const serverLogout = useServerLogout();
    const deviceType = useDeviceType();

    const handleLogout = () => {
        const token = user?.token || undefined;
        if (token) {
          serverLogout(token);
        }
        logout();
        router.push('/sunset');
    };

    return (
        <div className={styles.userMenu}>
            {deviceType != 'mobile' && firstName != '' && (
                <span className={styles.membershipinfo}>Hello, {firstName}!</span>
            )}
            <Menubar className={styles.menubar}>
                <MenubarMenu>
                    <MenubarTrigger className={styles.menubarTrigger}>
                        {deviceType === 'mobile' ? (
                            <Image src={HamburgerMenuIcon} width={27} height={27} alt="Open Menu" className={styles.hamburgerMenuIcon} />
                        ) : (
                            <Image src={MenuCloudImg} alt="Login to Atmos" className={styles.menuCloudImg} />
                        )}
                    </MenubarTrigger>
                    <MenubarContent align="end">
                        <MenubarItem onClick={() => router.push('/myjourney')}>My Tarot Journey</MenubarItem>
                        <MenubarItem onClick={() => router.push('/membership')}>Membership</MenubarItem>
                        <MenubarItem onClick={() => router.push('/getcoins')}>Purchase Cloud Coins</MenubarItem>
                        <MenubarSeparator />
                        <MenubarSub>
                            <MenubarSubTrigger data-side='left'>Readings</MenubarSubTrigger>
                            <MenubarSubContent>
                                <MenubarItem onClick={() => router.push('/do')}>Daily Outlook</MenubarItem>
                                <MenubarItem onClick={() => router.push('/market')}>New Reading</MenubarItem>
                                <MenubarItem onClick={() => router.push('/community')}>Collective Card</MenubarItem>
                                <MenubarItem onClick={() => router.push('/reading')}>My History</MenubarItem>
                            </MenubarSubContent>
                        </MenubarSub>
                        <MenubarSeparator />
                        <MenubarItem onClick={() => router.push('/settings')}>Settings</MenubarItem>
                        <MenubarItem onClick={() => setTheme('light')}><SunIcon className='mx-1' />Light Mode</MenubarItem>
                        <MenubarItem onClick={() => setTheme('dark')}><MoonIcon className='mx-1' /> Dark Mode</MenubarItem>
                        <MenubarSeparator />
                        <MenubarItem onClick={() => router.push('/help')}>Help</MenubarItem>
                        <MenubarSeparator />
                        <MenubarItem onClick={() => handleLogout()}>Logout</MenubarItem>
                    </MenubarContent>
                </MenubarMenu>
            </Menubar>
        </div>
    );
};

export default UserMenu;

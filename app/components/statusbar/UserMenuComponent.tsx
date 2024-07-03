import React from 'react';
import styles from '../styles/TopStatusBar.module.css';
import { useRouter } from 'next/navigation';
import { useUserStore } from '../../store/userStore';
import { useTheme } from "next-themes";
import { SunIcon, MoonIcon } from "@radix-ui/react-icons";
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
  
const UserMenu = () => {
    const { theme, setTheme } = useTheme();
    const router = useRouter();
    const logout = useUserStore((state) => state.logout);
    const user = useUserStore((state) => state.user);
    const firstName = user?.firstName || 0;
    const serverLogout = useServerLogout();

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
            <span className={styles.membershipinfo}>Hello, {firstName}!</span>
            <Menubar className={styles.menubar}>
                <MenubarMenu>
                    <MenubarTrigger className={styles.menubarTrigger}>
                        <Image src={MenuCloudImg} alt="Login to Atmos" className={styles.menuCloudImg} />
                    </MenubarTrigger>
                    <MenubarContent>
                        <MenubarItem onClick={() => router.push('/myjourney')}>My Tarot Journey</MenubarItem>
                        <MenubarItem onClick={() => router.push('/membership')}>Membership</MenubarItem>
                        <MenubarItem onClick={() => router.push('/getcoins')}>Purchase Cloud Coins</MenubarItem>
                        <MenubarSeparator />
                        <MenubarSub>
                            <MenubarSubTrigger data-side='left'>Readings</MenubarSubTrigger>
                            <MenubarSubContent>
                                <MenubarItem onClick={() => router.push('/do')}>Daily Outlook</MenubarItem>
                                <MenubarItem onClick={() => router.push('/newreading')}>New Reading</MenubarItem>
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

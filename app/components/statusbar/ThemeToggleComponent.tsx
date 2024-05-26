import React from 'react';
import { IconButton } from "@radix-ui/themes";
import { SunIcon, MoonIcon } from "@radix-ui/react-icons";
import { useTheme } from "next-themes";
import styles from '../styles/TopStatusBar.module.css';

const ThemeToggle = () => {
    const { theme, setTheme } = useTheme();

    return (
        <div className={styles.themeToggle}>
            <IconButton variant="outline" onClick={() => setTheme("light")}>
                <SunIcon />
            </IconButton>
            <IconButton variant="outline" onClick={() => setTheme("dark")}>
                <MoonIcon />
            </IconButton>
        </div>
    );
};

export default ThemeToggle;

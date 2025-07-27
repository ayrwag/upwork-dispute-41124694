import React from "react";
import LogoComponent from "./statusbar/LogoComponentNew";
import UserMenuNew from "./statusbar/UserMenuComponentNew";
import styles from "./styles/TopStatusBarNew.module.css";
import CoinBalanceNew from "./CoinBalanceNew";
import { useUserStore } from "../store/userStore";
import { useDeviceType } from "@/app/hooks/useDeviceType";

const TopStatusBarNew: React.FC = () => {
  const coins = useUserStore((state) => state.coins);
  const user = useUserStore((state) => state.user);
  const firstName = user?.firstName || 0;
  const deviceType = useDeviceType();

  return (
    <div
      className={styles.statusbar + " min-h-24 max-w-4xl"}
      style={{ background: "linear-gradient(15deg, #2E5592 0%, #1A4CA6 100%)" }}
      id="headerarea"
    >
      <LogoComponent />
      <div className={styles.rightItems}>
        <div className="mr-5 flex flex-col items-end">
          {deviceType != "mobile" && (
            <span className={styles.membershipinfo}>Hello, {firstName}!</span>
          )}
          <CoinBalanceNew coins={coins} />
        </div>
        <UserMenuNew />
      </div>
    </div>
  );
};

export default TopStatusBarNew;

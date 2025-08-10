import React from "react";
import LogoComponent from "./statusbar/LogoComponent";
import UserMenuNew from "./statusbar/UserMenuComponent";
import styles from "./styles/TopStatusBarNew.module.css";
import CoinBalanceNew from "./CoinBalance";
import { useUserStore } from "../store/userStore";
import { useDeviceType } from "@/app/hooks/useDeviceType";

const TopStatusBarNew: React.FC = () => {
  const coins = useUserStore((state) => state.coins);
  const user = useUserStore((state) => state.user);
  const firstName = user?.firstName || 0;
  const deviceType = useDeviceType();

  return (
    <div
      className={styles.statusbar + " min-h-24 backdrop-blur-sm border-blue-200/50"}
      style={{ background: "linear-gradient(105deg, rgb(57, 98, 191, 0.05) 0%, rgb(25, 69, 151, 0.05) 100%)" }}
      id="headerarea"
    >
      <LogoComponent />
      <div className={styles.rightItems}>
        <div className="mr-5 flex items-end gap-5">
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

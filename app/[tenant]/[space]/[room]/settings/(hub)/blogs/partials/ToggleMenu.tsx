import React from "react";
import styles from "./ToggleMenu.module.scss";
import Link from "next/link";
import { usePathname } from "next/navigation";
import useNavigation from "hooks/useNavigation";
import routes from "routes";

export type TActive = "Settings" | "Approvals";

interface ToggleMenuProps {
  active: TActive;
  setActive: Dispatch<TActive>;
}

const ToggleMenu = (props: ToggleMenuProps) => {
  const { active, setActive } = props;
  const isRequest = active === "Approvals";
  return (
    <ul className={styles.menu}>
      <li className={!isRequest ? styles["menu--active"] : ""}>
        <button onClick={() => setActive("Settings")}>Settings</button>
      </li>
      <li className={isRequest ? styles["menu--active"] : ""}>
        <button onClick={() => setActive("Approvals")}>Approval</button>
      </li>
    </ul>
  );
};

export default ToggleMenu;

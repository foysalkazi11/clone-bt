import React from "react";
import styles from "./ToggleMenu.module.scss";
import Link from "next/link";
import { usePathname } from "next/navigation";
import useNavigation from "hooks/useNavigation";
import routes from "routes";

export type TActive = "Participants" | "Access";

interface ToggleMenuProps {
  active: TActive;
  setActive: Dispatch<TActive>;
}

const ToggleMenu = (props: ToggleMenuProps) => {
  const { active, setActive } = props;
  const pathName = usePathname();
  const navigate = useNavigation();
  const isRequest = active === "Access";
  return (
    <ul className={styles.menu}>
      <li className={!isRequest ? styles["menu--active"] : ""}>
        <button onClick={() => setActive("Participants")}>Participants</button>
      </li>
      <li className={isRequest ? styles["menu--active"] : ""}>
        <button onClick={() => setActive("Access")}>Access</button>
      </li>
    </ul>
  );
};

export default ToggleMenu;

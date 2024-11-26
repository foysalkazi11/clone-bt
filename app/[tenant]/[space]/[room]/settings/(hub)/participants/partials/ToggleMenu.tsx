import React from "react";
import styles from "./ToggleMenu.module.scss";
import Link from "next/link";
import { usePathname } from "next/navigation";
import useNavigation from "hooks/useNavigation";
import routes from "routes";

const ToggleMenu = () => {
  const pathName = usePathname();
  const navigate = useNavigation();
  const isRequest = pathName?.includes("request");
  return (
    <ul className={styles.menu}>
      <li className={!isRequest ? styles["menu--active"] : ""}>
        <Link
          href={navigate.toSpace({
            page: routes.settings.space.participants,
          })}
        >
          Participants
        </Link>
      </li>
      <li className={isRequest ? styles["menu--active"] : ""}>
        <Link
          href={navigate.toSpace({
            page: routes.settings.space.participants,
            extension: ["request"],
          })}
        >
          Request
        </Link>
      </li>
    </ul>
  );
};

export default ToggleMenu;

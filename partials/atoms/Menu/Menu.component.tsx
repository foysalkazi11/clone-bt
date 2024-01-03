import { IconDefinition } from "@fortawesome/fontawesome-common-types";
import Link from "next/link";
import React, { forwardRef, useState } from "react";

import Icon from "../Icon/Icon.component";
import styles from "./Menu.module.scss";
import useHideOnClickOutside from "hooks/interface/useHideOnClickOutside";

export type TMenu = {
  title: string;
  icon?: IconDefinition;
  url?: string;
  handler?: any;
};

interface MenuProps {
  items?: TMenu[];
  children: React.ReactNode;
}

const Menu = forwardRef<HTMLDivElement, MenuProps>((props) => {
  const { children, items } = props;
  const [show, setShow] = useState(false);
  const ref = useHideOnClickOutside(() => {
    setShow(false);
  });
  return (
    <div
      ref={ref}
      className={styles.menu}
      onClick={() => {
        setShow(true);
      }}
    >
      {children}
      <div className={`${styles.menu__list} ${show ? styles["menu__list--show"] : ""}`}>
        <ul>
          {items &&
            items.map((menu) => (
              <li key={menu.title}>
                <Link
                  href={menu.url || ""}
                  onClick={(e) => {
                    if (menu && menu?.handler) {
                      e.preventDefault();
                      menu.handler(e);
                    }
                    setShow(false);
                    e.stopPropagation();
                  }}
                >
                  <Icon icon={menu.icon} className="mr-10" />
                  {menu.title}
                </Link>
              </li>
            ))}
        </ul>
      </div>
    </div>
  );
});

Menu.displayName = "Menu";
Menu.defaultProps = {
  items: [],
};

export default Menu;

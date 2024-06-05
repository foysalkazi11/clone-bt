import { IconDefinition } from "@fortawesome/fontawesome-common-types";
import Link from "next/link";
import React, { JSXElementConstructor, ReactElement, useState } from "react";

import Icon from "../Icon/Icon.component";
import styles from "./Menu.module.scss";
import useHideOnClickOutside from "hooks/interface/useHideOnClickOutside";
import { TippyPopover } from "library/tippy";
//import "tippy.js/themes/light-border.css";

export type TMenu = {
  title: string;
  icon?: IconDefinition;
  url?: string;
  handler?: any;
};

interface MenuProps {
  items?: TMenu[];
  children: ReactElement<any, string | JSXElementConstructor<any>> | undefined;
}

const Menu = (props: MenuProps) => {
  const { children, items = [] } = props;
  const [show, setShow] = useState(false);
  const ref = useHideOnClickOutside(() => {
    setShow(false);
  });

  return (
    <TippyPopover
      content={
        <div
        // ref={ref}
        // className={styles.menu}
        // onClick={() => {
        //   setShow(true);
        // }}
        >
          {items?.length ? (
            <div
              className={`${styles.menu__list} ${styles["menu__list--show"]}`}
            >
              <ul>
                {items?.map((menu) => (
                  <li key={menu.title}>
                    <Link
                      href={menu.url || ""}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (menu && menu?.handler) {
                          e.preventDefault();
                          menu.handler(e);
                        }
                        setShow(false);
                      }}
                    >
                      <Icon icon={menu.icon} className="mr-10" />
                      {menu.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      }
    >
      {children}
    </TippyPopover>
  );
};

export default Menu;

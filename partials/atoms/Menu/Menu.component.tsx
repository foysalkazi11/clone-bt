import { IconDefinition } from "@fortawesome/fontawesome-common-types";
import Link from "next/link";
import React, { JSXElementConstructor, ReactElement, useState } from "react";

import Icon from "../Icon/Icon.component";
import styles from "./Menu.module.scss";
import useHideOnClickOutside from "hooks/interface/useHideOnClickOutside";
import { TippyPopover } from "library/tippy";
//import "tippy.js/themes/light-border.css";
import Popover from "@popperjs/core";

export type TMenu = {
  title: string;
  icon?: IconDefinition;
  iconColor?: string;
  url?: string;
  handler?: any;
  submenu?: TMenu[];
  downloadable?: boolean;
};

interface MenuProps {
  items?: TMenu[];
  children: ReactElement<any, string | JSXElementConstructor<any>> | undefined;
  placement?: Popover.Placement;
}

const Menu = (props: MenuProps) => {
  const { children, items = [], placement = "auto" } = props;
  const [show, setShow] = useState(false);
  const ref = useHideOnClickOutside(() => {
    setShow(false);
  });

  return (
    <TippyPopover
      placement={placement}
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
                    {menu?.submenu?.length ? (
                      <Menu placement="right" items={menu?.submenu}>
                        <MenuItem menu={menu} />
                      </Menu>
                    ) : (
                      <MenuItem menu={menu} />
                    )}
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

type MenuProp = {
  menu: TMenu;
  setShow?: (value: React.SetStateAction<boolean>) => void;
};
const MenuItem = ({ menu, setShow = () => {} }: MenuProp) => {
  if (menu?.url) {
    return (
      <Link
        className={styles.menu__list__item}
        href={menu.url || ""}
        download={menu?.downloadable}
        onClick={(e) => {
          e.stopPropagation();
          setShow(false);
        }}
      >
        <IconAndText menu={menu} />
      </Link>
    );
  }
  return (
    <div
      className={styles.menu__list__item}
      onClick={(e) => {
        e.stopPropagation();
        if (menu && menu?.handler) {
          e.preventDefault();
          menu.handler(e);
        }
        setShow(false);
      }}
    >
      <IconAndText menu={menu} />
    </div>
  );
};

const IconAndText = ({ menu }: { menu: TMenu }) => {
  const { icon = "", iconColor = "", title = "" } = menu;
  return (
    <>
      {icon && (
        <Icon icon={icon} color={iconColor || ""} size={16} className="mr-10" />
      )}
      {title}
    </>
  );
};

export default Menu;

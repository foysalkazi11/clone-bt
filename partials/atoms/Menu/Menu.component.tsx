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
  value?: string;
  isSelected?: boolean;
  icon?: IconDefinition;
  url?: string;
  handler?: (value?: TMenu) => void;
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
  // const [show, setShow] = useState(false);
  // const ref = useHideOnClickOutside(() => {
  //   setShow(false);
  // });

  return (
    <TippyPopover
      placement={placement}
      content={
        <div>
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

type MenuItemProp = {
  menu: TMenu;
  setShow?: (value: React.SetStateAction<boolean>) => void;
};
const MenuItem = ({ menu, setShow = () => {} }: MenuItemProp) => {
  if (menu?.url) {
    return (
      <Link
        className={`${styles.menu__list__item} ${menu?.isSelected && styles["menu__list__item--active"]}`}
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
      className={`${styles.menu__list__item} ${menu?.isSelected && styles["menu__list__item--active"]}`}
      onClick={(e) => {
        e.stopPropagation();
        if (menu && menu?.handler) {
          e.preventDefault();
          menu.handler(menu);
        }
        setShow(false);
      }}
    >
      <IconAndText menu={menu} />
    </div>
  );
};

const IconAndText = ({ menu }: { menu: TMenu }) => {
  const { icon = "", title = "", value = "" } = menu;
  return (
    <>
      {icon && <Icon icon={icon} size={16} className="mr-10" />}
      {title}
    </>
  );
};

export default Menu;

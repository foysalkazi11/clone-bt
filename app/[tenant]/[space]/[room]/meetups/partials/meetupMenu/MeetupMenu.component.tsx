import React, { useState } from "react";
import styles from "./MeetupMenu.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import {
  faCircleArrowDown,
  faCircleArrowUp,
} from "@fortawesome/pro-solid-svg-icons";
import LibraryMenu, {
  SettingsMenu,
} from "app/[tenant]/[space]/[room]/@sidemenu/partials/partials/Navbar";
import Link from "next/link";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { IconDefinition, faPlus } from "@fortawesome/pro-regular-svg-icons";
import { LIBRARY_MENU_FOR_MEETUP, SETTINGS_MENU_FOR_MEETUP } from "data/menu";
import Anchor from "@atomic/atoms/Anchor/Anchor.component";

const PARENT_MENU = ["Library", "Settings"] as const;
type TMenuType = (typeof PARENT_MENU)[number];

type MeetupMenuProps = {
  activeMenu?: string;
};

const MeetupMenu = ({ activeMenu = "" }: MeetupMenuProps) => {
  const [open, setOpen] = useState<TMenuType>("Library");
  return (
    <div>
      <div className={styles.menu}>
        <header className={styles.menu__header}>
          <h3>
            <Icon icon={faCircleArrowDown} size={24} color="primary" />
            {open}
          </h3>
          <span>
            {open === "Library" ? (
              <Link href={`#`}>
                <IconButton icon={faPlus} variant="outline" />
              </Link>
            ) : null}
          </span>
        </header>
        <nav className={styles.menu__list}>
          {open == "Library"
            ? LIBRARY_MENU_FOR_MEETUP?.map((menu) => {
                return (
                  <MenuItem
                    key={menu.title}
                    title={menu?.title}
                    icon={menu?.icon}
                    link={menu?.link}
                    active={menu?.link === activeMenu}
                  />
                );
              })
            : null}

          {open === "Settings"
            ? SETTINGS_MENU_FOR_MEETUP?.map((menu) => {
                return (
                  <MenuItem
                    key={menu.title}
                    title={menu?.title}
                    icon={menu?.icon}
                    link={menu?.link}
                    active={menu?.link === activeMenu}
                  />
                );
              })
            : null}
        </nav>
        <footer className={styles.menu__footer}>
          {PARENT_MENU.filter((menu) => menu !== open).map((menu) => (
            <button key={menu} onClick={() => setOpen(menu)}>
              <Icon icon={faCircleArrowUp} size={24} color="#707070" />
              {menu}
            </button>
          ))}
        </footer>
      </div>
    </div>
  );
};

type MenuItemProps = {
  title: string;
  icon: IconDefinition | string;
  link: string;
  active: boolean;
  notification?: number | string;
  onClick?: (value: string) => void;
};

const MenuItem = ({
  title,
  icon,
  link,
  active,
  notification = 0,
  onClick = () => {},
}: MenuItemProps) => {
  return (
    <Link
      href={link}
      className={`${styles.link} ${active ? styles["link--active"] : ""} `}
      // onClick={() => onClick(title)}
    >
      {typeof icon === "string" ? (
        <Icon size={20} color="#fd5109">
          {icon}
        </Icon>
      ) : (
        <Icon icon={icon} size={20} color="#fd5109" />
      )}

      <h4>{title}</h4>
      {notification && +notification !== 0 ? (
        <span className={styles.link__notification}>{notification}</span>
      ) : (
        ""
      )}
    </Link>
  );
};

export default MeetupMenu;

import { IconDefinition } from "@fortawesome/fontawesome-common-types";
import Link from "next/link";
import React, { Fragment, useEffect, useRef } from "react";
import Icon from "../Icon/Icon.component";
import { TippyPopover } from "library/tippy";
import Popover from "@popperjs/core";
import { Instance } from "tippy.js";
import styles from "./Menu.module.scss";

export type TMenu = {
  title: string;
  value?: string;
  isSelected?: boolean;
  hide?: boolean;
  icon?: string | IconDefinition;
  url?: string;
  handler?: (value?: TMenu) => void;
  submenu?: TMenu[];
  downloadable?: boolean;
  component?: React.JSX.Element;
};

interface MenuProps {
  items?: TMenu[];
  children: React.ReactElement;
  className?: string;
  placement?: Popover.Placement;
  onOpen?: () => void;
}

const MenuItemContent = ({
  item,
  hasSubmenu = false,
}: {
  item: TMenu;
  hasSubmenu?: boolean;
}) => {
  const { icon, title } = item;

  return (
    <Fragment>
      <span className={styles["menu__list__item--text"]}>{title}</span>
      {icon &&
        (typeof icon === "string" ? (
          <Icon size={16}>{icon}</Icon>
        ) : (
          <Icon icon={icon} size={16} />
        ))}
    </Fragment>
  );
};

const MenuItemWrapper = ({
  item,
  tippyInstance,
  closeMenu = false,
}: {
  item: TMenu;
  tippyInstance?: React.MutableRefObject<Instance | null>;
  closeMenu?: boolean;
}) => {
  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    item.handler?.(item);
    if (closeMenu) {
      tippyInstance?.current?.hide();
    }
  };

  if (item.url) {
    return (
      <Link
        className={`${styles.menu__list__item} ${item.isSelected && styles["menu__list__item--active"]}`}
        href={item.url}
        download={item.downloadable}
        onClick={handleClick}
      >
        <MenuItemContent item={item} />
      </Link>
    );
  }

  if (item.component) {
    return (
      <TippyPopover content={item.component}>
        <div
          className={`${styles.menu__list__item} ${item.isSelected && styles["menu__list__item--active"]}`}
          onClick={handleClick}
        >
          <MenuItemContent item={item} />
        </div>
      </TippyPopover>
    );
  }

  return (
    <div
      className={`${styles.menu__list__item} ${item.isSelected && styles["menu__list__item--active"]}`}
      onClick={handleClick}
    >
      <MenuItemContent item={item} hasSubmenu={!closeMenu} />
    </div>
  );
};

const Menu = (props: MenuProps) => {
  const {
    onOpen,
    children,
    items = [],
    placement = "bottom",
    className,
  } = props;
  const tippyInstance = useRef<Instance | null>(null);

  useEffect(() => {
    return () => tippyInstance.current?.destroy();
  }, []);

  if (!items.length) {
    return children;
  }

  return (
    <TippyPopover
      className={className}
      placement={placement}
      onCreate={(instance) => {
        tippyInstance.current = instance;
      }}
      onShow={() => onOpen && onOpen()}
      content={
        <div>
          <div className={`${styles.menu__list} ${styles["menu__list--show"]}`}>
            <ul>
              {items.map(
                (item) =>
                  !item.hide && (
                    <li key={item.title}>
                      {item.submenu?.length ? (
                        <Menu placement="right" items={item.submenu}>
                          <MenuItemWrapper
                            item={item}
                            tippyInstance={tippyInstance}
                            closeMenu={false}
                          />
                        </Menu>
                      ) : (
                        <MenuItemWrapper
                          item={item}
                          tippyInstance={tippyInstance}
                          closeMenu={true}
                        />
                      )}
                    </li>
                  ),
              )}
            </ul>
          </div>
        </div>
      }
    >
      {children}
    </TippyPopover>
  );
};

export default Menu;

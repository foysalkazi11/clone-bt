import { IconDefinition } from "@fortawesome/fontawesome-common-types";
import Link from "next/link";
import React, { Fragment, useEffect, useRef } from "react";
import { TippyPopover } from "library/tippy";
import Popover from "@popperjs/core";
import { Instance } from "tippy.js";
import styles from "./Menu.module.scss";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import { Drawer } from "vaul";
import Icon from "@atomic/atoms/Icon/Icon.component";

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
  iconColor?: string;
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
  const { icon, title, iconColor = "" } = item;

  return (
    <Fragment>
      <span className={`${styles["menu__list__item--text"]} text-left`}>
        {title}
      </span>
      {icon &&
        (typeof icon === "string" ? (
          <Icon color={iconColor} size={16}>
            {icon}
          </Icon>
        ) : (
          <Icon color={iconColor} icon={icon} size={16} />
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
      <TippyPopover content={item.component} interactive={true}>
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
  const [isDrawerOpen, setIsDrawerOpen] = React.useState(false);
  const isMd = useMediaQuery("md");
  useEffect(() => {
    return () => tippyInstance.current?.destroy();
  }, []);

  if (!items.length) {
    return children;
  }

  const handleClick = (event: React.MouseEvent) => {
    event.stopPropagation(); // Prevents the event from bubbling up
    // Your click handling logic here
    setIsDrawerOpen(!isDrawerOpen);
    event.preventDefault(); // Prevents the default link behavior (opening in a new tab)
  };

  return isMd ? (
    <>
      <div onClick={handleClick}>{children}</div>
      <MenuOptionsWithinDrawer
        menu={props?.items}
        isDrawerOpen={isDrawerOpen}
        setIsDrawerOpen={setIsDrawerOpen}
      />
    </>
  ) : (
    <TippyPopover
      className={className}
      placement={placement}
      onCreate={(instance) => {
        tippyInstance.current = instance;
      }}
      onShow={() => onOpen && onOpen()}
      content={
        <div
          className={`${styles.menu__list} ${styles["menu__list--show"]}`}
          onClick={(e) => e.stopPropagation()}
        >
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
      }
    >
      <div onClick={(e) => e.stopPropagation()}>{children}</div>
    </TippyPopover>
  );
};

export default Menu;

type DrawerMenuOptionsProps = {
  menu?: TMenu[];
  isDrawerOpen: boolean;
  setIsDrawerOpen: React.Dispatch<React.SetStateAction<boolean>>;
};
export const MenuOptionsWithinDrawer = (props: DrawerMenuOptionsProps) => {
  const { menu = [], isDrawerOpen, setIsDrawerOpen } = props;

  const onHideDrawer = () => setIsDrawerOpen(false);
  return (
    <Drawer.Root
      open={isDrawerOpen}
      onClose={onHideDrawer}
      onRelease={onHideDrawer}
    >
      <Drawer.Portal>
        <Drawer.Content
          className={styles.drawer}
          onClick={(e) => e.stopPropagation()}
        >
          <Drawer.Handle
            className={styles.drawer__handle}
            onClick={(e) => e.stopPropagation()}
          />

          <ul
            className={styles.drawer__menu}
            onClick={(e) => e.stopPropagation()}
          >
            {menu.map(
              (item) =>
                !item.hide && (
                  <li
                    key={item.title}
                    className={` ${item.isSelected && styles["drawer__menu--active"]}`}
                  >
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (item?.handler) {
                          item?.handler(item);
                          onHideDrawer();
                        }
                      }}
                    >
                      <Icon icon={item.icon} size={20} />
                      {item.title}
                    </button>
                  </li>
                ),
            )}
          </ul>
        </Drawer.Content>
        <Drawer.Overlay
          className={styles.drawer__overlay}
          onClick={(e) => {
            e.stopPropagation();
            onHideDrawer();
          }}
        />
      </Drawer.Portal>
    </Drawer.Root>
  );
};

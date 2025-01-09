import { IconDefinition } from "@fortawesome/fontawesome-common-types";
import Link from "next/link";
import React, {
  JSXElementConstructor,
  ReactElement,
  useEffect,
  useRef,
} from "react";
import Icon from "../Icon/Icon.component";
import styles from "./Menu.module.scss";
import { TippyPopover } from "library/tippy";
//import "tippy.js/themes/light-border.css";
import Popover from "@popperjs/core";
import { Instance } from "tippy.js";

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
  children: ReactElement<any, string | JSXElementConstructor<any>> | undefined;
  placement?: Popover.Placement;
}

const Menu = (props: MenuProps) => {
  const { children, items = [], placement = "bottom" } = props;
  const tippyInstanceRef = useRef<Instance | null>(null);

  useEffect(() => {
    return () => tippyInstanceRef.current?.destroy();
  }, []);
  return (
    <TippyPopover
      placement={placement}
      onCreate={(instance) => {
        tippyInstanceRef.current = instance;
      }}
      content={
        <div>
          {items?.length ? (
            <div
              className={`${styles.menu__list} ${styles["menu__list--show"]}`}
            >
              <ul>
                {items?.map(
                  (menu) =>
                    !menu.hide && (
                      <li key={menu.title}>
                        {menu?.submenu?.length ? (
                          <Menu placement="right" items={menu?.submenu}>
                            <MenuItem
                              menu={menu}
                              tippyInstanceRef={tippyInstanceRef}
                              closeMenu={false}
                            />
                          </Menu>
                        ) : (
                          <MenuItem
                            menu={menu}
                            tippyInstanceRef={tippyInstanceRef}
                            closeMenu={true}
                          />
                        )}
                      </li>
                    ),
                )}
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
  tippyInstanceRef?: React.MutableRefObject<Instance | null>;
  closeMenu?: boolean;
};
const MenuItem = ({
  menu,
  tippyInstanceRef,
  closeMenu = false,
}: MenuItemProp) => {
  if (menu?.url) {
    return (
      <Link
        className={`${styles.menu__list__item} ${menu?.isSelected && styles["menu__list__item--active"]}`}
        href={menu.url || ""}
        download={menu?.downloadable}
        onClick={(e) => {
          e.stopPropagation();
          closeMenu && tippyInstanceRef?.current?.hide();
        }}
      >
        <IconAndText menu={menu} subMenu={!closeMenu} />
      </Link>
    );
  }
  if (menu?.component) {
    return (
      <TippyPopover content={menu?.component}>
        <div
          className={`${styles.menu__list__item} ${menu?.isSelected && styles["menu__list__item--active"]}`}
          onClick={(e) => {
            e.stopPropagation();
            if (menu && menu?.handler) {
              e.preventDefault();
              menu.handler(menu);
            }
            // console.log(tippyInstanceRef?.current?.);

            // closeMenu && tippyInstanceRef?.current?.hide();
          }}
        >
          <IconAndText menu={menu} subMenu={!closeMenu} />
        </div>
      </TippyPopover>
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
        // console.log(tippyInstanceRef?.current?.);

        closeMenu && tippyInstanceRef?.current?.hide();
      }}
    >
      <IconAndText menu={menu} subMenu={!closeMenu} />
    </div>
  );
};

const IconAndText = ({
  menu,
  subMenu = false,
}: {
  menu: TMenu;
  subMenu?: boolean;
}) => {
  const { icon = "", title = "", value = "" } = menu;
  return (
    <>
      <span className={styles["menu__list__item--text"]}>{title}</span>

      {icon ? (
        typeof icon === "string" ? (
          <Icon size={16}>{icon}</Icon>
        ) : (
          <Icon icon={icon} size={16} />
        )
      ) : null}

      {/* {subMenu && <Icon icon={faChevronRight} size={16} className="ml-10" />} */}
    </>
  );
};

export default Menu;

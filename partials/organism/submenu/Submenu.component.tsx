import React from "react";
import styles from "./Submenu.module.scss";
import MenuItems from "./partials/MenuItems.component";
import { TippyPopover } from "library/tippy";
import Dropdown from "./partials/DropDown.component";

type TMenu = {
  title: string;
  url: string;
};
export type TSubMenu = {
  title: string;
  url: string;
  submenu: TMenu[];
};

type SubmenuProps = {
  submenus?: TSubMenu[];
  children:
    | React.ReactElement<any, string | React.JSXElementConstructor<any>>
    | undefined;
  isSubmenu?: boolean;
};

const Submenu = ({ children, isSubmenu = true }: SubmenuProps) => {
  const depthLevel = isSubmenu ? 1 : 0;

  if (isSubmenu) {
    return (
      <div style={{ position: "relative" }}>
        {children}
        <nav className={styles["desktop-nav"]}>
          <Dropdown
            depthLevel={depthLevel}
            //@ts-ignore
            submenus={menuItemsData}
            dropdown={true}
          />
        </nav>
      </div>
    );
  }

  return (
    <div>
      {children}
      <nav className={styles["desktop-nav"]}>
        <ul className={styles["menus"]}>
          {[].map((menu, index) => {
            return <MenuItems items={menu} key={index} depthLevel={1} />;
          })}
        </ul>
      </nav>
    </div>
  );
};

export default Submenu;

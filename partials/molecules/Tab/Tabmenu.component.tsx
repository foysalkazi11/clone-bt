import React from "react";
import styles from "./Tabmenu.module.scss";

interface TabmenuProps {
  id?: string;
  menus: readonly string[] | { menu: string; disable: boolean }[];
  value: string;
  setTabValue: any;
  variant?: "contained" | "outlined";
  size?: "small" | "large" | "normal";
  maxWidth?: number | string;
  className?: string;
  rounded?: boolean;
  endAdornment?: React.ReactNode;
  children: React.ReactNode;
  /** For availing the width of the container */
  fluid?: boolean;
  containerStyle?: React.CSSProperties;
  childrenContainerStyle?: React.CSSProperties;
}

export const TabMenu: React.FC<TabmenuProps> = (props) => {
  const {
    id,
    children,
    menus,
    value,
    variant,
    setTabValue,
    size,
    rounded,
    className,
    endAdornment,
    maxWidth,
    fluid,
    containerStyle = { margin: "auto" },
    childrenContainerStyle = { marginTop: "1.8750rem" },
  } = props;
  let sizeClass = "";
  switch (size) {
    case "large":
      sizeClass = styles["custom-tabs__links--large"];
      break;
    case "small":
      sizeClass = styles["custom-tabs__links--small"];
      break;
    default:
      break;
  }
  return (
    <div>
      <div
        className={`${styles.tabsContainer} ${endAdornment ? styles.adornment : ""}`}
      >
        <div
          className={`${className ? className : ""} ${styles["custom-tabs__links"]} ${
            variant === "outlined" ? styles["custom-tabs__links--border"] : ""
          } ${sizeClass} ${rounded ? styles["custom-tabs__links--rounded"] : ""}`}
          style={{
            maxWidth:
              typeof maxWidth === "string" ? maxWidth : `${maxWidth}px` || "",
            // margin: "auto",
            ...containerStyle,
          }}
        >
          {menus.map((menu) => {
            const menuName = typeof menu === "string" ? menu : menu.menu;
            return (
              <Tab
                key={menuName}
                id={menuName}
                tabId={id}
                value={value}
                fluid={fluid}
                changeHandler={() => {
                  setTabValue(menuName);
                }}
                disable={typeof menu === "object" ? menu.disable : false}
              >
                {menuName}
              </Tab>
            );
          })}
        </div>
        {endAdornment}
      </div>
      <div
        style={childrenContainerStyle}
        className={`${styles["custom-tabs__content"]}`}
      >
        {children}
      </div>
    </div>
  );
};
TabMenu.defaultProps = {
  variant: "contained",
  size: "normal",
};

interface TabProps {
  tabId?: string;
  id: string;
  value: string;
  children: React.ReactNode;
  fluid?: boolean;
  changeHandler: () => any;
  disable?: boolean;
}
export const Tab: React.FC<TabProps> = (props) => {
  const { children, id, tabId, value, fluid, changeHandler, disable } = props;
  return (
    <a
      style={{ flex: fluid ? 1 : "inherit" }}
      className={`${id + tabId === value + tabId ? styles.active : ""} ${disable ? styles.disabled : ""}`}
      onClick={() => (disable ? () => {} : changeHandler())}
    >
      {children}
    </a>
  );
};

interface TabContentProps {
  id: string;
  tabId?: string;
  value: string;
  className?: string;
  children: React.ReactNode;
}
export const TabContent: React.FC<TabContentProps> = (props) => {
  const { id, tabId, value, className, children } = props;
  return (
    <div
      id={id}
      className={className}
      style={{ display: id + tabId === value + tabId ? "block" : "none" }}
    >
      {children}
    </div>
  );
};

TabContent.defaultProps = {
  tabId: "",
};

import {
  faArrowLeft,
  IconDefinition,
} from "@fortawesome/pro-regular-svg-icons";
import React, { useMemo, useRef } from "react";

import styles from "./Actionbar.module.scss";
import IconButton, {
  IconButtonProps,
} from "@atomic/atoms/IconButton/IconButton.component";
import { SPACE_SETTINGS_MENU, LIBRARY_MENU } from "data/menu";
import { usePathname, useRouter } from "next/navigation";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { usePanel } from "context/Panel.context";
import Searchbox, {
  SearchboxProps,
} from "@atomic/molecules/Searchbox/Searchbox.component";
import { useSpace } from "context/Space.context";

export type ActionbarProps = React.ComponentPropsWithRef<"header"> & {
  /** To control the header for formview */
  isForm?: boolean;
  /** To show the private indicator */
  isPrivate?: boolean;
  /** To show the private color */

  title?: string;
  titleSuffix?: React.ReactNode;
  titlePrefix?: React.ReactNode;
  image?: string;
  hasSearch?: boolean;
  /* To use browser native back operation */
  goBack?: boolean;
  onAdd?: () => void;
  onSearch?: () => void;
  onClose?: () => void;
  onSave?: () => void;
  /* If there is any custom functionality on clicking back arrow*/
  onBack?: () => string;
  onCustomBack?: (() => void) | null;
  children?: React.ReactNode;
  searchboxProps?: SearchboxProps;
  backIconProps?: IconButtonProps;
};

const Actionbar = (props: ActionbarProps) => {
  const {
    children,
    title,
    image,
    onBack,
    onCustomBack,
    hasSearch,
    isForm,
    titleSuffix,
    titlePrefix,
    className,
    backIconProps = {},
    goBack,
    ...rest
  } = props;

  const ref = useRef<any>(null);
  const isMobile = useMediaQuery("md");
  const { toggle } = usePanel();

  const {
    space: { slug, spaceType },
  } = useSpace();

  const router = useRouter();
  const pathname = usePathname();
  const icon = useMemo(() => {
    const activeMenu = pathname?.split(`${slug}/`)[1] || "";
    const isSettingsMenu = pathname.includes("/settings");
    const menulist = isSettingsMenu
      ? SPACE_SETTINGS_MENU[spaceType]
      : LIBRARY_MENU;

    return menulist.find((item) => item.link === activeMenu)?.icon;
  }, [pathname, slug, spaceType]);

  return (
    <header className={`${styles.header} ${className}`} {...rest}>
      <div className={styles.header__leftSide}>
        <h2 ref={ref} className={styles.header__headline}>
          {(isMobile || onBack || onCustomBack || goBack) && (
            <IconButton
              variant="fade"
              icon={faArrowLeft}
              // size={30}
              className="mr-2"
              iconColor={isMobile ? undefined : "primary"}
              onClick={() => {
                if (goBack) return router.back();
                if (onCustomBack) onCustomBack();
                else if (onBack) router.push(onBack());
                else toggle("right");
              }}
              {...backIconProps}
            />
          )}
          {isMobile &&
            icon &&
            (typeof icon === "string" ? (
              <Icon className="mr-2" color="primary" size={24}>
                {icon}
              </Icon>
            ) : (
              <Icon icon={icon} className="mr-2" color="primary" size={24} />
            ))}
          {image && <img src={image} alt="logo" width={32} className="mr-2" />}
          {titlePrefix}
          <span className={styles.header__headline__text}>{title}</span>

          {titleSuffix}
        </h2>
        {hasSearch && <Searchbox {...props?.searchboxProps} />}
      </div>

      <div
        className="flex items-center"
        // style={{ paddingRight: hasSearch ? 37 : "0" }}
      >
        {children}
      </div>
    </header>
  );
};

export default Actionbar;

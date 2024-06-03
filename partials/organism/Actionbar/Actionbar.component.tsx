import { faArrowLeft, faSearch } from "@fortawesome/pro-regular-svg-icons";
import React, { useMemo } from "react";

import styles from "./Actionbar.module.scss";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Link from "next/link";
import { TSpaceType, SETTINGS_MENU, LIBRARY_MENU } from "data/menu";
import { useParams, usePathname, useRouter } from "next/navigation";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { useSpaceDispatch } from "../../../context/Space.context";

interface ActionbarProps {
  /** To control the header for formview */
  isForm?: boolean;
  title?: string;
  onAdd?: () => void;
  onSearch?: () => void;
  onClose?: () => void;
  onSave?: () => void;
  /* If there is any custom functionality on clicking back arrow*/
  onBack?: () => string;
  children?: React.ReactNode;
}

const Actionbar = (props: ActionbarProps) => {
  const { children, title, onBack, onSearch } = props;

  const isMobile = useMediaQuery("md");
  const dispatch = useSpaceDispatch();

  const router = useRouter();
  const params = useParams<{ spaceType: TSpaceType; space: string }>();
  const pathname = usePathname();
  const icon = useMemo(() => {
    const activeMenu = pathname?.split(`${params.space}/`)[1] || "";
    const isSettingsMenu = pathname.includes("/settings");
    const menulist = isSettingsMenu
      ? SETTINGS_MENU[params.spaceType]
      : LIBRARY_MENU;

    return menulist.find((item) => item.link === activeMenu)?.icon;
  }, [params, pathname]);

  return (
    <header className={styles.header}>
      <h2>
        {(isMobile || onBack) && (
          <IconButton
            icon={faArrowLeft}
            size={30}
            className="mr-10"
            iconColor={isMobile ? undefined : "primary"}
            onClick={() => {
              //Custom back button
              if (onBack) router.push(onBack());
              else
                dispatch({
                  type: "SET_SPACE_INFO",
                  payload: {
                    panel: {
                      left: false,
                      center: true,
                      right: false,
                    },
                  },
                });
            }}
          />
        )}
        {isMobile && icon && (
          <Icon icon={icon} className="mr-10" color="primary" size={24} />
        )}
        {title}
      </h2>
      {/* {middle} */}
      <div>
        {children}
        {onSearch && (
          <IconButton
            icon={faSearch}
            variant="outline"
            className="ml-10"
            onClick={onSearch}
          />
        )}
      </div>
    </header>
  );
};

export default Actionbar;

"use client";
import { faBooks, faGear } from "@fortawesome/pro-light-svg-icons";
import {
  faBooks as faBooksSolid,
  faGear as faGearSolid,
} from "@fortawesome/pro-solid-svg-icons";
import {
  faCircleArrowDown,
  faCircleArrowUp,
  faGridRound,
  faHome,
} from "@fortawesome/pro-solid-svg-icons";
import React, { useState, useEffect } from "react";
import { faSpacesSolid } from "@awesome.me/kit-9001a4104b/icons/kit/custom";

import styles from "./Sidemenu.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { usePathname } from "next/navigation";
import Panel from "@atomic/molecules/Panel/Panel.component";
import Link from "next/link";
import routes from "routes";
import { useRouter } from "next/navigation";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { useUser } from "context/Auth.context";
import useNavigation from "hooks/useNavigation";
import { faBtHub } from "@awesome.me/kit-9001a4104b/icons/kit/custom";
import useSwipe from "library/swipeable";
import { usePanel } from "context/Panel.context";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import { TLink } from "data/menu";
import LibraryMenu, { SectionedLibraryMenu } from "./menu/Library";
import { TLibrarySection } from "data/menu";
import SpaceMenu from "./menu/Space";
import SettingsMenu from "./menu/Settings";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import { faArrowRight } from "@fortawesome/pro-regular-svg-icons";
import { MobileSidePanelMenu } from "@atomic/organism/UserMenu/User.component";
import { useUserRoleAccess } from "context/UserRoleAccess.context";
import { RoleAccessEnum } from "@type/graphql";

// Define the base menu items as a simple array, not a readonly tuple
const BASE_PARENT_MENU = ["Spaces", "Library", "Settings"];
type TMenuType = "Spaces" | "Library" | "Settings"; // Explicitly define TMenuType

const PARENT_MENU_ICONS = {
  Spaces: { icon: faSpacesSolid, iconSolid: faSpacesSolid },
  Library: { icon: faBooks, iconSolid: faBooksSolid },
  Settings: { icon: faGear, iconSolid: faGearSolid },
};

interface SidemenuProps {
  float?: boolean;
  open?: boolean;
  isHome: boolean;
  /** To add some extra layer of route for nested routes */
  basePath?: string;
  params: Params;
  libraries: TLink[];
  librarySections?: TLibrarySection[];
  settings: TLink[];
}

const Sidemenu: React.FC<SidemenuProps> = (props) => {
  const {
    isHome,
    float = false,
    params,
    libraries,
    librarySections,
    settings,
    ...linkProps
  } = props;
  const { space } = params;
  const isMeetup = params?.meetup ? params?.meetup !== "meetup" : false;
  const { left, toggle, right, closePanel } = usePanel();
  const { currentSettingAccess, hasAccessData } = useUserRoleAccess();

  const navigation = useNavigation();

  const pathname = usePathname();
  const activeMenu = pathname?.split(`${space}/`)[1] || "";

  // Dynamically create PARENT_MENU based on access
  const PARENT_MENU = React.useMemo(() => {
    let menu: TMenuType[] = [...(BASE_PARENT_MENU as TMenuType[])];
    if (hasAccessData && currentSettingAccess.root === RoleAccessEnum.Na) {
      menu = menu.filter((m) => m !== "Settings");
    }
    return menu;
  }, [currentSettingAccess.root, hasAccessData]);

  const [active, setActive] = useState<TMenuType>("Library");
  useEffect(() => {
    // Determine which menu should be active based on the current path
    if (pathname?.includes("/settings")) {
      setActive("Settings");
    }
    // You may need to adjust the above logic to match your actual route structure
  }, [pathname]);

  const handlers = useSwipe({
    onSwipedLeft: () => toggle("left"),
  });

  const isTablet = useMediaQuery("lg");
  const isMobile = useMediaQuery("md");

  const router = useRouter();
  //console.log({ float, left, leftReverse: !left });

  const toggleMenu = () => {
    toggle("left");
    if (right && isTablet && !isMobile) closePanel("right");
  };

  const handleNavigation = () => {
    const route = isHome
      ? navigation.toTenant()
      : navigation.toSpace({ space: "home", spaceType: "space" });
    router.push(route);
  };

  return (
    <Panel
      always
      float={float}
      width="17%"
      icon={PARENT_MENU_ICONS[active]?.icon!}
      iconSolid={PARENT_MENU_ICONS[active]?.iconSolid!}
      open={float ? !left : left}
      onToggle={toggleMenu}
    >
      <div className={styles.menu} {...handlers}>
        <header className={styles.menu__header}>
          <h3>
            <Icon icon={faCircleArrowDown} size={24} />
            {active}
          </h3>
          <span>
            {isMobile && (
              <>
                {!isMeetup && (
                  <Icon
                    className="ml-5 mr-4"
                    icon={isHome ? faHome : faBtHub}
                    size={24}
                    onClick={handleNavigation}
                  />
                )}

                {/* <Icon
                  // className="ml-5"
                  icon={faArrowRight}
                  size={24}
                  onClick={() => closePanel("left")}
                /> */}
                <IconButton
                  variant="fade"
                  icon={faArrowRight}
                  // size={30}
                  // className="mr-2"
                  iconColor={undefined}
                  onClick={() => closePanel("left")}
                />
              </>
            )}
          </span>
        </header>
        <nav className={styles.menu__list}>
          {active === "Spaces" ? <SpaceMenu /> : null}
          {active === "Library" && librarySections?.length ? (
            <SectionedLibraryMenu
              sections={librarySections}
              activeMenu={activeMenu}
            />
          ) : active === "Library" && libraries.length ? (
            <LibraryMenu
              libraries={libraries}
              activeMenu={activeMenu}
              {...linkProps}
            />
          ) : null}
          {active === "Settings" && settings.length ? (
            <SettingsMenu
              activeMenu={activeMenu}
              menus={settings}
              onMenuClick={() => setActive("Settings")}
            />
          ) : null}
        </nav>
        <footer className={styles.menu__footer}>
          {PARENT_MENU.filter((menu) => menu !== active).map((menu) => (
            <button key={menu} onClick={() => setActive(menu)}>
              <Icon icon={faCircleArrowUp} size={24} color="#707070" />
              {menu}
            </button>
          ))}
          {isMobile && (
            <MobileSidePanelMenu />
            // <button
            //   onClick={() =>
            //     router.push(navigation.toTenant(routes.userProfile))
            //   }
            // >
            //   <Avatar size={24} src={image} />
            //   Profile
            // </button>
          )}
        </footer>
      </div>
    </Panel>
  );
};

export default Sidemenu;

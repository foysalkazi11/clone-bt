"use client";

import { faBooks, faGear, faGrid } from "@fortawesome/pro-light-svg-icons";
import { faPlus } from "@fortawesome/pro-regular-svg-icons";
import {
  faCircleArrowDown,
  faCircleArrowUp,
  faChartNetwork,
  faHome,
} from "@fortawesome/pro-solid-svg-icons";
import React, { useState } from "react";

import styles from "./Sidemenu.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { usePathname } from "next/navigation";
import { useSpace, useSpaceDispatch } from "context/Space.context";
import { SettingsMenu, SpaceMenu } from "./partials/Navbar";
import LibraryMenu from "./partials/Navbar";
import Panel from "@atomic/molecules/Panel/Panel.component";
import Link from "next/link";
import routes from "routes";
import { TSpaceType } from "data/menu";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import { useRouter } from "next/navigation";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { useUser } from "context/Auth.context";
import useNavigation from "hooks/useNavigation";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faBtHub } from "@awesome.me/kit-9001a4104b/icons/kit/custom";
import useSwipe from "library/swipeable";
import AddToArchive from "./partials/Archive";
import {
  GetArchiveQuery,
  GetArchivesQuery,
  MySpacesQuery,
  Space,
} from "@type/graphql";
import { useRoom } from "context/Room.context";

const PARENT_MENU = ["Spaces", "Library", "Settings"] as const;
type TMenuType = (typeof PARENT_MENU)[number];
const PARENT_MENU_ICONS = {
  Spaces: faGrid,
  Library: faBooks,
  Settings: faGear,
};

interface SidemenuProps {
  isHome: boolean;
  params: Params;
  spaces: MySpacesQuery["getMySpaces"];
  archives: GetArchivesQuery["getAllSpaceArchives"];
}

const Sidemenu: React.FC<SidemenuProps> = (props) => {
  const { isHome, params, spaces, archives } = props;
  const { tenant, space, spaceType } = params;

  const { image } = useUser();

  const navigation = useNavigation();

  const { panel } = useSpace();
  const dispatch = useSpaceDispatch();

  const { isRoom } = useRoom();

  const pathname = usePathname();
  const activeMenu = pathname?.split(`${space}/`)[1] || "";

  const [open, setOpen] = useState<TMenuType>(isHome ? "Spaces" : "Library");
  const isLibrary = open === "Library";

  const handlers = useSwipe({
    onSwipedLeft: () => {
      dispatch({ type: "TOGGLE_PANEL", payload: "left" });
    },
  });

  const isMobile = useMediaQuery("md");

  const router = useRouter();
  return (
    <Panel
      always
      width="17%"
      icon={PARENT_MENU_ICONS[open]}
      open={panel.left}
      onToggle={() =>
        dispatch({
          type: "TOGGLE_PANEL",
          payload: "left",
        })
      }
    >
      <div className={styles.menu} {...handlers}>
        <header className={styles.menu__header}>
          <h3>
            <Icon icon={faCircleArrowDown} size={24} color="#fd5109" />
            {open}
          </h3>
          <span>
            {isLibrary ? <AddToArchive /> : null}
            {open === "Spaces" ? (
              <Link
                href={`/${tenant}/${spaceType}/${space}/${routes.settings.space.createSpace}`}
              >
                <IconButton icon={faPlus} variant="outline" />
              </Link>
            ) : null}
            {isMobile && (
              <Link
                href={
                  isHome
                    ? navigation.toTenant()
                    : navigation.toSpace({ space: "home", spaceType: "space" })
                }
              >
                <Icon
                  className="ml-20"
                  icon={isHome ? faHome : faBtHub}
                  color="primary"
                  size={24}
                />
              </Link>
            )}
          </span>
        </header>
        <nav className={styles.menu__list}>
          {open == "Library" ? (
            <LibraryMenu
              activeMenu={activeMenu}
              spaceType={spaceType}
              archives={archives}
            />
          ) : null}
          {open === "Spaces" ? <SpaceMenu spaces={spaces} /> : null}
          {open === "Settings" ? (
            <SettingsMenu
              activeMenu={activeMenu}
              spaceType={spaceType}
              space={space}
            />
          ) : null}
        </nav>
        <footer className={styles.menu__footer}>
          {!isRoom &&
            PARENT_MENU.filter((menu) => menu !== open).map((menu) => (
              <button key={menu} onClick={() => setOpen(menu)}>
                <Icon icon={faCircleArrowUp} size={24} color="#707070" />
                {menu}
              </button>
            ))}
          {isMobile && (
            <button
              onClick={() =>
                router.push(navigation.toTenant(routes.userProfile))
              }
            >
              <Avatar size={24} src={image} />
              Profile
            </button>
          )}
        </footer>
      </div>
    </Panel>
  );
};

export default Sidemenu;

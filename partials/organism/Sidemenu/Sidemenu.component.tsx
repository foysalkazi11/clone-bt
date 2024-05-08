import { faBooks, faGear, faGrid } from "@fortawesome/pro-light-svg-icons";

import { faCircleArrowDown, faCircleArrowUp, faChartNetwork, faHome } from "@fortawesome/pro-solid-svg-icons";
import React, { useState } from "react";

import styles from "./Sidemenu.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { usePathname } from "next/navigation";
import { useSpace, useSpaceDispatch } from "hooks/useSpace";
import ArchiveModal from "./partials/ArchiveForm";
import { SettingsMenu, SpaceMenu } from "./partials/Navbar";
import LibraryMenu from "./partials/Navbar";
import Panel from "@atomic/molecules/Panel/Panel.component";
import Link from "next/link";
import routes from "routes";
import { TSpaceType } from "data/menu";
import { useSwipeable } from "react-swipeable";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import { faPlusCircle } from "@fortawesome/pro-regular-svg-icons";
import { useRouter } from "next/navigation";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { useUser } from "context/Auth.context";

const PARENT_MENU = ["Spaces", "Library", "Settings"] as const;
type TMenuType = (typeof PARENT_MENU)[number];
const PARENT_MENU_ICONS = {
  Spaces: faGrid,
  Library: faBooks,
  Settings: faGear,
};

interface SidemenuProps {
  tenant: string;
  space: string;
  spaceType: TSpaceType;
}
const Sidemenu: React.FC<SidemenuProps> = (props) => {
  const { tenant, space, spaceType } = props;
  const isHome = space === "home";

  const { image } = useUser();

  const { panel } = useSpace();
  const dispatch = useSpaceDispatch();

  const pathname = usePathname();
  const activeMenu = pathname?.split(`${space}/`)[1] || "";

  const [open, setOpen] = useState<TMenuType>(isHome ? "Spaces" : "Library");
  const [modal, setModal] = useState(false);

  const isLibrary = open === "Library";

  const handlers = useSwipeable({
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
      <ArchiveModal spaceId={space} show={modal} hideModal={() => setModal(false)} />
      <div className={styles.menu} {...handlers}>
        <div className={styles.menu__header}>
          <h3 className={styles.menu__title}>
            <Icon icon={faCircleArrowDown} size={24} color="#fd5109" /> {open}
          </h3>
          <span>
            {isLibrary ? (
              <button className={styles.menu__header_addbtn}>
                <Icon icon={faPlusCircle} color="#707070" onClick={() => setModal(true)} size={24} />
              </button>
            ) : null}
            {open === "Spaces" ? (
              <Link
                href={`/${tenant}/${spaceType}/${space}/${routes.settings.space.createSpace}`}
                className={styles.menu__header_addbtn}
              >
                <Icon icon={faPlusCircle} color="#707070" onClick={() => setModal(true)} size={24} />
              </Link>
            ) : null}
            {isMobile && (
              <Link href="">
                <Icon className="ml-20" icon={isHome ? faHome : faChartNetwork} color="primary" size={24} />
              </Link>
            )}
          </span>
        </div>
        <nav className={styles.menu__list}>
          {open == "Library" ? <LibraryMenu activeMenu={activeMenu} spaceType={spaceType} /> : null}
          {open === "Spaces" ? <SpaceMenu /> : null}
          {open === "Settings" ? <SettingsMenu activeMenu={activeMenu} spaceType={spaceType} space={space} /> : null}
        </nav>
        <div className={styles.menu__footer}>
          {PARENT_MENU.filter((menu) => menu !== open).map((menu) => (
            <button key={menu} className={styles.menu__title} onClick={() => setOpen(menu)}>
              <Icon icon={faCircleArrowUp} size={24} color="#fd5109" /> {menu}
            </button>
          ))}
          {isMobile && (
            <button onClick={() => router.push(routes.userProfile)} className={styles.menu__title}>
              <Avatar size={24} src={image} className="mr-20" />
              Profile
            </button>
          )}
        </div>
      </div>
    </Panel>
  );
};

export default Sidemenu;

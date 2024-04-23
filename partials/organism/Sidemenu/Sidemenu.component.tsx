import { faBooks } from "@fortawesome/pro-light-svg-icons";
import { faCircleArrowDown, faCircleArrowUp, faPlus } from "@fortawesome/pro-solid-svg-icons";
import React, { useState } from "react";

import styles from "./Sidemenu.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { usePathname } from "next/navigation";
import { useSpace, useSpaceDispatch } from "hooks/useSpace";
import ArchiveModal from "./partials/ArchiveForm.component";
import { SettingsMenu, SpaceMenu } from "./partials/Navbar.component";
import Panel from "@atomic/molecules/Panel/Panel.component";
import LibraryMenu from "./partials/Navbar.component";
import Link from "next/link";
import routes from "routes";
import { TSpaceType } from "data/menu";
import { useSwipeable } from "react-swipeable";

const PARENT_MENU = ["Spaces", "Library", "Settings"] as const;
type TMenuType = (typeof PARENT_MENU)[number];

interface SidemenuProps {
  tenant: string;
  space: string;
  spaceType: TSpaceType;
}
const Sidemenu: React.FC<SidemenuProps> = (props) => {
  const { tenant, space, spaceType } = props;

  const { panel } = useSpace();
  const dispatch = useSpaceDispatch();

  const pathname = usePathname();
  const activeMenu = pathname?.split(`${space}/`)[1]?.replace("/", "") || "";

  const [open, setOpen] = useState<TMenuType>(space === "home" ? "Spaces" : "Library");
  const [modal, setModal] = useState(false);

  const isLibrary = open === "Library";

  const handlers = useSwipeable({
    onSwipedLeft: (eventData) => {
      console.log(eventData);
      dispatch({ type: "TOGGLE_PANEL", payload: "left" });
    },
  });

  return (
    <Panel
      always
      width="17%"
      icon={faBooks}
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
            <Icon icon={faCircleArrowDown} size={20} color="#fd5109" /> {open}
          </h3>
          {isLibrary ? (
            <IconButton icon={faPlus} variant="white" size={30} iconColor="primary" onClick={() => setModal(true)} />
          ) : null}
          {open === "Spaces" ? (
            <Link href={`/${tenant}/${spaceType}/${space}/${routes.settings.space.createSpace}`}>
              <IconButton icon={faPlus} variant="white" iconColor="primary" size={30} />
            </Link>
          ) : null}
        </div>
        <nav className={styles.menu__list}>
          {open == "Library" ? <LibraryMenu activeMenu={activeMenu} spaceType={spaceType} /> : null}
          {open === "Spaces" ? <SpaceMenu /> : null}
          {open === "Settings" ? <SettingsMenu activeMenu={activeMenu} spaceType={spaceType} space={space} /> : null}
        </nav>
        <div className={styles.menu__footer}>
          {PARENT_MENU.filter((menu) => menu !== open).map((menu) => (
            <button key={menu} className={styles.menu__title} onClick={() => setOpen(menu)}>
              <Icon icon={faCircleArrowUp} size={20} color="#fd5109" /> {menu}
            </button>
          ))}
        </div>
      </div>
    </Panel>
  );
};

export default Sidemenu;

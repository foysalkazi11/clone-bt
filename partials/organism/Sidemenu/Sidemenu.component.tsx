import { useQuery } from "@apollo/client";
import { faBooks, faFolders } from "@fortawesome/pro-light-svg-icons";
import { faCircleArrowDown, faCircleArrowUp, faPlus } from "@fortawesome/pro-solid-svg-icons";
import Link from "next/link";
import React, { Fragment, useMemo, useState } from "react";

import styles from "./Sidemenu.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { usePathname } from "next/navigation";
import { useSpace, useSpaceDispatch } from "hooks/useSpace";
import ArchiveModal from "./partials/ArchiveForm.component";
import { SettingsMenu, SpaceMenu } from "./partials/Navbar.component";
import Panel from "@atomic/molecules/Panel/Panel.component";
import { GET_MY_SPACES } from "@graphql/space.graphql";
import LibraryMenu from "./partials/Navbar.component";

const PARENT_MENU = ["Spaces", "Library", "Settings"] as const;
type TMenuType = (typeof PARENT_MENU)[number];

interface MenuProps {
  isGlobal?: boolean;
}

const Sidemenu: React.FC<MenuProps> = (props) => {
  const { isGlobal = false } = props;
  const { id: spaceId, panel, isHome } = useSpace();
  const dispatch = useSpaceDispatch();
  const pathname = usePathname();
  const activeMenu = pathname?.split(`${spaceId}/`)[1]?.replace("/", "") || "";

  const [open, setOpen] = useState<TMenuType>(isHome ? "Spaces" : "Library");
  const [modal, setModal] = useState(false);
  const isLibrary = open === "Library";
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
      <ArchiveModal show={modal} spaceId={spaceId} />
      <div className={styles.menu}>
        <div className={styles.menu__header}>
          <h3 className={styles.menu__title}>
            <Icon icon={faCircleArrowDown} size={20} color="#fd5109" /> {open}
          </h3>
          {isLibrary ? <IconButton icon={faPlus} variant="white" size={30} onClick={() => setModal(true)} /> : null}
        </div>
        <nav className={styles.menu__list}>
          {open == "Library" ? <LibraryMenu activeMenu={activeMenu} /> : null}
          {open === "Spaces" ? <SpaceMenu /> : null}
          {open === "Settings" ? <SettingsMenu activeMenu={activeMenu} /> : null}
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

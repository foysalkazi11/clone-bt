import React, { Fragment, useState } from "react";

import styles from "./Sidemenu.module.scss";
import { SettingsMenu, SpaceMenu } from "./partials/Navbar";
import LibraryMenu from "./partials/Navbar";
import Panel from "./partials/Panel";
import { headers } from "next/headers";

interface SidemenuProps {
  isHome: boolean;
  params: Params;
}
const Sidemenu: React.FC<SidemenuProps> = (props) => {
  const { isHome, params } = props;
  const { tenant, space, spaceType } = params;

  // const header = headers();
  console.log(params);

  // const pathname = usePathname();
  // const activeMenu = pathname?.split(`${space}/`)[1] || "";

  const open: any = "Library";
  const activeMenu = "";
  return (
    <Panel isHome={isHome} params={params}>
      <nav className={styles.menu__list}>
        {open == "Library" ? <LibraryMenu activeMenu={activeMenu} spaceType={spaceType} /> : null}
        {open === "Spaces" ? <SpaceMenu /> : null}
        {open === "Settings" ? <SettingsMenu activeMenu={activeMenu} spaceType={spaceType} space={space} /> : null}
      </nav>
    </Panel>
  );
};

export default Sidemenu;

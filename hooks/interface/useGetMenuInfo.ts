import { useRoom } from "context/Room.context";
import { useSpace } from "context/Space.context";
import {
  SPACE_SETTINGS_MENU,
  LIBRARY_MENU,
  ROOM_SETTINGS_MENU,
} from "data/menu";

import { usePathname } from "next/navigation";
import { useMemo } from "react";

const useGetMenuInfo = () => {
  const {
    space: { slug: spaceSlug, spaceType },
  } = useSpace();
  const { slug: roomSlug, isRoom } = useRoom();
  const pathname = usePathname();
  const menu = useMemo(() => {
    let slug = spaceSlug;
    if (isRoom) slug = roomSlug;
    const activeMenu = pathname?.split(`${slug}/`)[1] || "";

    console.log({ activeMenu });

    const isSettingsMenu = pathname.includes("/settings");
    const menulist = isSettingsMenu
      ? isRoom
        ? ROOM_SETTINGS_MENU
        : SPACE_SETTINGS_MENU[spaceType]
      : LIBRARY_MENU;

    return menulist.find((item) => item.link === activeMenu);
  }, [pathname, spaceSlug, roomSlug, spaceType]);

  return menu;
};

export default useGetMenuInfo;

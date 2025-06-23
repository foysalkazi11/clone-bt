import { TLink } from "data/menu";
import useNavigation from "hooks/useNavigation";
import Link from "../utils/Link";
import { useParams, useSearchParams } from "next/navigation";

import styles from "../Sidemenu.module.scss";

interface SettingsMenuProps {
  menus: TLink[];
  activeMenu: string;
  onMenuClick?: () => void;
}
const SettingsMenu = ({
  activeMenu,
  menus,
  onMenuClick = () => {},
}: SettingsMenuProps) => {
  const navigate = useNavigation();
  const { space, room, meetup } = useParams<Params>();
  const queryParams = useSearchParams();
  // Convert URLSearchParams to a plain object
  const queryParamsObject = Object.fromEntries(queryParams.entries());
  const isRoom = room !== "room";
  const isMeetup = meetup ? meetup !== "meetup" : false;
  return (
    <div className={styles.menuScroll}>
      {menus.map((menu) => (
        <Link
          key={menu.link}
          title={menu.title}
          link={navigate.toSpace(
            {
              space: space,
              page: menu.link,
              keepExistingSearchParams: true,
              // queryParams: {
              //   ...queryParamsObject,
              // },
            },
            isRoom,
            isMeetup,
          )}
          icon={menu.icon}
          active={menu.link === activeMenu}
          onClick={onMenuClick}
        />
      ))}
    </div>
  );
};

export default SettingsMenu;

"use client";

import { useSpace } from "context/Space.context";
import React, { Fragment } from "react";
import { useQuery } from "@apollo/client";
import { faFolders } from "@fortawesome/pro-light-svg-icons";
import {
  GetArchivesQuery,
  MySpacesQuery,
  NotificationsQuery,
} from "@type/graphql";
import { SPACE_ICON } from "data/spaces";
import { TLink, TSpaceType } from "data/menu";

import Link from "./Link";
import useNavigation from "hooks/useNavigation";
import { useRoom } from "context/Room.context";
import routes from "routes";
import { GET_ARCHIVES } from "@graphql/shelf.graphql";
import { useParams } from "next/navigation";
import { useNotification } from "context/Notification.context";
import { useShelves } from "hooks/api/useShelf";
import styles from "../Sidemenu.module.scss";
export const SpaceMenu = (props: { spaces: MySpacesQuery["getMySpaces"] }) => {
  const { spaces } = props;
  const navigate = useNavigation();
  const { id, isHome } = useSpace();

  return (
    <div className={styles.menuScroll}>
      <Link
        title="Space Hub"
        link={navigate.toSpace({
          spaceType: "space",
          space: "home",
          page: routes.library.participants,
        })}
        icon={SPACE_ICON["SPACE"]}
        active={isHome}
      />
      {spaces?.map((space) => (
        <Link
          key={space.slug}
          title={space.name}
          link={navigate.toSpace({
            spaceType: space.spaceType.toLowerCase(),
            space: space.slug,
            page: routes.library.participants,
          })}
          icon={SPACE_ICON[space.spaceType]}
          active={id === space.slug}
        />
      ))}
    </div>
  );
};

type TMenuKey = keyof NotificationsQuery["listNotification"];
interface LibraryMenuProps {
  libraries: TLink[];
  activeMenu: string;
}
const LibraryMenu = (props: LibraryMenuProps) => {
  const { libraries, activeMenu } = props;

  const navigate = useNavigation();
  const { space, room, archiveId, meetup } = useParams<
    Params & { archiveId: string }
  >();
  const isRoom = room !== "room";
  const isMeetup = meetup !== "meetup";
  const archives = useShelves();
  const { notification, onResetNotification } = useNotification();

  return (
    <div className={styles.menuScroll}>
      {!meetup &&
        archives?.map((archive) => (
          <Link
            key={archive._id}
            title={archive.archiveName}
            link={navigate.toSpace(
              {
                page: "archive",
                extension: [archive._id],
              },
              isRoom,
              isMeetup,
            )}
            rightPanel
            icon={faFolders}
            active={archiveId === archive._id}
            isShelf
          />
        ))}
      {libraries.map((menu) => (
        <Link
          key={menu.link}
          title={menu.title}
          link={navigate.toSpace(
            {
              page: menu.link,
            },
            isRoom,
            isMeetup,
          )}
          icon={menu.icon}
          rightPanel
          active={activeMenu.includes(menu.link)}
          notification={notification[menu.link as TMenuKey]!}
          onResetNotification={() => onResetNotification(menu.link as TMenuKey)}
        />
      ))}
    </div>
  );
};

interface SettingsMenuProps {
  menus: TLink[];
  activeMenu: string;
}
export const SettingsMenu = ({ activeMenu, menus }: SettingsMenuProps) => {
  const navigate = useNavigation();
  const { space, room, meetup } = useParams<Params>();
  const isRoom = room !== "room";
  const isMeetup = meetup !== "meetup";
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
            },
            isRoom,
            isMeetup,
          )}
          icon={menu.icon}
          active={menu.link === activeMenu}
        />
      ))}
    </div>
  );
};

export default LibraryMenu;

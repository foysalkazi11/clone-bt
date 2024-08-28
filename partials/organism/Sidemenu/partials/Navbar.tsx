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

export const SpaceMenu = (props: { spaces: MySpacesQuery["getMySpaces"] }) => {
  const { spaces } = props;
  const navigate = useNavigation();
  const { id, isHome } = useSpace();

  return (
    <Fragment>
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
    </Fragment>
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
  const { space, room, archiveId } = useParams<
    Params & { archiveId: string }
  >();

  const { notification } = useNotification();

  // const { data } = useQuery(GET_ARCHIVES, {
  //   variables: {
  //     spaceId: space,
  //     // roomId: slug,
  //   },
  // });

  const archives = useShelves();
  return (
    <Fragment>
      {archives?.map((archive) => (
        <Link
          key={archive._id}
          title={archive.archiveName}
          link={navigate.toSpace({
            page: "archive",
            extension: [archive._id],
          })}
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
            room !== "room",
          )}
          icon={menu.icon}
          rightPanel
          active={activeMenu.includes(menu.link)}
          notification={notification ? notification[menu.link as TMenuKey] : 0}
          // onResetNotification={() =>
          //   resetNotification(cache, space, menu.link as any)
          // }
        />
      ))}
    </Fragment>
  );
};

interface SettingsMenuProps {
  menus: TLink[];
  activeMenu: string;
}
export const SettingsMenu = ({ activeMenu, menus }: SettingsMenuProps) => {
  const navigate = useNavigation();
  const { space, room } = useParams<Params>();
  const isRoom = room !== "room";
  console.log(isRoom);
  return menus.map((menu) => (
    <Link
      key={menu.link}
      title={menu.title}
      link={navigate.toSpace(
        {
          space: space,
          page: menu.link,
        },
        isRoom,
      )}
      icon={menu.icon}
      active={menu.link === activeMenu}
    />
  ));
};

export default LibraryMenu;

"use client";

import { useSpace } from "context/Space.context";
import React, { Fragment } from "react";
import { useApolloClient, useQuery } from "@apollo/client";
import { faFolders } from "@fortawesome/pro-light-svg-icons";
import { NOTIFICATIONS } from "@graphql/notification.graphql";
import {
  GetArchivesQuery,
  MySpacesQuery,
  NotificationsQuery,
  SpaceType,
} from "@type/graphql";
import { resetNotification } from "@graphql/cache/_notification";
import { SPACE_ICON } from "data/spaces";
import {
  LIBRARY_MENU,
  ROOM_SETTINGS_MENU,
  SETTINGS_MENU,
  TSpaceType,
} from "data/menu";

import Link from "./Link";
import useNavigation from "hooks/useNavigation";
import { useRoom } from "context/Room.context";
import routes from "routes";
import { GET_ARCHIVES } from "@graphql/shelf.graphql";
import { useParams } from "next/navigation";
import { useNotification } from "context/Notification.context";

interface MenuLinkProps {
  activeMenu: string;
  space?: string;
  spaceType: TSpaceType;
  archives?: GetArchivesQuery["getAllSpaceArchives"];
  isRoom?: boolean;
}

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
const LibraryMenu = (props: MenuLinkProps) => {
  const { activeMenu, spaceType, isRoom } = props;

  const navigate = useNavigation();
  const { space, archiveId } = useParams<Params & { archiveId: string }>();

  // const { cache } = useApolloClient();
  // const notification = cache.readQuery({
  //   query: NOTIFICATIONS,
  //   variables: {
  //     input: {
  //       space,
  //     },
  //   },
  // });
  // console.log(notification);

  const { notification } = useNotification();

  const { data } = useQuery(GET_ARCHIVES, {
    variables: {
      spaceId: space,
      // roomId: slug,
    },
  });

  const archives = data?.getAllSpaceArchives;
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
      {LIBRARY_MENU.map((menu) =>
        isRoom && menu.link === "rooms" ? null : (
          <Link
            key={menu.link}
            title={menu.title}
            link={navigate.toSpace({
              spaceType: spaceType,
              page: menu.link,
              // extension: ["rooms", menu.link],
              // ...(slug
              //   ? {
              //       queryParams: {
              //         room: slug,
              //       },
              //     }
              //   : {}),
            })}
            icon={menu.icon}
            rightPanel
            active={menu.link === activeMenu}
            notification={
              notification ? notification[menu.link as TMenuKey] : 0
            }
            // onResetNotification={() =>
            //   resetNotification(cache, space, menu.link as any)
            // }
          />
        ),
      )}
    </Fragment>
  );
};

export const SettingsMenu = ({ activeMenu, space }: MenuLinkProps) => {
  const navigate = useNavigation();
  const {
    space: { spaceType },
  } = useSpace();
  const { isRoom } = useRoom();
  const menus = isRoom ? ROOM_SETTINGS_MENU : SETTINGS_MENU[spaceType];
  return menus.map((menu) => (
    <Link
      key={menu.link}
      title={menu.title}
      link={navigate.toSpace({
        spaceType: spaceType,
        space: space,
        page: menu.link,
      })}
      icon={menu.icon}
      rightPanel={spaceType !== SpaceType.All}
      active={menu.link === activeMenu}
    />
  ));
};

export default LibraryMenu;

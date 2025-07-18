import {
  NotificationsQuery,
  GetArchivesQuery,
  InviteStatusType,
  GetAllRoomsQuery,
} from "@type/graphql";
import { useNotification } from "context/Notification.context";
import { TLink } from "data/menu";
import useNavigation from "hooks/useNavigation";
import { useSearchParams, useParams } from "next/navigation";
import { useState, Fragment, useMemo } from "react";
import Accordion from "../utils/Accordion";
import Link from "../utils/Link";
import { usePanel } from "context/Panel.context";
import { useLazyQuery, useQuery } from "@apollo/client";
import { faDoorOpen } from "@fortawesome/pro-solid-svg-icons";
import { GET_ALL_ROOMS } from "@graphql/room.graphql";
import { SPACE_ICON } from "data/spaces";
import routes from "routes";
import { useSpace } from "context/Space.context";
import { MenuItem } from "utils/ui/accessibleMenu";
import router from "next/router";

type TMenuKey = keyof NotificationsQuery["listNotification"];

interface LibraryMenuProps {
  libraries: TLink[];
  activeMenu: string;
  basePath?: string;
}
const LibraryMenu = (props: LibraryMenuProps) => {
  const { libraries, activeMenu } = props;
  const { openPanel } = usePanel();

  const navigate = useNavigation();
  const { notification, onResetNotification } = useNotification();

  return (
    <Fragment>
      {libraries.map((menu) =>
        menu.submenu && menu.submenu.length > 0 ? (
          <Accordion
            {...menu}
            key={menu.link}
            link={navigate.toSpace({
              keepContext: true,
              page: menu.link,
              keepExistingSearchParams: true,
            })}
            active={activeMenu.includes(menu.link)}
          />
        ) : menu.link === routes.library.rooms ? (
          <RoomAccordion menu={menu} />
        ) : (
          <Link
            key={menu.link}
            title={menu.title}
            link={navigate.toSpace({
              page: menu.link,
              keepContext: true,
              keepExistingSearchParams: true,
            })}
            icon={menu.icon}
            rightPanel
            active={activeMenu.includes(menu.link)}
            notification={notification[menu.link as TMenuKey]!}
            onClick={() => {
              onResetNotification(menu.link as TMenuKey);
              openPanel("right");
            }}
          />
        ),
      )}
    </Fragment>
  );
};

const RoomAccordion = ({ menu }: { menu: MenuItem }) => {
  const space = useSpace()?.space;
  const navigate = useNavigation();
  const { data, loading } = useQuery(GET_ALL_ROOMS, {
    variables: {
      input: {
        spaceId: space.slug,
      },
    },
  });
  const rooms = useMemo(
    () => data?.getAllSpaceRooms || [],
    [data?.getAllSpaceRooms],
  );

  const isRooms = useMemo(
    () => rooms.length && rooms.length > 0,
    [rooms.length],
  );

  const hasSubmenu = Boolean(isRooms);
  const onRoomEnter = (room: GetAllRoomsQuery["getAllSpaceRooms"][number]) => {
    if (!room.accessStatus) return;
    if (room.accessStatus === InviteStatusType.Accepted) {
      router.push(
        navigate.toSpace({
          space: space.slug,
          page: routes.library.rooms,
          extension: [room.slug, routes.library.participants],
        }),
      );
    }
  };

  return (
    <Accordion
      key={menu.link}
      title={menu.title}
      link={navigate.toSpace({
        page: menu.link,
        keepContext: true,
        keepExistingSearchParams: true,
      })}
      icon={menu.icon}
      hasSubmenu={hasSubmenu}
      count={isRooms ? rooms.length : 0}
      loadingSubmenu={loading}
      submenu={
        hasSubmenu
          ? rooms.map((room) => {
              const { accessStatus } = room;
              return {
                title: room.name,
                icon: faDoorOpen,
                link: `/rooms/${room.slug}/stream`,
                // onClick: (e: React.MouseEvent<HTMLAnchorElement>) => {
                //   e.preventDefault();
                //   onRoomEnter(room);
                // },
              };
            })
          : []
      }
      onExpand={() => {}}
    />
  );
};

export default LibraryMenu;

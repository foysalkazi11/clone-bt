import {
  NotificationsQuery,
  GetArchivesQuery,
  InviteStatusType,
  GetAllRoomsQuery,
  InviteType,
  AccessStatus,
} from "@type/graphql";
import { useNotification } from "context/Notification.context";
import { TLink, TLibrarySection } from "data/menu";
import useNavigation from "hooks/useNavigation";
import { useSearchParams, useParams } from "next/navigation";
import { useState, Fragment, useMemo } from "react";
import Accordion from "../utils/Accordion";
import Link from "../utils/Link";
import { usePanel } from "context/Panel.context";
import { useLazyQuery, useQuery, useMutation } from "@apollo/client";
import { faDoorOpen } from "@fortawesome/pro-solid-svg-icons";
import { GET_ALL_ROOMS } from "@graphql/room.graphql";
import { SPACE_ICON } from "data/spaces";
import routes from "routes";
import { useSpace } from "context/Space.context";
import { MenuItem } from "utils/ui/accessibleMenu";
import router from "next/router";
import RequestAccess from "@atomic/organism/Alert/RequestAccess.component";
import { SEND_JOIN_REQUEST } from "@graphql/component/Authorization.graphql";
import styles from "../Sidemenu.module.scss";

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

interface SectionedLibraryMenuProps {
  sections: TLibrarySection[];
  activeMenu: string;
}

const SectionedLibraryMenu = ({ sections, activeMenu }: SectionedLibraryMenuProps) => {
  const { openPanel } = usePanel();
  const navigate = useNavigation();
  const { notification, onResetNotification } = useNotification();

  return (
    <Fragment>
      {sections.map((section) => (
        <Fragment key={section.section}>
          <div className={styles.sectionHeader}>{section.section}</div>
          {section.items.map((menu) =>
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
              <RoomAccordion key={menu.link} menu={menu} />
            ) : (
              <Link
                key={menu.link || menu.title}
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
      ))}
    </Fragment>
  );
};

const RoomAccordion = ({ menu }: { menu: MenuItem }) => {
  const space = useSpace()?.space;
  const navigate = useNavigation();
  const [requestingRoom, setRequestingRoom] = useState<
    GetAllRoomsQuery["getAllSpaceRooms"][number] | null
  >(null);

  const { data, loading } = useQuery(GET_ALL_ROOMS, {
    variables: {
      input: {
        spaceId: space.slug,
      },
    },
    skip: space.slug === "home",
  });

  const [onRequestPrivate] = useMutation(SEND_JOIN_REQUEST);

  const rooms = useMemo(
    () => data?.getAllSpaceRooms || [],
    [data?.getAllSpaceRooms],
  );

  const isRooms = useMemo(
    () => rooms.length && rooms.length > 0,
    [rooms.length],
  );

  const hasSubmenu = Boolean(isRooms);

  const onJoinPrivateRoom = (notes: string) => {
    onRequestPrivate({
      variables: {
        input: {
          inviteType: InviteType.Room,
          spaceId: requestingRoom?.spaceId?.slug!,
          note: notes,
          roomId: requestingRoom?.slug,
        },
      },
      update: (cache) => {
        cache.modify({
          id: cache.identify({
            __typename: requestingRoom?.__typename,
            id: requestingRoom?._id,
          }),
          fields: {
            accessStatus() {
              return AccessStatus.Pending;
            },
          },
        });
      },
    });
  };

  const onRoomEnter = (room: GetAllRoomsQuery["getAllSpaceRooms"][number]) => {
    console.log("room", room);
    if (!room.accessStatus) return setRequestingRoom(room);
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
    <Fragment>
      <RequestAccess
        name={requestingRoom?.name}
        type="room"
        show={requestingRoom !== null}
        onSubmit={onJoinPrivateRoom}
        hideModal={() => setRequestingRoom(null)}
      />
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
                const hasAccess = accessStatus === InviteStatusType.Accepted;

                return {
                  isPrivate: !hasAccess,
                  accessStatus: accessStatus,
                  title: room.name,
                  icon: faDoorOpen,
                  link: hasAccess
                    ? navigate.toSpace({
                        space: space.slug,
                        page: routes.library.rooms,
                        extension: [room.slug, routes.library.stream],
                      })
                    : "",
                  isSubmenu: true,
                  ...(hasAccess
                    ? {}
                    : {
                        onClick: (e: React.MouseEvent<HTMLAnchorElement>) => {
                          console.log("onClick", e);

                          onRoomEnter(room);
                        },
                      }),
                };
              })
            : []
        }
        onExpand={() => {}}
      />
    </Fragment>
  );
};

export default LibraryMenu;
export { SectionedLibraryMenu };

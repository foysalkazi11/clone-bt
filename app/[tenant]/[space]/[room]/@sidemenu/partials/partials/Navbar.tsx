"use client";

import { useSpace } from "context/Space.context";
import React, { Fragment, useState } from "react";
import { useApolloClient, useMutation, useQuery } from "@apollo/client";
import { faInfoCircle, faLock } from "@fortawesome/pro-solid-svg-icons";
import { faFolders } from "@fortawesome/pro-light-svg-icons";
import {
  AccessStatus,
  ArchiveTypeEnum,
  GetArchivesQuery,
  InviteStatusType,
  InviteType,
  NotificationsQuery,
  RecommendedSpaceListQuery,
  RecommendedSpaceListQueryVariables,
  SpaceAccessEnum,
} from "@type/graphql";
import { SPACE_ICON } from "data/spaces";
import { TLink } from "data/menu";
import Link from "./Link";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import { useParams, useSearchParams } from "next/navigation";
import { useNotification } from "context/Notification.context";
import { useShelves } from "hooks/api/useShelf";
import styles from "../Sidemenu.module.scss";
import {
  GET_GLOBAL_SPACE_LIST,
  GET_MY_SPACE_LIST,
  JOIN_SPACE,
} from "@graphql/space.graphql";
import RequestAccess from "@atomic/organism/Alert/RequestAccess.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import PublicJoin from "@atomic/organism/Alert/PublicJoin.component";
import { useRouter } from "next/navigation";
import TippyTooltip from "library/tippy";
import { SEND_JOIN_REQUEST } from "@graphql/component/Authorization.graphql";
import RequestStatus from "@atomic/organism/Alert/RequestStatus.component";
import { theme } from "configs/themes";
import {
  faBtHub,
  faSharedShelf,
  faSourceShelf,
} from "@awesome.me/kit-9001a4104b/icons/kit/custom";
import Accordion from "./Accordion";

type GlobalSpace = RecommendedSpaceListQuery["getAllSpaces"]["spaces"][number];
const globalVariables: RecommendedSpaceListQueryVariables = {
  input: {
    page: 1,
  },
};
export const SpaceMenu = () => {
  const navigate = useNavigation();
  const router = useRouter();
  const { id, isHome } = useSpace();

  const [requestingSpace, setRequestingSpace] = useState<GlobalSpace | null>(
    null,
  );

  const { data: myspaces, loading: myspacesloading } =
    useQuery(GET_MY_SPACE_LIST);
  const { data: globalSpaces, loading: globalSpacesLoading } = useQuery(
    GET_GLOBAL_SPACE_LIST,
    { variables: globalVariables },
  );

  const client = useApolloClient();
  const [onJoinPublic] = useMutation(JOIN_SPACE, {
    refetchQueries: [GET_GLOBAL_SPACE_LIST],
  });
  const [onRequestPrivate] = useMutation(SEND_JOIN_REQUEST, {});

  const onJoinPublicSpace = async () => {
    if (
      requestingSpace?.hubSettingInfo?.settings.spaceAccess !==
      SpaceAccessEnum.Public
    )
      return;

    onJoinPublic({
      variables: {
        spaceId: requestingSpace.slug,
      },
      update: (cache) => {
        cache.writeQuery({
          query: GET_MY_SPACE_LIST,
          data: {
            getMySpaces: [...myspaces?.getMySpaces!, requestingSpace],
          },
        });
      },
      onCompleted: () => {
        router.push(
          navigate.toSpace({
            space: requestingSpace.slug,
            page: routes.library.participants,
          }),
        );
      },
    });
  };

  const onJoinPrivateSpace = (notes: string) => {
    if (
      requestingSpace?.hubSettingInfo?.settings.spaceAccess !==
      SpaceAccessEnum.Private
    )
      return;

    client.cache.modify({
      id: `Space:${requestingSpace._id}`,
      fields: {
        accessStatus: () => AccessStatus.Pending,
      },
    });
    onRequestPrivate({
      variables: {
        input: {
          inviteType: InviteType.Space,
          spaceId: requestingSpace.slug,
          note: notes,
        },
      },
      update: (cache) => {
        cache.modify({
          id: `Space:${requestingSpace._id}`,
          fields: {
            accessStatus: () => AccessStatus.Pending,
          },
        });
      },
    });
  };

  if (myspacesloading || globalSpacesLoading) {
    return (
      <div className={styles.menuScroll}>
        {[...new Array(10)].map((index) => (
          <Link.Skeleton key={index} />
        ))}
      </div>
    );
  }
  return (
    <Fragment>
      <RequestAccess
        name={requestingSpace?.name}
        type={requestingSpace?.spaceType}
        show={
          requestingSpace !== null &&
          requestingSpace.hubSettingInfo?.settings.spaceAccess ===
            SpaceAccessEnum.Private &&
          requestingSpace.accessStatus === null
        }
        onSubmit={onJoinPrivateSpace}
        hideModal={() => setRequestingSpace(null)}
      />
      <RequestStatus
        name={requestingSpace?.name}
        accessStatus={requestingSpace?.accessStatus}
        type={requestingSpace?.spaceType}
        show={
          requestingSpace !== null &&
          requestingSpace.hubSettingInfo?.settings.spaceAccess ===
            SpaceAccessEnum.Private &&
          (requestingSpace.accessStatus === InviteStatusType.Pending ||
            requestingSpace.accessStatus === InviteStatusType.Rejected)
        }
        onSubmit={onJoinPublicSpace}
        hideModal={() => setRequestingSpace(null)}
      />
      <PublicJoin
        title="Join Space"
        name={requestingSpace?.name}
        type={requestingSpace?.spaceType}
        show={
          requestingSpace !== null &&
          requestingSpace.hubSettingInfo?.settings.spaceAccess ===
            SpaceAccessEnum.Public &&
          requestingSpace.accessStatus === null
        }
        onSubmit={onJoinPublicSpace}
        hideModal={() => setRequestingSpace(null)}
      />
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
      {myspaces?.getMySpaces?.map((space) => (
        <Link
          key={space.slug}
          title={space.name}
          link={navigate.toSpace({
            space: space.slug,
            page: routes.library.participants,
          })}
          icon={SPACE_ICON[space.spaceType]}
          active={id === space.slug}
        />
      ))}
      <hr className={styles.divider} />
      {globalSpaces?.getAllSpaces?.spaces?.map((space) => {
        const access = space.hubSettingInfo?.settings.spaceAccess;
        const isPrivate = access === "PRIVATE";
        return (
          <button
            key={space.slug}
            className={styles.link}
            onClick={() => {
              setRequestingSpace(space);
            }}
          >
            <a>
              <Icon
                className={styles.link__icon}
                icon={SPACE_ICON[space.spaceType]}
                size={20}
              />
              <h4>
                {space.name}
                {isPrivate && (
                  <TippyTooltip content={space.accessStatus}>
                    <i>
                      <Icon
                        icon={faLock}
                        size={12}
                        className="ml-5"
                        color={theme.status[space.accessStatus || "default"]}
                      />
                    </i>
                  </TippyTooltip>
                )}
              </h4>
              {space.description && (
                <TippyTooltip content={space.description}>
                  <i className={styles.link__info}>
                    <Icon icon={faInfoCircle} />
                  </i>
                </TippyTooltip>
              )}
            </a>
          </button>
        );
      })}
    </Fragment>
  );
};

type TMenuKey = keyof NotificationsQuery["listNotification"];
type TShelf = GetArchivesQuery["getAllSpaceArchives"][number];
interface LibraryMenuProps {
  libraries: TLink[];
  activeMenu: string;
  basePath?: string;
}
const LibraryMenu = (props: LibraryMenuProps) => {
  const { libraries, activeMenu, basePath = "" } = props;

  // Convert URLSearchParams to a plain object
  const queryParams = useSearchParams();
  const queryParamsObject = Object.fromEntries(queryParams.entries());

  const [requestingShelf, setRequestingShelf] = useState<TShelf | null>(null);
  const [onRequestPrivate] = useMutation(SEND_JOIN_REQUEST);

  const navigate = useNavigation();
  const { space, room, meetup } = useParams<
    Params & { archiveId: string; profile: string }
  >();

  const router = useRouter();
  const isRoom = room !== "room";
  const isMeetup = meetup ? meetup !== "meetup" : false;
  // const archives = useShelves();
  const { notification, onResetNotification } = useNotification();

  const onJoinPrivateSpace = (notes: string) => {
    onRequestPrivate({
      variables: {
        input: {
          inviteType: InviteType.Shelf,
          spaceId: space,
          shelfVersionId: requestingShelf?._id,
          note: notes,
        },
      },
      update: (cache) => {
        cache.modify({
          id: `ShelfVersion:${requestingShelf?._id}`,
          fields: {
            accessStatus: () => AccessStatus.Pending,
          },
        });
      },
    });
  };

  return (
    <Fragment>
      <RequestAccess
        name={requestingShelf?.archiveInfo.archiveName}
        type="Shelf"
        show={requestingShelf !== null}
        onSubmit={onJoinPrivateSpace}
        hideModal={() => setRequestingShelf(null)}
      />
      <RequestAccess
        name={requestingShelf?.archiveInfo.archiveName}
        type="Shelf"
        show={
          requestingShelf !== null &&
          requestingShelf?.settings.archiveAccess === SpaceAccessEnum.Private &&
          requestingShelf.accessStatus === null
        }
        onSubmit={onJoinPrivateSpace}
        hideModal={() => setRequestingShelf(null)}
      />

      {/* <div className={styles.menuScroll}> */}
      {/* {archives?.map((archive) => (
        <button
          key={archive._id}
          className={`${styles.link} ${activeMenu.includes(archive._id) ? styles["link--active"] : ""} `}
          onClick={() => {
            if (
              archive.settings.archiveAccess === SpaceAccessEnum.Private &&
              archive.accessStatus === null
            ) {
              return setRequestingShelf(archive);
            }
            router.push(
              navigate.toSpace(
                {
                  page: basePath + "archive",
                  extension: [archive._id],
                  queryParams: {
                    ...queryParamsObject,
                  },
                },
                isRoom,
                isMeetup,
              ),
            );
          }}
        >
          <a>
            <Icon
              className={styles.link__icon}
              icon={
                archive.archiveInfo.archiveType === ArchiveTypeEnum.NoFlow
                  ? faFolders
                  : archive.isSourceVersion
                    ? faSourceShelf
                    : faSharedShelf
              }
              size={20}
            />
            <h4>
              {archive.archiveInfo.archiveName}
              {archive.settings.archiveAccess === SpaceAccessEnum.Private &&
                archive.accessStatus !== InviteStatusType.Accepted && (
                  <Icon
                    icon={faLock}
                    size={12}
                    className="ml-5"
                    color={theme.status[archive.accessStatus || "default"]}
                  />
                )}
            </h4>
          </a>
        </button>
      ))} */}

      {libraries.map((menu) =>
        menu.submenu && menu.submenu.length > 0 ? (
          <Accordion key={menu.link} {...menu} />
        ) : (
          <Link
            key={menu.link}
            title={menu.title}
            link={navigate.toSpace(
              {
                page: menu.link,
                queryParams: {
                  ...queryParamsObject,
                },
              },
              isRoom,
              isMeetup,
            )}
            icon={menu.icon}
            rightPanel
            active={activeMenu.includes(menu.link)}
            notification={notification[menu.link as TMenuKey]!}
            onClick={() => onResetNotification(menu.link as TMenuKey)}
          />
        ),
      )}
      {/* </div> */}
    </Fragment>
  );
};

interface SettingsMenuProps {
  menus: TLink[];
  activeMenu: string;
}
export const SettingsMenu = ({ activeMenu, menus }: SettingsMenuProps) => {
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
              queryParams: {
                ...queryParamsObject,
              },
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

const menuItems = [
  {
    id: "biptopa",
    label: "BipTopa",
    children: [
      { id: "marketing", icon: <span>📄</span>, label: "Marketing" },
      { id: "meetup", icon: <span>📄</span>, label: "Meetup" },
      { id: "monetize", icon: <span>📄</span>, label: "Monetize" },
      { id: "stream", icon: <span>📄</span>, label: "Stream" },
    ],
  },
  // Add more menu items as needed
];

"use client";

import { useSpace } from "context/Space.context";
import React, { Fragment, useState } from "react";
import { useMutation, useQuery } from "@apollo/client";
import { faInfoCircle, faLock } from "@fortawesome/pro-solid-svg-icons";
import { faFolders } from "@fortawesome/pro-light-svg-icons";
import {
  NotificationsQuery,
  RecommendedSpaceListQuery,
  RecommendedSpaceListQueryVariables,
  SpaceAccessEnum,
} from "@type/graphql";
import { SPACE_ICON } from "data/spaces";
import { TLink, TSpaceType } from "data/menu";

import Link from "./Link";
import LinkHref from "next/link";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import { useParams, useSearchParams } from "next/navigation";
import { useNotification } from "context/Notification.context";
import { useShelves } from "hooks/api/useShelf";
import styles from "../Sidemenu.module.scss";
import {
  GET_GLOBAL_SPACE_LIST,
  GET_MY_SPACE_LIST,
  JOIN_PRIVATE_SPACE_REQUEST,
  JOIN_SPACE,
} from "@graphql/space.graphql";
import RequestAccess from "@atomic/organism/Alert/RequestAccess.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import PublicJoin from "@atomic/organism/Alert/PublicJoin.component";
import { useRouter } from "next/navigation";
import TippyTooltip from "library/tippy";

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

  const [onJoinPublic] = useMutation(JOIN_SPACE, {
    refetchQueries: [GET_GLOBAL_SPACE_LIST],
  });
  const [onRequestPrivate] = useMutation(JOIN_PRIVATE_SPACE_REQUEST);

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
        // console.log({
        //   ...globalSpaces?.getAllSpaces,
        //   spaces: globalSpaces!.getAllSpaces.spaces.filter(
        //     (space) => space.slug !== requestingSpace.slug,
        //   ),
        // });
        // cache.writeQuery({
        //   query: GET_GLOBAL_SPACE_LIST,
        //   variables: globalVariables,
        //   data: {
        //     getAllSpaces: {
        //       ...globalSpaces?.getAllSpaces,
        //       spaces: globalSpaces!.getAllSpaces.spaces.filter(
        //         (space) => space.slug !== requestingSpace.slug,
        //       ),
        //     },
        //   },
        // });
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

    onRequestPrivate({
      variables: {
        input: {
          spaceId: requestingSpace.slug,
          note: notes,
        },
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
    <div className={styles.menuScroll}>
      <RequestAccess
        name={requestingSpace?.name}
        type={requestingSpace?.spaceType}
        show={
          requestingSpace !== null &&
          requestingSpace.hubSettingInfo?.settings.spaceAccess ===
            SpaceAccessEnum.Private
        }
        onSubmit={onJoinPrivateSpace}
        hideModal={() => setRequestingSpace(null)}
      />
      <PublicJoin
        title="Join Space"
        name={requestingSpace?.name}
        type={requestingSpace?.spaceType}
        show={
          requestingSpace !== null &&
          requestingSpace.hubSettingInfo?.settings.spaceAccess ===
            SpaceAccessEnum.Public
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
            onClick={() => setRequestingSpace(space)}
          >
            <a>
              <Icon
                className={styles.link__icon}
                icon={SPACE_ICON[space.spaceType]}
                size={20}
              />
              <h4>
                {space.name}
                {isPrivate && <Icon icon={faLock} size={12} className="ml-5" />}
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
  const queryParams = useSearchParams();
  // Convert URLSearchParams to a plain object
  const queryParamsObject = Object.fromEntries(queryParams.entries());

  const navigate = useNavigation();
  const { space, room, archiveId, meetup, profile } = useParams<
    Params & { archiveId: string; profile: string }
  >();
  const router = useRouter();
  const isRoom = room !== "room";
  const isMeetup = meetup ? meetup !== "meetup" : false;
  const chatId = profile || queryParams.get("chatId");
  const showShelf = !chatId;
  const archives = useShelves();
  const { notification, onResetNotification } = useNotification();

  return (
    <div className={styles.menuScroll}>
      {showShelf &&
        archives?.map((archive) => (
          <button
            key={archive._id}
            className={styles.link}
            onClick={() => {
              if (!archive.hasAccess) return;
              router.push(
                navigate.toSpace(
                  {
                    page: "archive",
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
              <Icon className={styles.link__icon} icon={faFolders} size={20} />
              <h4>
                {archive.archiveName}
                {!archive.hasAccess && (
                  <Icon icon={faLock} size={12} className="ml-5" />
                )}
              </h4>
            </a>
          </button>

          // <Link
          //   key={archive._id}
          //   title={archive.archiveName}
          //   rightPanel
          //   icon={faFolders}
          //   active={archiveId === archive._id}
          //   isShelf
          // />
        ))}
      {libraries.map((menu) => (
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

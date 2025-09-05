"use client";
import { useSpace } from "context/Space.context";
import React, { Fragment, useEffect, useState } from "react";
import {
  useApolloClient,
  useLazyQuery,
  useMutation,
  useQuery,
} from "@apollo/client";
import { faInfoCircle, faLock } from "@fortawesome/pro-solid-svg-icons";
import { faDoorOpen } from "@fortawesome/pro-light-svg-icons";
import {
  AccessStatus,
  ArchiveTypeEnum,
  ChatHistoryEnum,
  GetArchivesQuery,
  InviteStatusType,
  InviteType,
  MySpaceListQuery,
  NotificationsQuery,
  RecommendedSpaceListQuery,
  RecommendedSpaceListQueryVariables,
  RoleAccessEnum,
  SpaceAccessEnum,
} from "@type/graphql";
import { SPACE_ICON } from "data/spaces";
import { TLink } from "data/menu";
import Link from "../utils/Link";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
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
import Accordion from "../utils/Accordion";
import { GET_ALL_ROOMS } from "@graphql/room.graphql";
import { faUserCircle } from "@fortawesome/pro-light-svg-icons";
import useStartConversation from "hooks/api/direct-message/useStartConversation";
import { useUser } from "context/Auth.context";
import { START_CONVERSATION } from "@graphql/direct-message.graphql";
import { useUserRoleAccess } from "context/UserRoleAccess.context";

type GlobalSpace = RecommendedSpaceListQuery["getAllSpaces"]["spaces"][number];
type MySpace = MySpaceListQuery["getMySpaces"][number];

const globalVariables: RecommendedSpaceListQueryVariables = {
  input: {
    page: 1,
  },
};
export const SpaceMenu = () => {
  const navigate = useNavigation();
  const router = useRouter();
  const { isHome } = useSpace();
  const { id: userId } = useUser();

  const [requestingSpace, setRequestingSpace] = useState<GlobalSpace | null>(
    null,
  );
  const [mySpaceId, setMySpaceId] = useState("");
  const { currentSpaceAccess } = useUserRoleAccess();
  const [createChat, { loading }] = useMutation(START_CONVERSATION);
  const { currentSpaceAccess: spaceAccess } = useUserRoleAccess();
  const { data: myspaces, loading: myspacesloading } = useQuery(
    GET_MY_SPACE_LIST,
    {
      onCompleted: async () => {
        const response = await createChat({
          variables: {
            input: {
              userIds: [userId],
              chatHistory: ChatHistoryEnum.None,
            },
          },
        });
        const id = response.data?.createNewChat;
        if (!id) return;
      },
    },
  );
  const { data: globalSpaces, loading: globalSpacesLoading } = useQuery(
    GET_GLOBAL_SPACE_LIST,
    {
      variables: globalVariables,
      skip: currentSpaceAccess?.recommendedSpaces === RoleAccessEnum.Na,
    },
  );

  const client = useApolloClient();
  const [onJoinPublic] = useMutation(JOIN_SPACE, {
    refetchQueries: [GET_GLOBAL_SPACE_LIST],
  });
  const [onRequestPrivate] = useMutation(SEND_JOIN_REQUEST, {});

  useEffect(() => {
    createChat({
      variables: {
        input: {
          userIds: [userId],
          chatHistory: ChatHistoryEnum.None,
        },
      },
    }).then((response) => {
      const id = response.data?.createNewChat;
      if (!id) return;
      setMySpaceId(id);
    });
  }, [createChat, userId]);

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
            page: routes.library.stream,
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
      {spaceAccess?.spaceHub !== RoleAccessEnum.Na && (
        <Link
          title="Space Hub"
          link={navigate.toSpace({
            spaceType: "space",
            space: "home",
            page: routes.library.stream,
          })}
          icon={SPACE_ICON["SPACE"]}
          active={isHome}
        />
      )}

      {spaceAccess?.mySpace !== RoleAccessEnum.Na && (
        <Link
          title="My Space"
          link={navigate.toSpace({
            keepContext: true,
            page: routes.library.messages,
            extension: [mySpaceId, "conversation", routes.library.stream],
          })}
          icon={faUserCircle}
          active={false}
        />
      )}
      {myspaces?.getMySpaces?.map((space) => (
        <RoomAccordion key={space._id} {...space} />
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
                        className="ml-1"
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

export default SpaceMenu;

const RoomAccordion = (space: MySpace) => {
  const navigate = useNavigation();
  const [getAllRooms, { data, loading }] = useLazyQuery(GET_ALL_ROOMS);

  const onExpand = () => {
    if (!space.roomCount) return;
    getAllRooms({
      variables: {
        input: {
          spaceId: space.slug,
        },
      },
    });
  };
  const hasSubmenu = Boolean(space.roomCount && space.roomCount > 0);

  return (
    <Accordion
      key={space.slug}
      title={space.name}
      link={navigate.toSpace({
        space: space.slug,
        page: routes.library.stream,
      })}
      icon={SPACE_ICON[space.spaceType]}
      hasSubmenu={hasSubmenu}
      count={space.roomCount || 0}
      loadingSubmenu={loading}
      submenu={
        hasSubmenu
          ? data?.getAllSpaceRooms.map((room) => ({
              isPrivate:
                room.hubSettingInfo?.settings?.spaceAccess ===
                SpaceAccessEnum.Private,
              title: room.name,
              icon: faDoorOpen,
              link: navigate.toSpace({
                space: space.slug,
                page: routes.library.rooms,
                extension: [room.slug, routes.library.stream],
              }),
            }))
          : []
      }
      onExpand={onExpand}
    />
  );
};

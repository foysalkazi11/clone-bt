import {
  faArrowDownArrowUp,
  faCopy,
  faFilter,
  faPlus,
} from "@fortawesome/pro-light-svg-icons";
import { faChevronRight } from "@fortawesome/pro-light-svg-icons";
import React, { Fragment, useState } from "react";

import styles from "./List.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import Link from "next/link";
import {
  AccessStatus,
  FileBundleSortEnum,
  GetAllRoomsQuery,
  InviteStatusType,
  InviteType,
  MediaTypeEnum,
  RoleAccessEnum,
  SpaceAccessEnum,
} from "@type/graphql";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import createNumArray from "utils/arrar/createNumArray";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import { usePanel } from "context/Panel.context";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import SortBy from "@atomic/molecules/SortBy/SortBy.component";
import { useSpace } from "context/Space.context";
import { useMutation, useQuery } from "@apollo/client";
import { DELETE_ROOM, GET_ALL_ROOMS } from "@graphql/room.graphql";
import useDebounce from "hooks/useDebounce";
import Menu from "@atomic/ui/button/menu/Menu.component";
import {
  faEllipsisV,
  faPen,
  faTrash,
  faUsers,
} from "@fortawesome/pro-regular-svg-icons";
import RequestAccess from "@atomic/organism/Alert/RequestAccess.component";
import { useRouter } from "next/navigation";
import {
  CANCEL_JOIN_REQUEST,
  SEND_JOIN_REQUEST,
} from "@graphql/component/Authorization.graphql";
import TippyTooltip from "library/tippy";
import { faInfoCircle, faLock } from "@fortawesome/pro-solid-svg-icons";
import { theme } from "configs/themes";
import ConfirmAction from "@atomic/organism/Alert/Confirm.component";
import { useUserRoleAccess } from "context/UserRoleAccess.context";

type TRoom = GetAllRoomsQuery["getAllSpaceRooms"][number];
const numberArray = createNumArray(5);

interface RoomListProps {
  showForm: () => void;
}

const RoomList = ({ showForm }: RoomListProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState<FileBundleSortEnum>(
    FileBundleSortEnum.Ascending,
  );
  const [requestingRoom, setRequestingRoom] = useState<TRoom | null>(null);
  const [confirmId, setConfirmId] = useState("");

  const query = useDebounce(searchTerm, 500);
  const { id: spaceId } = useSpace();

  const { data, loading } = useQuery(GET_ALL_ROOMS, {
    variables: {
      input: { spaceId, filter: { searchTerm: query }, sortBy },
    },
    fetchPolicy: "cache-and-network",
    // skip: spaceId === "home",
  });
  const [onRequestPrivate] = useMutation(SEND_JOIN_REQUEST);
  const [onCancelRequest] = useMutation(CANCEL_JOIN_REQUEST);
  const [deleteRoom] = useMutation(DELETE_ROOM);
  const { currentLibraryAccess } = useUserRoleAccess();

  const showJoinRoomModal = (room: TRoom) => setRequestingRoom(room);

  const onDeleteRoom = (roomSlug: string) => {
    try {
      deleteRoom({
        variables: {
          input: {
            spaceId,
            spaceRoomId: roomSlug,
          },
        },
        update: (cache) => {
          cache.evict({ id: `SpaceRoomPopulated:${roomSlug}` });
        },
      });
    } catch (error) {
      console.log(error);
    }
  };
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
  const onCancelPrivateRequest = (
    inviteId: string,
    spaceId: string,
    roomId: string,
  ) => {
    onCancelRequest({
      variables: {
        inviteId,
        // input: {
        //   inviteType: InviteType.Room,
        //   spaceId,
        //   roomId,
        // },
      },
      update: (cache) => {
        cache.modify({
          id: inviteId,
          fields: {
            accessStatus() {
              return null;
            },
          },
        });
      },
    });
  };

  return (
    <Fragment>
      <Actionbar
        hasSearch
        title="Rooms"
        searchboxProps={{
          value: searchTerm,
          onChange: (e) => setSearchTerm(e.target.value.trim()),
          onReset: () => setSearchTerm(""),
        }}
      >
        {currentLibraryAccess?.rooms === RoleAccessEnum.Create &&
          spaceId !== "home" && (
            <IconButton
              className="mr-2"
              icon={faPlus}
              variant="outline"
              onClick={showForm}
            />
          )}
        {/* <Searchbox
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value.trim())}
          onReset={() => setSearchTerm("")}
        /> */}
      </Actionbar>
      <RequestAccess
        name={requestingRoom?.name}
        type="room"
        show={requestingRoom !== null}
        onSubmit={onJoinPrivateRoom}
        hideModal={() => setRequestingRoom(null)}
      />
      <ConfirmAction
        show={confirmId !== ""}
        label="Delete"
        onConfirm={() => onDeleteRoom(confirmId)}
        hideModal={() => setConfirmId("")}
      />
      <div className={styles.wrapper}>
        <div className={styles.actions}>
          <span>{data?.getAllSpaceRooms?.length || 0} Results</span>
          <button>
            <Icon icon={faFilter} size={15} /> Filter
          </button>
          {/* <button>
            <Icon icon={faArrowDownArrowUp} size={15} /> Sort
          </button> */}
          <SortBy sortBy={sortBy} onChange={setSortBy} />
        </div>
        {loading ? (
          <RoomListSkeleton />
        ) : (
          data?.getAllSpaceRooms.map((room) => (
            <Room
              key={room?._id}
              {...room}
              onDeleteRoom={(room) => setConfirmId(room)}
              onShowJoinRequest={showJoinRoomModal}
              onCancelRequest={onCancelPrivateRequest}
            />
          ))
        )}
      </div>
    </Fragment>
  );
};

const RoomListSkeleton = () =>
  numberArray.map((num) => <Room.Skeleton key={num} />);

interface RoomProps {
  onDeleteRoom: (room: string) => void;
  onShowJoinRequest: (room: TRoom) => void;
  onCancelRequest: (cacheId: string, spaceId: string, roomId: string) => void;
}
const Room = (props: RoomProps & TRoom) => {
  const isMobile = useMediaQuery("md");
  const { toggle } = usePanel();
  const router = useRouter();

  const navigation = useNavigation();
  const {
    __typename,
    _id,
    slug,
    name,
    description,
    roomImage,
    hubSettingInfo,
    spaceId,
    accessStatus,
    participantCount,
    onDeleteRoom,
    onShowJoinRequest,
    onCancelRequest,
  } = props;

  const onRoomEnter = () => {
    if (!accessStatus) return onShowJoinRequest(props);
    if (accessStatus === InviteStatusType.Accepted) {
      isMobile && toggle("right");
      router.push(
        navigation.toSpace({
          space: spaceId?.slug,
          page: routes.library.rooms,
          extension: [slug, routes.library.participants],
        }),
      );
    }
  };
  return (
    <article className={styles.room}>
      <aside className={styles.room__image}>
        <img
          src={roomImage?.url || "/assets/images/placeholder/blog.png"}
          alt=""
        />
      </aside>
      <div className={styles.room__content}>
        <header className={styles.room__header}>
          <h3 className="cursor-pointer" onClick={onRoomEnter}>
            {name}
            {hubSettingInfo?.settings.spaceAccess === SpaceAccessEnum.Private &&
              accessStatus !== InviteStatusType.Accepted && (
                <Icon
                  icon={faLock}
                  size={12}
                  color={theme.status[accessStatus || "default"]}
                  className="ml-1"
                  style={{ transform: "translateY(-2px)" }}
                />
              )}
          </h3>
          <span className={styles.room__count}>{participantCount}</span>
          <span className={styles.room__action}>
            <Menu
              items={[
                // {
                //   title: "Edit",
                //   icon: faPen,
                //   handler(value) {},
                // },
                // {
                //   title: "Delete",
                //   icon: faTrash,
                //   handler(value) {
                //     onDeleteRoom(_id);
                //   },
                // },
                ...(accessStatus === InviteStatusType.Pending
                  ? [
                      {
                        title: "Cancel Request",
                        handler: () =>
                          onCancelRequest(
                            `${__typename}:${_id}`,
                            spaceId?.slug!,
                            slug,
                          ),
                      },
                    ]
                  : []),
                {
                  title: "Copy Link",
                  icon: faCopy,
                  handler(value) {},
                },
              ]}
            >
              <Icon
                onClick={(e) => e?.stopPropagation()}
                className="cursor-pointer"
                icon={faEllipsisV}
              />

              {/* <IconButton icon={faEllipsisV} /> */}
            </Menu>
          </span>
        </header>
        <p>{description}</p>
      </div>
      {/* <div className={styles.room__action}>
        <span>
          <Icon icon={faUsers} size={15} />
          <i>{participantCount}</i>
        </span>
        <button onClick={onRoomEnter}>
          {accessStatus?.toLowerCase() || "Request"}
          <Icon icon={faChevronRight} size={15} />
        </button>
      </div> */}
    </article>
  );
};

const RoomSkeleton = () => {
  return (
    <div className={styles.roomSkeleton}>
      <Skeleton line={1} width={"30%"} />
      <Skeleton line={1} width={"100%"} />
      <Skeleton line={1} width={"50%"} />
      <div className={styles.roomSkeleton__footer}>
        <Skeleton line={1} width={"20%"} />
        <Skeleton line={1} width={"20%"} />
      </div>
    </div>
  );
};

Room.Skeleton = RoomSkeleton;

export default RoomList;

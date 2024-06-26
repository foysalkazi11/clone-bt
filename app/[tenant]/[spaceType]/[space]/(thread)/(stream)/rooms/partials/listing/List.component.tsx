import {
  faArrowDownArrowUp,
  faFilter,
  faPlus,
} from "@fortawesome/pro-light-svg-icons";
import { faChevronRight } from "@fortawesome/pro-light-svg-icons";
import React, { Fragment } from "react";

import styles from "./List.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Link from "next/link";
import { GetAllRoomsQuery } from "@type/graphql";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import createNumArray from "utils/arrar/createNumArray";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import { usePanel } from "context/Panel.context";
import { useMediaQuery } from "hooks/interface/useMediaQuery";

type TRoom = GetAllRoomsQuery["getAllSpaceRooms"][number];
const numberArray = createNumArray(5);

interface RoomListProps {
  rooms: TRoom[];
  showForm: () => void;
  loading?: boolean;
}

const RoomList = ({ rooms, showForm, loading = false }: RoomListProps) => {
  return (
    <Fragment>
      <Actionbar title="Rooms" onSearch={() => {}}>
        <IconButton icon={faPlus} variant="outline" onClick={showForm} />
      </Actionbar>
      <div className={styles.wrapper}>
        <div className={styles.actions}>
          <span>{rooms?.length || 0} Results</span>
          <button>
            <Icon icon={faFilter} size={15} /> Filter
          </button>
          <button>
            <Icon icon={faArrowDownArrowUp} size={15} /> Sort
          </button>
        </div>
        {loading ? (
          <RoomListSkeleton />
        ) : (
          rooms.map((room) => <Room key={room?._id} {...room} />)
        )}
      </div>
    </Fragment>
  );
};

const RoomListSkeleton = () =>
  numberArray.map((num) => <Room.Skeleton key={num} />);

const Room = (props: TRoom) => {
  const isMobile = useMediaQuery("md");
  const { toggle } = usePanel();

  const navigation = useNavigation();
  const { slug, name, description, spaceId } = props;

  const roomRoute = navigation.toSpace({
    spaceType: spaceId.spaceType,
    space: spaceId.slug,
    page: routes.library.participants,
    queryParams: { room: slug },
  });
  return (
    <div className={styles.room}>
      <h3>{name}</h3>
      <p>{description}</p>
      <div className={styles.room__action}>
        <span>
          Meetup <i>3</i>
        </span>
        <button onClick={() => isMobile && toggle("right")}>
          <Link href={roomRoute}>
            Enter
            <Icon icon={faChevronRight} size={15} />
          </Link>
        </button>
      </div>
    </div>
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

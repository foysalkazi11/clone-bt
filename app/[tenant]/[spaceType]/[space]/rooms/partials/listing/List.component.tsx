import { faArrowDownArrowUp, faFilter, faPlus } from "@fortawesome/pro-light-svg-icons";
import { faChevronRight } from "@fortawesome/pro-light-svg-icons";
import { useRouter } from "next/navigation";
import React, { Fragment } from "react";

import styles from "./List.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { useSpace } from "hooks/useSpace";
import Header from "@atomic/organism/Spaceheader/Spaceheader.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Link from "next/link";
import { GetAllRoomsQuery } from "@type/graphql";

type TRoom = GetAllRoomsQuery["getAllSpaceRooms"][number];

interface RoomListProps {
  rooms: TRoom[];
  showForm: () => void;
}

const RoomList = ({ rooms, showForm }: RoomListProps) => {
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
        {rooms.map((room) => (
          <Room key={room?._id} {...room} />
        ))}
      </div>
    </Fragment>
  );
};

const Room = (props: TRoom) => {
  const { id, tenant } = useSpace();
  const { slug, name, description, spaceId } = props;
  return (
    <div className={styles.room}>
      <h3>{name}</h3>
      <p>{description}</p>
      <div className={styles.room__action}>
        <span>
          Meetup <i>3</i>
        </span>
        <Link href={`/${tenant}/${spaceId?.slug}/rooms/${slug}`}>
          Enter
          <Icon icon={faChevronRight} size={15} />
        </Link>
      </div>
    </div>
  );
};

export default RoomList;

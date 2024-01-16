import { faArrowDownArrowUp, faFilter, faPlus } from "@fortawesome/pro-light-svg-icons";
import { faChevronRight } from "@fortawesome/pro-light-svg-icons";
import { useRouter } from "next/navigation";
import React, { Fragment } from "react";

import styles from "./List.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { useSpace } from "hooks/useSpace";
import Header from "@atomic/organism/Header/Header.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";

const RoomList = ({ rooms, showForm }) => {
  return (
    <Fragment>
      <Actionbar title="Events" onSearch={() => {}}>
        <IconButton icon={faPlus} size={30} onClick={showForm} />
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

const Room = (props) => {
  const { _id: roomId, name, description } = props;
  const { id: spaceId } = useSpace();
  const router = useRouter();

  return (
    <div className={styles.room}>
      <h3>{name}</h3>
      <p>{description}</p>
      <div className={styles.room__action}>
        <span>
          Meetup <i>3</i>
        </span>
        <button
          onClick={() => {
            // router.push({
            //   pathname: router.pathname,
            //   query: {
            //     room: roomId,
            //     space: spaceId,
            //   },
            // });
          }}
        >
          Enter
          <Icon icon={faChevronRight} size={15} />
        </button>
      </div>
    </div>
  );
};

export default RoomList;

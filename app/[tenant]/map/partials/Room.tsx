import Icon from "@atomic/atoms/Icon/Icon.component";
import { faInfoCircle } from "@fortawesome/pro-solid-svg-icons";
import { SPACE_ICON } from "data/spaces";
import React from "react";

import styles from "../page.module.scss";
import { useDraggable } from "@dnd-kit/core";

interface RoomProps {
  data: any;
  room: any;
}
const Room = (props: RoomProps) => {
  const { room, data } = props;
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: room.slug,
  });
  const style = transform
    ? {
        transform: `translate(${transform.x}px, ${transform.y}px)`,
      }
    : undefined;
  return (
    <li
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className={styles.space__room}
      style={style}
    >
      <span>
        <Icon icon={SPACE_ICON[data.spaceType]} />
        {room.name}
      </span>
      <Icon icon={faInfoCircle} className={styles.infoIcon} />
    </li>
  );
};

export default Room;

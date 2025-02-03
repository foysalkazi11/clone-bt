import Icon from "@atomic/atoms/Icon/Icon.component";
import { faInfoCircle } from "@fortawesome/pro-solid-svg-icons";
import { SPACE_ICON } from "data/spaces";
import React, { useState } from "react";

import styles from "../page.module.scss";
import { useDraggable } from "@dnd-kit/core";
import { InfoPanelContext } from "./InfoPanel";

interface RoomProps {
  data: any;
  room: any;
  onSelect: (params: InfoPanelContext) => void;
}
const Room = (props: RoomProps) => {
  const { room, data, onSelect } = props;
  const [isDragging, setIsDragging] = useState(false);

  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: room.slug,
    data: {
      prevSpace: data.slug,
      room: room,
    },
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
      className={styles.room}
      style={style}
    >
      {room.name}
      <button
        onPointerDown={() => setIsDragging(false)} // Reset drag state on pointer down
        onPointerMove={() => setIsDragging(true)} // Mark as dragging on move
        onPointerUp={(event) => {
          if (!isDragging) {
            onSelect({ room: room.slug, space: data.slug });
          }
        }}
        // onClick={(e) => {
        //   e.stopPropagation();
        //   onSelect({ room: room.slug, space: data.slug });
        // }}
      >
        <Icon
          icon={faInfoCircle}
          className={styles.infoIcon}
          color="primary"
          size={16}
        />
      </button>
    </li>
  );
};

export default Room;

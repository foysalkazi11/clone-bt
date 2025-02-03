import React from "react";
import { Handle, Position } from "@xyflow/react";

import styles from "../page.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { SPACE_ICON } from "data/spaces";
import { faInfoCircle } from "@fortawesome/pro-solid-svg-icons";
import Room from "./Room";
import { useDroppable } from "@dnd-kit/core";

const Space = ({ data, onSelect }: { data: any; onSelect: any }) => {
  const { setNodeRef } = useDroppable({
    id: data.slug,
  });
  const totalSpaceHeight = 7;
  const totalRoomHeight = data.children.length * 5;
  const marginBottom = 4;
  return (
    <div
      style={{
        gridRowEnd: `span ${totalSpaceHeight + totalRoomHeight + marginBottom}`,
      }}
    >
      <div
        ref={setNodeRef}
        className={styles.space}
        style={{ height: `calc(100% - ${marginBottom * 10}px)` }}
      >
        <h3 className={styles.space__title}>
          <span className={styles.space__type}>
            <Icon icon={SPACE_ICON[data.spaceType]} color="primary" />
          </span>
          {data.name}
          <button onClick={() => onSelect({ room: "", space: data.slug })}>
            <Icon
              icon={faInfoCircle}
              className={styles.infoIcon}
              color="primary"
              size={16}
            />
          </button>
        </h3>
        <ul className={styles.space__list}>
          {data.children.map((room: any) => (
            <Room key={room.slug} room={room} data={data} onSelect={onSelect} />
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Space;

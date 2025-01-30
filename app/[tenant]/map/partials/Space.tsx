import React from "react";
import { Handle, Position } from "@xyflow/react";

import styles from "../page.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { SPACE_ICON } from "data/spaces";
import { faInfoCircle } from "@fortawesome/pro-solid-svg-icons";
import Room from "./Room";
import { useDroppable } from "@dnd-kit/core";

const Space = ({ data }: { data: any }) => {
  const { setNodeRef } = useDroppable({
    id: data.slug,
  });
  return (
    <div ref={setNodeRef} className={styles.space}>
      <h3 className={styles.space__title}>{data.name}</h3>
      <ul className={styles.space__list}>
        {data.children.map((room: any) => (
          <Room key={room.slug} room={room} data={data} />
        ))}
      </ul>
    </div>
  );
};

export default Space;

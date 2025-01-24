import React from "react";
import { Handle, Position } from "@xyflow/react";

import styles from "../page.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { SPACE_ICON } from "data/spaces";

const Space = ({ data }: { data: any }) => {
  console.log(data);
  return (
    <div className={styles.space}>
      <Handle type="target" position={Position.Top} />
      <h3>{data.name}</h3>
      <ul>
        {data.children.map((room: any) => (
          <li key={room.slug}>
            <Icon icon={SPACE_ICON[data.spaceType]} />
            {room.name}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Space;

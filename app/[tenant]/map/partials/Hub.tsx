import Icon from "@atomic/atoms/Icon/Icon.component";
import { faHome } from "@fortawesome/pro-light-svg-icons";
import { Handle, NodeProps, Position } from "@xyflow/react";
import React, { Fragment } from "react";

import styles from "../page.module.scss";
import { faBtHub } from "@awesome.me/kit-9001a4104b/icons/kit/custom";

const Hub = ({ data }: { data: { handleCount: number } }) => {
  const handleCount = data.handleCount || 0;

  return (
    <div className={styles.hub}>
      <h2 className="nodrag">
        <Icon icon={faBtHub} className="mr-10" color="primary" size={20} />
        Spaces Hub
      </h2>

      {/* Render multiple source handles for outgoing connections */}
      {Array.from({ length: handleCount }).map((_, index) => {
        // Distribute handles around the hub node
        const angle = (2 * Math.PI * index) / handleCount; // Spread handles evenly
        const radius = 50; // Distance from center of node

        const x = radius * Math.cos(angle);
        const y = radius * Math.sin(angle);

        return (
          <Handle
            key={index}
            type="source"
            id={`source-${index}`}
            position={Position.Bottom} // Keep position for
          />
        );
      })}
    </div>
  );
};

export default Hub;

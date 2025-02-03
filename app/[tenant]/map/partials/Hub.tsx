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
    </div>
  );
};

export default Hub;

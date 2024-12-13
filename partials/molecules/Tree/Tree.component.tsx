import { useQuery } from "@apollo/client";
import {
  faCaretUp,
  faDoorClosed,
  faHome,
} from "@fortawesome/pro-light-svg-icons";
import { faCaretDown } from "@fortawesome/pro-regular-svg-icons";
import ReactTree, { TreeNode } from "rc-tree";
import "rc-tree/assets/index.css";
import React, { Fragment, useState } from "react";

import styles from "./Tree.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { GET_ALL_ROOMS } from "@graphql/room.graphql";
import { useSpace } from "context/Space.context";

const Title = ({ type, name }: { type: string; name: string }) => {
  let icon;
  if (type === "space") {
    icon = faHome;
  }
  if (type === "room") {
    icon = faDoorClosed;
  }

  return (
    <span className={styles.node__title}>
      <Icon icon={icon} className={`mr-5 ${styles.node__icon}`} size={12} />
      {name}
    </span>
  );
};

const Tree = ({ keys, onChange }: { keys: any; onChange: any }) => {
  const { id } = useSpace();
  const { data, loading } = useQuery(GET_ALL_ROOMS, {
    variables: { input: { spaceId: id } },
    skip: id === "",
  });

  if (loading) return <Fragment />;
  return (
    <ReactTree
      checkable
      autoExpandParent
      defaultExpandAll
      showIcon={false}
      checkedKeys={keys}
      onCheck={onChange}
    >
      <TreeNode
        key={id}
        className={styles.node}
        title={<Title type="space" name="30 Days Blending Challenge" />}
      >
        {data?.getAllSpaceRooms?.map((room) => (
          <TreeNode
            key={room._id}
            className={styles.node}
            title={<Title type="room" name={room.name} />}
          />
        ))}
      </TreeNode>
    </ReactTree>
  );
};

export default Tree;

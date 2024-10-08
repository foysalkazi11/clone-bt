import Tree from "rc-tree";
import React, { useState } from "react";
import "rc-tree/assets/index.css";
import { EventDataNode } from "rc-tree/lib/interface";
import { faHome } from "@fortawesome/pro-light-svg-icons";
import Icon from "@atomic/atoms/Icon/Icon.component";

interface TreeData {
  title: string;
  key: string;
  icon?: any;
  isLeaf?: boolean;
}
const TREE: TreeData[] = [
  {
    title: "Home",
    key: "0-0",
    icon: <Icon icon={faHome} className="mr-20" />,
    isLeaf: true,
  },
  { title: "My Drive", key: "0-1" },
  { title: "Computer", key: "0-2" },
];

const Filesystem = () => {
  const [treeData, setTreeData] = useState(TREE);
  const onLoadData = (treeNode: EventDataNode<TreeData>) => {
    console.log(treeNode);
    return new Promise((resolve) => {
      resolve([]);
    });
  };
  return <Tree loadData={onLoadData} treeData={treeData} />;
};

export default Filesystem;

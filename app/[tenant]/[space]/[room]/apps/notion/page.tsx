"use client";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Searchbox from "@atomic/molecules/Searchbox/Searchbox.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faPlus } from "@fortawesome/pro-light-svg-icons";
import React, { Fragment, useState } from "react";
import usePages from "./hooks/usePages";
import ReactTree, { TreeNode } from "rc-tree";
import "rc-tree/assets/index.css";

import styles from "./page.module.scss";

const NotionApps = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const pages = usePages();
  const onChange = () => {};
  return (
    <Fragment>
      <Actionbar hasSearch title="Apps">
        <Searchbox
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value.trim())}
          onReset={() => setSearchTerm("")}
        />
        <IconButton icon={faPlus} />
      </Actionbar>
      <section>
        <ReactTree
          autoExpandParent
          defaultExpandAll
          showIcon={false}
          checkedKeys={[]}
          onCheck={onChange}
        >
          {renderTreeNodes(pages.data)}
          {/* <TreeNode
            key={"Notion"}
            className={styles.node}
            title={<Title icon="space" name="30 Days Blending Challenge" />}
          >
            {pages.data?.map((room) => (
              <TreeNode
                key={room.id}
                className={styles.node}
                title={<Title icon="room" name={room.title} />}
              />
            ))}
          </TreeNode> */}
        </ReactTree>
      </section>
    </Fragment>
  );
};

export default NotionApps;

// Recursive function to render TreeNodes at all levels
const renderTreeNodes = (data: any) =>
  data.map((item: any) => (
    <TreeNode
      key={item.id}
      title={<Title icon={item.icon} name={item.title} />}
    >
      {/* Check if there are children, and if so, call the function recursively */}
      {item.children &&
        item.children.length > 0 &&
        renderTreeNodes(item.children)}
    </TreeNode>
  ));

const Title = ({ icon, name }: { icon: string; name: string }) => {
  // if (type === "space") {
  //   icon = faHome;
  // }
  // if (type === "room") {
  //   icon = faDoorClosed;
  // }

  return (
    <span className={styles.node__title}>
      {/* <Icon icon={icon} className={`mr-5 ${styles.node__icon}`} size={12} /> */}
      {name}
    </span>
  );
};

// ngrok http --url=hugely-closing-haddock.ngrok-free.app 3000

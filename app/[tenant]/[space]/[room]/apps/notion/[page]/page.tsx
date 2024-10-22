"use client";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Searchbox from "@atomic/molecules/Searchbox/Searchbox.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faPlus } from "@fortawesome/pro-light-svg-icons";
import React, { Fragment, useState } from "react";
import ReactTree, { TreeNode } from "rc-tree";
import "rc-tree/assets/index.css";

import styles from "./page.module.scss";
import { NOTION } from "data/apps";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faFileLines } from "@fortawesome/pro-regular-svg-icons";
import Link from "next/link";
import Dropdown from "@atomic/atoms/Forms/dropdown/Dropdown.component";
import usePages from "../hooks/usePages";
import useNavigation from "hooks/useNavigation";
import routes from "routes";

const NotionApps = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [email, setEmail] = useState("");

  const pages = usePages();
  const users: any[] = [];
  const onChange = () => {};
  return (
    <Fragment>
      <Actionbar title={NOTION.name} image={NOTION.image}>
        <IconButton icon={faPlus} />
      </Actionbar>
      <section className={styles.notion}>
        <Dropdown
          className="mb-30 mt-10"
          label="Select Drive"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          options={users.map((user) => ({ id: user.email, value: user.email }))}
        />
        <ReactTree
          autoExpandParent
          defaultExpandAll
          showIcon={false}
          selectable={false}
          checkedKeys={[]}
          onCheck={onChange}
        >
          {renderTreeNodes(pages)}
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
      className={styles.node}
      title={<Title id={item.id} icon={item.icon} name={item.title} />}
    >
      {item.children &&
        item.children.length > 0 &&
        renderTreeNodes(item.children)}
    </TreeNode>
  ));

const Title = ({
  icon,
  name,
  id,
}: {
  id: string;
  name: string;
  icon: string;
}) => {
  const navigation = useNavigation();
  return (
    <Link
      shallow
      href={navigation.toSpace({
        page: routes.library.apps,
        extension: ["notion", id],
      })}
      className={styles.node__title}
    >
      <Icon
        icon={faFileLines}
        className={`mr-5 ${styles.node__icon}`}
        size={16}
      />
      {name}
    </Link>
  );
};

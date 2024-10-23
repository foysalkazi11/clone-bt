"use client";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Searchbox from "@atomic/molecules/Searchbox/Searchbox.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import { faPlus } from "@fortawesome/pro-light-svg-icons";
import React, { Fragment, useState } from "react";
import ReactTree, { TreeNode } from "rc-tree";
import "rc-tree/assets/index.css";

import styles from "./template.module.scss";
import { NOTION } from "data/apps";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faFileLines } from "@fortawesome/pro-regular-svg-icons";
import Link from "next/link";
import { redirect, useParams, usePathname } from "next/navigation";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import usePages from "./hooks/usePages";
import { faCaretDown, faCaretRight } from "@fortawesome/pro-solid-svg-icons";

const NotionApps = ({ children }: React.PropsWithChildren) => {
  const pages = usePages();
  const params = useParams<{ page?: string }>();
  const pathname = usePathname();
  if (!pathname.includes("configure") && !params.page && pages.length > 0) {
    redirect(`${pathname}/${pages[0].id}`);
  }
  return (
    <Fragment>
      <Actionbar title={NOTION.name} image={NOTION.image}>
        <IconButton icon={faPlus} />
      </Actionbar>
      <section className={styles.notion}>
        <ReactTree
          className={styles.notion__tree}
          autoExpandParent
          defaultExpandAll
          showIcon={false}
          selectable={false}
          showLine={false}
          switcherIcon={({ expanded, isLeaf }) =>
            isLeaf ? null : (
              <Icon icon={expanded ? faCaretDown : faCaretRight} size={18} />
            )
          }
        >
          {children}
          {renderTreeNodes(pages)}
        </ReactTree>
      </section>
    </Fragment>
  );
};

export default NotionApps;

// Recursive function to render TreeNodes at all levels
const renderTreeNodes = (data: any) =>
  data &&
  data?.map((item: any) => (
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

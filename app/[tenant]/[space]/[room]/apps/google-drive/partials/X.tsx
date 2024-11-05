/* eslint-disable react/display-name */
import React, { useState, useCallback, useEffect } from "react";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { useUser } from "context/Auth.context";
import styles from "./Treeview.module.scss";
import {
  IconDefinition,
  faCaretDown,
  faCaretRight,
  faComputer,
  faDiscDrive,
  faFolder,
  faFolderOpen,
  faHome,
} from "@fortawesome/pro-solid-svg-icons";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import axios from "library/axios";
import { useTenant } from "context/Tenant.context";
import useFolders from "../hooks/useFolders";

interface TreeNode {
  id: string;
  name: string;
  isLeaf?: boolean;
  icon?: IconDefinition;
}

interface TreeNodeProps {
  node: TreeNode;
  level?: number;
  maxDepth?: number;
  email: string;
}

const TreeNodeComponent: React.FC<TreeNodeProps> = React.memo(
  ({ email, node, level = 0, maxDepth = Infinity }) => {
    console.log(email);
    const fetchChildren = useFolders(email);

    const pathName = usePathname();
    const searchParams = useSearchParams();
    const folder = searchParams.get("folder");
    const isFolderOpened = folder === node.id;

    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [children, setChildren] = useState<TreeNode[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const handleToggle = useCallback(
      async (e: React.MouseEvent) => {
        if (!isOpen && children.length === 0 && level < maxDepth) {
          setIsLoading(true);
          const fetchedChildren = await fetchChildren(node.id);
          setChildren(fetchedChildren);
          setIsLoading(false);
        }
        setIsOpen(!isOpen);
        e.stopPropagation();
      },
      [children.length, fetchChildren, isOpen, level, maxDepth, node.id],
    );

    return (
      <div className={styles.node} style={{ marginLeft: level * 16 }}>
        <div
          className={`${styles.node__content} ${isFolderOpened ? styles["node__content--open"] : ""}`}
        >
          <button className={styles.node__expand} onClick={handleToggle}>
            {node.isLeaf ? (
              <span className={styles["node__expand--placeholder"]}></span>
            ) : isOpen ? (
              <Icon icon={faCaretDown} size={16} />
            ) : (
              <Icon icon={faCaretRight} size={16} />
            )}
          </button>
          <Link
            shallow
            href={`${pathName}/?email=${email}&folder=${node.id}`}
            className={styles.node__folder}
          >
            <span className={styles.node__icon}>
              <Icon
                icon={node.icon || (isFolderOpened ? faFolderOpen : faFolder)}
                size={18}
              />
            </span>
            <span>{node.name}</span>
          </Link>
        </div>
        {isOpen && (
          <div className="ml-4">
            {children.map((child) => (
              <TreeNodeComponent
                key={child.id}
                node={child}
                level={level + 1}
                maxDepth={maxDepth}
                email={email}
              />
            ))}
          </div>
        )}
      </div>
    );
  },
);

interface DynamicTreeViewProps {
  maxDepth?: number;
  email: string;
}

const rootNodes: TreeNode[] = [
  { id: "home", name: "Home", isLeaf: true, icon: faHome },
  { id: "my-drive", name: "My Drive", icon: faDiscDrive },
  { id: "computer", name: "Computer", icon: faComputer },
];

const DynamicTreeView: React.FC<DynamicTreeViewProps> = ({
  maxDepth = 5,
  email,
}) => {
  return (
    <div className={styles.tree}>
      {rootNodes.map((node) => (
        <TreeNodeComponent
          key={node.id}
          node={node}
          maxDepth={maxDepth}
          email={email}
        />
      ))}
    </div>
  );
};

export default DynamicTreeView;

/* eslint-disable react/display-name */
import React, { useState, useCallback } from "react";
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
  faHome,
} from "@fortawesome/pro-solid-svg-icons";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import axios from "library/axios";
import { AxiosHeaders } from "axios";
import { useTenant } from "context/Tenant.context";
import { Tenant } from "../../../../../../../types/server/graphql";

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
}

const fetchChildren = async (
  nodeId: string,
  headers: { [key: string]: string },
): Promise<TreeNode[]> => {
  if (nodeId === "my-drive") {
    return await axios
      .get("drive/my-drive", {
        headers,
      })
      .then((res) =>
        res.data.data.folder?.items.map((item: any) => ({
          id: item.id,
          name: item.name,
        })),
      );
  }
  return await axios
    .get(`drive/folders/${nodeId}`, {
      headers,
    })
    .then((res) => {
      const folders = res.data.data.folder?.items;
      return folders.length === 0
        ? []
        : folders?.map((item: any) => ({
            id: item.id,
            name: item.name,
          }));
    });
};

const TreeNodeComponent: React.FC<TreeNodeProps> = React.memo(
  ({ node, level = 0, maxDepth = Infinity }) => {
    const { token } = useUser();
    const { slug: tenant } = useTenant();
    const pathName = usePathname();

    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [children, setChildren] = useState<TreeNode[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const handleToggle = useCallback(
      async (e: React.MouseEvent) => {
        if (!isOpen && children.length === 0 && level < maxDepth) {
          setIsLoading(true);
          const fetchedChildren = await fetchChildren(node.id, {
            Authorization: token,
            Tenant: tenant,
            "X-Service-Access-Token": localStorage.getItem("drive_token")!,
          });
          setChildren(fetchedChildren);
          setIsLoading(false);
        }
        setIsOpen(!isOpen);
        e.stopPropagation();
      },
      [isOpen, children.length, level, maxDepth, node.id, token, tenant],
    );

    return (
      <div className={styles.node} style={{ marginLeft: level * 16 }}>
        <div className={styles.node__content}>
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
            className={styles.node__folder}
            shallow
            href={`${pathName}/?folder=${node.id}`}
          >
            <span className={styles.node__icon}>
              <Icon icon={node.icon || faFolder} size={18} />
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
}

const DynamicTreeView: React.FC<DynamicTreeViewProps> = ({ maxDepth = 5 }) => {
  const rootNodes: TreeNode[] = [
    { id: "home", name: "Home", isLeaf: true, icon: faHome },
    { id: "my-drive", name: "My Drive", icon: faDiscDrive },
    { id: "computer", name: "Computer", icon: faComputer },
  ];

  return (
    <div className={styles.tree}>
      {rootNodes.map((node) => (
        <TreeNodeComponent key={node.id} node={node} maxDepth={maxDepth} />
      ))}
    </div>
  );
};

export default DynamicTreeView;

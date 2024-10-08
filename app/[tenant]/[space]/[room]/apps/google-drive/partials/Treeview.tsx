/* eslint-disable react/display-name */
import React, { useState, useCallback } from "react";
import Icon from "@atomic/atoms/Icon/Icon.component";
import axios from "axios";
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

// Simulated API call
const fetchChildren = async (
  nodeId: string,
  depth: number,
  token: string,
): Promise<TreeNode[]> => {
  if (nodeId === "my-drive") {
    return await axios
      .get("http://localhost:3001/api/v1/drive/my-drive", {
        headers: {
          "Content-Type": "application/json",
          Authorization: token,
          "X-Service-Access-Token":
            "ya29.a0AcM612xIc7zDGju6waEZG3sYe_McmRAfXz7j5FhI38q8rI_ZGldnbJciCgrqWy5hmWGP9c7y3f9j4rQNfl9vSZVi_OAXhbYJ5cPS9sVmS8Or9k5ylqQMzw3dicHNoawaJMJDG8zxO0JWs-Rlcef8hNI2tBRhjNattfhpFh3waCgYKAe8SARMSFQHGX2MiAAHsuY2fR9spN-XhPRShRA0175",
          tenant: "blending",
        },
      })
      .then((res) =>
        res.data.data.folder?.items.map((item: any) => ({
          id: item.id,
          name: item.name,
        })),
      );
  }
  return await axios
    .get(`http://localhost:3001/api/v1/drive/folders/${nodeId}`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: token,
        "X-Service-Access-Token":
          "ya29.a0AcM612xIc7zDGju6waEZG3sYe_McmRAfXz7j5FhI38q8rI_ZGldnbJciCgrqWy5hmWGP9c7y3f9j4rQNfl9vSZVi_OAXhbYJ5cPS9sVmS8Or9k5ylqQMzw3dicHNoawaJMJDG8zxO0JWs-Rlcef8hNI2tBRhjNattfhpFh3waCgYKAe8SARMSFQHGX2MiAAHsuY2fR9spN-XhPRShRA0175",
        Tenant: "blending",
      },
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
    const router = useRouter();
    const pathName = usePathname();

    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [children, setChildren] = useState<TreeNode[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const handleToggle = useCallback(async () => {
      if (!isOpen && children.length === 0 && level < maxDepth) {
        setIsLoading(true);
        const fetchedChildren = await fetchChildren(node.id, level, token);
        setChildren(fetchedChildren);
        setIsLoading(false);
      }
      setIsOpen(!isOpen);
    }, [isOpen, children.length, level, maxDepth, node.id, token]);

    return (
      <div className={styles.node} style={{ marginLeft: level * 16 }}>
        <Link
          className={styles.node__content}
          href={`${pathName}/?folder=${node.id}`}
          onClick={(e) => e.stopPropagation()}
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
          <span className={styles.node__icon}>
            <Icon icon={node.icon || faFolder} size={18} />
          </span>
          <span>{node.name}</span>
        </Link>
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

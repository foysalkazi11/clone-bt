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
import useFolders from "../hooks/useFolders";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import { usePanel } from "context/Panel.context";

interface TreeNode {
  id: string;
  name: string;
  isLeaf?: boolean;
  icon?: TFontawesomeIcon;
}

interface TreeNodeProps {
  node: TreeNode;
  level?: number;
  maxDepth?: number;
  email: string;
  key?: string;
}

const TreeNodeComponent: React.FC<TreeNodeProps> = React.memo(
  ({ email, node, level = 0, maxDepth = Infinity }) => {
    const fetchChildren = useFolders(email);
    const pathName = usePathname();
    const searchParams = useSearchParams();
    const folder = searchParams.get("folder") || "home";
    const isFolderOpened = folder === node.id;
    const [isOpen, setIsOpen] = useState(false);
    const [children, setChildren] = useState<TreeNode[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const isMd = useMediaQuery("md");
    const { closePanel } = usePanel();
    // Reset state when email changes
    useEffect(() => {
      setIsOpen(false);
      setChildren([]);
      setIsLoading(false);
    }, [email]);

    const handleToggle = useCallback(
      async (e: React.MouseEvent) => {
        e.stopPropagation();

        if (!isOpen && children.length === 0 && level < maxDepth) {
          setIsLoading(true);
          try {
            const fetchedChildren = await fetchChildren(node.id);
            setChildren(fetchedChildren);
          } catch (error) {
            console.error("Error fetching children:", error);
          } finally {
            setIsLoading(false);
          }
        }
        setIsOpen(!isOpen);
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
            onClick={() => {
              if (isMd) {
                closePanel("right");
              }
            }}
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
          <div className="ml-1">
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
  // Key helps force re-render when email changes
  const treeKey = `tree-${email}`;

  return (
    <div className={styles.treeView} key={treeKey}>
      {rootNodes.map((node) => (
        <TreeNodeComponent
          key={`${node.id}-${email}`}
          node={node}
          maxDepth={maxDepth}
          email={email}
        />
      ))}
    </div>
  );
};

export default DynamicTreeView;

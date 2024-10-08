/* eslint-disable react/display-name */
import React, { useState, useCallback } from "react";
import Icon from "@atomic/atoms/Icon/Icon.component";
import {
  faChevronRight,
  faChevronDown,
} from "@fortawesome/pro-light-svg-icons";

interface TreeNode {
  id: string;
  name: string;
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
): Promise<TreeNode[]> => {
  await new Promise((resolve) => setTimeout(resolve, 500)); // Simulate network delay
  return depth < 5
    ? [
        { id: `${nodeId}-1`, name: `Child 1 of ${nodeId}` },
        { id: `${nodeId}-2`, name: `Child 2 of ${nodeId}` },
        { id: `${nodeId}-3`, name: `Child 3 of ${nodeId}` },
      ]
    : [];
};

const TreeNodeComponent: React.FC<TreeNodeProps> = React.memo(
  ({ node, level = 0, maxDepth = Infinity }) => {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [children, setChildren] = useState<TreeNode[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const handleToggle = useCallback(async () => {
      if (!isOpen && children.length === 0 && level < maxDepth) {
        setIsLoading(true);
        const fetchedChildren = await fetchChildren(node.id, level);
        setChildren(fetchedChildren);
        setIsLoading(false);
      }
      setIsOpen(!isOpen);
    }, [isOpen, children.length, node.id, level, maxDepth]);

    const canExpand = level < maxDepth && (children.length > 0 || !isOpen);

    return (
      <div className="ml-4">
        <div className="flex items-center">
          <button
            // variant="ghost"
            // size="sm"
            className="p-1"
            onClick={handleToggle}
            disabled={!canExpand}
          >
            {canExpand ? (
              isOpen ? (
                <Icon icon={faChevronDown} size={16} />
              ) : (
                <Icon icon={faChevronRight} size={16} />
              )
            ) : (
              <span className="w-4 h-4"></span>
            )}
          </button>
          <span>{node.name}</span>
          {isLoading && <span className="ml-2">Loading...</span>}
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
    { id: "root-1", name: "Root Node 1" },
    { id: "root-2", name: "Root Node 2" },
    { id: "root-3", name: "Root Node 3" },
  ];

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">
        Dynamic Tree View (Max Depth: {maxDepth})
      </h2>
      {rootNodes.map((node) => (
        <TreeNodeComponent key={node.id} node={node} maxDepth={maxDepth} />
      ))}
    </div>
  );
};

export default DynamicTreeView;

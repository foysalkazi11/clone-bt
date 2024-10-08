import React, { useState, useCallback } from "react";

interface TreeNode {
  id: string;
  name: string;
  hasChildren: boolean;
  children?: TreeNode[];
}

// Simulated API call
const fetchChildNodes = (parentId: string): Promise<TreeNode[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const childCount = Math.floor(Math.random() * 3) + 1;
      const children: TreeNode[] = Array.from(
        { length: childCount },
        (_, index) => ({
          id: `${parentId}-${index}`,
          name: `Child ${index} of ${parentId}`,
          hasChildren: Math.random() > 0.5,
        }),
      );
      resolve(children);
    }, 1000); // Simulate network delay
  });
};

interface TreeNodeProps {
  node: TreeNode;
  onToggle: (nodeId: string, children: TreeNode[]) => void;
  onLoadChildren: (nodeId: string) => Promise<TreeNode[]>;
}

const TreeNode: React.FC<TreeNodeProps> = ({
  node,
  onToggle,
  onLoadChildren,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleToggle = useCallback(async () => {
    if (node.hasChildren && !node.children) {
      setIsLoading(true);
      const children = await onLoadChildren(node.id);
      onToggle(node.id, children);
      setIsLoading(false);
    }
    setIsExpanded(!isExpanded);
  }, [node, onToggle, onLoadChildren]);

  return (
    <div className="ml-4">
      <div className="flex items-center">
        {node.hasChildren && (
          <button
            onClick={handleToggle}
            className="mr-2 w-4 h-4 flex items-center justify-center border border-gray-300 rounded"
          >
            {isLoading ? "..." : isExpanded ? "-" : "+"}
          </button>
        )}
        <span>{node.name}</span>
      </div>
      {isExpanded && node.children && (
        <div className="ml-4">
          {node.children.map((childNode) => (
            <TreeNode
              key={childNode.id}
              node={childNode}
              onToggle={onToggle}
              onLoadChildren={onLoadChildren}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const CustomDynamicTree: React.FC = () => {
  const [treeData, setTreeData] = useState<TreeNode[]>([
    { id: "root", name: "Root", hasChildren: true },
  ]);

  const handleLoadChildren = useCallback(async (nodeId: string) => {
    const children = await fetchChildNodes(nodeId);
    return children;
  }, []);

  const handleToggle = useCallback((nodeId: string, children: TreeNode[]) => {
    setTreeData((prevData) => {
      const updateNode = (nodes: TreeNode[]): TreeNode[] => {
        return nodes.map((node) => {
          if (node.id === nodeId) {
            return { ...node, children };
          }
          if (node.children) {
            return { ...node, children: updateNode(node.children) };
          }
          return node;
        });
      };
      return updateNode(prevData);
    });
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">
        Custom Dynamic Tree (TypeScript)
      </h2>
      {treeData.map((node) => (
        <TreeNode
          key={node.id}
          node={node}
          onToggle={handleToggle}
          onLoadChildren={handleLoadChildren}
        />
      ))}
    </div>
  );
};

export default CustomDynamicTree;

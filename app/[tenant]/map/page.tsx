"use client";
import React, {
  Fragment,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  Node,
  Edge,
  useReactFlow,
} from "@xyflow/react";
import { DndContext, DragEndEvent } from "@dnd-kit/core";

import "@xyflow/react/dist/style.css";
import Hub from "./partials/Hub";
import Space from "./partials/Space";
import Panel from "@atomic/molecules/Panel/Panel.component";
import { faInfoCircle } from "@fortawesome/pro-light-svg-icons";

import styles from "./page.module.scss";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faTimes, faTree } from "@fortawesome/pro-regular-svg-icons";
import AdminHeader from "@atomic/organism/Header/admin/AdminHeader.component";
import CurvedEdge from "./partials/Edge";
import { useQuery } from "@apollo/client";
import { GET_SPACE_MAP } from "@graphql/tenant.graphql";
import { debounce } from "lodash";
import { GetSpaceMapQuery } from "@type/graphql";

type Tree = GetSpaceMapQuery["getSpaceTree"];

export default function App() {
  const { fitView } = useReactFlow();
  const [nodes, setNodes, onNodesChange] = useNodesState<Node>([]);

  const [tree, setTree] = useState<Tree[] | null>(null);

  const { data } = useQuery(GET_SPACE_MAP, {
    // Update the onCompleted handler
    onCompleted(data) {
      const spaces = data.getSpaceTree || [];
      const { hubNode, spaceNodes } = calculateGridLayout(
        spaces,
        window.innerWidth,
      );
      setNodes([hubNode, ...spaceNodes]);
    },
  });

  useEffect(() => {
    const handleResize = debounce(() => {
      if (data?.getSpaceTree) {
        const { hubNode, spaceNodes } = calculateGridLayout(
          data.getSpaceTree,
          window.innerWidth,
        );
        setNodes([hubNode, ...spaceNodes]);
      }
    }, 100);

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [data, setNodes]);

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;

    if (!over) return;

    const roomId = active.id;
    const spaceId = over.id;

    console.log(roomId, spaceId);
    // setTree(() =>
    //   tasks.map((task) =>
    //     task.id === taskId
    //       ? {
    //           ...task,
    //           status: newStatus,
    //         }
    //       : task,
    //   ),
    // );
  }

  const nodeTypes = useMemo(() => ({ hub: Hub, space: Space }), []);
  // const edgeTypes = useMemo(() => ({ line: CurvedEdge }), []);

  useEffect(() => {
    fitView();
  }, [fitView, nodes]);

  return (
    <Fragment>
      <div className={styles.page}>
        <main>
          <AdminHeader middleText="Spaces Map" middleIcon={faTree} />
          <div className={styles.page__flow}>
            <DndContext onDragEnd={handleDragEnd}>
              <ReactFlow
                nodesDraggable={false}
                panOnDrag={false}
                nodes={nodes}
                nodeTypes={nodeTypes}
                onNodesChange={onNodesChange}
              />
            </DndContext>
          </div>
        </main>
        <Panel
          open
          direction="right"
          width="200"
          always={false}
          float={false}
          showFloatButton={false}
          icon={faInfoCircle}
          className={styles.info}
        >
          <Actionbar title="Family Room">
            <IconButton icon={faTimes} variant="gray" />
          </Actionbar>
        </Panel>
      </div>
    </Fragment>
  );
}

const calculateGridLayout = (spaces: any[], windowWidth: number) => {
  const GRID_CONFIG = {
    COLUMNS: 4,
    NODE_WIDTH: 280,
    COLUMN_GAP: 40,
    ROW_GAP: 40,
    HUB_Y: 50, // Hub's Y position
    SPACE_INITIAL_Y: 150, // Starting Y position for space nodes (below hub)
  };

  // Calculate grid measurements
  const totalGaps = GRID_CONFIG.COLUMNS - 1;
  const totalGapWidth = totalGaps * GRID_CONFIG.COLUMN_GAP;
  const totalNodesWidth = GRID_CONFIG.COLUMNS * GRID_CONFIG.NODE_WIDTH;
  const startX = (windowWidth - (totalNodesWidth + totalGapWidth)) / 2;

  // Create centered hub node
  const hubNode = {
    id: "hub",
    type: "hub",
    position: {
      x: windowWidth / 2 - GRID_CONFIG.NODE_WIDTH / 2,
      y: GRID_CONFIG.HUB_Y,
    },
    data: {
      label: "Spaces Hub",
      handleCount: spaces.length,
    },
  };

  // Initialize column trackers for space nodes
  const columns = Array(GRID_CONFIG.COLUMNS).fill(GRID_CONFIG.SPACE_INITIAL_Y);

  // Place space nodes in grid
  const spaceNodes = spaces.map((space) => {
    // Find column with lowest height
    const minHeight = Math.min(...columns);
    const columnIndex = columns.indexOf(minHeight);

    // Calculate position
    const x =
      startX + columnIndex * (GRID_CONFIG.NODE_WIDTH + GRID_CONFIG.COLUMN_GAP);
    const y = columns[columnIndex];

    // Update column height
    const nodeHeight = estimateNodeHeight(space);
    columns[columnIndex] = y + nodeHeight + GRID_CONFIG.ROW_GAP;

    return {
      id: space.slug,
      type: "space",
      position: { x, y },
      data: {
        label: space.name,
        children: space.children,
        ...space,
      },
    };
  });

  return {
    hubNode,
    spaceNodes,
  };
};

// Helper function to estimate node height based on content
const estimateNodeHeight = (space: any) => {
  const BASE_HEIGHT = 100;
  const ITEM_HEIGHT = 40;
  const PADDING = 20;

  const childCount = space.children?.length || 0;
  return BASE_HEIGHT + childCount * ITEM_HEIGHT + PADDING;
};

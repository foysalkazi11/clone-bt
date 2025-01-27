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
const initialNodes = [
  {
    id: "hub",
    type: "hub",
    position: { x: window.innerWidth / 2, y: window.innerHeight / 2 },
    data: { label: "123" },
  },
];
// const initialEdges = [{ id: "e1-2", source: "1", target: "2", type: "step" }];

export default function App() {
  const [nodes, setNodes, onNodesChange] = useNodesState<Node>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);

  const { fitView } = useReactFlow();
  useQuery(GET_SPACE_MAP, {
    onCompleted(data) {
      const spaces = data.getSpaceTree || [];
      const nodes: Node[] = [];
      const edges: Edge[] = [];

      const hubNode = {
        id: "hub",
        type: "hub",
        position: { x: window.innerWidth / 2, y: window.innerHeight / 2 },
        data: {
          label: "Spaces Hub",
          handleCount: spaces.length, // Number of outgoing connections
        },
      };

      const centerX = hubNode.position.x; // Hub's X position
      const centerY = hubNode.position.y; // Hub's Y position
      const radius = 400; // Distance of "space" nodes from the hub
      const angleStep = (2 * Math.PI) / spaces.length; // Angle between each node

      spaces.forEach((space, index) => {
        const angle = index * angleStep; // Calculate angle for each node
        const x = centerX + radius * Math.cos(angle); // Calculate X position
        const y = centerY + radius * Math.sin(angle); // Calculate Y position

        // Add the space node
        nodes.push({
          id: space.slug,
          type: "space",
          position: { x, y },
          data: { label: space.name, ...space },
        });

        // Add an edge connecting it to the hub
        edges.push({
          id: space.slug + Math.random(),
          source: "hub",
          target: space.slug,
          type: "step",
          style: { stroke: "var(--secondary)", strokeWidth: 2 },
        });
      });

      setNodes([hubNode, ...nodes]);
      setEdges((prev) => [...prev, ...edges]);
    },
  });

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
            <ReactFlow
              nodes={nodes}
              edges={edges}
              nodeTypes={nodeTypes}
              // edgeTypes={edgeTypes}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
            >
              <Controls showFitView />
            </ReactFlow>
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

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
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import {
  faChartTreeMap,
  faEdit,
  faTimes,
  faTree,
} from "@fortawesome/pro-regular-svg-icons";
import AdminHeader from "@atomic/organism/Header/admin/AdminHeader.component";
import CurvedEdge from "./partials/Edge";
import { useQuery } from "@apollo/client";
import { GET_SPACE_MAP } from "@graphql/tenant.graphql";
import Link from "next/link";
import Tabs from "@atomic/ui/menu/tabs/Tabs.component";

import InfoPanel, { InfoPanelContext } from "./partials/InfoPanel";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faBtHub } from "@awesome.me/kit-9001a4104b/icons/kit/custom";
import { Tree } from "./types";

function SpaceNavigator() {
  const [tree, setTree] = useState<Tree[]>([]);
  const [params, setParams] = useState<InfoPanelContext | null>(null);
  const [showPanel, setShowPanel] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  useQuery(GET_SPACE_MAP, {
    onCompleted(data) {
      if (!data || !data?.getSpaceTree) return;
      setTree(data.getSpaceTree);
    },
  });

  function handleDragEnd(event: DragEndEvent) {
    if (!isEdit) return;
    const { active, over } = event;

    if (!over) return;
    if (!active.data.current) return;

    const roomId = active.id;
    const currentSpace = over.id;
    const { prevSpace, room } = active.data.current;
    console.log({ prevSpace, currentSpace, room });
    if (prevSpace === currentSpace) return;

    const newTree: Tree[] = [];
    tree.forEach((node) => {
      if (node.slug === prevSpace) {
        newTree.push({
          ...node,
          children: node.children.filter((child) => child.slug !== roomId),
        });
      } else if (node.slug === currentSpace) {
        newTree.push({
          ...node,
          children: [...node.children, room],
        });
      } else {
        newTree.push(node);
      }
    });

    setTree(newTree);
  }

  function onSelect(params: InfoPanelContext) {
    console.log(params);
    setParams(params);
  }

  return (
    <div className={styles.page} style={{ gap: showPanel ? "3.1250rem" : "0" }}>
      <main
        style={{ width: showPanel ? "calc(100% - (33% + 1.2500rem))" : "100%" }}
      >
        <AdminHeader
          middleText="Spaces Map"
          middleIcon={faChartTreeMap}
          rightSide={
            <IconButton
              icon={faEdit}
              variant={isEdit ? "primary" : "outline"}
              onClick={() => setIsEdit((prev) => !prev)}
            />
          }
        />
        <div className="flex justify-center items-center mt-12 mb-7 ml-5">
          <div className="min-w-60 bg-white py-3 relative rounded-2xl hover:drop-shadow-xl">
            <span className={styles.space__type}>
              <Icon icon={faBtHub} color="primary" />
            </span>
            <h3 className={styles.space__title}>Space Hub</h3>
          </div>
        </div>
        <DndContext onDragEnd={handleDragEnd}>
          <ul
            className={styles.page__flow}
            style={{ maxWidth: showPanel ? "62.5rem" : "78.125rem" }}
          >
            {tree?.map((tree) => (
              <Space
                key={tree.slug}
                isEdit={isEdit}
                data={tree}
                onSelect={onSelect}
              />
            ))}
          </ul>
        </DndContext>
      </main>
      <InfoPanel
        show={showPanel}
        params={params}
        onShow={() => setShowPanel(true)}
        onClose={() => {
          setShowPanel(false);
          setParams(null);
        }}
      />
    </div>
  );
}

export default SpaceNavigator;

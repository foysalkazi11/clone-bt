"use client";

import React from "react";
import { NodeViewWrapper, type NodeViewProps } from "@tiptap/react";
import { ShopRichLinkCard } from "./ShopRichLinkCard";
import type { ShopLinkType } from "../extensions/ShopLinkNode";

/**
 * NodeView wrapper for ShopLinkNode.
 * Used exclusively inside the TipTap editor via ReactNodeViewRenderer.
 * The feed uses ShopRichLinkCard directly (without this wrapper).
 */
export const ShopLinkNodeView = ({
  node,
  selected,
  deleteNode,
}: NodeViewProps): React.ReactElement => {
  const linkType = node.attrs.linkType as ShopLinkType;
  const entityId = node.attrs.entityId as string;

  return (
    <NodeViewWrapper
      as="div"
      style={{ display: "block" }}
      contentEditable={false}
    >
      <div style={{ position: "relative", display: "inline-block" }}>
        <ShopRichLinkCard
          linkType={linkType}
          entityId={entityId}
          selected={selected}
        />
        {/* Remove button — visible on selection */}
        {selected && (
          <button
            type="button"
            onClick={deleteNode}
            aria-label="Remove shop link"
            style={{
              position: "absolute",
              top: "0.375rem",
              right: "0.375rem",
              width: "1.25rem",
              height: "1.25rem",
              borderRadius: "50%",
              background: "rgba(0,0,0,0.4)",
              color: "#fff",
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "0.7rem",
              lineHeight: 1,
            }}
          >
            ×
          </button>
        )}
      </div>
    </NodeViewWrapper>
  );
};

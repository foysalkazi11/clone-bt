"use client";

import React from "react";
import { NodeViewWrapper, type NodeViewProps } from "@tiptap/react";
import { GalleryRichLinkCard } from "./GalleryRichLinkCard";

/**
 * NodeView wrapper for GalleryLinkNode.
 * Used exclusively inside the TipTap editor via ReactNodeViewRenderer.
 * The feed renders <StreamGalleryCard> directly (without this wrapper).
 */
export const GalleryLinkNodeView = ({
  node,
  selected,
  deleteNode,
}: NodeViewProps): React.ReactElement => {
  const galleryId = node.attrs.galleryId as string;

  return (
    <NodeViewWrapper
      as="div"
      style={{ display: "block" }}
      contentEditable={false}
    >
      <div style={{ position: "relative", display: "inline-block" }}>
        <GalleryRichLinkCard
          galleryId={galleryId}
          selected={selected}
        />
        {selected && (
          <button
            type="button"
            onClick={deleteNode}
            aria-label="Remove gallery link"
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

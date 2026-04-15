"use client";

import React from "react";
import { useGallery } from "hooks/api/useGallery";
import StreamGalleryCard from "@atomic/pages/album/StreamGalleryCard.component";

interface GalleryRichLinkCardProps {
  galleryId: string;
  /** Whether the node is selected in the editor (adds focus ring) */
  selected?: boolean;
}

/**
 * GalleryRichLinkCard — used inside the TipTap editor (via GalleryLinkNodeView).
 * Fetches gallery data by ID and renders StreamGalleryCard.
 * When backend resolvers are live, this will show real gallery data.
 * Until then, renders a loading/stub state.
 */
export const GalleryRichLinkCard = ({
  galleryId,
  selected,
}: GalleryRichLinkCardProps): React.ReactElement => {
  const { gallery, loading } = useGallery(galleryId);

  const wrapperStyle: React.CSSProperties = {
    border: selected
      ? "2px solid #3b82f6"
      : "2px solid transparent",
    borderRadius: "10px",
    overflow: "hidden",
    display: "inline-block",
    width: "100%",
    maxWidth: "36rem",
    boxSizing: "border-box",
  };

  if (loading) {
    return (
      <div style={wrapperStyle}>
        <div style={{
          height: "72px",
          background: "linear-gradient(90deg, #f0f0f0 25%, #e8e8e8 50%, #f0f0f0 75%)",
          backgroundSize: "200% 100%",
          animation: "shimmer 1.4s infinite",
          borderRadius: "8px",
        }} aria-label="Loading gallery..." />
      </div>
    );
  }

  if (!gallery) {
    return (
      <div style={{ ...wrapperStyle, padding: "0.75rem 1rem", background: "#f9fafb" }}>
        <p style={{ margin: 0, fontSize: "0.8125rem", color: "#9ca3af" }}>
          Gallery not found
        </p>
      </div>
    );
  }

  return (
    <div style={wrapperStyle}>
      <StreamGalleryCard gallery={gallery} />
    </div>
  );
};

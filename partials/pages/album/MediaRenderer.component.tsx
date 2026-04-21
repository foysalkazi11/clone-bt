'use client';
import React from 'react';
import type { Photo } from 'types/album.types';
import { parseVideoUrl } from 'utils/media/videoEmbed';

interface MediaRendererProps {
  photo: Photo;
  /** className applied to <img> or <video> */
  className?: string;
  /** Aria label / alt text */
  alt?: string;
  /** For grid thumbnails: show play icon overlay instead of full video player */
  thumbnailMode?: boolean;
  draggable?: boolean;
  /** Whether videos auto-play when loaded in the full viewer (gallery setting) */
  videoAutoplay?: boolean;
  /** Whether videos loop in the full viewer — defaults to true */
  videoLoop?: boolean;
}

const MediaRenderer = ({
  photo,
  className,
  alt,
  thumbnailMode = false,
  draggable = false,
  videoAutoplay = false,
  videoLoop = true,
}: MediaRendererProps): React.ReactElement => {
  const isVideo = photo.mediaType === 'video';
  const label = alt ?? photo.caption ?? 'Media';

  // Linked video (YouTube / Google Drive)
  if (isVideo && photo.videoLinkUrl) {
    if (thumbnailMode) {
      return (
        <img
          src={photo.url || '/icons/video-placeholder.svg'}
          alt={label}
          className={className}
          draggable={draggable}
          loading="lazy"
        />
      );
    }
    const parsed = parseVideoUrl(photo.videoLinkUrl);
    if (parsed) {
      return (
        <iframe
          src={parsed.embedUrl}
          className={className}
          title={label}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          style={{ border: 'none' }}
        />
      );
    }
  }

  // Direct video upload
  if (isVideo) {
    if (thumbnailMode) {
      return (
        <video
          src={photo.url}
          className={className}
          muted
          playsInline
          preload="metadata"
          aria-label={label}
          draggable={draggable}
        />
      );
    }
    return (
      <video
        src={photo.url}
        className={className}
        controls
        autoPlay={videoAutoplay}
        loop={videoLoop}
        playsInline
        aria-label={label}
        draggable={draggable}
      />
    );
  }

  // Regular photo
  return (
    <img
      src={photo.url}
      alt={label}
      className={className}
      draggable={draggable}
      loading="lazy"
    />
  );
};

export default MediaRenderer;

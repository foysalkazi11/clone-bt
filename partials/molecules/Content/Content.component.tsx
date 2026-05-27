import Icon from "@atomic/atoms/Icon/Icon.component";
import { icon } from "@fortawesome/fontawesome-svg-core";
import { ContentFragment, MediaTypeEnum } from "@type/graphql";
import TippyTooltip from "library/tippy";
import React, { useEffect, useRef, useState } from "react";
import styles from "./Content.module.scss";
import { getImage } from "@atomic/templates/contents/ContentList.component";
import { formatFileSize } from "utils/string/convertFileData";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";

interface ContentProps {
  content: ContentFragment;
  onViewContent: (context: ContentFragment) => void;
}
const Content = (props: ContentProps) => {
  const { content, onViewContent } = props;
  const { _id, name, thumbnail, type, mediaType, url, loading, image } =
    content;

  const { icon } = getImage(content);
  const imageUrl =
    thumbnail ?? (mediaType.toUpperCase() === MediaTypeEnum.Image ? url : null);

  const [dimensions, setDimensions] = useState<{ w: number; h: number } | null>(null);

  const isLink = mediaType === MediaTypeEnum.Link;

  // Hide content if there's no meaningful content to display
  if (!url) {
    return null;
  }

  const isEmoji = (str: string) => {
    const urlRegex = /^(https?:\/\/|www\.)[^\s]+$/;
    if (urlRegex.test(str)) {
      return false;
    }

    const base64Regex = /^(data:\w+\/[a-zA-Z+\-.]+;base64,)?([A-Za-z0-9+/=]+)$/;
    if (base64Regex.test(str)) {
      return false;
    }

    const emojiRegex = /(?:[\p{Emoji}\u200d]+)(?![\w.])/gu;
    return emojiRegex.test(str);
  };

  return (
    <li className={styles.content}>
      <p className={styles.content__meta}>
        <span>
          {isLink && content.linkMetaData?.platform?.favicon ? (
            !isEmoji(content.linkMetaData?.platform?.favicon) ? (
              <img
                src={content.linkMetaData?.platform?.favicon}
                alt={content.linkMetaData?.platform?.name!}
                className={styles.content__linkIcon}
              />
            ) : (
              <span className="mr-2">
                {/* If the favicon is not an image, display it as text (emoji) */}
                {content.linkMetaData?.platform?.favicon}
              </span>
            )
          ) : (
            <Icon size={18} className="mr-1">
              {icon}
            </Icon>
          )}
          {isLink
            ? getContentName(content.url, content.linkMetaData?.platform?.name)
            : type}
        </span>
        {!isLink && (
          <span>{formatFileSize(parseFloat(content?.size || "0"))}</span>
        )}
      </p>
      <figure key={_id} onClick={() => onViewContent(content)}>
        <div className={styles.imageContainer}>
          {!loading && imageUrl ? (
            <img
              src={imageUrl}
              alt={name}
              onLoad={(e) => {
                const img = e.currentTarget;
                setDimensions({ w: img.naturalWidth, h: img.naturalHeight });
              }}
            />
          ) : (
            <>
              <img
                src={"/assets/images/placeholder/view.png"}
                alt={"placeholder image"}
              />
              <div className={styles.spinnerOverlay}>
                <Spinner size={24} variant="primary" />
              </div>{" "}
            </>
          )}
        </div>
        <figcaption>
          {dimensions && (
            <span className={styles.content__dimensions}>
              {dimensions.w} × {dimensions.h}
            </span>
          )}
          <h6>{name}</h6>
        </figcaption>
      </figure>
    </li>
  );
};

export default Content;

function getContentName(url: string, name?: string | null): string {
  if (name) return name;

  const regex = /https?:\/\/(?:[a-zA-Z0-9-]+\.)?([a-zA-Z0-9-]+\.[a-zA-Z]{2,})/;

  return url.match(regex)?.[1]!;
}

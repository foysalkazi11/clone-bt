import Icon from "@atomic/atoms/Icon/Icon.component";
import { icon } from "@fortawesome/fontawesome-svg-core";
import { ContentFragment, MediaTypeEnum } from "@type/graphql";
import TippyTooltip from "library/tippy";
import React, { useEffect, useRef, useState } from "react";
import getFileExtension from "utils/string/getFileExtension";
import styles from "./Content.module.scss";
import { FILE_TYPE_ICONS } from "data/icons";
import Clamp from "@atomic/atoms/Clamp/Clamp.component";
import { getImage } from "@atomic/templates/contents/ContentList.component";
import { formatFileSize } from "utils/string/convertFileData";

interface ContentProps {
  content: ContentFragment;
  onViewContent: (context: ContentFragment) => void;
}
const Content = (props: ContentProps) => {
  const { content, onViewContent } = props;
  const { _id, name, image, type, mediaType } = content;
  const { icon } = getImage(content);

  const isLink = mediaType === MediaTypeEnum.Link;
  
  const isEmoji = (str: string) => {
    const urlRegex = /^(https?:\/\/|www\.)[^\s]+$/;
    if (urlRegex.test(str)) {
      return false;
    }

    const base64Regex = /^(data:\w+\/[a-zA-Z+\-.]+;base64,)?([A-Za-z0-9+/=]+)$/;
    if(base64Regex.test(str)){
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
              <span className="mr-10">
                {/* If the favicon is not an image, display it as text (emoji) */}
                {content.linkMetaData?.platform?.favicon}
              </span>
            )
          ) : (
            <Icon size={18} className="mr-5">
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
        {image && <img src={image} alt={name} />}
        <figcaption>
          <Clamp as={"h6"} showReadMoreButton={false} noOfLines={2}>
            {name}
          </Clamp>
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

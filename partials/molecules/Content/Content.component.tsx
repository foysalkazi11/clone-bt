import Icon from "@atomic/atoms/Icon/Icon.component";
import { icon } from "@fortawesome/fontawesome-svg-core";
import { ContentFragment, MediaTypeEnum } from "@type/graphql";
import TippyTooltip from "library/tippy";
import React, { useEffect, useRef, useState } from "react";
import getFileExtension from "utils/string/getFileExtension";
import styles from "./Content.module.scss";
import { FILE_TYPE_ICONS } from "data/icons";
import Clamp from "@atomic/atoms/Clamp/Clamp.component";

interface ContentProps {
  content: ContentFragment;
  onViewContent: (context: ContentFragment) => void;
}
const Content = (props: ContentProps) => {
  const { content, onViewContent } = props;
  const { _id, name, image, type, mediaType } = content;
  const isLink = mediaType === MediaTypeEnum.Link;
  return (
    <li className={styles.content}>
      <p className={styles.content__meta}>
        <span>
          {isLink && content.linkMetaData?.platform?.favicon ? (
            <img
              src={content.linkMetaData?.platform?.favicon!}
              alt={content.linkMetaData?.platform?.name!}
              className={styles.content__linkIcon}
            />
          ) : (
            <Icon size={18} className="mr-5">
              {
                FILE_TYPE_ICONS[
                  mediaType === MediaTypeEnum.File
                    ? (type ?? "unknown")
                    : mediaType
                ]
              }
            </Icon>
          )}
          {isLink
            ? getContentName(content.url, content.linkMetaData?.platform?.name)
            : type}
        </span>
        {!isLink && <span>220kb</span>}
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

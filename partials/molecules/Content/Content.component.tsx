import Icon from "@atomic/atoms/Icon/Icon.component";
import { icon } from "@fortawesome/fontawesome-svg-core";
import { ContentFragment, MediaTypeEnum } from "@type/graphql";
import TippyTooltip from "library/tippy";
import React, { useEffect, useRef, useState } from "react";
import getFileExtension from "utils/string/getFileExtension";
import styles from "./Content.module.scss";
import { FILE_TYPE_ICONS } from "data/icons";

interface ContentProps {
  content: ContentFragment;
  onViewContent: (context: ContentFragment) => void;
}
const Content = (props: ContentProps) => {
  const { content, onViewContent } = props;
  const { _id, name, image } = content;
  return (
    <figure
      key={_id}
      className={styles.content}
      onClick={() => onViewContent(content)}
    >
      <img src={image} alt={name} />
      <figcaption>
        <Icon size={20} className="mr-5">
          {
            FILE_TYPE_ICONS[
              content.mediaType === MediaTypeEnum.File
                ? content.type ?? "unknown"
                : content.mediaType
            ]
          }
        </Icon>
        <MediaHeading name={name} />
      </figcaption>
    </figure>
  );
};

export default Content;

function MediaHeading({ name }: { name: string }) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [isTruncatedHeading, setIsTruncatedHeading] = useState(false);

  useEffect(() => {
    const element = headingRef?.current;

    if (element) {
      setIsTruncatedHeading(element.scrollWidth > element.clientWidth);
    }
  }, [name]); // Re-run effect if name changes

  return (
    <>
      {isTruncatedHeading ? (
        <TippyTooltip content={name}>
          <h6 className="truncate line-clamp-one" ref={headingRef}>
            {name}
          </h6>
        </TippyTooltip>
      ) : (
        <h6 className="truncate line-clamp-one" ref={headingRef}>
          {name}
        </h6>
      )}
    </>
  );
}

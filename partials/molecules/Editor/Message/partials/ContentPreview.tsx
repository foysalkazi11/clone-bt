import Icon from "@atomic/atoms/Icon/Icon.component";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import styles from "../Message.module.scss";

import { faTimes } from "@fortawesome/pro-light-svg-icons";
import { FILE_TYPE_ICONS } from "data/icons";
import React from "react";
import { useSubscription } from "@apollo/client";
import { SUBSCRIBE_CONTENT_UPLOAD } from "@graphql/contents.graphql";
import { ContentFragment, MediaTypeEnum } from "@type/graphql";
import { EModal } from "@atomic/organism/Threads/Space/SpaceThread.types";
import { getImage } from "@atomic/templates/contents/ContentList.component";

interface ContentPreviewProps {
  content: ContentFragment;
  setContents?: Dispatch<ContentFragment[]>;
  onRemoveFile?: (file: ContentFragment) => void;
  onModal?: EModal;
}
const ContentPreview = (props: ContentPreviewProps) => {
  const { content, setContents, onModal, onRemoveFile } = props;
  //@ts-ignore
  useSubscription(SUBSCRIBE_CONTENT_UPLOAD, {
    variables: { id: content._id },
    onData({ data }) {
      setContents &&
        setContents((prevContents) =>
          prevContents.map((c) =>
            c._id === content._id ? { ...c, loading: false } : c,
          ),
        );
    },
  });
  const { icon } = getImage(content);
  return (
    <figure
      className={styles.files}
      onClick={() => onModal && onModal(content)}
    >
      <Icon>
        {/* {
          FILE_TYPE_ICONS[
            content.mediaType === MediaTypeEnum.File
              ? (content.type ?? "unknown")
              : content.mediaType
          ]
        } */}
        {icon}
      </Icon>
      <div>
        <h4>{content.name} </h4>
        <p>{content.type?.toUpperCase()}</p>
      </div>
      {content.loading ? (
        <Spinner size={16} variant="primary" className={styles.loader} />
      ) : null}
      {onRemoveFile && (
        <button
          title="Remove"
          className={styles.closebutton}
          onClick={() => onRemoveFile(content)}
        >
          <Icon icon={faTimes} size={12} />
        </button>
      )}
    </figure>
  );
};

export default ContentPreview;

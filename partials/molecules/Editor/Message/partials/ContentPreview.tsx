import Icon from "@atomic/atoms/Icon/Icon.component";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import styles from "../Message.module.scss";

import { faTimes } from "@fortawesome/pro-light-svg-icons";
import { FILE_TYPE_ICONS } from "data/icons";
import React, { useMemo, Dispatch } from "react";
import { ContentFragment, MediaTypeEnum } from "@type/graphql";
import { EModal } from "@atomic/organism/Threads/Space/SpaceThread.types";
import { getImage } from "@atomic/templates/contents/ContentList.component";
import { removeImage } from "utils/image/removeImage";

interface ContentPreviewProps {
  content: ContentFragment;
  setContents?: Dispatch<ContentFragment[]>;
  onRemoveFile?: (file: ContentFragment) => void;
  onModal?: EModal;
}
const ContentPreview = (props: ContentPreviewProps) => {
  const { content, setContents, onModal, onRemoveFile } = props;
  console.log({ content });

  // Create a stable copy of content properties for subscription
  const stableContent = useMemo(
    () => ({
      id: content._id,
      url: content.url,
      name: content.name,
    }),
    [content._id, content.url, content.name],
  );

  const contentId = stableContent.id;
  const contentUrl = stableContent.url;
  const contentName = stableContent.name;

  // Subscription is now handled in the parent Message component
  if (!contentId) return null;
  const { icon } = getImage(content);
  const handleRemoveFile = async () => {
    onRemoveFile && onRemoveFile(content);
    try {
      const response = await removeImage({
        file_id: contentId,
        file_path: contentUrl,
      });
      console.log({ file_removed_response: response });
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <figure
      className={styles.files}
      onClick={() => onModal && onModal(content)}
    >
      <Icon url={icon} />
      <div>
        <h4>{contentName} </h4>
        <p>{content.type?.toUpperCase()}</p>
      </div>
      {content.loading ? (
        <Spinner size={16} variant="primary" className={styles.loader} />
      ) : null}
      {onRemoveFile && (
        <button
          title="Remove"
          className={styles.closebutton}
          onClick={handleRemoveFile}
        >
          <Icon icon={faTimes} size={12} />
        </button>
      )}
    </figure>
  );
};

export default ContentPreview;

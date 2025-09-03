import Icon from "@atomic/atoms/Icon/Icon.component";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import styles from "../Message.module.scss";

import { faTimes } from "@fortawesome/pro-light-svg-icons";
import { FILE_TYPE_ICONS } from "data/icons";
import React from "react";
import { useSubscription } from "@apollo/client";
import { SUBSCRIBE_CONTENT_UPLOAD } from "@graphql/contents.graphql";
import {
  ContentFragment,
  MediaTypeEnum,
  MessageConnection,
} from "@type/graphql";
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
    skip: !content._id,

    onData({ data, client }) {
      console.log({
        onThumbnailUploadConfirmed: data.data?.onThumbnailUploadConfirmed,
      });

      // Get cache from client
      const cache = client.cache;

      // Update local state
      setContents &&
        setContents((prevContents) =>
          prevContents.map((c) =>
            c._id === content._id ? { ...c, loading: false } : c,
          ),
        );

      //Update Apollo cache with the new thumbnail data
      if (data.data?.onThumbnailUploadConfirmed) {
        const thumbnailUrl = data.data.onThumbnailUploadConfirmed;
        cache.modify({
          fields: {
            listMessagesForSpace: (
              existingData: MessageConnection,
              { readField },
            ) => {
              if (!existingData) return existingData;
              console.log({ existingData });

              // return existingData.items.map((message: Message) => {
              //   const messageId = readField("_id", message);
              //   if (messageId === content._id) {
              //     return {
              //       ...message,
              //       loading: false,

              //       thumbnailUrl:
              //         data.data.onThumbnailUploadConfirmed.thumbnailUrl,
              //       updatedAt: new Date().toISOString(),
              //       // Add any other fields from the subscription data
              //       ...data.data.onThumbnailUploadConfirmed,
              //     };
              //   }
              //   return message;
              // });
            },
          },
        });
      }
    },

    // onData({ data }) {
    //   console.log({
    //     onThumbnailUploadConfirmed: data.data?.onThumbnailUploadConfirmed,
    //   });
    //   setContents &&
    //     setContents((prevContents) =>
    //       prevContents.map((c) =>
    //         c._id === content._id ? { ...c, loading: false } : c,
    //       ),
    //     );
    // },
  });
  if (!content._id) return null;
  const { icon } = getImage(content);
  return (
    <figure
      className={styles.files}
      onClick={() => onModal && onModal(content)}
    >
      <Icon url={icon} />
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

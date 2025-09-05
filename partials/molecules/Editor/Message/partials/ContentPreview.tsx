import Icon from "@atomic/atoms/Icon/Icon.component";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import styles from "../Message.module.scss";

import { faTimes } from "@fortawesome/pro-light-svg-icons";
import { FILE_TYPE_ICONS } from "data/icons";
import React from "react";
import { useLazyQuery, useQuery, useSubscription } from "@apollo/client";
import { SUBSCRIBE_CONTENT_UPLOAD } from "@graphql/contents.graphql";
import {
  ContentFragment,
  MediaTypeEnum,
  MessageConnection,
} from "@type/graphql";
import { EModal } from "@atomic/organism/Threads/Space/SpaceThread.types";
import { getImage } from "@atomic/templates/contents/ContentList.component";
import { removeImage } from "utils/image/removeImage";
import { GET_MESSAGE_ID_BY_MEDIA_ID } from "@graphql/thread.graphql";

interface ContentPreviewProps {
  content: ContentFragment;
  setContents?: Dispatch<ContentFragment[]>;
  onRemoveFile?: (file: ContentFragment) => void;
  onModal?: EModal;
}
const ContentPreview = (props: ContentPreviewProps) => {
  const { content, setContents, onModal, onRemoveFile } = props;
  console.log({ content });
  const [getMessageIdFromMediaId, { data: messageIdData }] = useLazyQuery(
    GET_MESSAGE_ID_BY_MEDIA_ID,
  );

  useSubscription(SUBSCRIBE_CONTENT_UPLOAD, {
    variables: { id: content._id },
    skip: !content._id,

    async onData({ data, client }) {
      console.log({ useSubscription: data });
      const updatedContent = data.data?.onThumbnailUploadConfirmed;

      if (!updatedContent) return;

      const fileId = updatedContent?._id;
      console.log({
        fileId,
      });
      if (!fileId) return;

      try {
        const getMessageIdFromMediaIdResponse = await getMessageIdFromMediaId({
          variables: { mediaId: fileId },
        });
        const messageId =
          getMessageIdFromMediaIdResponse?.data?.getMessageIdFromMediaId;
        if (!messageId) return;
        console.log({ messageId });
        const cache = client.cache;
        if (!cache) return;

        const thumbnailUrl = updatedContent.image;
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
      } catch (error) {
        console.log({ error });
      }

      // Get cache from client

      // Update local state
      // setContents &&
      //   setContents((prevContents) =>
      //     prevContents.map((c) =>
      //       c._id === content._id ? { ...c, loading: false } : c,
      //     ),
      //   );

      //Update Apollo cache with the new thumbnail data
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
  const handleRemoveFile = async () => {
    onRemoveFile && onRemoveFile(content);
    try {
      const response = await removeImage({
        file_id: content._id,
        file_path: content.url,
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
          onClick={handleRemoveFile}
        >
          <Icon icon={faTimes} size={12} />
        </button>
      )}
    </figure>
  );
};

export default ContentPreview;

import { format } from "date-fns";
import React, { useCallback, useEffect, useState } from "react";
import Picker from "emoji-picker-react";
import styles from "./Post.module.scss";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faEllipsisV, faFaceSmile, faThumbTack, faReply } from "@fortawesome/pro-regular-svg-icons";
import { faThumbTack as faThumbTackSolid } from "@fortawesome/pro-solid-svg-icons";
import useEditorContent from "hooks/utils/useEditorContent";
import { useSpace } from "hooks/useSpace";
import { useMutation } from "@apollo/client";
import { SAVE_MESSAGE } from "@graphql/saved.graphql";
import Images from "./partials/Image";
import LinkPreview from "./partials/Link";
import Link from "next/link";
import useNavigation from "hooks/useNavigation";
import Files, { TFile } from "./partials/File";
import OpitonDrawer from "../OptionDrawer/OptionDrawer.component";
import Anchor from "@atomic/atoms/Anchor/Anchor.component";
import routes from "routes";

export type TThreadReply = {
  parent: Message | null;
  sibling: Message | null;
};
export const DEFAULT_THREAD_REPLY: TThreadReply = { parent: null, sibling: null };

interface PostProps extends Message {
  /** If the post is a reply */
  isReply?: boolean;
  parentMessage?: Message;
  /** To track the last post */
  postRef?: any;
  /** Handler for displaying image in modal screen */
  onShowImage?: (image: string) => void;
  /** Handler for viewing file in modal screen */
  onShowFile: (file: TFile) => void;
  /** Handler for replying to a post */
  onReply?: () => void;
  /** Handler for replying to a post */
  onShowOptions: (message: Message) => void;
}

const Post: React.FC<PostProps> = (props) => {
  const { isReply, parentMessage, postRef, onShowImage, onShowFile, onReply, onShowOptions, ...message } = props;
  const { _id, senderProfile, siblingMessage, files, spaceInfo, images, createdAt, content, isPinned, link } = message;

  const navigation = useNavigation();
  const {
    isHome,
    panel: { left },
    space: { slug },
  } = useSpace();
  const output = useEditorContent(content!);

  const [saveMessage] = useMutation(SAVE_MESSAGE, {
    update(cache, { data }) {
      cache.modify({
        id: `Message:${_id}`,
        fields: {
          isPinned: () => data?.togglePinMessage ?? !isPinned,
        },
      });
      cache.modify({
        fields: {
          listPinMessages: (prevMessages, { readField }) => {
            if (!prevMessages) return prevMessages;
            if (data?.togglePinMessage) {
              return {
                ...prevMessages,
                items: [
                  {
                    __typename: "PinMessages" as const,
                    _id,
                    content,
                    senderInfo: senderProfile!,
                  },
                  ...prevMessages?.items,
                ],
              };
            } else {
              return {
                ...prevMessages,
                items: prevMessages?.items.filter((item: any) => readField("_id", item) !== _id),
              };
            }
          },
        },
      });
    },
  });

  const onPinMessage = () => {
    saveMessage({
      variables: {
        input: {
          _id: _id!,
          space: slug,
        },
      },
      optimisticResponse: {
        togglePinMessage: !isPinned,
      },
    });
  };

  let touchTimer: any;
  const onTouchStart = () => {
    touchTimer = setTimeout(functionality, 2000);
  };

  const functionality = () => {
    onShowOptions(message);
    touchTimer = null;
  };

  const onTouchEnd = () => {
    clearTimeout(touchTimer);
  };

  const [emojiBoard, setEmojiBoard] = useState(false);

  // console.log(left);

  return (
    <article
      ref={postRef}
      className={styles.post}
      style={isReply ? { padding: "1rem 2rem 1rem 8rem" } : {}}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onTouchMove={onTouchEnd}
    >
      {emojiBoard && <Picker reactionsDefaultOpen={true} />}
      <Anchor
        panel="right"
        href={navigation.toSpace({ page: routes.library.participants, extension: [senderProfile?._id!] })}
      >
        <Avatar size="4rem" src={senderProfile?.image} className="mr-20" />
      </Anchor>
      <div className={styles.post__content}>
        <div className={styles.post__content_main}>
          {isHome && !isReply ? (
            <Link
              href={navigation.toSpace({ space: spaceInfo?.slug, spaceType: spaceInfo?.spaceType })}
              className={styles.post__space}
            >
              {spaceInfo?.name}
            </Link>
          ) : null}
          <header className={styles.post__header}>
            <div className={styles.post__info}>
              <h4>{senderProfile?.displayName}</h4>
              <a></a>
              <span className="ml-10 mr-10">{createdAt ? format(new Date(+createdAt), "h:mm a") : ""}</span>
              {siblingMessage?.senderProfile?.displayName && (
                <span>(@{siblingMessage?.senderProfile?.displayName})</span>
              )}
            </div>
            <div className={styles.post__action}>
              <IconButton
                icon={isPinned ? faThumbTackSolid : faThumbTack}
                size={25}
                iconSize={15}
                onClick={onPinMessage}
              />
              <IconButton icon={faFaceSmile} size={25} iconSize={15} onClick={() => setEmojiBoard(!emojiBoard)} />
              <IconButton icon={faReply} size={25} iconSize={15} onClick={onReply} />
              <IconButton icon={faEllipsisV} size={25} iconSize={15} />
            </div>
          </header>
          <p className={styles.post__message} dangerouslySetInnerHTML={{ __html: output }} />
        </div>
        {link ? <LinkPreview {...link} /> : null}
        {images && images.length > 0 ? <Images images={images as Image[]} onShowImage={onShowImage} /> : null}
        {files && files.length > 0 ? <Files files={files} onShowFile={onShowFile} /> : null}
        <ul className={styles.menu}></ul>
      </div>
    </article>
  );
};

export default Post;

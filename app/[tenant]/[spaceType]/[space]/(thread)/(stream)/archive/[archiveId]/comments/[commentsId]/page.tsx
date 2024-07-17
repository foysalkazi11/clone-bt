"use client";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import {
  faEdit,
  faEllipsis,
  faReply,
  faThumbTack,
  faTimes,
  faTrash,
} from "@fortawesome/pro-light-svg-icons";
import { ContentsQuery, MediaDataType, UserProfile } from "@type/graphql";
import useNavigation from "hooks/useNavigation";
import { useRouter } from "next/navigation";
import React, { SetStateAction, useRef, useState } from "react";
import getImage from "utils/image/getImage";
import styles from "./page.module.scss";
import StarRating from "@atomic/atoms/StarRating/StarRating";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import useHover from "hooks/interface/useHover";
import { faThumbTack as faThumbTackSolid } from "@fortawesome/pro-solid-svg-icons";
import EmojiKeyboard from "@atomic/molecules/Post/partials/Emoji";
import Menu from "@atomic/atoms/Menu/Menu.component";
import MessageForm from "@atomic/molecules/Editor/Message/Message.component";
import { EditorRef } from "@atomic/molecules/Editor/Message/hooks/useEditor";
import { DEFAULT_SELECTED } from "@atomic/molecules/Post/Post.component";
import usePost from "@atomic/organism/Threads/hooks/usePost";

const Comments = ({ params, searchParams }: PageProps) => {
  const { archiveId, commentsId } = params;
  const router = useRouter();
  const { toSpace } = useNavigation();
  const media: MediaDataType = {} as MediaDataType;

  const [selected, setSelected] = useState(DEFAULT_SELECTED);
  // Exposing imperative editor relevant methods
  const editorRef = useRef<EditorRef>(null);
  const handleReset = () => {
    editorRef.current?.setPlaceholder("Write a message...");
    editorRef.current?.reset();
    setSelected(DEFAULT_SELECTED);
  };

  // const posts = data?.listMessagesForSpace?.items ?? [];
  const onPostMessage = usePost(selected, handleReset);

  return (
    <div>
      <Actionbar title="Comments">
        <IconButton
          variant="outline"
          icon={faTimes}
          onClick={() =>
            router.push(`${toSpace({ page: "archive" })}/${archiveId}`)
          }
        />
      </Actionbar>
      <Header media={media} />
      <UserRating />
      <div className={styles.messagePanelContainer}>
        <div className={styles.messagePanelContainer__messagesContainer}>
          <SingleMessage />
          <SingleMessage />
          <SingleMessage />
          <SingleMessage />
          <SingleMessage />
          <SingleMessage />
        </div>
        <div className={styles.messagePanelContainer__editor}>
          <MessageForm ref={editorRef} onClick={() => {}} />
        </div>
      </div>
    </div>
  );
};

const SingleMessage = () => {
  const [ref, hover] = useHover();
  return (
    <div className={styles.singleMessageContainer} ref={ref}>
      <div className={styles.singleMessageContainer__messageHeader}>
        <div className="flex ai-center gap-20">
          <Avatar size="3rem" src={""} />
          <p className={styles.singleMessageContainer__username}>
            Gabriel Braun
          </p>
        </div>
        <p className={styles.singleMessageContainer__timestamp}>
          {" "}
          {hover ? <MessageAction /> : "30 day ago"}
        </p>
      </div>
      <p className={styles.singleMessageContainer__message}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed posuere,
        lectus vel elementum suscipit, justo eros commodo lectus, in consectetur
        enim mi vel neque.
      </p>
    </div>
  );
};

const MessageAction = () => {
  const isPinned = false;
  const onReact = () => {};
  const _id = "";
  const userId = "";
  const senderProfile = {} as UserProfile;
  return (
    <div id="post" className={styles.singleMessageContainer__action}>
      <IconButton
        icon={isPinned ? faThumbTackSolid : faThumbTack}
        size={25}
        iconSize={15}
        style={isPinned ? { visibility: "visible", opacity: 1 } : {}}
        // onClick={() => onPinMessage(message)}
      />
      <EmojiKeyboard id={_id!} onReact={onReact} />
      <IconButton
        icon={faReply}
        size={25}
        iconSize={15}
        // onClick={onReply}
      />
      {senderProfile?._id === userId && (
        <Menu
          items={[
            ...(senderProfile?._id === userId
              ? [
                  {
                    title: "Edit",
                    icon: faEdit,
                    // handler: () => onEdit(message),
                  },
                  {
                    title: "Delete",
                    icon: faTrash,
                    // handler: () => onDelete(_id!),
                  },
                ]
              : []),
          ]}
        >
          <IconButton icon={faEllipsis} size={25} iconSize={15} />
        </Menu>
      )}
    </div>
  );
};

type UserRatingProps = {
  userName?: string;
  rating?: number;
  setRating?: Dispatch<SetStateAction<number>>;
  isAbleToSetRating?: boolean;
};

const UserRating = ({
  userName = "Gabriel Braun",
  rating = 0,
  setRating = () => {},
  isAbleToSetRating = true,
}: UserRatingProps) => {
  return (
    <div className={styles.userRatingContainer}>
      <p className={styles.userRatingContainer__ratingBy}>Rating By : </p>
      <p className={styles.userRatingContainer__username}>{userName} </p>
      <StarRating rating={rating} setRating={setRating} />
    </div>
  );
};

const Header = ({ media }: { media: MediaDataType }) => {
  // const { name, hash, type, url, mediaType } = media;
  //@ts-ignore
  // const { icon = "" } = getImage(media);

  return (
    <div className={styles.messagePanelHeader}>
      <Icon size={34}>{"word-92"}</Icon>
      <h6 className={styles.messagePanelHeader__title}>
        {media?.name || "The Title of media"}
      </h6>
    </div>
  );
};

export default Comments;

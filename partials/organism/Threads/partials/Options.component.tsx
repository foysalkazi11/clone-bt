"use client";
import React from "react";
import styles from "./Options.module.scss";
import Picker, { EmojiClickData } from "emoji-picker-react";
import Icon from "@atomic/atoms/Icon/Icon.component";
import {
  faClone,
  faPen,
  faReply,
  faTrash,
  faFaceSmile,
  faLink,
  faThumbTack,
} from "@fortawesome/pro-regular-svg-icons";
import { Drawer } from "vaul";
import { TSelectedMessage } from "@atomic/molecules/Post/Post.component";
import { useUser } from "context/Auth.context";
import getDateAgo from "utils/date/getDateAgo";
import { parseISO } from "date-fns";

interface DrawerProps {
  /** Context message for the opened menu */
  selected: TSelectedMessage | null;
  /** Handler for hiding the options drawer */
  onHide: () => void;
  /** Handler to pin message */
  onPinMessage: (message: Message) => void;
  /** Handler for replying to a post */
  onReply: (post: TSelectedMessage) => void;
  /** Handler to edit message */
  onEdit: (message: Message) => void;
  /** Handler to delete message */
  onDelete: (id: string, space: string) => void;
  /** Handler for copy message */
  onCopyText: (content: string) => void;
  /**  Handler for Reaction */
  onReact: (id: string, emoji: Partial<EmojiClickData>) => void;
}

const OptionDrawer: React.FC<DrawerProps> = (props) => {
  const {
    selected,
    onHide,
    onPinMessage,
    onReply,
    onDelete,
    onEdit,
    onCopyText,
    onReact,
  } = props;
  const { id: userId } = useUser();
  const onSelectEmoji = async (emoji: EmojiClickData) => {
    await onReact(selected?.parent?._id!, emoji);
    onHide();
  };

  const message = selected?.parent;
  const isMyMessage = message?.senderId === userId;

  return (
    <Drawer.Portal>
      <Drawer.Content className={styles.drawer}>
        <Drawer.Handle className={styles.drawer__handle} />
        <ul className={styles.drawer__menu}>
          <li>
            <button
              onClick={() => {
                onReply(selected!);
                onHide();
              }}
            >
              <Icon icon={faReply} />
              Reply to Message
            </button>
          </li>
          {isMyMessage && (
            <li>
              <button
                onClick={() => {
                  onEdit(message!);
                  onHide();
                }}
              >
                <Icon icon={faPen} />
                Edit Message
              </button>
            </li>
          )}
          <li>
            <button
              onClick={() => {
                onPinMessage(message!);
                onHide();
              }}
            >
              <Icon icon={faThumbTack} />
              {message?.isPinned ? "Unpin" : "Pin"} Message
            </button>
          </li>
          <EmojiDrawer onSelectEmoji={onSelectEmoji} />
          <li>
            <button>
              <Icon icon={faLink} />
              Copy Message Link
            </button>
          </li>
          <li>
            <button
              onClick={() => {
                onCopyText(message!.content!);
                onHide();
              }}
            >
              <Icon icon={faClone} />
              Copy Message Text
            </button>
          </li>
          {isMyMessage && (
            <li>
              <button
                onClick={() => {
                  onDelete(message!._id!, message?.spaceInfo?.slug!);
                  onHide();
                }}
              >
                <Icon icon={faTrash} />
                Delete Message
              </button>
            </li>
          )}
        </ul>
        <hr className={styles.drawer__divider} />
        <div className={styles.drawer__info}>
          <h3>{message?.senderInfo?.displayName}</h3>
          <p>
            {message?.createdAt && getDateAgo(parseISO(message?.createdAt))}
          </p>
        </div>
      </Drawer.Content>
      <Drawer.Overlay className={styles.drawer__overlay} onClick={onHide} />
    </Drawer.Portal>
  );
};

export default OptionDrawer;

const EmojiDrawer = ({ onSelectEmoji }: any) => {
  return (
    <li>
      <Drawer.NestedRoot>
        <Drawer.Trigger>
          <Icon icon={faFaceSmile} />
          Add Reaction
        </Drawer.Trigger>
        <Drawer.Portal>
          <Drawer.Overlay />
          <Drawer.Content className={styles.emoji}>
            <Picker
              lazyLoadEmojis={true}
              width={"100%"}
              onEmojiClick={onSelectEmoji}
            />
          </Drawer.Content>
        </Drawer.Portal>
      </Drawer.NestedRoot>
    </li>
  );
};

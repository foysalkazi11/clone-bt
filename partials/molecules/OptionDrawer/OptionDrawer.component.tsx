"use client";
import React, { Fragment } from "react";
import styles from "./OptionDrawer.module.scss";
import ReactDOM from "react-dom";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faClone, faPen, faReply, faTrash, faFaceSmile, faLink, faThumbTack } from "@fortawesome/pro-regular-svg-icons";
import { useSwipeable } from "react-swipeable";
import useSwipe from "library/swipeable";

const OptionDrawer = (props: DrawerProps) => {
  const menuEl = window.document?.getElementById("bottom-menu-portal");

  return ReactDOM.createPortal(<Drawer {...props} />, menuEl!);
};

interface DrawerProps {
  /** Context message for the opened menu */
  message?: Message | null;
  /** Handler for hiding the options drawer */
  onHide: () => any;
  /** Handler to pin message */
  onPinMessage: (message: Message) => void;
  /** Handler for replying to a post */
  onReply: () => void;
  /** Handler to edit message */
  onEdit: (message: Message) => void;
  /** Handler to delete message */
  onDelete: (id: string) => void;
  /** Handler for copy message */
  onCopyText: (content: string) => void;
  // /**  Handler for Reaction */
  // onReact: (id: string, emoji: Partial<EmojiClickData>) => void;
  onOpenEmojiKeyboard: () => void;
}

const Drawer: React.FC<DrawerProps> = (props) => {
  const { message, onHide, onPinMessage, onReply, onDelete, onEdit, onCopyText, onOpenEmojiKeyboard } = props;
  const show = message !== null;

  // const [emojiKeyboard, setEmojiKeyboard] = useState(false);
  const handlers = useSwipe({ onSwipedDown: onHide, delta: 50 });

  return (
    <div className={styles.drawer} style={{ transform: show ? "translateY(0%)" : "translateY(100%)" }} {...handlers}>
      <ul className={styles.drawer__menu}>
        <li>
          <button
            onClick={() => {
              onReply();
              onHide();
            }}
          >
            <Icon icon={faReply} />
            Reply to Message
          </button>
        </li>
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
        <li>
          <button
            onClick={() => {
              onPinMessage(message!);
              onHide();
            }}
          >
            <Icon icon={faThumbTack} />
            Pin Message
          </button>
        </li>
        <li>
          <button onClick={onOpenEmojiKeyboard}>
            <Icon icon={faFaceSmile} />
            Add Reaction
          </button>
        </li>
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
        <li>
          <button
            onClick={() => {
              onDelete(message!._id!);
              onHide();
            }}
          >
            <Icon icon={faTrash} />
            Delete Message
          </button>
        </li>
      </ul>
      <hr className={styles.drawer__divider} />
      <div className={styles.drawer__info}>
        <h3>{message?.senderProfile?.displayName}</h3>
        <p>Yesterday 3:15 PM</p>
      </div>
    </div>
  );
};

export default OptionDrawer;

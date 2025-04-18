import IconButton from "@atomic/ui/button/icon/IconButton.component";
import React, { useState } from "react";
import {
  faFaceSmile,
  faFaceSmilePlus,
} from "@fortawesome/pro-regular-svg-icons";
import Picker, { EmojiClickData, SkinTones } from "emoji-picker-react";

import Tippy, { TippyProps } from "@tippyjs/react";
import { Instance, Props } from "tippy.js";

import styles from "../Post.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";

interface EmojiKeyboardProps {
  id: string;
  onReact: (id: string, emoji: Partial<EmojiClickData>) => void;
}
const EmojiKeyboard = (props: EmojiKeyboardProps) => {
  const { id, onReact } = props;
  const [show, setShow] = useState(false);
  const [instance, setInstance] = useState<Instance<Props>>();

  const onSelectEmoji = async (emoji: EmojiClickData) => {
    await onReact(id, emoji);
    instance?.hide();
    setShow(false);
  };

  return (
    <Tippy
      arrow
      interactive
      trigger="click"
      onCreate={setInstance}
      content={
        show && (
          <Picker
            reactionsDefaultOpen={true}
            lazyLoadEmojis={true}
            onEmojiClick={onSelectEmoji}
          />
        )
      }
    >
      <IconButton
        onClick={() => setShow(true)}
        icon={faFaceSmile}
        size={25}
        iconSize={15}
      />
    </Tippy>
  );
};

export default EmojiKeyboard;

interface EmojisProps {
  id: string;
  emojis: Message["emojis"];
  onReact: (id: string, emoji: Partial<EmojiClickData>) => void;
}
export const Emojis = (props: EmojisProps) => {
  const { id, emojis, onReact } = props;
  const [show, setShow] = useState(false);
  const [instance, setInstance] = useState<Instance<Props>>();

  const onSelectEmoji = async (emoji: EmojiClickData) => {
    await onReact(id, emoji);
    instance?.hide();
    setShow(false);
  };

  return (
    <ul className={styles.emojis}>
      {emojis?.map((emoji) => (
        <Tippy key={emoji.emojiCode}>
          <li>
            <button
              className={styles.emojis__emoji}
              onClick={() =>
                onReact(id, {
                  names: [emoji.name!],
                  unified: emoji.emojiCode,
                  emoji: emoji.emoji!,
                  activeSkinTone: emoji.skinTone as SkinTones,
                  imageUrl: emoji?.image!,
                })
              }
            >
              {emoji.emoji} <span>{emoji.userList?.length}</span>
            </button>
          </li>
        </Tippy>
      ))}
      <Tippy
        arrow
        interactive
        trigger="click"
        onCreate={setInstance}
        content={
          show && <Picker lazyLoadEmojis={true} onEmojiClick={onSelectEmoji} />
        }
      >
        <button className={styles.emojis__emoji} onClick={() => setShow(true)}>
          <Icon icon={faFaceSmilePlus} />
        </button>
      </Tippy>
    </ul>
  );
};

const EmojiTooltip = (props: Message["emojis"][]) => {
  return <div></div>;
};

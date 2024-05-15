import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import React, { useRef, useState } from "react";
import { faFaceSmile } from "@fortawesome/pro-regular-svg-icons";
import Picker, { EmojiClickData } from "emoji-picker-react";

import Tippy, { TippyProps } from "@tippyjs/react";
import { Instance, Props } from "tippy.js";

const EmojiKeyboard = (props?: any) => {
  const [instance, setInstance] = useState<Instance<Props>>();

  const onSelectEmoji = (emoji: EmojiClickData) => {
    console.log(instance, emoji);
    instance?.hide();
  };

  return (
    <Tippy arrow interactive trigger="click" onCreate={setInstance} content={<Emoji onSelect={onSelectEmoji} />}>
      <IconButton icon={faFaceSmile} size={25} iconSize={15} />
    </Tippy>
  );
};

interface EmojiProps {
  onSelect: (emoji: EmojiClickData) => void;
}
const Emoji = (props: EmojiProps) => {
  const { onSelect } = props;
  return <Picker reactionsDefaultOpen={true} lazyLoadEmojis={true} onEmojiClick={onSelect} />;
};
export default EmojiKeyboard;

interface Emoji {
  name: string;
  image: string;
  code: string;
  skinTone: string;
  users: {
    id: string;
    name: string;
  }[];
}

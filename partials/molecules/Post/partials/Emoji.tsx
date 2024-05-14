import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import React, { useState } from "react";
import { faFaceSmile } from "@fortawesome/pro-regular-svg-icons";
import Picker from "emoji-picker-react";
import Tippy from "@tippyjs/react";

const EmojiKeyboard = () => {
  const [emojiBoard, setEmojiBoard] = useState(false);
  return (
    <Tippy trigger="click" hideOnClick={false} content={<Picker reactionsDefaultOpen={true} />}>
      <span>
        <IconButton icon={faFaceSmile} size={25} iconSize={15} onClick={() => {}} />
      </span>
    </Tippy>
  );
};

export default EmojiKeyboard;

import React from "react";
import styles from "./OptionDrawer.module.scss";
import ReactDOM from "react-dom";
import Picker, { EmojiClickData } from "emoji-picker-react";
import { useSwipeable } from "react-swipeable";

const EmojiDrawer = (props: DrawerProps) => {
  const menuEl = window.document?.getElementById("emoji-drawer");

  return ReactDOM.createPortal(<Drawer {...props} />, menuEl!);
};

interface DrawerProps {
  id: string;
  show: boolean;
  onReact: (id: string, emoji: Partial<EmojiClickData>) => void;
  onHide: () => void;
}
const Drawer: React.FC<DrawerProps> = (props) => {
  const { id, show, onReact, onHide } = props;

  const handlers = useSwipeable({
    onSwipedDown: onHide,
    swipeDuration: 300,
    trackMouse: true,
  });

  const onSelectEmoji = async (emoji: EmojiClickData) => {
    await onReact(id, emoji);
    onHide();
  };

  return (
    <div
      className={styles.drawer}
      style={{ transform: show ? "translateY(0%)" : "translateY(100%)" }}
      {...handlers}
    >
      <Picker
        lazyLoadEmojis={true}
        width={"100%"}
        onEmojiClick={onSelectEmoji}
      />
    </div>
  );
};

export default EmojiDrawer;

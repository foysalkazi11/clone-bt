import { IconDefinition } from "@fortawesome/pro-light-svg-icons";
import { faGrid2 } from "@fortawesome/pro-regular-svg-icons";
import React from "react";

import styles from "./Panel.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { SwipeableHandlers } from "react-swipeable";

const panelWidth = "320px";

interface PanelProps {
  open?: boolean;
  onOpen?: () => void;
  onToggle?: () => void;
  /** Direction from which the drawer should open */
  direction?: "left" | "right";
  /** To make the drawer button visible always */
  always?: boolean;
  /** Font-Awesome icon or image */
  icon?: string | IconDefinition;
  width?: string;
  children?: React.ReactNode;
}

const Panel: React.FC<PanelProps> = (props) => {
  const { children, open, onOpen, onToggle, always, direction, icon, width, ...swiperHandlers } = props;

  return (
    <div className={`${styles.tray} ${styles[direction!]} ${open ? styles.open : styles.close}`} {...swiperHandlers}>
      <div className={styles.image} onClick={onToggle}>
        {!open && !always ? null : (
          <div className={styles.button} onClick={onOpen}>
            {typeof icon === "string" ? <img src={icon} alt="icon" /> : <Icon icon={icon} size={20} />}
          </div>
        )}
      </div>
      <div className={styles.overlay}>{children}</div>
    </div>
  );
};

Panel.defaultProps = {
  open: false,
  direction: "left",
  always: true,
  icon: faGrid2,
};

export default Panel;

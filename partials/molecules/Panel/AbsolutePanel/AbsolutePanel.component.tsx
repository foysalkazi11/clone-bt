import { IconDefinition } from "@fortawesome/pro-light-svg-icons";
import { faGrid2 } from "@fortawesome/pro-regular-svg-icons";
import React from "react";

import styles from "./AbsolutePanel.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";

interface PanelProps {
  open?: boolean;
  onOpen?: () => void;
  onToggle?: () => void;
  /** Direction from where the drawer should open */
  direction?: "left" | "right";
  /** To make the drawer button visible always */
  always?: boolean;
  /** Font-Awesome icon or image */
  icon?: string | IconDefinition;
  width?: string;
  children?: React.ReactNode;
}

const AbsolutePanelPanel: React.FC<PanelProps> = (props) => {
  const { children, open, onOpen, onToggle, always, direction, icon, width } = props;

  return (
    <div
      className={`${styles.tray} ${styles[direction!]} ${
        open ? styles[direction! + "__open"] : styles[direction! + "__close"]
      }`}
    >
      <div className={`${styles.image} ${styles[direction! + "__image"]}`} onClick={onToggle}>
        {!open && !always ? null : (
          <div className={`${styles.button} ${styles[direction! + "__button"]}`} onClick={onOpen}>
            {typeof icon === "string" ? <img src={icon} alt="icon" /> : <Icon icon={icon} size={20} />}
          </div>
        )}
      </div>
      <div className={styles.overlay}>{children}</div>
    </div>
  );
};

AbsolutePanelPanel.defaultProps = {
  open: false,
  direction: "left",
  always: true,
  icon: faGrid2,
};

export default AbsolutePanelPanel;

import {
  IconDefinition,
  faClose,
  faGear,
} from "@fortawesome/pro-light-svg-icons";
import { faGrid2 } from "@fortawesome/pro-regular-svg-icons";
import React from "react";

import styles from "./AbsolutePanel.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";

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
  iconSolid?: string | IconDefinition;
  width?: string;
  children?: React.ReactNode;
}

const AbsolutePanelPanel: React.FC<PanelProps> = (props) => {
  const {
    children,
    open,
    onOpen,
    onToggle,
    always,
    direction,
    icon,
    iconSolid,
    width,
  } = props;

  return (
    <div
      className={`${styles.tray} ${styles[direction!]} ${
        open ? styles[direction! + "__open"] : styles[direction! + "__close"]
      }`}
    >
      <div
        className={`${styles.image} ${styles[direction! + "__image"]}`}
        onClick={onToggle}
      >
        {!open && !always ? null : (
          <div
            className={`${styles.button} ${styles[direction! + "__button"]}`}
            onClick={onOpen}
          >
            {typeof icon === "string" ? (
              <img src={icon} alt="icon" />
            ) : (
              <Icon icon={icon} size={20} />
            )}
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

type HeaderProps = {
  onClosePanel?: () => void;
  icon?: TFontawesomeIcon;
  title?: string;
  rightSide?: React.ReactNode;
};
export const PanelHeader = ({
  onClosePanel = () => {},
  icon,
  title,
  rightSide = "",
}: HeaderProps) => {
  return (
    <div className={styles.collectionHeaderContainer}>
      <div className={styles.collectionHeaderContainer__header}>
        <div className={styles.collectionHeaderContainer__header__leftSide}>
          {icon && <Icon icon={icon} size={24} color="primary" />}
          {title && (
            <p className={styles.collectionHeaderContainer__header__title}>
              {title}
            </p>
          )}
        </div>

        <IconButton
          // className={styles.collectionHeaderContainer__header__rightSide}
          icon={faClose}
          size={26}
          iconSize={16}
          onClick={onClosePanel}
          type="button"
          variant="outline"
        />
      </div>
    </div>
  );
};

export default AbsolutePanelPanel;

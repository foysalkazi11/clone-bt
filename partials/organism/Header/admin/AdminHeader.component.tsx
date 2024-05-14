import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import React from "react";
import styles from "./AdminHeader.module.scss";
import { IconDefinition, faCircleXmark } from "@fortawesome/pro-light-svg-icons";
import { faGrid } from "@fortawesome/pro-solid-svg-icons";

type AdminHeaderProps = {
  leftIcon?: IconDefinition;
  leftSide?: React.ReactNode;
  middleIcon?: IconDefinition;
  middleText?: string;
  rightSide?: React.ReactNode;
  onClose?: () => void;
};

const AdminHeader = ({
  onClose = () => {},
  leftIcon = faCircleXmark,
  middleIcon = faGrid,
  rightSide = <span />,
  middleText = "Title",
}: AdminHeaderProps) => {
  return (
    <div className={styles.headerContainer}>
      <IconButton onClick={onClose} iconColor="#707070" iconSize={21} size={24} icon={leftIcon} />
      <div className={styles.headerContainer__middleContainer}>
        <IconButton iconColor="#fe5d1f" iconSize={24} icon={middleIcon} size={24} />
        <p className={styles.headerContainer__middleContainer__text}>{middleText}</p>
      </div>
      {rightSide}
    </div>
  );
};

export default AdminHeader;

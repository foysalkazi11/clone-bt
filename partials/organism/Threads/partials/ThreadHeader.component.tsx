import React from "react";
import styles from "./ThreadHeader.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Menu, { TMenu } from "@atomic/atoms/Menu/Menu.component";
import { faCalendarDay, faHome, faEllipsisV } from "@fortawesome/pro-light-svg-icons";
import { useSpace } from "hooks/useSpace";

interface ThreadHeaderProps {
  title?: string;
  menu?: TMenu[];
}
const ThreadHeader = (props: ThreadHeaderProps) => {
  const { title = "Unknown" } = props;
  const { isHome } = useSpace();
  return (
    <div className={styles.header}>
      <h3>
        <Icon icon={faCalendarDay} size={20} color="#fd5109" /> {isHome ? "Space Home" : title}
      </h3>
      <Menu items={[{ title: "Archive", icon: faHome }]}>
        <IconButton icon={faEllipsisV} variant="fade" />
      </Menu>
    </div>
  );
};

export default ThreadHeader;
